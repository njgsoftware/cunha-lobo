
/* =========================================
   CUNHA & LOBO ADVOCACIA
   Animation Controller
   NJG Software
========================================= */


/* =========================================
   1. CONFIGURATION
========================================= */

const revealElements = document.querySelectorAll("[data-reveal]");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


/* =========================================
   2. ACCESSIBILITY CHECK
========================================= */

// Do not animate if the visitor prefers reduced motion.
if (prefersReducedMotion.matches) {

    revealElements.forEach((element) => {
        element.classList.add("is-visible");
    });

} else if ("IntersectionObserver" in window) {


    /* =========================================
       3. INTERSECTION OBSERVER
    ========================================= */

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    // Stop observing after the animation.
                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );


    /* =========================================
       4. INITIALIZE ANIMATIONS
    ========================================= */

    document.body.classList.add("reveal-enabled");

    revealElements.forEach((element) => {

        revealObserver.observe(element);

    });

} else {

    // Fallback for browsers without IntersectionObserver.
    revealElements.forEach((element) => {
        element.classList.add("is-visible");
    });

}


/* =========================================
   5. CONSOLE INFORMATION
========================================= */

console.info(
    "Cunha & Lobo Advocacia | Animations initialized."
);
