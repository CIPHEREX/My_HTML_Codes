
// MILAN'S KITCHEN - WEBSITE SCRIPT

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

document.querySelectorAll("#navMenu a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});

// FOOTER YEAR
document.getElementById("year").textContent =
  new Date().getFullYear();

// WHATSAPP SETTINGS
// Confirm the restaurant's official number before publishing.
const WHATSAPP_NUMBER = "2349064315454";

function openWhatsApp(message) {
  const url =
    "https://wa.me/" + WHATSAPP_NUMBER +
    "?text=" + encodeURIComponent(message);

  window.open(url, "_blank", "noopener,noreferrer");
}

// MAIN ORDER BUTTON
document.getElementById("orderButton").addEventListener("click", event => {
  event.preventDefault();

  openWhatsApp(
    "Hello Milan's Kitchen! I would like to make an enquiry about your menu and place an order."
  );
});

// FLOATING WHATSAPP BUTTON
document.getElementById("floatingWhatsapp").addEventListener("click", event => {
  event.preventDefault();

  openWhatsApp(
    "Hello Milan's Kitchen! I would like to make an enquiry."
  );
});

// INDIVIDUAL FOOD ORDER BUTTONS
document.querySelectorAll(".food-order").forEach(button => {
  button.addEventListener("click", event => {
    event.preventDefault();

    const dish = button.dataset.dish;

    openWhatsApp(
      "Hello Milan's Kitchen! I am interested in ordering " +
      dish +
      ". Please let me know the availability and price."
    );
  });
});

// SIMPLE SCROLL REVEAL
const revealElements = document.querySelectorAll(
  ".food-card, .story-content, .section-title, .intro-content"
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
  });
}
