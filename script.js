const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

// Mobile navigation
menuToggle.addEventListener("click", () => {

    const isOpen = navbar.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

});

// Close menu after clicking a link
document.querySelectorAll(".navbar a").forEach((link) => {

    link.addEventListener("click", () => {

        navbar.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});

// Automatically update copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Highlight navigation while scrolling
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let current = "home";

    sections.forEach((section) => {

        if (window.scrollY >= section.offsetTop - 150) {
            current = section.id;
        }

    });

    navLinks.forEach((link) => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === '#${current}'
        );

    });

});
