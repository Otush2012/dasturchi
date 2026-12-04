
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        document.getElementById("formMessage").textContent =
            "Rahmat! Xabaringiz qabul qilindi.";

        contactForm.reset();
    });
}
