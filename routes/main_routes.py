from flask import Blueprint, render_template, request, redirect, url_for, flash
from extensions import db
from models.message import Message


main = Blueprint("main", __name__)


@main.route("/")
def home():
    return render_template("home.html")


@main.route("/contact", methods=["GET", "POST"])
def contact():

    if request.method == "POST":

        name = request.form.get("name")
        email = request.form.get("email")
        message = request.form.get("message")

        new_message = Message(
            name=name,
            email=email,
            message=message
        )

        db.session.add(new_message)
        db.session.commit()

        flash("Your message has been sent successfully!")
        return redirect(url_for("main.home"))

    return render_template("contact.html")