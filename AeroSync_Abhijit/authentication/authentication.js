const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const forgotForm = document.getElementById("forgot-form");
const messageBox = document.getElementById("auth-message");


function showAuthFeedback(text, isSuccess) {

    messageBox.textContent = "";

    const notice = document.createElement("div");
    notice.textContent = text;

    if (isSuccess) {
        notice.classList.add("msg-success");
    } else {
        notice.classList.add("msg-warning");
    }

    messageBox.appendChild(notice);

}


if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const role = document.getElementById("login-role").value;
        const email = document.getElementById("login-email").value.trim();
        const password = document.getElementById("login-password").value.trim();

        if (email === "" || password.length < 4) {
            showAuthFeedback("Please enter a valid work email and password (4+ characters).", false);
            return;
        }

        showAuthFeedback("Verified! Opening " + role.toUpperCase() + " dashboard...", true);

        setTimeout(function () {
            window.location.href = "../dashboard/dashboard.html?role=" + role;
        }, 700);

    });

}


if (signupForm) {

    signupForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const fullName = document.getElementById("signup-name").value.trim();
        const role = document.getElementById("signup-role").value;
        const password = document.getElementById("signup-password").value.trim();

        if (fullName === "" || password.length < 6) {
            showAuthFeedback("Enter your full name and a password with at least 6 characters.", false);
            return;
        }

        showAuthFeedback("Account ready for " + fullName + ". Redirecting to role dashboard...", true);

        setTimeout(function () {
            window.location.href = "../dashboard/dashboard.html?role=" + role;
        }, 800);

    });

}


if (forgotForm) {

    forgotForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("reset-email").value.trim();
        const badge = document.getElementById("reset-badge").value.trim();

        if (email === "" || badge === "") {
            showAuthFeedback("Both work email and airport badge ID are required.", false);
            return;
        }

        showAuthFeedback("Recovery instructions dispatched to " + email + " for badge " + badge + ".", true);

    });

}
