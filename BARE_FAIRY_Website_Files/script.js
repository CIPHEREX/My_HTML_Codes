/* BARE FAIRY interactions
   IMPORTANT: Change this number to BARE FAIRY's WhatsApp number.
   Use country code only: Nigeria example 2348012345678 (no +, spaces, or dashes). */
const WHATSAPP_NUMBER = "2348012345678"; // Replace with the real business number.
const WHATSAPP_GREETING = "Hello BARE FAIRY! I'd love to enquire about booking my glam.";

document.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("loader");
  window.setTimeout(() => loader.classList.add("hide"), 900);
  window.setTimeout(() => loader.remove(), 1700);

  document.getElementById("year").textContent = new Date().getFullYear();

  // Mobile navigation
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));

  // Smooth scroll for same-page links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      }
    });
  });

  // Reveal elements as they enter the viewport
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add("in-view"));
  }

  // Back-to-top button
  const backTop = document.getElementById("backTop");
  window.addEventListener("scroll", () => {
    backTop.classList.toggle("visible", window.scrollY > 500);
  }, { passive: true });
  backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Gentle sparkle particles; fewer on small screens to keep it light.
  const sparkleLayer = document.getElementById("sparkleLayer");
  const sparkleSymbols = ["✧", "✦", "·", "✧"];
  const sparkleCount = window.innerWidth < 700 ? 9 : 18;
  for (let i = 0; i < sparkleCount; i++) {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";
    sparkle.textContent = sparkleSymbols[Math.floor(Math.random() * sparkleSymbols.length)];
    sparkle.style.left = Math.random() * 100 + "%";
    sparkle.style.top = (35 + Math.random() * 65) + "%";
    sparkle.style.fontSize = (8 + Math.random() * 12) + "px";
    sparkle.style.animationDuration = (5 + Math.random() * 8) + "s";
    sparkle.style.animationDelay = (Math.random() * 8) + "s";
    sparkleLayer.appendChild(sparkle);
  }

  // Subtle cursor glow on desktop only
  const cursorGlow = document.getElementById("cursorGlow");
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.addEventListener("mousemove", event => {
      cursorGlow.style.left = event.clientX + "px";
      cursorGlow.style.top = event.clientY + "px";
      cursorGlow.style.opacity = "1";
    });
  }

  // Portfolio category filters
  const filterButtons = document.querySelectorAll(".filter");
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  filterButtons.forEach(button => button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const category = button.dataset.filter;
    galleryItems.forEach(item => {
      const shouldShow = category === "all" || item.dataset.category === category;
      item.classList.toggle("filtered-out", !shouldShow);
    });
  }));

  // Gallery lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  let currentGalleryItems = galleryItems;
  let currentImageIndex = 0;
  function visibleGalleryItems() {
    return galleryItems.filter(item => !item.classList.contains("filtered-out"));
  }
  function openLightbox(item) {
    currentGalleryItems = visibleGalleryItems();
    currentImageIndex = currentGalleryItems.indexOf(item);
    showLightboxImage();
    lightbox.classList.add("open");
    document.body.classList.add("no-scroll");
    document.getElementById("lightboxClose").focus();
  }
  function showLightboxImage() {
    const item = currentGalleryItems[currentImageIndex];
    if (!item) return;
    const img = item.querySelector("img");
    lightboxImage.src = item.dataset.full || img.src;
    lightboxImage.alt = img.alt;
    lightboxCaption.textContent = item.querySelector("span").textContent.replace("↗", "").trim();
  }
  function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.classList.remove("no-scroll");
  }
  galleryItems.forEach(item => item.addEventListener("click", () => openLightbox(item)));
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev").addEventListener("click", () => {
    currentImageIndex = (currentImageIndex - 1 + currentGalleryItems.length) % currentGalleryItems.length;
    showLightboxImage();
  });
  document.getElementById("lightboxNext").addEventListener("click", () => {
    currentImageIndex = (currentImageIndex + 1) % currentGalleryItems.length;
    showLightboxImage();
  });
  lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowRight") document.getElementById("lightboxNext").click();
    if (event.key === "ArrowLeft") document.getElementById("lightboxPrev").click();
  });

  // Preselect a service when a service card booking link is used
  document.querySelectorAll("[data-service]").forEach(link => {
    link.addEventListener("click", () => {
      document.getElementById("service").value = link.dataset.service;
    });
  });

  // WhatsApp links use the configured number above.
  function whatsappUrl(message) {
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  }
  document.querySelectorAll(".whatsapp-link").forEach(link => {
    link.href = whatsappUrl(WHATSAPP_GREETING);
    link.target = "_blank";
    link.rel = "noopener";
    link.addEventListener("click", event => {
      if (WHATSAPP_NUMBER === "2348012345678") {
        // The sample number is intentionally a reminder; users can still see the WhatsApp draft link.
        event.preventDefault();
        alert("Please update WHATSAPP_NUMBER in script.js to BARE FAIRY's real WhatsApp number before using this button.");
      }
    });
  });

  // Booking form validation and WhatsApp message preparation
  const form = document.getElementById("bookingForm");
  const dateInput = document.getElementById("eventDate");
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
  dateInput.min = localToday;
  const formMessage = document.getElementById("formMessage");
  form.addEventListener("submit", event => {
    event.preventDefault();
    formMessage.textContent = "";
    if (!form.reportValidity()) return;
    const name = document.getElementById("clientName").value.trim();
    const phone = document.getElementById("clientPhone").value.trim();
    const service = document.getElementById("service").value;
    const date = dateInput.value;
    const details = document.getElementById("eventDetails").value.trim();
    if (name.length < 2) {
      formMessage.textContent = "Please enter your name so we know who is enquiring.";
      document.getElementById("clientName").focus();
      return;
    }
    if (phone.replace(/\D/g, "").length < 7) {
      formMessage.textContent = "Please enter a valid WhatsApp number.";
      document.getElementById("clientPhone").focus();
      return;
    }
    const message = [
      "Hello BARE FAIRY! I'd love to enquire about a booking.",
      "",
      "Name: " + name,
      "My WhatsApp number: " + phone,
      "Service: " + service,
      "Preferred date: " + date,
      "Event details: " + (details || "Not provided yet"),
      "",
      "Please let me know your availability and next steps. Thank you!"
    ].join("\n");
    if (WHATSAPP_NUMBER === "2348012345678") {
      formMessage.textContent = "Your details look ready. Update WHATSAPP_NUMBER in script.js to the real business number, then submit again to open WhatsApp.";
      return;
    }
    formMessage.textContent = "Opening WhatsApp with your enquiry. Review the message and press Send when you're ready.";
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  });

  // Friendly image fallback if a remote image fails to load.
  document.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", () => {
      img.style.display = "none";
      const parent = img.parentElement;
      if (parent) parent.classList.add("image-fallback");
    }, { once: true });
  });
});
