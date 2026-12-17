// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");

const nav = document.getElementById("nav");

menuBtn.addEventListener("click", function() {

    nav.classList.toggle("active");

    menuBtn.textContent =
        nav.classList.contains("active") ? "✕" : "☰";

});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll("#nav a").forEach(function(link) {

    link.addEventListener("click", function() {

        nav.classList.remove("active");

        menuBtn.textContent = "☰";

    });

});


// CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const tour =
        document.getElementById("tour").value;

    const message =
        document.getElementById("message").value.trim();

    if (!name || !email || !tour || !message) {

        alert("Please complete all fields.");

        return;

    }

    const whatsappNumber = "2348053739895";

    const enquiry =
        "Hello Jinuset Travel and Tours.%0A%0A" +
        "I would like to make an enquiry.%0A%0A" +
        "Name: " + encodeURIComponent(name) + "%0A" +
        "Email: " + encodeURIComponent(email) + "%0A" +
        "Service: " + encodeURIComponent(tour) + "%0A" +
        "Message: " + encodeURIComponent(message);

    const url =
        "https://wa.me/" + whatsappNumber +
        "?text=" + enquiry;

    window.open(url, "_blank");

});