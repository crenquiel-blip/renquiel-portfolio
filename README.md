# Renquiel R. Cator — Personal Portfolio Website

A macOS-inspired Liquid Glass personal portfolio built with **Django 5.0.4**, **SQLite**, **HTML5**, **CSS3**, and **Vanilla JavaScript**.

## Features
- **macOS Liquid Glass UI**: Translucent panels, warm beige/cream/off-white palette, floating navigation bar, and ambient lighting.
- **Light & Dark Mode**: Respects system preference with a persistent toggle backed by `localStorage` and `<meta name="color-scheme">`.
- **Sections**: Home (Hero), About Me, Hobbies (Music, Movies, Cooking, Online Games), Skills (Technical & Personal), Project Overview, and Contact.
- **Django Contact Form**: Validated contact form with CSRF protection, SQLite persistence, and AJAX/standard submission support.

## Local Setup
```bash
python3.12 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py runserver
```

## PythonAnywhere Deployment
1. Clone the repository into `/home/Renquiel22/renquiel-portfolio`.
2. Create a Python 3.12 virtual environment and run `pip install -r requirements.txt`.
3. Create `.env` with `DJANGO_SECRET_KEY`, `DJANGO_DEBUG=False`, and `DJANGO_ALLOWED_HOSTS=Renquiel22.pythonanywhere.com`.
4. Run `python manage.py migrate` and `python manage.py collectstatic --noinput`.
5. Configure the WSGI file to point to `config.wsgi.application` and map `/static/` to `/home/Renquiel22/renquiel-portfolio/staticfiles`.
6. Reload the web app.
