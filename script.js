/* =========================
   THEME TOGGLE
========================= */

const themeToggle = document.getElementById("themeToggle");

const themeIcon = document.getElementById("themeIcon");

const savedTheme = localStorage.getItem("portfolio-theme");

const prefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
).matches;

const initialTheme = savedTheme || (prefersDark ? "dark" : "light");


function applyTheme(theme) {

    document.documentElement.setAttribute(
        "data-theme",
        theme
    );

    themeIcon.textContent =
        theme === "dark" ? "☀" : "☾";

    themeToggle.setAttribute(
        "aria-label",
        theme === "dark"
            ? "Switch to light mode"
            : "Switch to dark mode"
    );

}


applyTheme(initialTheme);


themeToggle.addEventListener("click", () => {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);

    localStorage.setItem(
        "portfolio-theme",
        newTheme
    );

});


/* =========================
   MOBILE NAVIGATION
========================= */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


/* CLOSE MENU WHEN LINK IS CLICKED */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


/* =========================
   SCROLL REVEAL
========================= */

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


const revealElements =
    document.querySelectorAll(".reveal");


if (reduceMotion) {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

} else {

    const observer = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.15
        }

    );


    revealElements.forEach(element => {

        observer.observe(element);

    });

}


/* =========================
   CURRENT YEAR
========================= */

const footerText = document.querySelector(".footer p");

if (footerText) {

    footerText.textContent =
        `© ${new Date().getFullYear()} Gulshan Shaik`;

}