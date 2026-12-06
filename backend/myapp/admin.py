from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import Application, Opportunity, User, ContactMessage, Mentor, MentorshipRequest, Notification
from .forms import MentorCreationForm


@admin.register(User)
class CustomUserAdmin(UserAdmin):
    model = User

    list_display = (
        "email",
        "full_name",
        "is_staff",
        "is_active",
    )

    search_fields = ("email", "full_name")
    ordering = ("email",)
    fieldsets = (
        (None, {"fields": ("email", "password")}),
        (
            "Personal Information",
            {
                "fields": (
                    "full_name",
                    "bio",
                    "profile_picture",
                    "phone_number",
                    "location",
                )
            },
        ),
        (
            "Permissions",
            {
                "fields": (
                    "is_active",
                    "is_staff",
                    "is_superuser",
                    "groups",
                    "user_permissions",
                )
            },
        ),
        (
            "Important Dates",
            {"fields": ("last_login", "date_joined")},
        ),
    )

    add_fieldsets = (
        (
            None,
            {
                "classes": ("wide",),
                "fields": (
                    "email",
                    "full_name",
                    "password1",
                    "password2",
                ),
            },
        ),
    )

@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "email",
        "message",
        "created_at",
    )
    search_fields = ("name", "email", "message")
    list_filter = ("created_at",)
    ordering = ("-created_at",)

@admin.register(Application)
class ApplicationAdmin(admin.ModelAdmin):
    list_display = (
        "user",
        "opportunity",
        "status",
        "applied_at",
    )
    search_fields = ("user__email", "notes")
    list_filter = ("status", "opportunity")
    ordering = ("-applied_at",)    

@admin.register(Opportunity)
class OpportunityAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "category",
        "location",
        "created_at",
    )
    search_fields = ("title", "category", "location", "created_at")
    list_filter = ("category", "location")

@admin.register(MentorshipRequest)
class MentorshipRequestAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "user",
        "mentor",
        "status",
        "scheduled_for",
        "created_at",
    )
    search_fields = ("user__email", "mentor__user__email", "topic")
    list_filter = ("status", "created_at")
    list_editable = ("status", "scheduled_for",)    

@admin.register(Mentor)
class MentorAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "mentor_name",
        "mentor_email",
        "expertise",
        "experience",
        "availability",
        "is_approved",
    )

    search_fields = (
        "user__email",
        "user__full_name",
        "expertise",
    )

    list_filter = (
        "expertise",
        "availability",
        "is_approved",
    )

    list_editable = (
        "availability",
        "is_approved",
    )

    fields = (
        "user",
        "expertise",
        "qualifications",
        "experience",
        "bio",
        "availability",
        "is_approved",
    )

    add_form = MentorCreationForm

    
    add_fieldsets = (
        (
            "Mentor Account Details",
            {
                "fields": (
                    "full_name",
                    "email",
                    "password1",
                    "password2",
                )
            },
        ),
        (
            "Mentor Profile",
            {
                "fields": (
                    "expertise",
                    "qualifications",
                    "experience",
                    "bio",
                    "availability",
                )
            },
        ),
    )

    def get_form(self, request, obj=None, **kwargs):
        if obj is None:
            return self.add_form

        return super().get_form(request, obj, **kwargs)        

    def get_fieldsets(self, request, obj =None):
        if obj is None:
            return self.add_fieldsets
        
        return super().get_fieldsets(request, obj)

    @admin.display(description="Mentor Name")
    def mentor_name(self, obj):
        return obj.user.full_name

    @admin.display(description="Email")
    def mentor_email(self, obj):
        return obj.user.email