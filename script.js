// STPCMS Basic Working Script

document.addEventListener("DOMContentLoaded", function () {

    // LOGIN SYSTEM (DEMO)
    const loginForms = document.querySelectorAll("form");

    loginForms.forEach(form => {
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("Login Successful (Demo Mode)");
            showDashboard();
        });
    });

    function showDashboard() {
        const dashboard = document.querySelector(".dashboard");
        if (dashboard) {
            dashboard.style.display = "block";
        }
    }

    // NAVIGATION MENU
    const links = document.querySelectorAll("a");

    links.forEach(link => {
        link.addEventListener("click", function (e) {
            if (this.getAttribute("href") === "#") {
                e.preventDefault();
            }
        });
    });

    // DARK MODE
    const darkToggle = document.querySelector("#darkModeToggle");

    if (darkToggle) {
        darkToggle.addEventListener("click", function () {
            document.body.classList.toggle("dark-mode");
        });
    }

});