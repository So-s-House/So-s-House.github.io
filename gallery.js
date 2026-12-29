(function () {
  const UNIT_KEYS = ["unit1", "unit2", "unit3"];
  const UNIT_NOTES = {
    unit1: "noteUnit1",
    unit2: "noteUnit2",
    unit3: "noteUnit3",
  };
  const ROOM_KO_FALLBACK = {
    Hallway: "복도",
    Kitchen: "주방",
  };

  const galleryEl = document.getElementById("unit-gallery");
  const titleEl = document.getElementById("unit-gallery-title");
  const noteEl = document.getElementById("unit-gallery-note");
  const filtersEl = document.getElementById("unit-gallery-filters");
  const gridEl = document.getElementById("unit-gallery-grid");
  const chatEl = document.getElementById("unit-gallery-chat");
  const chatBtn = document.getElementById("unit-gallery-chat-btn");
  const closeBtn = galleryEl ? galleryEl.querySelector("[data-gallery-close]") : null;

  let manifest = { unit1: [], unit2: [], unit3: [] };
  let galleryOpen = false;
  let activeUnit = "unit1";
  let activeRoom = "all";
  let lastFocus = null;

  function ui() {
    return window.SoHouseUI || null;
  }

  function lang() {
    const host = ui();
    if (host && host.getLang) return host.getLang();
    return document.documentElement.lang === "ko" ? "ko" : "en";
  }

  function t(key) {
    const host = ui();
    if (host && host.t) return host.t(key);
    return key;
  }

  function photosFor(unit) {
    return manifest[unit] || [];
  }

  function photoSrc(photo) {
    return "assets/gallery/" + photo.path;
  }

  function roomLabel(room, photos) {
    if (lang() !== "ko") return room;
    if (ROOM_KO_FALLBACK[room]) return ROOM_KO_FALLBACK[room];
    const match = photos.find(function (photo) {
      return photo.room === room;
    });
    return match ? match.room_ko : room;
  }

  function captionFor(photo) {
    return lang() === "ko" ? photo.caption_ko : photo.caption_en;
  }

  function photoRoomLabel(photo) {
    return lang() === "ko" ? photo.room_ko : photo.room;
  }

  function moreLabel(unit) {
    return t("viewMorePhotos") + " (" + photosFor(unit).length + ")";
  }

  function roomsFor(unit) {
    const seen = [];
    photosFor(unit).forEach(function (photo) {
      if (seen.indexOf(photo.room) === -1) seen.push(photo.room);
    });
    return seen;
  }

  function filteredPhotos() {
    const photos = photosFor(activeUnit);
    if (activeRoom === "all") return photos;
    return photos.filter(function (photo) {
      return photo.room === activeRoom;
    });
  }

  function lightboxItems() {
    return filteredPhotos().map(function (photo) {
      const caption = captionFor(photo);
      return {
        src: photoSrc(photo),
        alt: t(activeUnit) + " · " + caption,
        room: photoRoomLabel(photo),
        caption: caption,
      };
    });
  }

  function updateMoreLabels() {
    UNIT_KEYS.forEach(function (unit) {
      const label = moreLabel(unit);
      document.querySelectorAll('[data-more-label="' + unit + '"]').forEach(function (node) {
        node.textContent = label;
      });
      document.querySelectorAll('[data-open-gallery="' + unit + '"]').forEach(function (btn) {
        btn.setAttribute("aria-label", t(unit) + " · " + label);
      });
    });
  }

  function renderFilters() {
    if (!filtersEl) return;
    const photos = photosFor(activeUnit);
    const rooms = roomsFor(activeUnit);
    filtersEl.setAttribute("aria-label", t("galleryRooms"));
    filtersEl.innerHTML = "";

    function addPill(room, label) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill" + (activeRoom === room ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", activeRoom === room ? "true" : "false");
      btn.setAttribute("data-room", room);
      btn.textContent = label;
      btn.addEventListener("click", function () {
        activeRoom = room;
        renderFilters();
        renderGrid();
        const host = ui();
        if (host && host.isLightboxOpen && host.isLightboxOpen() && host.refreshLightbox) {
          host.refreshLightbox(lightboxItems());
        }
      });
      filtersEl.appendChild(btn);
    }

    addPill("all", t("galleryAll"));
    rooms.forEach(function (room) {
      addPill(room, roomLabel(room, photos));
    });
  }

  function renderGrid() {
    if (!gridEl) return;
    const photos = filteredPhotos();
    gridEl.innerHTML = "";
    photos.forEach(function (photo, index) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "unit-gallery-thumb";
      btn.setAttribute("data-gallery-photo", String(index));
      const caption = captionFor(photo);
      btn.setAttribute("aria-label", photoRoomLabel(photo) + " · " + caption);

      const img = document.createElement("img");
      img.src = photoSrc(photo);
      img.alt = caption;
      img.width = photo.width;
      img.height = photo.height;
      img.loading = "lazy";
      img.decoding = "async";

      const badge = document.createElement("span");
      badge.className = "unit-gallery-thumb-room";
      badge.textContent = photoRoomLabel(photo);

      btn.appendChild(img);
      btn.appendChild(badge);
      btn.addEventListener("click", function () {
        const host = ui();
        if (host && host.openLightbox) host.openLightbox(index, lightboxItems(), true);
      });
      gridEl.appendChild(btn);
    });
  }

  function renderGallery() {
    if (!galleryEl) return;
    if (titleEl) titleEl.textContent = t(activeUnit);
    if (noteEl) noteEl.textContent = t(UNIT_NOTES[activeUnit]);
    renderFilters();
    renderGrid();
    updateMoreLabels();
    if (chatEl) chatEl.hidden = activeUnit === "unit3";
    if (chatBtn) chatBtn.setAttribute("data-open-channeltalk", activeUnit);
  }

  function openGallery(unit) {
    if (!galleryEl || UNIT_KEYS.indexOf(unit) === -1) return;
    activeUnit = unit;
    activeRoom = "all";
    galleryOpen = true;
    lastFocus = document.activeElement;
    renderGallery();
    galleryEl.hidden = false;
    document.body.classList.add("gallery-open");
    if (closeBtn) closeBtn.focus();
  }

  function closeGallery() {
    if (!galleryOpen) return;
    const host = ui();
    if (host && host.isLightboxOpen && host.isLightboxOpen() && host.closeLightbox) {
      host.closeLightbox();
    }
    galleryOpen = false;
    galleryEl.hidden = true;
    document.body.classList.remove("gallery-open");
    if (host && host.showClickShield) host.showClickShield();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.querySelectorAll("[data-open-gallery]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openGallery(btn.getAttribute("data-open-gallery"));
    });
  });

  if (galleryEl) {
    galleryEl.querySelectorAll("[data-gallery-close]").forEach(function (btn) {
      btn.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();
        closeGallery();
      });
    });
  }

  document.addEventListener("keydown", function (event) {
    const host = ui();
    if (host && host.isLightboxOpen && host.isLightboxOpen()) return;
    if (!galleryOpen) return;
    if (event.key === "Escape") closeGallery();
  });

  document.addEventListener("sohouse:lang", function () {
    updateMoreLabels();
    if (!galleryOpen) return;
    renderGallery();
    const host = ui();
    if (host && host.isLightboxOpen && host.isLightboxOpen() && host.refreshLightbox) {
      host.refreshLightbox(lightboxItems());
    }
  });

  fetch("assets/gallery/manifest.json")
    .then(function (response) {
      if (!response.ok) throw new Error("manifest");
      return response.json();
    })
    .then(function (data) {
      manifest = data || manifest;
      updateMoreLabels();
      if (galleryOpen) renderGallery();
    })
    .catch(function () {
      updateMoreLabels();
    });

  updateMoreLabels();
})();
