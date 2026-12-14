from django.urls import path
from . import views

from .views import (
    RegisterView,
    LoginView,
    MeView,
    ProfileUpdateView,
    MentorDashboardView,
    MentorRequestActionView,
    contact_message,
    notification_list,
    notification_mark_read,
    notification_mark_all_read,
    submit_application,
    create_mentorship_request,
    propose_session,
    my_sessions,
    respond_to_session,
    complete_session,
)

urlpatterns = [
    # Authentication
    path('api/register/', RegisterView.as_view()),
    path('api/login/', LoginView.as_view()),

    # User profile
    path('api/me/', MeView.as_view()),
    path('api/profile/update/', ProfileUpdateView.as_view()),

    # Applications
    path('api/applications/', submit_application),

    # Contact
    path('api/contact/', contact_message, name='contact'),

    # Notifications
    path('api/notifications/', notification_list, name='notification-list'),
    path('api/notifications/<int:notification_id>/read/', notification_mark_read, name='notification-mark-read'),
    path('api/notifications/mark-all-read/', notification_mark_all_read, name='notification-mark-all-read'),

    # Mentorship
    path('api/mentorship-request/', create_mentorship_request, name='create-mentorship-request'),

    # Mentor dashboard
    path('api/mentor/dashboard/', MentorDashboardView.as_view(), name='mentor-dashboard'),
    path('api/mentor/requests/<int:request_id>/', MentorRequestActionView.as_view(), name='mentor-request-action'),

    # FIXED: Added api/mentor/ prefix to match your frontend
    path('api/mentor/sessions/propose/', propose_session, name='propose-session'),
    path('api/mentor/sessions/my/', my_sessions, name='my-sessions'),
    path('api/mentor/sessions/<int:session_id>/respond/', respond_to_session, name='respond-session'),
    path('api/mentor/sessions/<int:session_id>/complete/', complete_session, name='complete-session'),
]