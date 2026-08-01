console.log("BuildMyFuturePC iniciado correctamente 🚀");

// ==========================================
// LECTOR DE DIPLOMAS
// ==========================================

const diplomaModal = document.getElementById("diplomaModal");
const diplomaModalImage = document.getElementById("diplomaModalImage");
const diplomaModalClose = document.getElementById("diplomaModalClose");
const diplomaModalPrev = document.getElementById("diplomaModalPrev");
const diplomaModalNext = document.getElementById("diplomaModalNext");
const diplomaModalCounter = document.getElementById("diplomaModalCounter");

const academies = document.querySelectorAll(".academy");

let currentAcademy = 0;
let currentDiploma = 0;

function getAcademyCards() {
    return academies[currentAcademy].querySelectorAll(".diploma-card");
}

function showDiploma(index) {

    const cards = getAcademyCards();
    const card = cards[index];
    const image = card.querySelector("img");

    diplomaModalImage.src = image.src;
    diplomaModalImage.alt = image.alt;

    diplomaModalCounter.textContent =
        `${index + 1} / ${cards.length}`;

    currentDiploma = index;

    diplomaModal.classList.add("active");
}

academies.forEach((academy, academyIndex) => {

    const cards = academy.querySelectorAll(".diploma-card");

    cards.forEach((card, diplomaIndex) => {

        card.addEventListener("click", () => {

            currentAcademy = academyIndex;

            showDiploma(diplomaIndex);

        });

    });

});

diplomaModalClose.addEventListener("click", () => {
    diplomaModal.classList.remove("active");
});

diplomaModalPrev.addEventListener("click", () => {

    const cards = getAcademyCards();

    let previousIndex = currentDiploma - 1;

    if (previousIndex < 0) {
        previousIndex = cards.length - 1;
    }

    showDiploma(previousIndex);

});

diplomaModalNext.addEventListener("click", () => {

    const cards = getAcademyCards();

    let nextIndex = currentDiploma + 1;

    if (nextIndex >= cards.length) {
        nextIndex = 0;
    }

    showDiploma(nextIndex);

});("click", () => {

    let nextIndex = currentDiploma + 1;

    if (nextIndex >= diplomaCards.length) {
        nextIndex = 0;
    }

    showDiploma(nextIndex);
});

// ==========================================
// COPIAR NÚMERO DE NEQUI
// ==========================================

const copyNequi = document.getElementById("copyNequi");
const nequiNumber = document.getElementById("nequiNumber");

if (copyNequi && nequiNumber) {
    copyNequi.addEventListener("click", async () => {

        const number = nequiNumber.textContent.trim();

        try {
            await navigator.clipboard.writeText(number);

            copyNequi.textContent = "¡Número copiado!";

            setTimeout(() => {
                copyNequi.textContent = "Copiar número";
            }, 2000);

        } catch (error) {
            console.error("No se pudo copiar el número:", error);
        }

    });
}