from django import forms
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password

from .models import Mentor

User = get_user_model()


class MentorCreationForm(forms.ModelForm):

    full_name = forms.CharField(max_length=150)
    email = forms.EmailField()

    password1 = forms.CharField(
        label="Password",
        widget=forms.PasswordInput
    )

    password2 = forms.CharField(
        label="Confirm Password",
        widget=forms.PasswordInput
    )

    class Meta:
        model = Mentor
        fields = [
            "expertise",
            "qualifications",
            "experience",
            "bio",
            "availability",
        ]

    def clean_email(self):
        email = self.cleaned_data["email"].strip().lower()

        if User.objects.filter(email__iexact=email).exists():
            raise forms.ValidationError(
                "An account with this email already exists."
            )

        return email

    def clean_password2(self):
        password1 = self.cleaned_data.get("password1")
        password2 = self.cleaned_data.get("password2")

        if password1 and password2 and password1 != password2:
            raise forms.ValidationError(
                "The passwords do not match."
            )

        if password2:
            validate_password(password2)

        return password2

    def save(self, commit=True):

        mentor = super().save(commit=False)

        user = User.objects.create_user(
            email=self.cleaned_data["email"],
            password=self.cleaned_data["password1"],
            full_name=self.cleaned_data["full_name"],
            is_active=True,
            is_staff=False,
            is_superuser=False,
        )

        mentor.user = user
        mentor.is_approved = False

        if commit:
            mentor.save()

        return mentor