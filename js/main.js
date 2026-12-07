/* =========================================================
   BLACK SORA STUDIOS
   MAIN JAVASCRIPT CONTROLLER
   VERSION 8.0

   Datei: js/main.js

   Funktionen:
   1. Silver Moon / Blood Moon
   2. Theme speichern und wiederherstellen
   3. Studio-Logo wechseln
   4. Kirschblüten erzeugen
   5. Life of Dawit Trailer
   6. Life of Dawit Download
   7. LOD Origins Trailer
   8. LOD Origins Download
   9. Dialogfenster und Tastatursteuerung
   10. Bildfehler erkennen

   Die Introanimation wird separat
   durch js/intro.js gesteuert.
   ========================================================= */

"use strict";


/* =========================================================
   1. CONFIGURATION
   ========================================================= */

const BLACK_SORA_CONFIG = {

    /* -----------------------------------------
       ORIGINAL STUDIO LOGOS
       ----------------------------------------- */

    logos: {

        black:
            "assets/logos/Black%20Sora%20Studios_LOGO_v4_4t.png",

        silver:
            "assets/logos/Black%20Sora%20Studios_LOGO_v4_3t.png"

    },

    /* -----------------------------------------
       MOON THEME
       ----------------------------------------- */

    theme: {

        storageKey:
            "blackSoraMoonTheme",

        defaultTheme:
            "silver"

    },

    /* -----------------------------------------
       CHERRY BLOSSOMS
       ----------------------------------------- */

    petals: {

        count: 30,

        minimumSize: 6,

        maximumSize: 18,

        minimumDuration: 10,

        maximumDuration: 24,

        maximumDelay: 24

    },

    /* -----------------------------------------
       GAME INFORMATION
       ----------------------------------------- */

    games: {

        lod: {

            name: "Life of Dawit",

            version: "1.0",

            status: "Completed"

        },

        origins: {

            name: "Life of Dawit: Origins",

            status: "In Development"

        }

    }

};


/* =========================================================
   2. MAIN INITIALIZATION
   ========================================================= */

function initializeBlackSoraStudios() {

    console.info(
        "[Black Sora Studios] Initializing V8..."
    );

    /*
     * Alle Website-Funktionen starten.
     *
     * Jede Funktion ist unabhängig.
     */

    initializeMoonTheme();

    initializeCherryBlossoms();

    initializeGameModal();

    initializeImageErrorHandling();

    console.info(
        "[Black Sora Studios] V8 initialized successfully."
    );

}


/* =========================================================
   3. MOON THEME CONTROLLER
   ========================================================= */

function initializeMoonTheme() {

    const moonToggle =
        document.getElementById("moonToggle");

    const introLogo =
        document.getElementById("introLogo");

    /*
     * Prüfen, ob der Theme-Regler vorhanden ist.
     */

    if (!moonToggle) {

        console.warn(
            "[Black Sora Studios] Moon toggle not found."
        );

        return;

    }

    /*
     * Doppelte Initialisierung verhindern.
     */

    if (
        moonToggle.dataset.initialized === "true"
    ) {

        return;

    }

    moonToggle.dataset.initialized = "true";


    /* =====================================================
       APPLY MOON THEME
       ===================================================== */

    function applyMoonTheme(bloodMoon) {

        /*
         * false = Silver Moon
         * true  = Blood Moon
         */

        document.body.classList.toggle(
            "blood-moon",
            bloodMoon
        );

        /*
         * Regler synchronisieren.
         */

        moonToggle.checked = bloodMoon;

        /*
         * Intro-Logo wechseln.
         *
         * Die beiden Hero-Logos werden
         * automatisch über CSS gewechselt.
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
         * Theme im Browser speichern.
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

    /*
     * Gespeicherte Auswahl anwenden.
     */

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
   4. CHERRY BLOSSOM GENERATOR
   ========================================================= */

function initializeCherryBlossoms() {

    const petalContainer =
        document.getElementById(
            "petal-container"
        );

    /*
     * Container prüfen.
     */

    if (!petalContainer) {

        console.warn(
            "[Black Sora Studios] Petal container not found."
        );

        return;

    }

    /*
     * Doppelte Kirschblüten verhindern.
     */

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
            "[Black Sora Studios] Cherry blossoms disabled because reduced motion is enabled."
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
       CREATE CHERRY BLOSSOMS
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

        /*
         * Neue Kirschblüte erstellen.
         */

        const petal =
            document.createElement("span");

        petal.className = "petal";

        /*
         * Zufällige horizontale Position.
         */

        const left =
            randomBetween(0, 100);

        /*
         * Unterschiedliche Fallgeschwindigkeiten.
         */

        const duration =
            randomBetween(
                settings.minimumDuration,
                settings.maximumDuration
            );

        /*
         * Negative Verzögerung sorgt dafür,
         * dass die Blüten bereits beim Laden
         * über den Bildschirm verteilt sind.
         */

        const delay =
            randomBetween(
                -settings.maximumDelay,
                0
            );

        /*
         * Unterschiedliche Grössen.
         */

        const size =
            randomBetween(
                settings.minimumSize,
                settings.maximumSize
            );

        /*
         * CSS-Eigenschaften setzen.
         */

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

        /*
         * Kirschblüte zum Fragment hinzufügen.
         */

        fragment.appendChild(petal);

    }

    /*
     * Alle Kirschblüten gemeinsam einfügen.
     */

    petalContainer.appendChild(fragment);

    console.info(
        "[Black Sora Studios] " +
        settings.count +
        " cherry blossoms created."
    );

}


/* =========================================================
   5. GAME MODAL CONTROLLER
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
       LIFE OF DAWIT BUTTONS
       ===================================================== */

    const lodTrailerButton =
        document.getElementById("lodTrailerButton");

    const lodDownloadButton =
        document.getElementById("lodDownloadButton");


    /* =====================================================
       LOD ORIGINS BUTTONS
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

    /*
     * Doppelte Initialisierung verhindern.
     */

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

        /*
         * Aktuell fokussiertes Element merken.
         */

        previousFocus =
            document.activeElement;

        /*
         * Dialoginhalt aktualisieren.
         */

        modalTitle.textContent =
            title;

        modalDescription.textContent =
            description;

        /*
         * Dialog anzeigen.
         */

        gameModal.hidden = false;

        /*
         * Hintergrund-Scrolling verhindern.
         */

        document.body.classList.add(
            "modal-open"
        );

        /*
         * Fokus in das Dialogfenster setzen.
         */

        closeModalButton.focus();

    }


    /* =====================================================
       CLOSE GAME MODAL
       ===================================================== */

    function closeGameModal() {

        /*
         * Dialog ausblenden.
         */

        gameModal.hidden = true;

        /*
         * Hintergrund-Scrolling wieder erlauben.
         */

        document.body.classList.remove(
            "modal-open"
        );

        /*
         * Fokus zum ursprünglichen Element
         * zurücksetzen.
         */

        if (
            previousFocus &&
            typeof previousFocus.focus === "function"
        ) {

            previousFocus.focus();

        }

    }


    /* =====================================================
       6. LIFE OF DAWIT - TRAILER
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
       7. LIFE OF DAWIT - DOWNLOAD
       ===================================================== */

    if (lodDownloadButton) {

        lodDownloadButton.addEventListener(
            "click",
            function () {

                openGameModal(

                    "LIFE OF DAWIT - DOWNLOAD",

                    "Life of Dawit 1.0 is completed. The public Windows download is being prepared."

                );

            }
        );

    }


    /* =====================================================
       8. LOD ORIGINS - TRAILER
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
       9. LOD ORIGINS - DOWNLOAD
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
       10. CLOSE BUTTONS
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
       11. CLICK OUTSIDE MODAL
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
       12. KEYBOARD CONTROLS
       ===================================================== */

    document.addEventListener(
        "keydown",
        function (event) {

            /*
             * Nur reagieren, wenn der Dialog
             * geöffnet ist.
             */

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

                /*
                 * Shift + Tab:
                 * Vom ersten zum letzten Element.
                 */

                if (
                    event.shiftKey &&
                    document.activeElement === first
                ) {

                    event.preventDefault();

                    last.focus();

                }

                /*
                 * Tab:
                 * Vom letzten zum ersten Element.
                 */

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
   13. IMAGE ERROR HANDLING
   ========================================================= */

function initializeImageErrorHandling() {

    /*
     * Relevante Bilder überwachen.
     */

    const images =
        document.querySelectorAll(
            ".intro-logo, .hero-logo, .moon-image"
        );

    images.forEach((image) => {

        /*
         * Doppelte Event-Listener verhindern.
         */

        if (
            image.dataset.errorHandler === "true"
        ) {

            return;

        }

        image.dataset.errorHandler = "true";

        /*
         * Fehler beim Laden erkennen.
         */

        image.addEventListener(
            "error",
            function () {

                console.warn(
                    "[Black Sora Studios] Image could not be loaded:",
                    this.src
                );

            }
        );

        /*
         * Bereits fehlgeschlagene Bilder erkennen.
         */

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
   14. DOM READY
   ========================================================= */

/*
 * Initialisierung funktioniert sowohl
 * mit defer als auch beim Laden
 * am Ende des Body.
 */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeBlackSoraStudios,
        { once: true }
    );

} else {

    initializeBlackSoraStudios();

}
