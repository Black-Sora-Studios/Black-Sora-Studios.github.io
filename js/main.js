/* =========================================================
   BLACK SORA STUDIOS
   MAIN JAVASCRIPT CONTROLLER
   VERSION 9.1

   Datei: js/main.js

   Funktionen:

   1. Silver Moon / Blood Moon
   2. Theme speichern
   3. Theme wiederherstellen
   4. Studio-Logo wechseln
   5. Kirschblüten erzeugen
   6. Bildfehler erkennen

   Beide Spiele werden direkt über
   GitHub Releases heruntergeladen.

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

    }

};


/* =========================================================
   2. MAIN INITIALIZATION
   ========================================================= */

function initializeBlackSoraStudios() {

    console.info(
        "[Black Sora Studios] Initializing V9.1..."
    );

    /*
     * Website-Funktionen initialisieren.
     */

    initializeMoonTheme();

    initializeCherryBlossoms();

    initializeImageErrorHandling();

    console.info(
        "[Black Sora Studios] V9.1 initialized."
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
     * Prüfen, ob der Theme-Regler existiert.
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
       APPLY THEME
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
         * Intro-Logo passend zum Theme wechseln.
         *
         * Die beiden Hero-Logos wechseln
         * weiterhin automatisch über CSS.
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
         * Auswahl im Browser speichern.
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
     * Gespeichertes Theme anwenden.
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
   5. IMAGE ERROR HANDLING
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
         * Fehler beim Laden protokollieren.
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
   6. DOM READY
   ========================================================= */

/*
 * Funktioniert sowohl mit defer als auch
 * beim Laden am Ende des Body.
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
