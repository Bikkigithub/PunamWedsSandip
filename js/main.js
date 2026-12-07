/**
 * Indian Wedding Invitation - Main Application Orchestrator
 */

window.WeddingApp = window.WeddingApp || {};

(function (App) {
  "use strict";

  function initializeUI() {
    if (typeof App.enableExtensionAgnosticImageLoading === "function") {
      App.enableExtensionAgnosticImageLoading();
    }
    if (typeof App.renderAllDynamicData === "function") {
      App.renderAllDynamicData();
    }
    if (typeof App.renderCoupleProfiles === "function") {
      App.renderCoupleProfiles();
    }
    if (typeof App.renderCelebrationsTimeline === "function") {
      App.renderCelebrationsTimeline();
    }
    if (typeof App.setupCountdown === "function") {
      App.setupCountdown();
    }
    if (typeof App.setupPlacesSection === "function") {
      App.setupPlacesSection();
    }
    if (typeof App.setupFallingPetals === "function") {
      App.setupFallingPetals();
    }
    if (typeof App.setupConfetti === "function") {
      App.setupConfetti();
    }
    if (typeof App.setupBackgroundMusic === "function") {
      App.setupBackgroundMusic();
    }
    if (typeof App.setupNavigation === "function") {
      App.setupNavigation();
    }
    setupCoverPage();
    setupScrollAnimations();
  }

  function setupCoverPage() {
    const coverEl = document.getElementById("invitation-cover");
    const openBtn = document.getElementById("open-invitation-btn");
    if (!coverEl || !openBtn || coverEl.dataset.initialized === "true") return;
    coverEl.dataset.initialized = "true";

    document.documentElement.classList.add("cover-locked");
    document.body.classList.add("cover-locked");

    let hasOpened = false;
    function openCover() {
      if (hasOpened) return;
      hasOpened = true;

      coverEl.classList.add("is-opening");
      document.documentElement.classList.remove("cover-locked");
      document.body.classList.remove("cover-locked");

      if (typeof App.launchCelebration === "function") {
        App.launchCelebration();
      }
      if (typeof App.startBackgroundMusic === "function") {
        App.startBackgroundMusic();
      }

      const prefersReduced =
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      window.setTimeout(
        () => {
          coverEl.hidden = true;
          coverEl.setAttribute("aria-hidden", "true");
        },
        prefersReduced ? 220 : 950,
      );
    }

    openBtn.addEventListener("click", openCover);
  }

  function setupScrollAnimations() {
    const targets = document.querySelectorAll(
      ".section-header, .countdown-card, .profile-card, .couple-feature-card, .timeline-item, .venue-map-card, .rsvp-card",
    );
    if (!targets.length) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    // Apply subtle stagger for grouped cards
    document.querySelectorAll(".profile-card").forEach((el, idx) => {
      el.style.transitionDelay = `${idx * 120}ms`;
    });
    document.querySelectorAll(".timeline-item").forEach((el, idx) => {
      el.style.transitionDelay = `${Math.min(idx * 90, 270)}ms`;
    });

    targets.forEach((el) => el.classList.add("reveal-on-scroll"));

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );

    targets.forEach((el) => observer.observe(el));
  }

  async function start() {
    setupCoverPage();
    if (typeof App.setupBackgroundMusic === "function") {
      App.setupBackgroundMusic();
    }
    // Ensure URL shows /index.html if served at root /
    if (window.location.protocol.startsWith('http') && window.location.pathname.endsWith('/')) {
      const target = window.location.pathname + 'index.html' + window.location.search + window.location.hash;
      window.history.replaceState(null, '', target);
    }

    if (typeof App.loadData === "function") {
      await App.loadData();
    }
    initializeUI();
  }

  App.initializeUI = initializeUI;
  App.start = start;

  // Kickstart on DOM ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})(window.WeddingApp);
