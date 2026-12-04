const contactForm = document.getElementById("contact-form");
const contactStatus = document.getElementById("contact-status");


contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("contact-name").value.trim();
    const airport = document.getElementById("contact-airport").value.trim();

    contactStatus.textContent = "";

    const msg = document.createElement("div");
    msg.classList.add("success-banner");
    msg.textContent = "Thank you, " + name + "! Your operations inquiry for station " + airport + " has been received.";

    contactStatus.appendChild(msg);
    contactForm.reset();

});