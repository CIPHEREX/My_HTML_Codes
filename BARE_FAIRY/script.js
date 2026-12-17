/* ==========================================
   BARE FAIRY — WEBSITE INTERACTIONS
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // 1. LOADING SCREEN
    const loader = document.getElementById("loader");

    window.addEventListener("load", function () {
        setTimeout(function () {
            if (loader) {
                loader.classList.add("hide");
            }
        }, 700);
    });

    // Fallback: hide loader if the page has already loaded.
    if (document.readyState === "complete" && loader) {
        setTimeout(function () {
            loader.classList.add("hide");
        }, 700);
    }


    // 2. MOBILE NAVIGATION MENU
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

            menuToggle.textContent = isOpen ? "✕" : "☰";
        });

        // Close menu after selecting a navigation link.
        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation");
                menuToggle.textContent = "☰";
            });

        });

        // Close menu if the user clicks outside it.
        document.addEventListener("click", function (event) {

            if (
                navLinks.classList.contains("open") &&
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation");
                menuToggle.textContent = "☰";
            }

        });
    }


    // 3. GALLERY FILTERS
    const filterButtons = document.querySelectorAll(".filter-btn");
    const galleryItems = document.querySelectorAll(".gallery-item");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            // Highlight the selected filter.
            filterButtons.forEach(function (item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

            const selectedCategory = button.dataset.filter;

            galleryItems.forEach(function (item) {

                const itemCategory = item.dataset.category;

                if (
                    selectedCategory === "all" ||
                    selectedCategory === itemCategory
                ) {
                    item.classList.remove("is-hidden");
                } else {
                    item.classList.add("is-hidden");
                }

            });

        });

    });


    // 4. CLICK-TO-ENLARGE GALLERY IMAGES
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxClose = document.getElementById("lightboxClose");

    function openLightbox(image) {

        if (!lightbox || !lightboxImage) {
            return;
        }

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        if (lightboxClose) {
            lightboxClose.focus();
        }
    }

    function closeLightbox() {

        if (!lightbox || !lightboxImage) {
            return;
        }

        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        lightboxImage.src = "";
    }

    document.querySelectorAll(".view-image").forEach(function (button) {

        button.addEventListener("click", function () {

            const image = button
                .closest(".gallery-item")
                ?.querySelector("img");

            if (image) {
                openLightbox(image);
            }

        });

    });

    // Clicking the dark background closes the image.
    if (lightbox) {

        lightbox.addEventListener("click", function (event) {

            if (
                event.target === lightbox ||
                event.target === lightboxClose
            ) {
                closeLightbox();
            }

        });

    }

    if (lightboxClose) {
        lightboxClose.addEventListener("click", closeLightbox);
    }

    // Escape key closes the enlarged image.
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeLightbox();

            if (navLinks && menuToggle) {
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";
            }

        }

    });


    // 5. SCROLL REVEAL ANIMATIONS
    const revealElements = document.querySelectorAll(".reveal");

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if ("IntersectionObserver" in window && !prefersReducedMotion) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach(function (element) {
            revealObserver.observe(element);
        });

    } else {

        // Show everything if animations are unsupported or disabled.
        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });

    }


    // 6. WHATSAPP BOOKING FORM
    const bookingForm = document.getElementById("bookingForm");

    if (bookingForm) {

        const appointmentDate = document.getElementById("appointmentDate");

        // Prevent choosing a past appointment date.
        if (appointmentDate) {

            const today = new Date();

            const year = today.getFullYear();
            const month = String(today.getMonth() + 1).padStart(2, "0");
            const day = String(today.getDate()).padStart(2, "0");

            appointmentDate.min = `${year}-${month}-${day}`;
        }

        bookingForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const clientName = document
                .getElementById("clientName")
                .value.trim();

            const clientPhone = document
                .getElementById("clientPhone")
                .value.trim();

            const makeupService = document
                .getElementById("makeupService")
                .value;

            const clientDate = document
                .getElementById("appointmentDate")
                .value;

            const clientMessage = document
                .getElementById("clientMessage")
                .value.trim();

            // Check required fields.
            if (
                !clientName ||
                !clientPhone ||
                !makeupService ||
                !clientDate
            ) {
                alert("Please complete all required booking fields.");
                return;
            }

            // Format the appointment date.
            const formattedDate = new Date(
                clientDate + "T12:00:00"
            ).toLocaleDateString("en-NG", {
                day: "numeric",
                month: "long",
                year: "numeric"
            });

            // Create the booking message.
            const bookingMessage = [
                "Hello BARE FAIRY! 💄✨",
                "",
                "I would like to request a makeup appointment.",
                "",
                "👤 Name: " + clientName,
                "📱 Phone: " + clientPhone,
                "💄 Service: " + makeupService,
                "📅 Preferred Date: " + formattedDate,
                "📝 Additional Details: " + (clientMessage || "None"),
                "",
                "Please let me know your availability and pricing.",
                "",
                "Thank you!"
            ].join("\n");

            // Open WhatsApp with the prepared booking details.
            const whatsappURL =
                "https://wa.me/2348063959916?text=" +
                encodeURIComponent(bookingMessage);

            window.open(whatsappURL, "_blank", "noopener");

        });

    }


    // 7. AUTOMATIC COPYRIGHT YEAR
    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // 8. IMAGE ERROR HANDLING
    // If a photo filename is incorrect, mark the image for troubleshooting.
    document.querySelectorAll(".gallery-item img").forEach(function (image) {

        image.addEventListener("error", function () {
            image.classList.add("image-missing");
            console.warn("BARE FAIRY image not found:", image.src);
        });

    });


    // 9. VIDEO ERROR HANDLING
    const transformationVideo = document.querySelector(
        ".transformation-video"
    );

    if (transformationVideo) {

        transformationVideo.addEventListener("error", function () {
            console.warn(
                "BARE FAIRY transformation video could not be loaded. " +
                "Check videos/transformation.mp4."
            );
        });

    }

});
// BARE FAIRY CINEMATIC INTRO
(() => {
const intro = document.getElementById("cinematicIntro");
const video = document.getElementById("introVideo");
const enterButton = document.getElementById("enterWebsite");

if (!intro || !video || !enterButton) return;

let hasEntered = false;

function enterWebsite() {
    if (hasEntered) return;

    hasEntered = true;
    intro.classList.add("intro-hidden");
    video.pause();

    setTimeout(() => {
        intro.remove();
    }, 1100);
}

enterButton.addEventListener("click", enterWebsite);

video.addEventListener("ended", enterWebsite);

// Fallback in case the video does not finish.
setTimeout(enterWebsite, 20000);

})();