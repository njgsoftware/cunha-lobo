
/* =========================================
   CUNHA & LOBO ADVOCACIA
   Main JavaScript
   NJG Software
========================================= */


/* =========================================
   1. AUTOMATIC COPYRIGHT YEAR
========================================= */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* =========================================
   2. HEADER SCROLL EFFECT
========================================= */

const siteHeader = document.getElementById("siteHeader");

if (siteHeader) {

    const updateHeader = () => {

        const isScrolled = window.scrollY > 30;

        siteHeader.classList.toggle(
            "is-scrolled",
            isScrolled
        );

    };

    // Initial state
    updateHeader();

    // Update when scrolling
    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

}


/* =========================================
   3. IMAGE LOADING ERROR HANDLING
========================================= */

const images = document.querySelectorAll("img");

images.forEach((image) => {

    const handleImageError = () => {

        image.classList.add("image-error");

    };

    image.addEventListener("error", handleImageError);

    // Handles images that failed before this script ran
    if (image.complete && image.naturalWidth === 0) {
        handleImageError();
    }

});


/* =========================================
   4. CONSOLE INFORMATION
========================================= */

console.info(
    "Cunha & Lobo Advocacia | Website initialized."
);
