# Satya Harsha - Personal Portfolio

A personal portfolio website built with Flask to showcase my projects, technical skills, certifications, experience, education, and achievements.

## 🚀 Live Portfolio

Coming soon.

## 📌 About the Project

This project is a responsive personal portfolio website developed using Flask, HTML, CSS, JavaScript, and Bootstrap.

The website provides a central place to showcase my technical background and projects while also providing a contact form through which visitors can send messages.

## ✨ Features

- Responsive portfolio website
- Navigation between portfolio sections
- About Me section
- Technical Skills section
- Projects showcase
- Certifications section
- Experience section
- Education section
- Achievements section
- Contact form
- Flash messages for successful form submission
- SQLite database for storing contact messages
- Bootstrap-based responsive design
- Mobile-friendly navigation

## 🛠️ Technologies Used

### Backend
- Python
- Flask
- Flask-SQLAlchemy
- SQLAlchemy
- SQLite

### Frontend
- HTML5
- CSS3
- JavaScript
- Bootstrap 5

### Other Tools
- Git
- GitHub
- Python Virtual Environment

## 📂 Project Structure

```text
personal-portfolio/
│
├── app.py
├── config.py
├── extensions.py
├── requirements.txt
├── .gitignore
│
├── models/
│   ├── __init__.py
│   └── message.py
│
├── routes/
│   ├── __init__.py
│   ├── main_routes.py
│   └── contact_routes.py
│
├── static/
│   ├── css/
│   │   └── style.css
│   │
│   └── js/
│       └── script.js
│
├── templates/
│   ├── b.html
│   ├── home.html
│   └── contact.html
│
└── README.md



## Contact form data

The contact form is backed by SQLite through Flask-SQLAlchemy. Submitted messages are stored in the application's message model, while Flask flash messages provide feedback after form submission.

When developing or deploying the portfolio:

- Keep the database configuration in the application configuration rather than hard-coding environment-specific paths in route handlers.
- Do not commit local database files or secrets.
- Test both successful form submission and invalid or incomplete submissions.
- Verify that the contact page remains usable on narrow mobile screens.
