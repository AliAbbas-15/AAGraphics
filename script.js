
// AA Graphics - JavaScript File

document.addEventListener("DOMContentLoaded", function () {

    // Welcome Message
    console.log("Welcome to AA Graphics!");

    // Make the layout adapt to the device's viewport.
    let viewportMeta = document.querySelector('meta[name="viewport"]');
    if (!viewportMeta) {
        viewportMeta = document.createElement("meta");
        viewportMeta.name = "viewport";
        document.head.appendChild(viewportMeta);
    }
    viewportMeta.content = "width=device-width, initial-scale=1";

    const responsiveStyles = document.createElement("style");
    responsiveStyles.textContent = `
        *, *::before, *::after { box-sizing: border-box; }
        html, body { max-width: 100%; }
        body { overflow-x: hidden; }
        img, video, iframe { max-width: 100%; }
        @media (max-width: 768px) {
            nav { display: flex; flex-wrap: wrap; justify-content: center; }
            nav a { padding: 8px; }
            section, header, footer { max-width: 100%; }
        }
        @media (max-width: 480px) {
            .image-overlay button { font-size: 24px !important; }
            .image-overlay button[aria-label="Next image"],
            .image-overlay button[aria-label="Previous image"] {
                padding: 8px 12px !important;
            }
            .image-overlay button[aria-label="Close image"] {
                top: 10px !important;
                right: 10px !important;
                width: 42px !important;
                height: 42px !important;
                line-height: 32px !important;
            }
        }
    `;
    document.head.appendChild(responsiveStyles);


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

            function getFullImageSource(img) {
                const originalSource = img.dataset.full || img.dataset.fullSrc ||
                    img.dataset.fullsize || img.dataset.hires || img.dataset.highResolution ||
                    img.dataset.original || img.dataset.originalSrc;
                if (originalSource) return originalSource;

                // Use the largest source from a surrounding <picture> element.
                const picture = img.closest("picture");
                if (picture) {
                    const sources = picture.querySelectorAll("source[srcset]");
                    const pictureCandidates = [];
                    sources.forEach(function (source) {
                        (source.getAttribute("srcset") || "").split(",").forEach(function (item) {
                            const parts = item.trim().split(/\s+/);
                            if (!parts[0]) return;
                            const descriptor = parts[1] || "1x";
                            const amount = parseFloat(descriptor) || 1;
                            pictureCandidates.push({
                                source: parts[0],
                                size: descriptor.endsWith("w") ? amount : amount * 1000
                            });
                        });
                    });
                    if (pictureCandidates.length) {
                        pictureCandidates.sort(function (a, b) { return b.size - a.size; });
                        return pictureCandidates[0].source;
                    }
                }

                // A link around the thumbnail commonly points to the original image.
                const link = img.closest("a");
                if (link && link.href) {
                    const linkPath = link.href.toLowerCase();
                    if (/\.(jpe?g|png|webp|avif|gif)(\?|$)/.test(linkPath)) return link.href;
                }

                const candidates = (img.getAttribute("srcset") || "").split(",").map(function (item) {
                    const parts = item.trim().split(/\s+/);
                    const descriptor = parts[1] || "1x";
                    const amount = parseFloat(descriptor) || 1;
                    return { source: parts[0], size: descriptor.endsWith("w") ? amount : amount * 1000 };
                }).filter(function (item) {
                    return item.source;
                }).sort(function (a, b) {
                    return b.size - a.size;
                });

                return candidates.length ? candidates[0].source : (img.currentSrc || img.src);
            }

            fullImage.src = getFullImageSource(image);
            fullImage.loading = "eager";
            fullImage.decoding = "sync";
            fullImage.draggable = false;

            Object.assign(fullImage.style, {
                maxWidth: "95vw",
                maxHeight: "95vh",
                width: "auto",
                height: "auto",
                objectFit: "contain",
                imageRendering: "auto",
                imageRendering: "-webkit-optimize-contrast",
                border: "3px solid white",
                cursor: "default",
                backfaceVisibility: "hidden",
                willChange: "transform"
            });

            let currentIndex = Array.from(projectImages).indexOf(image);
            const nextButton = document.createElement("button");
            nextButton.type = "button";
            nextButton.textContent = ">";
            nextButton.setAttribute("aria-label", "Next image");
            Object.assign(nextButton.style, {
                position: "absolute",
                right: "20px",
                top: "50%",
                transform: "translateY(-50%)",
                padding: "10px 18px",
                border: "none",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.8)",
                color: "black",
                fontSize: "30px",
                cursor: "pointer"
            });

            const closeButton = document.createElement("button");
            closeButton.type = "button";
            closeButton.textContent = "×";
            closeButton.setAttribute("aria-label", "Close image");
            Object.assign(closeButton.style, {
                position: "absolute",
                top: "20px",
                right: "20px",
                width: "50px",
                height: "50px",
                border: "none",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.9)",
                color: "black",
                fontSize: "36px",
                lineHeight: "36px",
                cursor: "pointer",
                zIndex: "2"
            });

            closeButton.addEventListener("click", function (e) {
                e.stopPropagation();
                overlay.remove();
            });

            const previousButton = document.createElement("button");
            previousButton.type = "button";
            previousButton.textContent = "<";
            previousButton.setAttribute("aria-label", "Previous image");
            Object.assign(previousButton.style, {
                position: "absolute",
                left: "20px",
                top: "50%",
                transform: "translateY(-50%)",
                padding: "10px 18px",
                border: "none",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.8)",
                color: "black",
                fontSize: "30px",
                cursor: "pointer"
            });

            function updateNavigationButtons() {
                previousButton.disabled = currentIndex === 0;
                nextButton.disabled = currentIndex === projectImages.length - 1;
                previousButton.style.opacity = previousButton.disabled ? "0.5" : "1";
                nextButton.style.opacity = nextButton.disabled ? "0.5" : "1";
                previousButton.style.cursor = previousButton.disabled ? "not-allowed" : "pointer";
                nextButton.style.cursor = nextButton.disabled ? "not-allowed" : "pointer";
            }

            nextButton.addEventListener("click", function (e) {
                e.stopPropagation();
                if (currentIndex >= projectImages.length - 1) return;
                currentIndex++;
                fullImage.src = getFullImageSource(projectImages[currentIndex]);
                updateNavigationButtons();
            });

            previousButton.addEventListener("click", function (e) {
                e.stopPropagation();
                if (currentIndex <= 0) return;
                currentIndex--;
                fullImage.src = getFullImageSource(projectImages[currentIndex]);
                updateNavigationButtons();
            });

            overlay.appendChild(fullImage);
            overlay.appendChild(previousButton);
            overlay.appendChild(nextButton);
            overlay.appendChild(closeButton);

            // Zoom the project image with the mouse wheel or by double-clicking.
            // Prevent the page from zooming while the image overlay is open.
            let imageScale = 1;
            fullImage.style.transition = "transform 0.15s ease";

            overlay.style.touchAction = "none";

            function setImageZoom(newScale) {
                imageScale = Math.min(5, Math.max(1, newScale));
                resetImagePosition();
                fullImage.style.cursor = imageScale > 1 ? "grab" : "default";
            }

            overlay.addEventListener("wheel", function (e) {
                e.preventDefault();
                e.stopPropagation();

                const zoomAmount = e.deltaY < 0 ? 0.15 : -0.15;
                setImageZoom(imageScale + zoomAmount);
            }, { passive: false });

            fullImage.addEventListener("dblclick", function (e) {
                e.preventDefault();
                e.stopPropagation();
                setImageZoom(imageScale === 1 ? 2 : 1);
            });

            // Zoomed images can be dragged to view any hidden top, bottom, left or right part.
            let imageOffsetX = 0;
            let imageOffsetY = 0;
            let isDragging = false;
            let dragStartX = 0;
            let dragStartY = 0;

            function applyImageTransform() {
                if (imageScale === 1) {
                    fullImage.style.transform = "none";
                } else {
                    fullImage.style.transform = "translate(" + imageOffsetX + "px, " + imageOffsetY + "px) scale(" + imageScale + ")";
                }
            }

            function resetImagePosition() {
                imageOffsetX = 0;
                imageOffsetY = 0;
                applyImageTransform();
            }

            fullImage.addEventListener("pointerdown", function (e) {
                if (imageScale <= 1) return;
                isDragging = true;
                dragStartX = e.clientX - imageOffsetX;
                dragStartY = e.clientY - imageOffsetY;
                fullImage.style.cursor = "grabbing";
                fullImage.style.transition = "none";
                fullImage.setPointerCapture(e.pointerId);
                e.preventDefault();
                e.stopPropagation();
            });

            fullImage.addEventListener("pointermove", function (e) {
                if (!isDragging) return;

                imageOffsetX = e.clientX - dragStartX;
                imageOffsetY = e.clientY - dragStartY;

                const rect = fullImage.getBoundingClientRect();
                const maxOffsetX = (rect.width - fullImage.offsetWidth) / 2;
                const maxOffsetY = (rect.height - fullImage.offsetHeight) / 2;

                imageOffsetX = Math.min(maxOffsetX, Math.max(-maxOffsetX, imageOffsetX));
                imageOffsetY = Math.min(maxOffsetY, Math.max(-maxOffsetY, imageOffsetY));

                applyImageTransform();
                e.preventDefault();
            });

            function stopDragging(e) {
                if (!isDragging) return;
                isDragging = false;
                fullImage.style.cursor = imageScale > 1 ? "grab" : "default";
                fullImage.style.transition = "transform 0.15s ease";
                if (e.pointerId !== undefined && fullImage.hasPointerCapture(e.pointerId)) {
                    fullImage.releasePointerCapture(e.pointerId);
                }
            }

            fullImage.addEventListener("pointerup", stopDragging);
            fullImage.addEventListener("pointercancel", stopDragging);

            // Reset position and update cursor after zooming or changing the image.
            const originalWheelHandler = overlay.onwheel;
            overlay.addEventListener("wheel", function () {
                if (imageScale === 1) resetImagePosition();
                fullImage.style.cursor = imageScale > 1 ? "grab" : "default";
            });

            const originalNextHandler = nextButton.onclick;
            nextButton.addEventListener("click", resetImagePosition);
            previousButton.addEventListener("click", resetImagePosition);

            updateNavigationButtons();
            document.body.appendChild(overlay);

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
