/**
 * Indian Wedding Invitation - Venue Google Map Card
 */

window.WeddingApp = window.WeddingApp || {};

(function (App) {
  "use strict";

  function getPrimaryVenueLocation() {
    const locations =
      (App.state &&
        App.state.weddingData &&
        App.state.weddingData.locations) ||
      [];

    return (
      locations.find((l) =>
        (l.category || "").toLowerCase().includes("venue"),
      ) ||
      locations[0] ||
      null
    );
  }

  function initializeMap() {
    const titleEl = document.getElementById("venue-map-title");
    const addressEl = document.getElementById("venue-map-address");
    const directionsBtn = document.getElementById("venue-directions-btn");
    const iframeEl = document.getElementById("venue-map-iframe");

    if (!iframeEl && !titleEl) return;

    const venueLoc = getPrimaryVenueLocation();
    const centerInfo =
      typeof App.getCenterCoordinates === "function"
        ? App.getCenterCoordinates(App.state.selectedCenterKey)
        : null;

    const venueName =
      (venueLoc && venueLoc.name) ||
      (centerInfo && centerInfo.name) ||
      "Wedding Venue";
    const venueAddress = (venueLoc && venueLoc.address) || "";
    const lat =
      venueLoc && venueLoc.coordinates
        ? venueLoc.coordinates.latitude
        : centerInfo
          ? centerInfo.lat
          : null;
    const lng =
      venueLoc && venueLoc.coordinates
        ? venueLoc.coordinates.longitude
        : centerInfo
          ? centerInfo.lng
          : null;

    if (titleEl) {
      titleEl.textContent = venueName;
    }

    if (addressEl) {
      addressEl.textContent = venueAddress || venueName;
      addressEl.style.display = venueAddress || venueName ? "block" : "none";
    }

    const destinationQuery =
      venueAddress ||
      (lat != null && lng != null ? `${lat},${lng}` : venueName);

    if (directionsBtn) {
      directionsBtn.href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destinationQuery)}`;
    }

    if (iframeEl) {
      const embedQuery =
        venueAddress ||
        (venueName && lat != null && lng != null
          ? `${venueName}`
          : lat != null && lng != null
            ? `${lat},${lng}`
            : venueName);
      iframeEl.title = `Map of ${venueName}`;
      iframeEl.src = `https://maps.google.com/maps?q=${encodeURIComponent(embedQuery)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
    }
  }

  function switchCenter(centerKey) {
    App.state.selectedCenterKey = centerKey;
    initializeMap();
  }

  function updateMapMarkers() {
    // Embedded venue map renders the primary venue pin directly
  }

  function focusPlaceOnMap() {
    const mapCard = document.getElementById("venue-map-card");
    if (mapCard) {
      mapCard.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  App.initializeMap = initializeMap;
  App.switchCenter = switchCenter;
  App.updateMapMarkers = updateMapMarkers;
  App.focusPlaceOnMap = focusPlaceOnMap;
})(window.WeddingApp);
