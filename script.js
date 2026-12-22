/* =====================================
   THEME TOGGLE
===================================== */

const themeToggle = document.getElementById("themeToggle");

const themeIcon = document.getElementById("themeIcon");


// Apply saved theme

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {

    document.documentElement.setAttribute("data-theme", "dark");

    themeIcon.textContent = "☀";

    themeToggle.setAttribute("aria-label", "Switch to light mode");

} else {

    document.documentElement.removeAttribute("data-theme");

    themeIcon.textContent = "◐";

    themeToggle.setAttribute("aria-label", "Switch to dark mode");

}


// Toggle theme

themeToggle.addEventListener("click", () => {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    if (currentTheme === "dark") {

        document.documentElement.removeAttribute("data-theme");

        localStorage.setItem("portfolio-theme", "light");

        themeIcon.textContent = "◐";

        themeToggle.setAttribute("aria-label", "Switch to dark mode");

    } else {

        document.documentElement.setAttribute("data-theme", "dark");

        localStorage.setItem("portfolio-theme", "dark");

        themeIcon.textContent = "☀";

        themeToggle.setAttribute("aria-label", "Switch to light mode");

    }

});


/* =====================================
   MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

const navigationItems = document.querySelectorAll(".nav-links a");


// Open and close mobile navigation

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


// Close navigation after clicking a link

navigationItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation menu");

    });

});


// Close menu when clicking outside

document.addEventListener("click", (event) => {

    const clickedInsideNavigation =
        navLinks.contains(event.target) ||
        menuToggle.contains(event.target);

    if (!clickedInsideNavigation) {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation menu");

    }

});


/* =====================================
   SCROLL REVEAL ANIMATION
===================================== */

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


if (!prefersReducedMotion) {

    const revealElements = document.querySelectorAll(
        ".section-label, .about-content, .skills-layout, " +
        ".projects-intro, .project-row, .contact-content, " +
        ".social-links"
    );


    revealElements.forEach(element => {

        element.classList.add("reveal");

    });


    const revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {

            threshold: 0.12

        }

    );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

}


/* =====================================
   CURRENT YEAR
===================================== */

const footerText = document.querySelector(".footer p");

footerText.textContent =
    `© ${new Date().getFullYear()} R NANDITHA`;