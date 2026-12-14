from django.core.validators import MinValueValidator, MaxValueValidator
from django.contrib.auth.models import AbstractUser, BaseUserManager
from django.db import models


# USER MANAGER
class UserManager(BaseUserManager):
    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError("Email is required")

        email = self.normalize_email(email)
        user = self.model(email=email, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)
        extra_fields.setdefault("is_active", True)

        if extra_fields.get("is_staff") is not True:
            raise ValueError("Superuser must have is_staff=True")

        if extra_fields.get("is_superuser") is not True:
            raise ValueError("Superuser must have is_superuser=True")

        return self.create_user(email, password, **extra_fields)


# USER MODEL
class User(AbstractUser):
    username = None
    email = models.EmailField(unique=True)
    full_name = models.CharField(max_length=150, blank=True)
    bio = models.TextField(blank=True)
    profile_picture = models.ImageField(
        upload_to="profile_pictures/",
        blank=True,
        null=True
    )
    phone_number = models.CharField(max_length=20, blank=True)
    location = models.CharField(max_length=100, blank=True)

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = []

    objects = UserManager()

    def __str__(self):
        return self.email


# OPPORTUNITIES
class Opportunity(models.Model):
    CATEGORY_CHOICES = [
        ("Scholarship", "Scholarship"),
        ("Internship", "Internship"),
        ("Job", "Job"),
        ("Program", "Program"),
        ("Training", "Training"),
    ]

    title = models.CharField(max_length=200)
    organization = models.CharField(max_length=200)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    location = models.CharField(max_length=150)
    description = models.TextField()
    requirements = models.TextField(blank=True)
    application_link = models.URLField(blank=True)
    deadline = models.DateField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        is_new = self.pk is None
        super().save(*args, **kwargs)

        if is_new:
            notifications = [
                Notification(
                    user=user,
                    title="New Opportunity Added",
                    message=f"Explore the new opportunity: {self.title}."
                )
                for user in User.objects.all()
            ]
            Notification.objects.bulk_create(notifications)

    def __str__(self):
        return self.title


# MENTOR
class Mentor(models.Model):
    EXPERTISE_CHOICES = [
        ("Career", "Career"),
        ("Education", "Education"),
        ("Technology", "Technology"),
        ("Business", "Business"),
        ("Personal Growth", "Personal Growth"),
    ]

    user = models.OneToOneField(
        "User",
        on_delete=models.CASCADE,
        related_name="mentor_profile"
    )
    expertise = models.CharField(max_length=100, choices=EXPERTISE_CHOICES)
    qualifications = models.TextField(blank=True)
    experience = models.PositiveIntegerField(default=0)
    bio = models.TextField()
    availability = models.BooleanField(default=True)
    is_approved = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    @property
    def is_approved_mentor(self):
        return self.is_approved and self.user.is_active

    def __str__(self):
        return f"{self.user.full_name} - {self.expertise}"


# MENTORSHIP REQUEST
class MentorshipRequest(models.Model):
    STATUS_CHOICES = [
        ("Pending", "Pending"),
        ("Accepted", "Accepted"),
        ("Rejected", "Rejected"),
    ]

    user = models.ForeignKey(
        "User",
        on_delete=models.CASCADE,
        related_name="mentorship_requests"
    )

    mentor = models.ForeignKey(
        Mentor,
        on_delete=models.CASCADE,
        related_name="mentorship_requests"
    )

    topic = models.CharField(max_length=200)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="Pending"
    )

    scheduled_for = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return (
            f"{self.user.full_name} -> "
            f"{self.mentor.user.full_name} ({self.status})"
        )


# RESOURCES
class Resource(models.Model):
    CATEGORY_CHOICES = [
        ("Career", "Career"),
        ("Learning", "Learning"),
        ("Personal Growth", "Personal Growth"),
        ("Technology", "Technology"),
        ("Business", "Business"),
    ]

    LEVEL_CHOICES = [
        ("Beginner", "Beginner"),
        ("Intermediate", "Intermediate"),
        ("Advanced", "Advanced"),
    ]

    title = models.CharField(max_length=200)
    category = models.CharField(max_length=100, choices=CATEGORY_CHOICES)
    description = models.TextField()
    content = models.TextField()
    level = models.CharField(
        max_length=50,
        choices=LEVEL_CHOICES,
        default="Beginner"
    )

    author = models.ForeignKey(
        "User",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="resources"
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title


# SAVED OPPORTUNITIES
class SavedOpportunity(models.Model):
    user = models.ForeignKey(
        "User",
        on_delete=models.CASCADE,
        related_name="saved_opportunities"
    )

    opportunity = models.ForeignKey(
        Opportunity,
        on_delete=models.CASCADE,
        related_name="saved_by_users"
    )

    saved_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("user", "opportunity")

    def __str__(self):
        return f"{self.user.email} saved {self.opportunity.title}"


# APPLICATIONS
class Application(models.Model):
    STATUS_CHOICES = [
        ("Pending", "Pending"),
        ("Under Review", "Under Review"),
        ("Accepted", "Accepted"),
        ("Rejected", "Rejected"),
    ]

    user = models.ForeignKey(
        "User",
        on_delete=models.CASCADE,
        related_name="applications"
    )

    opportunity = models.ForeignKey(
        Opportunity,
        on_delete=models.CASCADE,
        related_name="applications"
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="Pending"
    )

    notes = models.TextField(blank=True)
    applied_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("user", "opportunity")

    def save(self, *args, **kwargs):
        previous_status = None

        if self.pk:
            previous_status = (
                Application.objects.filter(pk=self.pk)
                .values_list("status", flat=True)
                .first()
            )

        super().save(*args, **kwargs)

        if previous_status is not None and previous_status != self.status:
            Notification.objects.create(
                user=self.user,
                title="Application Status Updated",
                message=(
                    f"Your application for {self.opportunity.title} "
                    f"is now {self.status}."
                )
            )

    def __str__(self):
        return f"{self.user.email} - {self.opportunity.title}"


# NOTIFICATIONS
class Notification(models.Model):
    user = models.ForeignKey(
        "User",
        on_delete=models.CASCADE,
        related_name="notifications"
    )

    title = models.CharField(max_length=200)
    message = models.TextField()
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.title} - {self.user.email}"


# LEARNING PROGRESS
class LearningProgress(models.Model):
    user = models.ForeignKey(
        "User",
        on_delete=models.CASCADE,
        related_name="learning_progress"
    )

    resource = models.ForeignKey(
        Resource,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="progress_records"
    )

    title = models.CharField(max_length=200)

    progress_percentage = models.PositiveSmallIntegerField(
        default=0,
        validators=[
            MinValueValidator(0),
            MaxValueValidator(100)
        ]
    )

    is_completed = models.BooleanField(default=False)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.email} - {self.title}"


# CONTACT MESSAGES
class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.email}"

class MentorshipSession(models.Model):
    STATUS_CHOICES = [
        ('proposed', 'Proposed'),
        ('confirmed', 'Confirmed'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
    ]
    mentorship = models.ForeignKey(MentorshipRequest, on_delete=models.CASCADE, related_name='sessions')
    title = models.CharField(max_length=200, default="Mentorship Session")
    agenda = models.TextField(blank=True)
    date = models.DateField()
    time = models.TimeField()
    duration_minutes = models.IntegerField(default=60)
    meeting_link = models.URLField(blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='proposed')
    mentor_notes = models.TextField(blank=True)
    mentee_notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.title} - {self.date} {self.time} ({self.status})"        