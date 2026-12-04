
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("message").textContent =
        "Thank you! Your message has been submitted.";

    contactForm.reset();
});
