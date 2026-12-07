/**
 * Indian Wedding Invitation - Ambient Background Music Controller
 * Auto-plays continuously at 50% volume across the site.
 */

window.WeddingApp = window.WeddingApp || {};

(function (App) {
  "use strict";

  const TARGET_VOLUME = 0.5;
  let fadeIntervalId = null;

  function fadeInVolume(audio) {
    if (fadeIntervalId) {
      clearInterval(fadeIntervalId);
      fadeIntervalId = null;
    }
    audio.volume = 0;
    fadeIntervalId = setInterval(() => {
      if (audio.paused) {
        clearInterval(fadeIntervalId);
        fadeIntervalId = null;
        return;
      }
      const next = Math.min(TARGET_VOLUME, audio.volume + 0.05);
      audio.volume = next;
      if (next >= TARGET_VOLUME) {
        clearInterval(fadeIntervalId);
        fadeIntervalId = null;
      }
    }, 50);
  }

  function startBackgroundMusic() {
    const audio = document.getElementById("bg-music");
    if (!audio) return;

    audio.loop = true;
    if (!audio.paused) {
      audio.volume = TARGET_VOLUME;
      return;
    }

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          fadeInVolume(audio);
        })
        .catch(() => {
          // Browser blocked unmuted autoplay before gesture; gesture listeners will start it
        });
    } else {
      fadeInVolume(audio);
    }
  }

  function setupBackgroundMusic() {
    const audio = document.getElementById("bg-music");
    if (!audio || audio.dataset.initialized === "true") return;
    audio.dataset.initialized = "true";

    audio.loop = true;
    audio.volume = TARGET_VOLUME;

    // Attempt immediate autoplay
    startBackgroundMusic();

    // Ensure playback begins on any first user gesture if autoplay was blocked
    function cleanupGestureListeners() {
      document.removeEventListener("pointerdown", onFirstGesture);
      document.removeEventListener("touchstart", onFirstGesture);
      document.removeEventListener("keydown", onFirstGesture);
    }

    function onFirstGesture() {
      if (audio.paused) {
        startBackgroundMusic();
      } else {
        cleanupGestureListeners();
      }
    }

    audio.addEventListener("playing", cleanupGestureListeners, { once: true });
    document.addEventListener("pointerdown", onFirstGesture, { passive: true });
    document.addEventListener("touchstart", onFirstGesture, { passive: true });
    document.addEventListener("keydown", onFirstGesture, { passive: true });
  }

  App.setupBackgroundMusic = setupBackgroundMusic;
  App.startBackgroundMusic = startBackgroundMusic;
})(window.WeddingApp);
