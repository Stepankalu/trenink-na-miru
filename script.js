
/* =========================================
   1. MOBILNÍ NAVIGACE
========================================= */

const mobileMenu = document.querySelector(".mobile-menu");
const mobileLinks = document.querySelectorAll(".mobile-links a");

if (mobileMenu) {
    mobileLinks.forEach(link => {
        link.addEventListener("click", () => {
            mobileMenu.removeAttribute("open");
        });
    });
}


/* =========================================
   2. VÝBĚR TRÉNINKU VE FORMULÁŘI
========================================= */

const trainingSelect = document.querySelector("#trainingType");
const contactSection = document.querySelector("#kontakt");

function selectTraining(trainingType) {

    if (!trainingSelect) {
        return;
    }

    trainingSelect.value = trainingType;

    trainingSelect.dispatchEvent(
        new Event("change", { bubbles: true })
    );
}


/* =========================================
   3. PROPOJENÍ TLAČÍTEK TRÉNINKŮ
========================================= */

const trainingButtons = document.querySelectorAll(
    ".training-button[data-training], .training-extra-button[data-training]"
);

trainingButtons.forEach(button => {

    button.addEventListener("click", () => {

        const trainingType = button.dataset.training;

        selectTraining(trainingType);

    });

});


/* =========================================
   4. PROPOJENÍ POLOŽEK CENÍKU
========================================= */

const priceItems = document.querySelectorAll(
    ".price-item[data-training]"
);

priceItems.forEach(item => {

    item.setAttribute("role", "button");
    item.setAttribute("tabindex", "0");

    function choosePriceItem() {

        const trainingType = item.dataset.training;

        selectTraining(trainingType);

        if (contactSection) {
            contactSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    }

    item.addEventListener("click", choosePriceItem);

    item.addEventListener("keydown", event => {

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            choosePriceItem();
        }

    });

});
