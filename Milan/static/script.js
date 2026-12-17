// MOBILE NAVIGATION

const toggle = document.getElementById("toggle");
const nav = document.getElementById("nav");

toggle.addEventListener("click", function () {

    nav.classList.toggle("open");

    if (nav.classList.contains("open")) {
        toggle.textContent = "✕";
    } else {
        toggle.textContent = "☰";
    }

});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll("#nav a").forEach(function(link) {

    link.addEventListener("click", function() {

        nav.classList.remove("open");
        toggle.textContent = "☰";

    });

});


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// CONTACT BUTTON

const contactBtn = document.getElementById("contactBtn");

contactBtn.addEventListener("click", function() {

    alert(
        "Welcome to Milan's Kitchen! " +
        "Their verified phone number and WhatsApp " +
        "details will be connected after confirmation."
    );

});