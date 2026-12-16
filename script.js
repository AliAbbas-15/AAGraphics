
// AA Graphics - JavaScript File

// Display welcome message
document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to AA Graphics!");

    // Smooth navigation
    const navLinks = document.querySelectorAll("nav a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            console.log("Navigating to: " + link.textContent);
        });
    });

    // Project image click effect
    const projectImages = document.querySelectorAll("#my-projects img");

    projectImages.forEach(function (image) {
        image.style.cursor = "pointer";

        image.addEventListener("click", function () {
            window.open(image.src, "_blank");
        });
    });

    // Contact button message
    const contactLinks = document.querySelectorAll("#contact a");

    contactLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            console.log("Contact option selected: " + link.textContent);
        });
    });

    // Current year for footer (if footer exists)
    const footer = document.querySelector("footer");

    if (footer) {
        footer.innerHTML = "© " + new Date().getFullYear() +
            " AA Graphics. All Rights Reserved.";
    }

});
