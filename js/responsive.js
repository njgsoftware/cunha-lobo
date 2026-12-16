
/* =========================================
   CUNHA & LOBO ADVOCACIA
   Responsive JavaScript
   NJG Software
========================================= */


/* =========================================
   1. RESPONSIVE VIEWPORT INFORMATION
========================================= */

const responsiveViewport = window.matchMedia(
    "(max-width: 991px)"
);

function handleResponsiveViewport(event) {

    document.body.classList.toggle(
        "is-mobile",
        event.matches
    );

}

// Initial state
handleResponsiveViewport(responsiveViewport);

// Listen for viewport changes
if (responsiveViewport.addEventListener) {

    responsiveViewport.addEventListener(
        "change",
        handleResponsiveViewport
    );

} else {

    // Compatibility with older browsers
    responsiveViewport.addListener(
        handleResponsiveViewport
    );

}


/* =========================================
   2. MOBILE NAVIGATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const navigation = document.getElementById(
        "mainNavigation"
    );

    if (!navigation || typeof bootstrap === "undefined") {
        return;
    }

    const navigationLinks = document.querySelectorAll(
        "#mainNavigation .nav-link, #mainNavigation .btn-contact"
    );

    const navigationCollapse = bootstrap.Collapse.getOrCreateInstance(
        navigation,
        {
            toggle: false
        }
    );

    navigationLinks.forEach((link) => {

        link.addEventListener("click", () => {

            const isMobile = responsiveViewport.matches;

            const isMenuOpen = navigation.classList.contains("show");

            if (isMobile && isMenuOpen) {
                navigationCollapse.hide();
            }

        });

    });

});
