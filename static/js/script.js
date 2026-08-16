document.addEventListener("DOMContentLoaded", function () {

    // Close mobile navbar after clicking a navigation link
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            const navbar = document.querySelector(".navbar-collapse");

            if (navbar.classList.contains("show")) {
                navbar.classList.remove("show");
            }

        });

    });


    // Display the current year in the footer
    const yearElement = document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});