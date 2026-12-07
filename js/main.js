/* =========================================================
   BLACK SORA STUDIOS
   MAIN JAVASCRIPT CONTROLLER
   VERSION 8.1

   Datei: js/main.js

   Funktionen:
   1. Silver Moon / Blood Moon
   2. Theme speichern
   3. Studio-Logo wechseln
   4. Kirschblüten erzeugen
   5. LOD Trailer
   6. LOD Origins Trailer
   7. LOD Origins Download-Hinweis
   8. Dialogfenster und Tastatursteuerung
   9. Bildfehler erkennen

   LOD 1.0 Download:
   Direkter GitHub-Release-Link in index.html

   Intro:
   Wird separat durch js/intro.js gesteuert.
   ========================================================= */

"use strict";


/* =========================================================
   CONFIGURATION
   ========================================================= */

const BLACK_SORA_CONFIG = {

    logos: {

        black:
            "assets/logos/Black%20Sora%20Studios_LOGO_v4_4t.png",

        silver:
            "assets/logos/Black%20Sora%20Studios_LOGO_v4_3t.png"

    },

    theme: {

        storageKey:
            "blackSoraMoonTheme",

        defaultTheme:
            "silver"

    },

    petals: {

        count: 30,

        minimumSize: 6,

        maximumSize: 18,

        minimumDuration: 10,

        maximumDuration: 24,

        maximumDelay: 24

    },

    games: {

        lod: {

            name: "Life of Dawit",

            version: "1.0",

            status: "Released",

            releaseUrl:
                "https://github.com/Black-Sora-Studios/LOD/releases/tag/v1.0.0"

        },

        origins: {

            name: "Life of Dawit: Origins",

            status: "In Development"

        }

    }

};


/* =========================================================
   MAIN INITIALIZATION
   ========================================================= */

function initializeBlackSoraStudios() {

    console.info(
        "[Black Sora Studios] Initializing V8.1..."
    );

    initializeMoonTheme();

    initializeCherryBlossoms();

    initializeGameModal();

    initializeImageErrorHandling();

    console.info(
        "[Black Sora Studios] V8.1 initialized."
    );

}


/* =========================================================
   MOON THEME CONTROLLER
   ========================================================= */

function initializeMoonTheme() {

    const moonToggle =
        document.getElementById("moonToggle");

    const introLogo =
        document.getElementById("introLogo");

    if (!moonToggle) {

        console.warn(
            "[Black Sora Studios] Moon toggle not found."
        );

        return;

    }

    if (
        moonToggle.dataset.initialized === "true"
    ) {

        return;

    }

    moonToggle.dataset.initialized = "true";


    /* =====================================================
       APPLY THEME
       ===================================================== */

    function applyMoonTheme(bloodMoon) {

        document.body.classList.toggle(
            "blood-moon",
            bloodMoon
        );

        moonToggle.checked = bloodMoon;

        /*
         * Intro-Logo wechseln.
         *
         * Die Hero-Logos wechseln über CSS.
         */

        if (introLogo) {

            const selectedLogo = bloodMoon
                ? BLACK_SORA_CONFIG.logos.silver
                : BLACK_SORA_CONFIG.logos.black;

            if (
                introLogo.getAttribute("src")
                !== selectedLogo
            ) {

                introLogo.src = selectedLogo;

            }

        }

        /*
         * Auswahl speichern.
         */

        try {

            localStorage.setItem(
                BLACK_SORA_CONFIG.theme.storageKey,
                bloodMoon ? "blood" : "silver"
            );

        } catch (error) {

            console.warn(
                "[Black Sora Studios] Theme preference could not be saved.",
                error
            );

        }

    }


    /* =====================================================
       LOAD SAVED THEME
       ===================================================== */

    let savedTheme =
        BLACK_SORA_CONFIG.theme.defaultTheme;

    try {

        const storedTheme =
            localStorage.getItem(
                BLACK_SORA_CONFIG.theme.storageKey
            );

        if (
            storedTheme === "silver" ||
            storedTheme === "blood"
        ) {

            savedTheme = storedTheme;

        }

    } catch (error) {

        console.warn(
            "[Black Sora Studios] Local storage unavailable."
        );

    }

    applyMoonTheme(
        savedTheme === "blood"
    );


    /* =====================================================
       THEME SWITCH EVENT
       ===================================================== */

    moonToggle.addEventListener(
        "change",
        function () {

            applyMoonTheme(
                this.checked
            );

        }
    );

}


/* =========================================================
   CHERRY BLOSSOM GENERATOR
   ========================================================= */

function initializeCherryBlossoms() {

    const petalContainer =
        document.getElementById(
            "petal-container"
        );

    if (!petalContainer) {

        console.warn(
            "[Black Sora Studios] Petal container not found."
        );

        return;

    }

    if (
        petalContainer.dataset.initialized === "true"
    ) {

        return;

    }

    /*
     * Reduzierte Animationen berücksichtigen.
     */

    const reducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

    if (reducedMotion) {

        console.info(
            "[Black Sora Studios] Cherry blossoms disabled: reduced motion."
        );

        return;

    }

    petalContainer.dataset.initialized = "true";


    /* =====================================================
       RANDOM NUMBER HELPER
       ===================================================== */

    function randomBetween(minimum, maximum) {

        return minimum +
            Math.random() * (maximum - minimum);

    }


    /* =====================================================
       CREATE PETALS
       ===================================================== */

    const settings =
        BLACK_SORA_CONFIG.petals;

    const fragment =
        document.createDocumentFragment();

    for (
        let i = 0;
        i < settings.count;
        i++
    ) {

        const petal =
            document.createElement("span");

        petal.className = "petal";

        const left =
            randomBetween(0, 100);

        const duration =
            randomBetween(
                settings.minimumDuration,
                settings.maximumDuration
            );

        const delay =
            randomBetween(
                -settings.maximumDelay,
                0
            );

        const size =
            randomBetween(
                settings.minimumSize,
                settings.maximumSize
            );

        petal.style.left =
            left + "%";

        petal.style.width =
            size + "px";

        petal.style.height =
            size * 1.4 + "px";

        petal.style.animationDuration =
            duration + "s";

        petal.style.animationDelay =
            delay + "s";

        fragment.appendChild(petal);

    }

    petalContainer.appendChild(fragment);

    console.info(
        "[Black Sora Studios] " +
        settings.count +
        " cherry blossoms created."
    );

}


/* =========================================================
   GAME MODAL CONTROLLER
   ========================================================= */

function initializeGameModal() {

    /* =====================================================
       MODAL ELEMENTS
       ===================================================== */

    const gameModal =
        document.getElementById("gameModal");

    const modalTitle =
        document.getElementById("modalTitle");

    const modalDescription =
        document.getElementById("modalDescription");

    const closeModalButton =
        document.getElementById("closeModal");

    const modalOkay =
        document.getElementById("modalOkay");


    /* =====================================================
       LIFE OF DAWIT
       ===================================================== */

    const lodTrailerButton =
        document.getElementById("lodTrailerButton");

    /*
     * Kein lodDownloadButton mehr erforderlich.
     *
     * Der Download erfolgt direkt über den
     * GitHub-Link in index.html.
     */


    /* =====================================================
       LOD ORIGINS
       ===================================================== */

    const originsTrailerButton =
        document.getElementById("trailerButton");

    const originsDownloadButton =
        document.getElementById("downloadButton");


    /* =====================================================
       VALIDATION
       ===================================================== */

    if (
        !gameModal ||
        !modalTitle ||
        !modalDescription ||
        !closeModalButton ||
        !modalOkay
    ) {

        console.warn(
            "[Black Sora Studios] Game modal elements not found."
        );

        return;

    }

    if (
        gameModal.dataset.initialized === "true"
    ) {

        return;

    }

    gameModal.dataset.initialized = "true";


    /* =====================================================
       MODAL STATE
       ===================================================== */

    let previousFocus = null;


    /* =====================================================
       OPEN GAME MODAL
       ===================================================== */

    function openGameModal(title, description) {

        previousFocus =
            document.activeElement;

        modalTitle.textContent =
            title;

        modalDescription.textContent =
            description;

        gameModal.hidden = false;

        document.body.classList.add(
            "modal-open"
        );

        closeModalButton.focus();

    }


    /* =====================================================
       CLOSE GAME MODAL
       ===================================================== */

    function closeGameModal() {

        gameModal.hidden = true;

        document.body.classList.remove(
            "modal-open"
        );

        if (
            previousFocus &&
            typeof previousFocus.focus === "function"
        ) {

            previousFocus.focus();

        }

    }


    /* =====================================================
       LIFE OF DAWIT - TRAILER
       ===================================================== */

    if (lodTrailerButton) {

        lodTrailerButton.addEventListener(
            "click",
            function () {

                openGameModal(

                    "LIFE OF DAWIT - TRAILER",

                    "The official Life of Dawit trailer is coming soon."

                );

            }
        );

    }


    /* =====================================================
       LOD ORIGINS - TRAILER
       ===================================================== */

    if (originsTrailerButton) {

        originsTrailerButton.addEventListener(
            "click",
            function () {

                openGameModal(

                    "LOD ORIGINS - TRAILER",

                    "The official Life of Dawit: Origins trailer is currently being prepared. Stay tuned!"

                );

            }
        );

    }


    /* =====================================================
       LOD ORIGINS - DOWNLOAD
       ===================================================== */

    if (originsDownloadButton) {

        originsDownloadButton.addEventListener(
            "click",
            function () {

                openGameModal(

                    "LOD ORIGINS - DOWNLOAD",

                    "Life of Dawit: Origins is currently in development. The Windows download will be available after release."

                );

            }
        );

    }


    /* =====================================================
       CLOSE BUTTONS
       ===================================================== */

    closeModalButton.addEventListener(
        "click",
        closeGameModal
    );

    modalOkay.addEventListener(
        "click",
        closeGameModal
    );


    /* =====================================================
       CLICK OUTSIDE MODAL
       ===================================================== */

    gameModal.addEventListener(
        "click",
        function (event) {

            if (
                event.target === gameModal
            ) {

                closeGameModal();

            }

        }
    );


    /* =====================================================
       KEYBOARD CONTROLS
       ===================================================== */

    document.addEventListener(
        "keydown",
        function (event) {

            if (gameModal.hidden) {
                return;
            }

            /*
             * Escape schliesst den Dialog.
             */

            if (event.key === "Escape") {

                closeGameModal();

                return;

            }

            /*
             * Fokus innerhalb des Dialogs halten.
             */

            if (event.key === "Tab") {

                const first =
                    closeModalButton;

                const last =
                    modalOkay;

                if (
                    event.shiftKey &&
                    document.activeElement === first
                ) {

                    event.preventDefault();

                    last.focus();

                }

                else if (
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


/* =========================================================
   IMAGE ERROR HANDLING
   ========================================================= */

function initializeImageErrorHandling() {

    const images =
        document.querySelectorAll(
            ".intro-logo, .hero-logo, .moon-image"
        );

    images.forEach((image) => {

        if (
            image.dataset.errorHandler === "true"
        ) {

            return;

        }

        image.dataset.errorHandler = "true";

        image.addEventListener(
            "error",
            function () {

                console.warn(
                    "[Black Sora Studios] Image could not be loaded:",
                    this.src
                );

            }
        );

        if (
            image.complete &&
            image.naturalWidth === 0
        ) {

            console.warn(
                "[Black Sora Studios] Image unavailable:",
                image.src
            );

        }

    });

}


/* =========================================================
   DOM READY
   ========================================================= */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeBlackSoraStudios,
        { once: true }
    );

} else {

    initializeBlackSoraStudios();

}
