// Dynamic footer year
const yearElement = document.querySelector(".current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });
}

// EmailJS configuration
if (window.emailjs) {
    emailjs.init({
        publicKey: "UCidY-G7Y5MeHq3DO"
    });
}

// Contact form
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

if (contactForm) {
    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const submitButton = contactForm.querySelector('button[type="submit"]');

        if (!submitButton || !formStatus) {
            return;
        }

        formStatus.textContent = "";

        if (!window.emailjs) {
            formStatus.textContent =
                "The email service did not load. Please check your internet connection and try again.";
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        try {
            await emailjs.sendForm(
                "service_mp8uc8l",
                "template_9tr510l",
                contactForm
            );

            formStatus.textContent =
                "Your message has been sent successfully! Thank you.";

            contactForm.reset();
        } catch (error) {
            console.error("EmailJS error:", error);

            formStatus.textContent =
                "Sorry, your message could not be sent. Please try again.";
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Send Message ✉️";
        }
    });
}
