
// AA Graphics - JavaScript File

document.addEventListener("DOMContentLoaded", function () {

    // Welcome Message
    console.log("Welcome to AA Graphics!");


    // Smooth Navigation
    const navLinks = document.querySelectorAll("nav a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            console.log("Navigating to: " + link.textContent);
        });
    });


    // One Click Full Screen Project Images
    const projectImages = document.querySelectorAll("#my-projects img");

    projectImages.forEach(function (image) {

        image.style.cursor = "pointer";

        image.addEventListener("click", function () {

            // Prevent multiple overlays
            if (document.querySelector(".image-overlay")) return;

            const overlay = document.createElement("div");
            overlay.className = "image-overlay";

            Object.assign(overlay.style, {
                position: "fixed",
                top: "0",
                left: "0",
                width: "100%",
                height: "100%",
                background: "rgba(0,0,0,0.95)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: "999999",
                cursor: "zoom-out"
            });

            const fullImage = document.createElement("img");

            fullImage.src = image.src;

            Object.assign(fullImage.style, {
                maxWidth: "95vw",
                maxHeight: "95vh",
                width: "auto",
                height: "auto",
                objectFit: "contain",
                border: "3px solid white",
                cursor: "default"
            });

            overlay.appendChild(fullImage);
            document.body.appendChild(overlay);

            // Close on click
            overlay.addEventListener("click", function () {
                overlay.remove();
            });

            // Close on Escape
            function closeImage(e) {
                if (e.key === "Escape") {
                    overlay.remove();
                    document.removeEventListener("keydown", closeImage);
                }
            }

            document.addEventListener("keydown", closeImage);

        });

    });


    // Contact Button Message
    const contactLinks = document.querySelectorAll("#contact a");

    contactLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            console.log("Contact option selected: " + link.textContent);
        });
    });


    // Current Year for Footer
    const footer = document.querySelector("footer");

    if (footer) {
        footer.innerHTML = "© " + new Date().getFullYear() +
            " AA Graphics. All Rights Reserved.";
    }

});
