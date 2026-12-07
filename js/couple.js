/**
 * Indian Wedding Invitation - Couple Profiles & Dynamic Data Rendering
 * Populates all couple, family, date, and branding elements dynamically from Data.json
 */

window.WeddingApp = window.WeddingApp || {};

(function (App) {
  "use strict";

  function renderAllDynamicData() {
    const weddingData = App.state.weddingData || App.DEFAULT_DATA;
    const couple = App.getCoupleDetails
      ? App.getCoupleDetails(weddingData)
      : {
        groomFirst: "",
        brideFirst: "",
        groomFormal: "",
        brideFormal: "",
        monogram: "",
        coupleNames: "",
        groomRelation: "",
        brideRelation: "",
        groomParentsStr: "",
        brideParentsStr: "",
        groomFather: "",
        groomMother: "",
        brideFather: "",
        brideMother: "",
        dateBanner: "",
        dateShort: "",
        dateFull: "",
        timeDisplay: "",
        venueDisplay: "",
        ceremonyEvent: {},
      };

    // 1. Page Title & Meta Description
    if (couple.coupleNames) {
      document.title = `${couple.coupleNames} — Wedding Invitation & Celebrations`;
    }
    const metaDesc =
      document.getElementById("meta-description") ||
      document.querySelector('meta[name="description"]');
    if (metaDesc && couple.coupleNames) {
      metaDesc.setAttribute(
        "content",
        `Joyfully celebrating the wedding of ${couple.brideFormal} and ${couple.groomFormal} on ${couple.dateFull}. Explore celebrations, timeline, places directory, and venue map.`,
      );
    }

    // 2. Navigation & Cover Monogram / Brand
    const coverMonogram = document.getElementById("cover-monogram");
    if (coverMonogram) coverMonogram.textContent = couple.monogram;

    const coverCoupleNames = document.getElementById("cover-couple-names");
    if (coverCoupleNames) {
      coverCoupleNames.innerHTML = `${couple.brideFirst} <span class="ampersand">&amp;</span> ${couple.groomFirst}`;
    }

    const coverDateText = document.getElementById("cover-date-text");
    if (coverDateText) {
      coverDateText.textContent = couple.dateBanner;
    }

    const navMonogram = document.getElementById("nav-monogram");
    if (navMonogram) navMonogram.textContent = couple.monogram;

    const navBrandText = document.getElementById("nav-brand-text");
    if (navBrandText) {
      navBrandText.innerHTML = `${couple.brideFirst} <span>&amp;</span> ${couple.groomFirst}`;
    }

    const navMonogramLink = document.getElementById("nav-monogram-link");
    if (navMonogramLink) {
      navMonogramLink.setAttribute(
        "aria-label",
        `${couple.coupleNames} Wedding Invitation Home`,
      );
    }

    // 3. Hero Section
    const heroCoupleNames =
      document.getElementById("hero-couple-names") ||
      document.getElementById("invitation-heading");
    if (heroCoupleNames) {
      heroCoupleNames.innerHTML = `${couple.brideFirst} <span class="ampersand">&amp;</span> ${couple.groomFirst}`;
    }

    const heroFormalNames = document.getElementById("hero-formal-names");
    if (heroFormalNames) {
      heroFormalNames.textContent = `${couple.brideFormal} & ${couple.groomFormal}`;
    }

    const heroFamilyStatement = document.getElementById(
      "hero-family-statement",
    );
    if (heroFamilyStatement) {
      heroFamilyStatement.innerHTML = `
        ${couple.brideRelation} <strong>${couple.brideFather}</strong><br />
        and ${couple.groomRelation} <strong>${couple.groomFather}</strong>
      `;
    }

    const heroDateText = document.getElementById("hero-date-text");
    if (heroDateText) {
      heroDateText.textContent = couple.dateBanner;
    }

    const heroLandscapeImg = document.getElementById("hero-landscape-img");
    if (heroLandscapeImg) {
      heroLandscapeImg.alt = `Couple portrait of ${couple.brideFormal} and ${couple.groomFormal}`;
    }

    // 4. Countdown Target & Calendar Action
    const countdownTargetLabel = document.getElementById(
      "countdown-target-label",
    );
    if (countdownTargetLabel) {
      const cleanTime = (couple.timeDisplay || "")
        .replace(/\s*onwards\b/i, "")
        .trim();
      countdownTargetLabel.innerHTML = cleanTime
        ? `${couple.dateFull} &nbsp;•&nbsp; ${cleanTime}`
        : couple.dateFull;
    }

    const countdownCalLink = document.getElementById("countdown-calendar-link");
    if (countdownCalLink) {
      const calTitle = encodeURIComponent(
        `${couple.coupleNames} Wedding Ceremony`,
      );
      const calDetails = encodeURIComponent(
        `Wedding Ceremony of ${couple.brideFormal} and ${couple.groomFormal}\nVenue: ${couple.venueDisplay}\nTime: ${couple.timeDisplay}`,
      );
      const calLoc = encodeURIComponent(couple.venueDisplay);
      const evDate =
        couple.ceremonyEvent && couple.ceremonyEvent.date
          ? couple.ceremonyEvent.date.replace(/-/g, "")
          : "20270129";
      countdownCalLink.href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${calTitle}&dates=${evDate}T163000Z/${evDate}T203000Z&details=${calDetails}&location=${calLoc}`;
    }

    // 5. Couple Cards
    const groom = weddingData.groom || App.DEFAULT_DATA.groom || {};
    const bride = weddingData.bride || App.DEFAULT_DATA.bride || {};

    const groomNameEl = document.getElementById("groom-name");
    const groomRelationEl = document.getElementById("groom-relation");
    const groomParentsEl = document.getElementById("groom-parents");

    if (groomNameEl) groomNameEl.textContent = groom.name || couple.groomFormal;
    if (groomRelationEl)
      groomRelationEl.textContent = groom.relation || couple.groomRelation;
    if (groomParentsEl) groomParentsEl.textContent = couple.groomParentsStr;

    const brideNameEl = document.getElementById("bride-name");
    const brideRelationEl = document.getElementById("bride-relation");
    const brideParentsEl = document.getElementById("bride-parents");

    if (brideNameEl) brideNameEl.textContent = bride.name || couple.brideFormal;
    if (brideRelationEl)
      brideRelationEl.textContent = bride.relation || couple.brideRelation;
    if (brideParentsEl) brideParentsEl.textContent = couple.brideParentsStr;

    // Alt text for portraits
    const groomImg = document.getElementById("groom-portrait-img");
    if (groomImg) groomImg.alt = `Portrait of Groom ${couple.groomFormal}`;

    const brideImg = document.getElementById("bride-portrait-img");
    if (brideImg) brideImg.alt = `Portrait of Bride ${couple.brideFormal}`;

    const couplePortraitImg = document.getElementById("couple-portrait-img");
    if (couplePortraitImg) {
      couplePortraitImg.alt = `Intimate portrait of ${couple.brideFirst} and ${couple.groomFirst}`;
    }

    // 6. Footer Section
    const footerCoupleName = document.getElementById("footer-couple-name");
    if (footerCoupleName) {
      footerCoupleName.innerHTML = `${couple.brideFirst} &amp; ${couple.groomFirst}`;
    }

    const footerDate = document.getElementById("footer-date");
    if (footerDate) {
      footerDate.innerHTML = `${couple.dateShort} &nbsp;•&nbsp; Shubh Vivah`;
    }

    const footerBlessing = document.getElementById("footer-blessing");
    if (footerBlessing) {
      footerBlessing.textContent = `Made with love for ${couple.coupleNames}'s Wedding Celebrations`;
    }

    // 7. RSVP Section
    const rsvpDateText = document.getElementById("rsvp-date-text");
    if (rsvpDateText) {
      rsvpDateText.innerHTML = `${couple.dateFull} &nbsp;•&nbsp; Shubh Vivah`;
    }
  }

  function renderCoupleProfiles() {
    renderAllDynamicData();
  }

  App.renderAllDynamicData = renderAllDynamicData;
  App.renderCoupleProfiles = renderCoupleProfiles;
})(window.WeddingApp);
