/* ==============================================
   BLACK SORA STUDIOS
   CINEMATIC INTRO CONTROLLER

   Datei: js/intro.js
   Version: 1.0

   Funktionen:
   - Introanimation anzeigen
   - Intro automatisch nach 5 Sekunden schliessen
   - SKIP-INTRO-Button
   - Intro nur einmal pro Browser-Sitzung
   - Sanfter Fade-out
   - Unterstützung für reduzierte Animationen
   ============================================== */

"use strict";

/* ==============================================
   INITIALISIERUNG
   ============================================== */

function initializeIntro() {

    // HTML-Elemente abrufen
    const intro = document.getElementById("intro");

    const skipButton =
        document.getElementById("skipIntro");

    // Prüfen, ob das Intro existiert
    if (!intro) {
        console.warn(
            "[Black Sora Studios] Intro element not found."
        );
        return;
    }

    // Verhindert mehrfaches Initialisieren
    if (intro.dataset.initialized === "true") {
        return;
    }

    intro.dataset.initialized = "true";

    /* ==========================================
       KONFIGURATION
       ========================================== */

    // Intro-Dauer in Millisekunden
    const INTRO_DURATION = 5000;

    // Dauer der Fade-out-Animation
    const FADE_DURATION = 1300;

    // Session-Storage-Schlüssel
    const INTRO_STORAGE_KEY = "blackSoraIntroSeen";

    // Statusvariablen
    let introTimer = null;

    let fadeTimer = null;

    let closing = false;

    /* ==========================================
       REDUCED MOTION
       ========================================== */

    // Prüfen, ob der Besucher reduzierte
    // Animationen bevorzugt
    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    /* ==========================================
       SESSION STORAGE
       ========================================== */

    /*
     * Prüfen, ob das Intro während dieser
     * Browser-Sitzung bereits angezeigt wurde.
     */

    function hasSeenIntro() {

        try {

            return sessionStorage.getItem(
                INTRO_STORAGE_KEY
            ) === "true";

        } catch (error) {

            console.warn(
                "[Black Sora Studios] Session storage unavailable."
            );

            return false;

        }
    }

    /*
     * Speichern, dass das Intro angezeigt wurde.
     */

    function markIntroAsSeen() {

        try {

            sessionStorage.setItem(
                INTRO_STORAGE_KEY,
                "true"
            );

        } catch (error) {

            console.warn(
                "[Black Sora Studios] Could not save intro state."
            );

        }
    }

    /* ==========================================
       INTRO ENTFERNEN
       ========================================== */

    function removeIntro() {

        // Timer bereinigen
        clearTimeout(introTimer);

        clearTimeout(fadeTimer);

        // Intro aus dem DOM entfernen
        intro.remove();

    }

    /* ==========================================
       INTRO SCHLIESSEN
       ========================================== */

    function closeIntro() {

        // Mehrfaches Schliessen verhindern
        if (closing) {
            return;
        }

        closing = true;

        // Automatischen Timer stoppen
        clearTimeout(introTimer);

        // Status speichern
        markIntroAsSeen();

        /*
         * Bei reduzierten Animationen
         * sofort schliessen.
         */

        if (reducedMotion) {

            removeIntro();

            return;

        }

        /*
         * CSS-Klasse hinzufügen.
         *
         * Die Klasse .hidden befindet sich
         * bereits in css/style.css.
         */

        intro.classList.add("hidden");

        /*
         * Nach der Fade-out-Animation
         * wird das Intro entfernt.
         */

        fadeTimer = setTimeout(
            removeIntro,
            FADE_DURATION
        );

    }

    /* ==========================================
       INTRO STARTEN
       ========================================== */

    function startIntro() {

        /*
         * Falls das Intro bereits angezeigt
         * wurde, sofort entfernen.
         */

        if (hasSeenIntro()) {

            removeIntro();

            return;

        }

        /*
         * Bei reduzierten Animationen
         * Intro überspringen.
         */

        if (reducedMotion) {

            markIntroAsSeen();

            removeIntro();

            return;

        }

        /*
         * Intro nach fünf Sekunden
         * automatisch schliessen.
         */

        introTimer = setTimeout(
            closeIntro,
            INTRO_DURATION
        );

        /*
         * SKIP-INTRO-Button aktivieren.
         */

        if (skipButton) {

            skipButton.addEventListener(
                "click",
                closeIntro
            );

        } else {

            console.warn(
                "[Black Sora Studios] Skip intro button not found."
            );

        }

    }

    /* ==========================================
       INITIALISIERUNG ABSCHLIESSEN
       ========================================== */

    startIntro();

}

/* ==============================================
   DOM READY
   ============================================== */

/*
 * Funktioniert sowohl bei defer-Scripts
 * als auch beim Laden am Ende des Body.
 */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeIntro,
        { once: true }
    );

} else {

    initializeIntro();

}
