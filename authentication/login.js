
const loginForm = document.getElementById("loginForm");

const togglePassword = document.getElementById("togglePassword");

const password = document.getElementById("password");

const errorMessage = document.getElementById("errorMessage");


togglePassword.addEventListener("click", function() {

    if (password.type === "password") {

        password.type = "text";
        togglePassword.textContent = "Hide";

    } else {

        password.type = "password";
        togglePassword.textContent = "Show";

    }

});


loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();

    const passwordValue = password.value;

    const role = document.getElementById("role").value;

    if (email === "" || passwordValue === "" || role === "") {

        errorMessage.textContent = "Please complete all fields.";
        return;

    }

    if (passwordValue.length < 6) {

        errorMessage.textContent = "Password must contain at least 6 characters.";
        return;

    }

    const user = {
        email: email,
        role: role
    };

    // Demo-only role routing. This is not secure authentication.

    if (role === "Operations Manager") {

        window.location.href = "../dashboard/dashboard.html";

    } else if (role === "Supervisor") {

        window.location.href = "../team-dashboard/team-dashboard.html";

    } else {

        window.location.href = "../team-dashboard/team-dashboard.html";

    }

});
