from rest_framework import serializers
from .models import User, MentorshipRequest, MentorshipSession

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ["full_name", "email", "password"]

    def validate_full_name(self, value):
        value = value.strip()

        if len(value) < 2:
            raise serializers.ValidationError(
                "Please enter your full name."
            )

        return value

    def create(self, validated_data):
        return User.objects.create_user(
            email=validated_data["email"],
            password=validated_data["password"],
            full_name=validated_data["full_name"]
        )

class ProfileUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = [
            "full_name",
            "bio",
            "phone_number",
            "location",
        ]

    def validate_full_name(self, value):
        value = value.strip()

        if len(value) < 2:
            raise serializers.ValidationError(
                "Please enter your full name."
            )

        return value    
    
class MentorshipSessionSerializer(serializers.ModelSerializer):
    mentee_name = serializers.SerializerMethodField()
    mentee_email = serializers.SerializerMethodField()
    mentor_name = serializers.SerializerMethodField()
    google_calendar_url = serializers.SerializerMethodField()

    class Meta:
        model = MentorshipSession
        fields = '__all__'

    def get_mentee_name(self, obj):
        user = obj.mentorship.user
        return user.full_name or user.email

    def get_mentee_email(self, obj):
        return obj.mentorship.user.email

    def get_mentor_name(self, obj):
        mentor_user = obj.mentorship.mentor.user
        return mentor_user.full_name or mentor_user.email

    def get_google_calendar_url(self, obj):
        from datetime import datetime, timedelta

        d = obj.date
        t = obj.time

        if isinstance(d, str):
            d = datetime.strptime(d, "%Y-%m-%d").date()
        if isinstance(t, str):
            try:
                t = datetime.strptime(t, "%H:%M:%S").time()
            except:
                t = datetime.strptime(t, "%H:%M").time()

        start = datetime.combine(d, t)
        end = start + timedelta(minutes=obj.duration_minutes)
        fmt = "%Y%m%dT%H%M%S"
        return f"https://calendar.google.com/calendar/render?action=TEMPLATE&text=HerPath+Session:+{obj.title}&dates={start.strftime(fmt)}/{end.strftime(fmt)}&details={obj.agenda}&location={obj.meeting_link}"