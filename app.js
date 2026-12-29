(function () {
  const STRINGS = {
    ko: {
      skip: "본문으로",
      availStrip:
        "1호점·2호점 2027년 1월 6일 입주 · 공과금 실사용량 별도 정산 · ARC 등록 지원 · 유학생 환영",
      heroChatCta: "채널톡으로 문의하기",
      heroAvailKicker: "2027년 1월 6일부터 입주 가능",
      heroWelcomeNote: "유학생 환영 · ARC 등록 지원",
      unit1Hero: "1인 · 삼각지역 도보 3분, 4·6호선",
      unit1Price: "공과금 실사용량 별도 정산 · 요금과 장기 숙박 옵션은 라이브 채팅으로 문의해 주세요",
      unit2Hero: "2인 이상 가능 · 옥탑 복층 · 효창공원앞역 도보 5분",
      unit2Price: "공과금 실사용량 별도 정산 · 요금과 장기 숙박 옵션은 라이브 채팅으로 문의해 주세요",
      unitDeposit: "보증금 100만 원 이하",
      galleryChatLead: "요금과 장기 숙박 옵션은 라이브 채팅으로 문의해 주세요",
      unit1ChatCta: "1호점 채널톡 문의",
      unit2ChatCta: "2호점 채널톡 문의",
      dockChatCta: "채널톡으로 문의하기",
      unitUnavailableShort: "입주 불가",
      unit3Avail: "현재 입주 불가",
      heroSub: "낯선 서울에서의 첫날, 어떤 일이 생겨도 괜찮아. 우리 같이 해보자.",
      spiritEyebrow: "우리가 시작된 마음",
      spiritTitle: "서울에 처음 닿는 날의 자리",
      spiritP1: "낯선 도시에서, 누군가의 조용한 친절이 얼마나 큰 힘이 되는지 기억합니다.",
      spiritP2: "서울에 막 도착한 날에도, 편견 없이 기대어 쉴 수 있는 자리가 되고 싶었습니다.",
      meaningSos: "따뜻한 호스트의 집",
      meaningSosCall: "낯선 도시에서 도움이 필요할 때 가장 먼저 떠올리는 곳",
      meaningSauce: "다양한 소스처럼 다양한 문화가 어우러지는 공간",
      placesEyebrow: "1월 6일 입주",
      placesTitle: "1월 6일 입주 가능한 두 집",
      placesLead: "삼각지 1호점과 효창공원 2호점. 지도 위의 점은 동네의 공기만 가리킵니다.",
      unit1: "1호점",
      unit2: "2호점",
      unit3: "3호점",
      noteUnit1: "삼각지 · 용산구 · 삼각지역 도보 3분, 4·6호선",
      noteUnit2: "효창공원 · 용산구 · 효창공원앞역 도보 5분",
      noteUnit3: "효창공원 · 용산구 · 효창공원앞역 도보 5~7분 · 현재 입주 불가",
      spacesEyebrow: "공간",
      viewerLoading: "공간을 불러오는 중",
      viewerMore: "3D 뷰어 크게 보기 ↗",
      galleryLabel: "사진",
      unitPhotosEyebrow: "공간마다, 방마다",
      unitPhotosTitle: "모든 방을 살펴보세요",
      unitPhotosLead: "호점을 열면 거실, 침실, 주방 등 집 안을 이어서 볼 수 있습니다.",
      unit1Avail: "2027년 1월 6일 입주 가능 · 1인 · 공과금 실사용량 별도 정산 · 요금과 장기 숙박 옵션은 라이브 채팅으로 문의해 주세요",
      unit2Avail: "2027년 1월 6일 입주 가능 · 2인 이상 가능 · 옥탑 복층 · 공과금 실사용량 별도 정산 · 요금과 장기 숙박 옵션은 라이브 채팅으로 문의해 주세요",
      unitChatCta: "채널톡으로 문의하기",
      unitQuoteCta: "바로 견적 받기",
      viewMorePhotos: "이미지 더보기",
      galleryAll: "전체",
      galleryRooms: "공간",
      capUnit11: "삼각지 햇살 드는 아늑한 방",
      capUnit21: "효창공원 햇살 거실",
      capUnit31: "효창공원 아늑한 방",
      capUnit13: "햇살이 길게 드는 베란다",
      capUnit12: "창가에 놓인 포근한 침대",
      capUnit22: "창가 소파와 침실",
      capUnit23: "옥상에서 보는 서울 하늘",
      capUnit32: "책상과 침대가 있는 방",
      lightboxClose: "닫기",
      lightboxPrev: "이전",
      lightboxNext: "다음",
      navContact: "채팅",
      contactEyebrow: "문의하기",
      contactTitle: "채널톡으로 물어보세요",
      contactLead: "방, 입주 일정, 서울에서의 첫날이 궁금하다면 채널톡으로 바로 이야기해 주세요.",
      contactChatCta: "채널톡으로 문의하기",
      contactUnit: "관심 있는 공간",
      contactUnitAny: "아직 미정",
      contactName: "이름",
      contactNamePh: "이름을 알려주세요",
      contactEmail: "이메일",
      contactEmailPh: "you@example.com",
      contactDates: "희망 기간 (선택)",
      contactDatesPh: "예: 2027년 3월 ~ 6월",
      contactMessage: "문의 내용",
      contactMessagePh: "머무실 일정이나 궁금한 점을 편하게 적어주세요.",
      contactSubmit: "메일로 문의 보내기 ↗",
      contactCopy: "이메일 복사",
      contactCopied: "복사됨",
      contactOpened: "메일 앱을 열고 있습니다. 열리지 않으면 이메일 주소를 복사해 보내주세요.",
      contactSubject: "[So's House 문의]",
      navPayment: "결제",
      paymentEyebrow: "결제",
      paymentTitle: "이용 가능한 결제 수단",
      paymentMethodsLabel: "결제 수단",
      paymentBankLabel: "계좌송금",
      paymentLead:
        "결제 수단: PayPal, Wise, Revolut, 한국 계좌송금. Wise, Revolut 또는 해외 은행 앱에서 원화로 보낼 수 있습니다. 결제 정보는 예약이 확정되면 라이브 채팅으로만 안내합니다.",
      paymentChatCta: "결제 방법, 라이브 채팅으로 문의",
      mapLabel: "용산 동네 지도",
      title: "So's House — We Got This.",
      description:
        "낯선 서울에서의 첫날, 어떤 일이 생겨도 괜찮아. 우리 같이 해보자. So's House — We Got This.",
    },
    en: {
      skip: "Skip to content",
      availStrip:
        "Unit 1 & Unit 2 open Jan 6, 2027 · Utilities billed separately (actual usage) · ARC registration support · International students welcome",
      heroChatCta: "Chat with us",
      heroAvailKicker: "Two rooms open January 6, 2027",
      heroWelcomeNote: "International students welcome · ARC registration support",
      unit1Hero: "1 person · 3 min walk to Samgakji Stn, Lines 4 & 6",
      unit1Price: "Utilities billed separately (actual usage) · Rates & long-stay options — ask us in live chat",
      unit2Hero: "2+ people welcome · Rooftop duplex · 5 min walk to Hyochang Park Stn",
      unit2Price: "Utilities billed separately (actual usage) · Rates & long-stay options — ask us in live chat",
      unitDeposit: "Deposit under ₩1M",
      galleryChatLead: "Rates & long-stay options — ask us in live chat",
      unit1ChatCta: "Chat about Unit 1",
      unit2ChatCta: "Chat about Unit 2",
      dockChatCta: "Chat with us",
      unitUnavailableShort: "Unavailable",
      unit3Avail: "Currently unavailable",
      heroSub: "Your first days in Seoul — whatever happens, we'll figure it out together.",
      spiritEyebrow: "The feeling we started from",
      spiritTitle: "A place for the day you first arrive",
      spiritP1: "We remember how much a stranger's quiet kindness meant in unfamiliar cities.",
      spiritP2: "We wanted to be that same steady, prejudice-free landing place in Seoul.",
      meaningSos: "A warm home to land in",
      meaningSosCall: "A steady hand when you need one",
      meaningSauce: "Like different sauces, a space where diverse cultures blend together",
      placesEyebrow: "Open for January 6",
      placesTitle: "Two homes opening January 6",
      placesLead: "Unit 1 in Samgakji and Unit 2 in Hyochang Park. The marks on the map point only to the feeling of each neighborhood.",
      unit1: "Unit 1",
      unit2: "Unit 2",
      unit3: "Unit 3",
      noteUnit1: "Samgakji · Yongsan-gu · 3-minute walk from Samgakji Station, Lines 4 & 6",
      noteUnit2: "Hyochang Park · Yongsan-gu · 5-minute walk from Hyochang Park Station",
      noteUnit3: "Hyochang Park · Yongsan-gu · 5–7 minute walk from Hyochang Park Station · Currently unavailable",
      spacesEyebrow: "Spaces",
      viewerLoading: "Opening the space",
      viewerMore: "Open the 3D viewer ↗",
      galleryLabel: "Photos",
      unitPhotosEyebrow: "Rooms, one space at a time",
      unitPhotosTitle: "See every room",
      unitPhotosLead: "Open a unit to browse living areas, bedrooms, kitchens, and the rest of the house.",
      unit1Avail: "Available Jan 6, 2027 · 1 person · Utilities billed separately (actual usage) · Rates & long-stay options — ask us in live chat",
      unit2Avail: "Available Jan 6, 2027 · 2+ people welcome · Rooftop duplex · Utilities billed separately (actual usage) · Rates & long-stay options — ask us in live chat",
      unitChatCta: "Chat with us",
      unitQuoteCta: "Get an instant quote",
      viewMorePhotos: "View More Photos",
      galleryAll: "All",
      galleryRooms: "Rooms",
      capUnit11: "Cozy sunlit room in Samgakji",
      capUnit21: "Sunlit living room in Hyochang",
      capUnit31: "Cozy room in Hyochang",
      capUnit13: "Sunlit veranda in Samgakji",
      capUnit12: "Soft bed beside the window",
      capUnit22: "Window seat and bedroom",
      capUnit23: "Rooftop view over Seoul",
      capUnit32: "Desk and bed in the quiet room",
      lightboxClose: "Close",
      lightboxPrev: "Previous",
      lightboxNext: "Next",
      navContact: "Chat",
      contactEyebrow: "Contact",
      contactTitle: "Chat with us",
      contactLead: "Questions about a room, dates, or settling into Seoul — start a live chat anytime.",
      contactChatCta: "Chat with us",
      contactUnit: "Space of interest",
      contactUnitAny: "Not sure yet",
      contactName: "Name",
      contactNamePh: "Your name",
      contactEmail: "Email",
      contactEmailPh: "you@example.com",
      contactDates: "Preferred dates (optional)",
      contactDatesPh: "e.g. March – June 2027",
      contactMessage: "Message",
      contactMessagePh: "Tell us a little about your stay or anything you'd like to ask.",
      contactSubmit: "Send via email ↗",
      contactCopy: "Copy email",
      contactCopied: "Copied",
      contactOpened: "Opening your mail app. If it didn't open, copy the email address to write directly.",
      contactSubject: "[So's House Inquiry]",
      navPayment: "Payment",
      paymentEyebrow: "Payment",
      paymentTitle: "Accepted payment methods",
      paymentMethodsLabel: "Payment methods",
      paymentBankLabel: "Bank transfer",
      paymentLead:
        "Accepted methods: PayPal, Wise, Revolut, and Korean bank transfer. Guests can send KRW from Wise, Revolut, or any international bank app. Payment details are shared privately in live chat once the booking is confirmed.",
      paymentChatCta: "Ask about payment in live chat",
      mapLabel: "Yongsan neighborhood map",
      title: "So's House — We Got This.",
      description:
        "Your first days in Seoul — whatever happens, we'll figure it out together.",
    },
  };

  const UNITS = {
    unit1: {
      lat: 37.533306,
      lng: 126.9704464,
      noteKey: "noteUnit1",
      zoom: 16,
    },
    unit2: {
      lat: 37.5359129,
      lng: 126.9642624,
      noteKey: "noteUnit2",
      zoom: 16,
    },
    unit3: {
      lat: 37.5368698,
      lng: 126.9581633,
      noteKey: "noteUnit3",
      zoom: 16,
    },
  };

  const state = {
    lang: "en",
    unit: "unit1",
    space: "unit1",
  };

  const mapEl = document.getElementById("map");
  const noteEl = document.getElementById("hood-note");
  const viewerCanvas = document.getElementById("space-viewer");
  const markers = {};
  let map;

  function t(key) {
    return STRINGS[state.lang][key];
  }

  function applyLanguage(lang) {
    state.lang = lang === "ko" ? "ko" : "en";
    document.documentElement.lang = state.lang;
    document.title = t("title");
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t("description"));

    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      const key = node.getAttribute("data-i18n");
      if (STRINGS[state.lang][key]) node.textContent = STRINGS[state.lang][key];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (node) {
      const key = node.getAttribute("data-i18n-aria");
      if (STRINGS[state.lang][key]) node.setAttribute("aria-label", STRINGS[state.lang][key]);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (node) {
      const key = node.getAttribute("data-i18n-placeholder");
      if (STRINGS[state.lang][key]) node.setAttribute("placeholder", STRINGS[state.lang][key]);
    });

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      const active = btn.getAttribute("data-lang") === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    if (mapEl) mapEl.setAttribute("aria-label", t("mapLabel"));
    updateUnitNote();
    updateMarkerLabels();
    updateGalleryLabels();
    if (viewerCanvas) viewerCanvas.setAttribute("aria-label", t(state.space));
    if (lightboxOpen) renderLightbox();
    document.dispatchEvent(new CustomEvent("sohouse:lang", { detail: { lang: state.lang } }));
  }

  function updateUnitNote() {
    noteEl.setAttribute("data-i18n", UNITS[state.unit].noteKey);
    noteEl.textContent = t(UNITS[state.unit].noteKey);
  }

  function updateMarkerLabels() {
    Object.keys(markers).forEach(function (key) {
      const el = markers[key].getElement();
      if (!el) return;
      const label = el.querySelector("em");
      if (label) label.textContent = t(key);
      markers[key].options.title = t(key);
    });
  }

  function unitBounds() {
    return L.latLngBounds(
      Object.keys(UNITS).map(function (key) {
        return [UNITS[key].lat, UNITS[key].lng];
      })
    );
  }

  function frameAllUnits() {
    if (!map) return;
    map.fitBounds(unitBounds(), {
      padding: [56, 64],
      maxZoom: 15,
      animate: false,
    });
  }

  function setUnit(unit, fly) {
    state.unit = unit;
    document.querySelectorAll("[data-unit]").forEach(function (btn) {
      const active = btn.getAttribute("data-unit") === unit;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    Object.keys(markers).forEach(function (key) {
      const el = markers[key].getElement();
      if (el) el.classList.toggle("is-active", key === unit);
    });
    updateUnitNote();
    if (fly && map) {
      map.flyTo([UNITS[unit].lat, UNITS[unit].lng], UNITS[unit].zoom, {
        duration: 0.8,
      });
    }
  }

  function setSpace(space) {
    state.space = space;
    document.querySelectorAll("[data-space]").forEach(function (btn) {
      const active = btn.getAttribute("data-space") === space;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    if (viewerCanvas) viewerCanvas.setAttribute("aria-label", t(space));
    if (window.SoHouseViewer) window.SoHouseViewer.show(space);
  }

  function makeIcon(key, active) {
    return L.divIcon({
      className: "ink-marker" + (active ? " is-active" : ""),
      html: "<span></span><em>" + t(key) + "</em>",
      iconSize: [56, 28],
      iconAnchor: [6, 6],
    });
  }

  function initMap() {
    if (!window.L || !mapEl) return;
    map = L.map(mapEl, {
      center: [37.5354, 126.9643],
      zoom: 14,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    if (L.maplibreGL) {
      L.maplibreGL({
        style: "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
      }).addTo(map);
    }

    Object.keys(UNITS).forEach(function (key) {
      const marker = L.marker([UNITS[key].lat, UNITS[key].lng], {
        icon: makeIcon(key, key === state.unit),
        keyboard: true,
        title: t(key),
      }).addTo(map);
      marker.on("click", function () {
        setUnit(key, true);
      });
      markers[key] = marker;
    });

    frameAllUnits();
    setTimeout(function () {
      map.invalidateSize();
      frameAllUnits();
    }, 80);
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  document.querySelectorAll("[data-unit]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setUnit(btn.getAttribute("data-unit"), true);
    });
  });

  document.querySelectorAll("[data-space]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setSpace(btn.getAttribute("data-space"));
    });
  });

  const PHOTOS = [
    { src: "assets/gallery/unit1-1.jpg", unit: "unit1", cap: "capUnit11" },
    { src: "assets/gallery/unit2-1.jpg", unit: "unit2", cap: "capUnit21" },
    { src: "assets/gallery/unit3-1.jpg", unit: "unit3", cap: "capUnit31" },
    { src: "assets/gallery/unit1-3.jpg", unit: "unit1", cap: "capUnit13" },
    { src: "assets/gallery/unit1-2.jpg", unit: "unit1", cap: "capUnit12" },
    { src: "assets/gallery/unit2-2.jpg", unit: "unit2", cap: "capUnit22" },
    { src: "assets/gallery/unit2-3.jpg", unit: "unit2", cap: "capUnit23" },
    { src: "assets/gallery/unit3-2.jpg", unit: "unit3", cap: "capUnit32" },
  ];

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxDialog = lightbox ? lightbox.querySelector(".lightbox-dialog") : null;
  const lightboxMeta = document.getElementById("lightbox-meta");
  const lightboxRoom = document.getElementById("lightbox-room");
  const lightboxCount = document.getElementById("lightbox-count");
  const lightboxCaption = document.getElementById("lightbox-caption");
  let lightboxIndex = 0;
  let lightboxOpen = false;
  let lastFocus = null;
  let lightboxItems = [];
  let lightboxShowDetails = false;
  let lightboxTouchX = null;

  function photoLabel(index) {
    const photo = PHOTOS[index];
    return t(photo.unit) + " · " + t(photo.cap);
  }

  function albumLightboxItems() {
    return PHOTOS.map(function (photo, index) {
      return {
        src: photo.src,
        alt: photoLabel(index),
        room: t(photo.unit),
        caption: t(photo.cap),
      };
    });
  }

  function updateGalleryLabels() {
    document.querySelectorAll(".polaroid").forEach(function (card) {
      const index = Number(card.getAttribute("data-photo"));
      const photo = PHOTOS[index];
      if (!photo) return;
      const img = card.querySelector("img");
      if (img) img.alt = photoLabel(index);
      card.setAttribute("aria-label", photoLabel(index));
    });
  }

  function sagOffset(tNorm, row) {
    const y0 = row === "2" ? 18 : 16;
    const sag = row === "2" ? 42 : 42;
    return y0 + 2 * (1 - tNorm) * tNorm * sag;
  }

  function alignHangingPhotos() {
    document.querySelectorAll(".hang-row").forEach(function (row) {
      const scroll = row.querySelector(".hang-scroll");
      const cards = row.querySelectorAll(".polaroid");
      if (!scroll || !cards.length) return;
      const width = scroll.scrollWidth || scroll.clientWidth;
      cards.forEach(function (card) {
        const center = card.offsetLeft + card.offsetWidth / 2;
        const tNorm = Math.min(Math.max(center / Math.max(width, 1), 0), 1);
        const y = sagOffset(tNorm, row.getAttribute("data-row"));
        card.style.setProperty("--hang", y.toFixed(2) + "px");
      });
    });
  }

  function renderLightbox() {
    const photo = lightboxItems[lightboxIndex];
    if (!photo || !lightboxImage) return;
    lightboxImage.src = photo.src;
    lightboxImage.alt = photo.alt || photo.caption || "";
    if (lightboxDialog) lightboxDialog.setAttribute("aria-label", photo.alt || photo.caption || t("galleryLabel"));
    if (lightboxMeta) {
      lightboxMeta.hidden = !lightboxShowDetails;
      if (lightboxShowDetails) {
        if (lightboxRoom) lightboxRoom.textContent = photo.room || "";
        if (lightboxCount) lightboxCount.textContent = lightboxIndex + 1 + " / " + lightboxItems.length;
        if (lightboxCaption) lightboxCaption.textContent = photo.caption || "";
      }
    }
  }

  function openLightbox(index, items, showDetails) {
    lightboxItems = items && items.length ? items : albumLightboxItems();
    lightboxShowDetails = Boolean(showDetails);
    lightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
    lightboxOpen = true;
    lastFocus = document.activeElement;
    renderLightbox();
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    const closeBtn = lightbox.querySelector(".lightbox-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightboxOpen) return;
    lightboxOpen = false;
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    lightboxItems = [];
    lightboxShowDetails = false;
    if (lightboxMeta) lightboxMeta.hidden = true;
    showClickShield();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function stepLightbox(delta) {
    if (!lightboxOpen || !lightboxItems.length) return;
    lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
    renderLightbox();
  }

  document.querySelectorAll(".polaroid").forEach(function (card) {
    card.addEventListener("click", function () {
      openLightbox(Number(card.getAttribute("data-photo")), albumLightboxItems(), false);
    });
  });

  if (lightbox) {
    lightbox.querySelectorAll("[data-lightbox-close]").forEach(function (btn) {
      btn.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();
        closeLightbox();
      });
    });
    const prev = lightbox.querySelector("[data-lightbox-prev]");
    const next = lightbox.querySelector("[data-lightbox-next]");
    if (prev) prev.addEventListener("click", function () { stepLightbox(-1); });
    if (next) next.addEventListener("click", function () { stepLightbox(1); });
  }

  document.addEventListener("keydown", function (event) {
    if (!lightboxOpen) return;
    if (event.key === "Escape" || event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.stopImmediatePropagation();
    }
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") stepLightbox(-1);
    if (event.key === "ArrowRight") stepLightbox(1);
  });

  if (lightbox) {
    lightbox.addEventListener(
      "touchstart",
      function (event) {
        if (!event.changedTouches || !event.changedTouches.length) return;
        lightboxTouchX = event.changedTouches[0].clientX;
      },
      { passive: true }
    );
    lightbox.addEventListener(
      "touchend",
      function (event) {
        if (lightboxTouchX == null || !event.changedTouches || !event.changedTouches.length) return;
        const dx = event.changedTouches[0].clientX - lightboxTouchX;
        lightboxTouchX = null;
        if (Math.abs(dx) < 40) return;
        stepLightbox(dx < 0 ? 1 : -1);
      },
      { passive: true }
    );
  }

  function showClickShield() {
    let shield = document.getElementById("click-shield");
    if (!shield) {
      shield = document.createElement("div");
      shield.id = "click-shield";
      shield.className = "click-shield";
      shield.hidden = true;
      document.body.appendChild(shield);
    }
    shield.hidden = false;
    window.clearTimeout(Number(shield.dataset.timer || 0));
    shield.dataset.timer = String(
      window.setTimeout(function () {
        shield.hidden = true;
      }, 80)
    );
  }

  window.SoHouseUI = {
    getLang: function () {
      return state.lang;
    },
    showClickShield: showClickShield,
    t: t,
    openLightbox: openLightbox,
    closeLightbox: closeLightbox,
    isLightboxOpen: function () {
      return lightboxOpen;
    },
    refreshLightbox: function (items) {
      if (!lightboxOpen) return;
      if (items && items.length) lightboxItems = items;
      if (lightboxIndex >= lightboxItems.length) lightboxIndex = 0;
      renderLightbox();
    },
  };

  const contactForm = document.getElementById("contact-form");
  const contactStatus = document.getElementById("contact-status");
  const copyEmailBtn = document.getElementById("copy-email");
  const CONTACT_EMAIL = "soshouse.kr@gmail.com";
  let contactUnit = "any";

  document.querySelectorAll("[data-contact-unit]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      contactUnit = btn.getAttribute("data-contact-unit") || "any";
      document.querySelectorAll("[data-contact-unit]").forEach(function (other) {
        const active = other === btn;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", active ? "true" : "false");
      });
    });
  });

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const data = new FormData(contactForm);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const dates = String(data.get("dates") || "").trim();
      const message = String(data.get("message") || "").trim();
      const unitLabel = contactUnit === "any" ? t("contactUnitAny") : t(contactUnit);

      const subject = t("contactSubject") + " " + unitLabel + (name ? " — " + name : "");
      const lines = [
        t("contactUnit") + ": " + unitLabel,
        t("contactName") + ": " + name,
        t("contactEmail") + ": " + email,
      ];
      if (dates) lines.push(t("contactDates") + ": " + dates);
      lines.push("", message);

      const mailto =
        "mailto:" +
        CONTACT_EMAIL +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(lines.join("\n"));

      if (contactStatus) contactStatus.textContent = t("contactOpened");
      window.location.href = mailto;
    });
  }

  function copyText(text, btn, defaultKey) {
    function markCopied() {
      if (!btn) return;
      btn.textContent = t("contactCopied");
      btn.classList.add("is-copied");
      clearTimeout(Number(btn.dataset.copyTimer || 0));
      btn.dataset.copyTimer = String(
        setTimeout(function () {
          btn.textContent = t(defaultKey);
          btn.classList.remove("is-copied");
        }, 2000)
      );
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied, function () {
        window.prompt(text, text);
      });
    } else {
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      try {
        document.execCommand("copy");
        markCopied();
      } finally {
        document.body.removeChild(helper);
      }
    }
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", function () {
      copyText(CONTACT_EMAIL, copyEmailBtn, "contactCopy");
    });
  }

  window.addEventListener("resize", alignHangingPhotos);
  window.addEventListener("load", alignHangingPhotos);

  applyLanguage("en");
  initMap();
  alignHangingPhotos();
  requestAnimationFrame(alignHangingPhotos);
})();
