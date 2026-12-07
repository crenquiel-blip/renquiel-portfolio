from django.contrib import messages
from django.http import JsonResponse
from django.shortcuts import redirect, render
from .forms import ContactForm


def home(request):
    """Render the portfolio page and process contact form submissions."""
    if request.method == "POST":
        form = ContactForm(request.POST)
        is_ajax = request.headers.get("X-Requested-With") == "XMLHttpRequest"

        if form.is_valid():
            form.save()
            if is_ajax:
                return JsonResponse(
                    {
                        "status": "success",
                        "message": "Thank you! Your message has been sent to Renquiel.",
                    }
                )
            messages.success(
                request, "Thank you! Your message has been sent to Renquiel."
            )
            return redirect("/#contact")

        if is_ajax:
            return JsonResponse(
                {
                    "status": "error",
                    "message": "Please check the highlighted fields and try again.",
                    "errors": form.errors,
                },
                status=400,
            )
        messages.error(
            request, "Please check the highlighted fields and try again."
        )
    else:
        form = ContactForm()

    return render(request, "portfolio/index.html", {"form": form})
