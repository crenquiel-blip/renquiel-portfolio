from django import forms
from .models import ContactMessage


class ContactForm(forms.ModelForm):
    """Validated contact form matching macOS-inspired portfolio fields."""

    class Meta:
        model = ContactMessage
        fields = ["name", "email", "subject", "message"]
        widgets = {
            "name": forms.TextInput(
                attrs={
                    "placeholder": "Your full name",
                    "autocomplete": "name",
                    "required": True,
                    "data-error": "name-error",
                }
            ),
            "email": forms.EmailInput(
                attrs={
                    "placeholder": "you@example.com",
                    "autocomplete": "email",
                    "required": True,
                    "data-error": "email-error",
                }
            ),
            "subject": forms.TextInput(
                attrs={
                    "placeholder": "What would you like to talk about?",
                    "required": True,
                    "data-error": "subject-error",
                }
            ),
            "message": forms.Textarea(
                attrs={
                    "placeholder": "Write your message here...",
                    "rows": 4,
                    "required": True,
                    "minlength": 10,
                    "data-error": "message-error",
                }
            ),
        }
