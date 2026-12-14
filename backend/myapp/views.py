import json

from django.contrib.auth import authenticate
from django.core.exceptions import ValidationError
from django.db import IntegrityError
from django.shortcuts import get_object_or_404
from django.views.decorators.csrf import csrf_exempt
from django.utils.text import slugify
from django.http import JsonResponse

from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import BasePermission

from rest_framework_simplejwt.tokens import RefreshToken

from .serializers import RegisterSerializer, ProfileUpdateSerializer, MentorshipSessionSerializer
from .models import Application, Opportunity, User, ContactMessage, Notification, MentorshipRequest, Mentor, MentorshipSession


# --------------------------------------------------
# MENTOR-ONLY ACCESS
# --------------------------------------------------

class MentorOnlyPermission(BasePermission):
    message = "Access restricted to approved mentors."

    def has_permission(self, request, view):
        user = request.user

        if not user or not user.is_authenticated:
            return False

        mentor = getattr(user, "mentor_profile", None)

        if not mentor:
            return False

        return mentor.is_approved_mentor

# --------------------------------------------------
# AUTHENTICATION
# --------------------------------------------------

def get_tokens(user):
    refresh = RefreshToken.for_user(user)

    return {
        "refresh": str(refresh),
        "access": str(refresh.access_token),
    }


class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)

        if serializer.is_valid():
            user = serializer.save()

            return Response(
                {
                    "message": "User created",
                    "tokens": get_tokens(user),
                },
                status=status.HTTP_201_CREATED,
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST,
        )


class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        email = request.data.get("email", "").strip().lower()
        password = request.data.get("password", "")

        user = authenticate(email=email, password=password)

        if user is None:
            return Response(
                {"error": "Invalid email or password"},
                status=status.HTTP_400_BAD_REQUEST
            )

        mentor = getattr(user, "mentor_profile", None)

        if mentor is not None:
            account_type = "mentor"
            mentor_approved = mentor.is_approved_mentor
        else:
            account_type = "user"
            mentor_approved = False

        return Response({
            "message": "Login success",
            "account_type": account_type,
            "mentor_approved": mentor_approved,
            "tokens": get_tokens(user),
        }, status=status.HTTP_200_OK)


# --------------------------------------------------
# USER PROFILE
# --------------------------------------------------

class MeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user

        return Response({
            "id": user.id,
            "email": user.email,
            "full_name": user.full_name,
            "bio": user.bio,
            "phone_number": user.phone_number,
            "location": user.location,
            "profile_picture": (
                request.build_absolute_uri(user.profile_picture.url)
                if user.profile_picture
                else None
            ),
        })


class ProfileUpdateView(APIView):
    permission_classes = [IsAuthenticated]

    def patch(self, request):
        serializer = ProfileUpdateSerializer(
            request.user,
            data=request.data,
            partial=True,
        )

        if serializer.is_valid():
            serializer.save()

            return Response(
                {
                    "message": "Profile updated successfully",
                    "user": serializer.data,
                },
                status=status.HTTP_200_OK,
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST,
        )

# MENTOR DASHBOARD
class MentorDashboardView(APIView):
    permission_classes = [IsAuthenticated,
MentorOnlyPermission]

    def get(self, request):
        mentor = request.user.mentor_profile

        requests = (
            MentorshipRequest.objects
            .filter(mentor=mentor)
            .select_related("user")
            .order_by("-created_at")
        )    

        request_data = []

        for item in requests:
           request_data.append({
               "id": item.id,
               "student_name": item.user.full_name,
               "student_email": item.user.email,
               "topic": item.topic,
               "status": item.status,
               "created_at": item.created_at.isoformat(),
               "scheduled_for": (
                   item.scheduled_for.isoformat()
                   if item.scheduled_for else None
               ),
           })    

        return Response({
            "mentor": {
                "id": mentor.id,
                "name": request.user.full_name,
                "email": request.user.email,
                "expertise": mentor.expertise,
                "qualifications": mentor.qualifications,
                "experience": mentor.experience,
                "bio": mentor.bio,
                "availability": mentor.availability,
            },
            "total_requests": requests.count(),
            "pending_requests": requests.filter(
                status="Pending"
            ).count(),
            "requests": request_data
        })

class MentorRequestActionView(APIView):
    permission_classes = [IsAuthenticated, MentorOnlyPermission]

    def post(self, request, request_id):
        mentor = request.user.mentor_profile

        try:
            mentorship_request = MentorshipRequest.objects.get(
                id=request_id,
                mentor=mentor
            )
        except MentorshipRequest.DoesNotExist:
            return Response(
                {"error": "Mentorship request not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        action = request.data.get("action")

        if action not in ["Accepted", "Rejected"]:
            return Response(
                {"error": "Invalid action."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if mentorship_request.status != "Pending":
            return Response(
                {"error": "This request has already been processed."},
                status=status.HTTP_400_BAD_REQUEST
            )

        mentorship_request.status = action
        mentorship_request.save()

        Notification.objects.create(
            user=mentorship_request.user,
            title="Mentorship Request Updated",
            message=(
                f"Your mentorship request to "
                f"{request.user.full_name} has been {action.lower()}."
            )
        )

        return Response({
            "message": f"Request {action.lower()} successfully.",
            "status": mentorship_request.status
        })    


# --------------------------------------------------
# APPLICATIONS
# --------------------------------------------------

@api_view(["GET", "POST"])
@permission_classes([IsAuthenticated])
def submit_application(request):

    # GET: Return only the logged-in user's applications
    if request.method == "GET":
        applications = (
            Application.objects
            .filter(user=request.user)
            .select_related("opportunity")
            .order_by("-applied_at")
        )

        data = []

        for app in applications:
            data.append({
                "id": app.id,
                "opportunity": app.opportunity.title,
                "opportunity_id": app.opportunity.id,
                "reason": app.notes,
                "status": app.status,
                "applied_at": app.applied_at.isoformat(),
            })

        return Response(data, status=status.HTTP_200_OK)

    # POST: Submit an application
    opportunity_id = request.data.get("opportunity_id")
    reason = (request.data.get("reason") or "").strip()

    if not opportunity_id:
        return Response(
            {"error": "Please select an opportunity."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    if not reason:
        return Response(
            {"error": "Please explain why you are interested."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    try:
        opportunity_id = int(opportunity_id)
    except (TypeError, ValueError):
        return Response(
            {"error": "Invalid opportunity ID."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    opportunity = get_object_or_404(
        Opportunity,
        id=opportunity_id,
    )

    # Prevent duplicate applications
    if Application.objects.filter(
        user=request.user,
        opportunity=opportunity,
    ).exists():
        return Response(
            {"error": "You have already applied for this opportunity."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    try:
        application = Application.objects.create(
            user=request.user,
            opportunity=opportunity,
            notes=reason,
        )

    except IntegrityError:
        return Response(
            {"error": "You have already applied for this opportunity."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    return Response(
        {
            "message": "Application submitted successfully.",
            "application": {
                "id": application.id,
                "opportunity": opportunity.title,
                "status": application.status,
                "applied_at": application.applied_at.isoformat(),
            },
        },
        status=status.HTTP_201_CREATED,
    )

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def notification_list(request):
    notifications = Notification.objects.filter(user=request.user).order_by("-created_at")
    
    return Response([
        {
            "id": item.id,
            "title": item.title,
            "message": item.message,
            "is_read": item.is_read,
            "created_at": item.created_at.isoformat(),
        }
        for item in notifications
    ])

@api_view(["PATCH"])
@permission_classes([IsAuthenticated])
def notification_mark_read(request, notification_id):
    notification = get_object_or_404(
        Notification,
        id=notification_id,
        user=request.user,
    )
    
    notification.is_read = True
    notification.save(update_fields=["is_read"])

    return Response({"message": "Notification marked as read."})

# --------------------------------------------------
# CONTACT FORM
# --------------------------------------------------

@csrf_exempt
def contact_message(request):
    if request.method != "POST":
        return JsonResponse(
            {"error": "Only POST allowed"},
            status=405,
        )

    try:
        data = json.loads(request.body)
    except json.JSONDecodeError:
        return JsonResponse(
            {"error": "Invalid JSON"},
            status=400,
        )

    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip().lower()
    message = (data.get("message") or "").strip()

    if not name or not email or not message:
        return JsonResponse(
            {"error": "Name, email and message are required"},
            status=400,
        )

    ContactMessage.objects.create(
        name=name,
        email=email,
        message=message,
    )

    return JsonResponse(
        {
            "message": (
                "Message sent successfully! "
                "We'll get back to you soon."
            )
        },
        status=201,
    )

# --------------------------------------------------
# NOTIFICATIONS
# --------------------------------------------------

# Get notifications belonging to the logged-in user
@api_view(["GET"])
@permission_classes([IsAuthenticated])
def notification_list(request):
    notifications = Notification.objects.filter(
        user=request.user
    ).order_by("-created_at")

    data = [
        {
            "id": item.id,
            "title": item.title,
            "message": item.message,
            "is_read": item.is_read,
            "created_at": item.created_at.isoformat(),
        }
        for item in notifications
    ]

    return Response(data, status=status.HTTP_200_OK)


# Mark one notification as read
@api_view(["POST", "PATCH"])
@permission_classes([IsAuthenticated])
def notification_mark_read(request, notification_id):
    notification = get_object_or_404(
        Notification,
        id=notification_id,
        user=request.user
    )

    if not notification.is_read:
        notification.is_read = True
        notification.save(update_fields=["is_read"])

    return Response({
        "message": "Notification marked as read.",
        "notification_id": notification.id,
        "is_read": notification.is_read
    }, status=status.HTTP_200_OK)


# Mark all notifications as read
@api_view(["POST"])
@permission_classes([IsAuthenticated])
def notification_mark_all_read(request):
    updated_count = Notification.objects.filter(
        user=request.user,
        is_read=False
    ).update(is_read=True)

    return Response({
        "message": "All notifications marked as read.",
        "updated_count": updated_count
    }, status=status.HTTP_200_OK)

# --------------------------------------------------
# CREATE MENTORSHIP REQUEST
# --------------------------------------------------

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def create_mentorship_request(request):

    mentor_id = request.data.get("mentor_id")
    topic = request.data.get("topic", "").strip()

    if not mentor_id or not topic:
        return Response(
            {
                "error": "Please select a mentor and enter a mentorship topic."
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    mentor = get_object_or_404(Mentor, id=mentor_id)

    mentorship_request = MentorshipRequest.objects.create(
        user=request.user,
        mentor=mentor,
        topic=topic,
    )

    Notification.objects.create(
        user=mentor.user,
        title="New Mentorship Request",
        message=f"{request.user.email} has requested mentorship on: {topic}."
    )

    return Response(
        {
            "message": "Mentorship request submitted successfully.",
            "request_id": mentorship_request.id,
            "status": mentorship_request.status,
        },
        status=status.HTTP_201_CREATED
    )
# --------------------------------------------------
# MENTORSHIP SESSIONS - FIXED FOR YOUR MODELS
# --------------------------------------------------
import random, string
from django.db.models import Q

def generate_jitsi_link(title):
    clean = "".join(c for c in title if c.isalnum()).lower()[:20]
    rand = ''.join(random.choices(string.ascii_letters + string.digits, k=6))
    return f"https://meet.jit.si/HerPath-{clean}-{rand}"

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def propose_session(request):
    mentorship_id = request.data.get('mentorship_id')
    try:
        mentorship = MentorshipRequest.objects.get(id=mentorship_id)
    except MentorshipRequest.DoesNotExist:
        return Response({"error": "Request not found"}, status=status.HTTP_404_NOT_FOUND)

    # FIXED: mentorship.mentor is a Mentor object, .user is the User
    if mentorship.mentor.user != request.user:
        return Response({"error": "Only mentor can propose"}, status=status.HTTP_403_FORBIDDEN)
    # FIXED: Your status is "Accepted" capital A
    if mentorship.status != 'Accepted':
        return Response({"error": "Mentorship must be Accepted first"}, status=status.HTTP_400_BAD_REQUEST)

    title = request.data.get('title', 'Mentorship Session')
    meeting_link = request.data.get('meeting_link')
    if not meeting_link:
        meeting_link = generate_jitsi_link(title)

    session = MentorshipSession.objects.create(
        mentorship=mentorship,
        title=title,
        agenda=request.data.get('agenda', ''),
        date=request.data.get('date'),
        time=request.data.get('time'),
        duration_minutes=request.data.get('duration_minutes', 60),
        meeting_link=meeting_link,
        status='proposed'
    )

    # Also notify mentee
    Notification.objects.create(
        user=mentorship.user,
        title="New Session Proposed",
        message=f"{request.user.full_name} proposed a session: {title} on {session.date} at {session.time}."
    )

    return Response(MentorshipSessionSerializer(session).data, status=status.HTTP_201_CREATED)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def respond_to_session(request, session_id):
    try:
        session = MentorshipSession.objects.get(id=session_id)
    except MentorshipSession.DoesNotExist:
        return Response({"error": "Session not found"}, status=status.HTTP_404_NOT_FOUND)

    # FIXED: mentee is mentorship.user, not mentorship.mentee
    if session.mentorship.user != request.user:
        return Response({"error": "Only mentee can respond"}, status=status.HTTP_403_FORBIDDEN)

    action = request.data.get('action')

    if action == 'confirm':
        session.status = 'confirmed'
        session.save()
        # Sync to old scheduled_for field so it shows in MentorDashboard
        from datetime import datetime as dt
        try:
            session.mentorship.scheduled_for = dt.combine(session.date, session.time)
            session.mentorship.save()
        except:
            pass
        Notification.objects.create(
            user=session.mentorship.mentor.user,
            title="Session Confirmed",
            message=f"{request.user.full_name} confirmed session: {session.title}."
        )
    elif action == 'decline':
        session.status = 'cancelled'
        session.save()
    elif action == 'suggest':
        session.status = 'cancelled'
        session.save()
        new_session = MentorshipSession.objects.create(
            mentorship=session.mentorship,
            title=session.title,
            agenda=f"Mentee suggested new time.\nOriginal: {session.agenda}",
            date=request.data.get('suggested_date'),
            time=request.data.get('suggested_time'),
            duration_minutes=session.duration_minutes,
            meeting_link=session.meeting_link,
            status='proposed'
        )
        return Response(MentorshipSessionSerializer(new_session).data, status=status.HTTP_201_CREATED)

    return Response(MentorshipSessionSerializer(session).data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def my_sessions(request):
    user = request.user
    # FIXED: mentor is Mentor object, so filter by mentor__user
    sessions = MentorshipSession.objects.filter(
        Q(mentorship__mentor__user=user) | Q(mentorship__user=user)
    ).order_by('date', 'time')
    return Response(MentorshipSessionSerializer(sessions, many=True).data)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def complete_session(request, session_id):
    try:
        session = MentorshipSession.objects.get(id=session_id)
    except MentorshipSession.DoesNotExist:
        return Response({"error": "Session not found"}, status=status.HTTP_404_NOT_FOUND)

    # FIXED: check both real Users
    if request.user not in [session.mentorship.mentor.user, session.mentorship.user]:
        return Response({"error": "Not allowed"}, status=status.HTTP_403_FORBIDDEN)

    session.status = 'completed'
    if request.user == session.mentorship.mentor.user:
        session.mentor_notes = request.data.get('notes', '')
    else:
        session.mentee_notes = request.data.get('notes', '')
    session.save()
    return Response(MentorshipSessionSerializer(session).data)