
const mobileMenu = document.querySelector(".mobile-menu");

const mobileLinks = document.querySelectorAll(".mobile-links a");

mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
        mobileMenu.removeAttribute("open");
    });
});
