from django.test import TestCase
from django.urls import reverse
from .models import ContactMessage


class PortfolioTests(TestCase):
    def test_home_page_renders(self):
        response = self.client.get(reverse("portfolio:home"))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Renquiel R. Cator")
        self.assertContains(response, "Bachelor of Science in Computer Science")

    def test_contact_form_saves_to_sqlite(self):
        response = self.client.post(
            reverse("portfolio:home"),
            {
                "name": "Test Visitor",
                "email": "visitor@example.com",
                "subject": "Hello Renquiel",
                "message": "Testing the portfolio contact form submission.",
            },
            HTTP_X_REQUESTED_WITH="XMLHttpRequest",
        )
        self.assertEqual(response.status_code, 200)
        self.assertEqual(ContactMessage.objects.count(), 1)
        self.assertEqual(ContactMessage.objects.first().email, "visitor@example.com")

    def test_contact_form_rejects_invalid_email(self):
        response = self.client.post(
            reverse("portfolio:home"),
            {
                "name": "Test Visitor",
                "email": "not-an-email",
                "subject": "Hello",
                "message": "Testing invalid email.",
            },
            HTTP_X_REQUESTED_WITH="XMLHttpRequest",
        )
        self.assertEqual(response.status_code, 400)
        self.assertEqual(ContactMessage.objects.count(), 0)
