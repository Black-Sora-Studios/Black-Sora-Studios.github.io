/* ==========================================
   BLACK SORA STUDIOS
   MAIN.JS - VERSION 7.1

   Funktionen:
   - Silver Moon / Blood Moon
   - Theme speichern
   - Intro-Logo wechseln
   - Kirschblüten erzeugen
   - Trailer- und Download-Dialog
   - Tastatursteuerung
   - Bildfehler erkennen

   Die Introanimation wird separat
   durch js/intro.js gesteuert.
   ========================================== */

"use strict";

/* ==========================================
   KONFIGURATION
   ========================================== */

const BLACK_SORA_CONFIG = {

    logos: {
        black:
            "assets/logos/Black%20Sora%20Studios_LOGO_v4_4t.png",

        silver:
            "assets/logos/Black%20Sora%20Studios_LOGO_v4_3t.png"
    },

    themeStorageKey: "blackSoraMoonTheme",

    petalCount: 30
};

/* ==========================================
   HAUPTFUNKTION
   ========================================== */

function initializeBlackSoraStudios() {

    console.log(
        "[Black Sora Studios] main.js loaded successfully."
    );

    initializeMoonTheme();
    initializeCherryBlossoms();
    initializeGameModal();
    initializeImageErrorHandling();

}

/* ==========================================
   1. MOON THEME
   ========================================== */

function initializeMoonTheme() {

    const moonToggle =
        document.getElementById("moonToggle");

    const introLogo =
        document.getElementById("introLogo");

    if (!moonToggle) {
        console.warn("Moon toggle not found.");
        return;
    }

    function applyMoonTheme(bloodMoon) {

        // Theme-Klasse wechseln
        document.body.classList.toggle(
            "blood-moon",
            bloodMoon
        );

        // Regler synchronisieren
        moonToggle.checked = bloodMoon;

        // Intro-Logo wechseln
        if (introLogo) {

            const selectedLogo = bloodMoon
                ? BLACK_SORA_CONFIG.logos.silver
                : BLACK_SORA_CONFIG.logos.black;

            if (
                introLogo.getAttribute("src") !== selectedLogo
            ) {
                introLogo.src = selectedLogo;
            }
        }

        // Auswahl speichern
        try {
            localStorage.setItem(
                BLACK_SORA_CONFIG.themeStorageKey,
                bloodMoon ? "blood" : "silver"
            );
        } catch (error) {
            console.warn(
                "Theme could not be saved.",
                error
            );
        }
    }

    // Gespeichertes Theme laden
    let savedTheme = "silver";

    try {
        savedTheme =
            localStorage.getItem(
                BLACK_SORA_CONFIG.themeStorageKey
            ) || "silver";
    } catch (error) {
        console.warn("Local storage unavailable.");
    }

    applyMoonTheme(savedTheme === "blood");

    // Regler aktivieren
    moonToggle.addEventListener(
        "change",
        function () {
            applyMoonTheme(this.checked);
        }
    );
}

/* ==========================================
   2. KIRSCHBLÜTEN
   ========================================== */

function initializeCherryBlossoms() {

    const container =
        document.getElementById("petal-container");

    if (!container) {
        console.warn("Petal container not found.");
        return;
    }

    // Doppelte Initialisierung verhindern
    if (container.dataset.initialized === "true") {
        return;
    }

    // Barrierefreiheit berücksichtigen
    const reducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

    if (reducedMotion) {
        console.info(
            "Cherry blossoms disabled: reduced motion."
        );
        return;
    }

    container.dataset.initialized = "true";

    const fragment =
        document.createDocumentFragment();

    for (
        let i = 0;
        i < BLACK_SORA_CONFIG.petalCount;
        i++
    ) {

        const petal =
            document.createElement("span");

        petal.className = "petal";

        // Zufällige Position
        const left = Math.random() * 100;

        // Unterschiedliche Geschwindigkeiten
        const duration =
            10 + Math.random() * 14;

        // Blüten sofort über den Bildschirm verteilen
        const delay =
            -Math.random() * 24;

        // Unterschiedliche Grössen
        const size =
            6 + Math.random() * 12;

        petal.style.left = left + "%";

        petal.style.width = size + "px";

        petal.style.height =
            size * 1.4 + "px";

        petal.style.animationDuration =
            duration + "s";

        petal.style.animationDelay =
            delay + "s";

        fragment.appendChild(petal);
    }

    container.appendChild(fragment);

    console.log(
        "[Black Sora Studios] 30 cherry blossoms created."
    );
}

/* ==========================================
   3. GAME MODAL
   ========================================== */

function initializeGameModal() {

    const modal =
        document.getElementById("gameModal");

    const title =
        document.getElementById("modalTitle");

    const description =
        document.getElementById("modalDescription");

    const closeButton =
        document.getElementById("closeModal");

    const okayButton =
        document.getElementById("modalOkay");

    const trailerButton =
        document.getElementById("trailerButton");

    const downloadButton =
        document.getElementById("downloadButton");

    // Nur initialisieren, wenn alle Elemente existieren
    if (
        !modal ||
        !title ||
        !description ||
        !closeButton ||
        !okayButton
    ) {
        console.warn("Game modal elements not found.");
        return;
    }

    if (modal.dataset.initialized === "true") {
        return;
    }

    modal.dataset.initialized = "true";

    let previousFocus = null;

    /* Dialog öffnen */

    function openModal(modalTitle, modalDescription) {

        previousFocus = document.activeElement;

        title.textContent = modalTitle;
        description.textContent = modalDescription;

        modal.hidden = false;

        document.body.classList.add("modal-open");

        closeButton.focus();
    }

    /* Dialog schliessen */

    function closeModal() {

        modal.hidden = true;

        document.body.classList.remove("modal-open");

        if (
            previousFocus &&
            typeof previousFocus.focus === "function"
        ) {
            previousFocus.focus();
        }
    }

    /* Trailer */

    if (trailerButton) {

        trailerButton.addEventListener(
            "click",
            function () {

                openModal(
                    "TRAILER COMING SOON",
                    "The official Life of Dawit: Origins trailer is currently being prepared. Stay tuned!"
                );
            }
        );
    }

    /* Download */

    if (downloadButton) {

        downloadButton.addEventListener(
            "click",
            function () {

                openModal(
                    "DOWNLOAD COMING SOON",
                    "Life of Dawit: Origins is currently in development. The Windows download will be available here after release."
                );
            }
        );
    }

    /* Schliessen-Buttons */

    closeButton.addEventListener(
        "click",
        closeModal
    );

    okayButton.addEventListener(
        "click",
        closeModal
    );

    /* Ausserhalb klicken */

    modal.addEventListener(
        "click",
        function (event) {

            if (event.target === modal) {
                closeModal();
            }
        }
    );

    /* Tastatursteuerung */

    document.addEventListener(
        "keydown",
        function (event) {

            if (modal.hidden) {
                return;
            }

            if (event.key === "Escape") {

                closeModal();
                return;
            }

            if (event.key === "Tab") {

                const first = closeButton;
                const last = okayButton;

                if (
                    event.shiftKey &&
                    document.activeElement === first
                ) {
                    event.preventDefault();
                    last.focus();
                } else if (
                    !event.shiftKey &&
                    document.activeElement === last
                ) {
                    event.preventDefault();
                    first.focus();
                }
            }
        }
    );
}

/* ==========================================
   4. BILDFEHLER ERKENNEN
   ========================================== */

function initializeImageErrorHandling() {

    const images =
        document.querySelectorAll(
            ".intro-logo, .hero-logo, .moon-image"
        );

    images.forEach((image) => {

        image.addEventListener(
            "error",
            function () {

                console.warn(
                    "Image could not be loaded:",
                    this.src
                );
            }
        );

        // Bereits fehlgeschlagene Bilder erkennen
        if (
            image.complete &&
            image.naturalWidth === 0
        ) {
            console.warn(
                "Image unavailable:",
                image.src
            );
        }
    });
}

/* ==========================================
   INITIALISIERUNG
   ========================================== */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeBlackSoraStudios,
        { once: true }
    );

} else {

    initializeBlackSoraStudios();
}
