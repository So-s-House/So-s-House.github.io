(function () {
  const STRINGS = {
    ko: {
      skip: "본문으로",
      heroSub: "낯선 서울에서의 첫날, 어떤 일이 생겨도 괜찮아. 우리 같이 해보자.",
      spiritEyebrow: "우리가 시작된 마음",
      spiritTitle: "서울에 처음 닿는 날의 자리",
      spiritP1: "낯선 도시에서, 누군가의 조용한 친절이 얼마나 큰 힘이 되는지 기억합니다.",
      spiritP2: "서울에 막 도착한 날에도, 편견 없이 기대어 쉴 수 있는 자리가 되고 싶었습니다.",
      meaningSos: "따뜻한 호스트의 집",
      meaningSosCall: "낯선 도시에서 도움이 필요할 때 가장 먼저 떠올리는 곳",
      meaningSauce: "다양한 소스처럼 다양한 문화가 어우러지는 공간",
      placesEyebrow: "지금 머물 수 있는 동네",
      placesTitle: "용산, 세 자리",
      placesLead: "지도 위의 점은 동네의 공기만 가리킵니다.",
      unit1: "1호점",
      unit2: "2호점",
      unit3: "3호점",
      noteUnit1: "삼각지 · 용산구 · 삼각지역 도보 3분",
      noteUnit2: "효창공원 · 용산구 · 효창공원앞역 도보 5분",
      noteUnit3: "효창공원 · 용산구 · 효창공원앞역 도보 5~7분",
      spacesEyebrow: "공간",
      viewerLoading: "공간을 불러오는 중",
      viewerMore: "3D 뷰어 크게 보기 ↗",
      mapLabel: "용산 동네 지도",
      title: "So's House — We Got This.",
      description:
        "낯선 서울에서의 첫날, 어떤 일이 생겨도 괜찮아. 우리 같이 해보자. So's House — We Got This.",
    },
    en: {
      skip: "Skip to content",
      heroSub: "Your first days in Seoul — whatever happens, we'll figure it out together.",
      spiritEyebrow: "The feeling we started from",
      spiritTitle: "A place for the day you first arrive",
      spiritP1: "We remember how much a stranger's quiet kindness meant in unfamiliar cities.",
      spiritP2: "We wanted to be that same steady, prejudice-free landing place in Seoul.",
      meaningSos: "A warm home to land in",
      meaningSosCall: "A steady hand when you need one",
      meaningSauce: "Like different sauces, a space where diverse cultures blend together",
      placesEyebrow: "Neighborhoods you can stay in",
      placesTitle: "Yongsan, three quiet places",
      placesLead: "The marks on the map point only to the feeling of each neighborhood.",
      unit1: "Unit 1",
      unit2: "Unit 2",
      unit3: "Unit 3",
      noteUnit1: "Samgakji · Yongsan-gu · 3-minute walk from Samgakji Station",
      noteUnit2: "Hyochang Park · Yongsan-gu · 5-minute walk from Hyochang Park Station",
      noteUnit3: "Hyochang Park · Yongsan-gu · 5–7 minute walk from Hyochang Park Station",
      spacesEyebrow: "Spaces",
      viewerLoading: "Opening the space",
      viewerMore: "Open the 3D viewer ↗",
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
    lang: "ko",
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
    state.lang = lang === "en" ? "en" : "ko";
    document.documentElement.lang = state.lang;
    document.title = t("title");
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t("description"));

    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      const key = node.getAttribute("data-i18n");
      if (STRINGS[state.lang][key]) node.textContent = STRINGS[state.lang][key];
    });

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      const active = btn.getAttribute("data-lang") === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    if (mapEl) mapEl.setAttribute("aria-label", t("mapLabel"));
    updateUnitNote();
    updateMarkerLabels();
    if (viewerCanvas) viewerCanvas.setAttribute("aria-label", t(state.space));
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

  applyLanguage("ko");
  initMap();
})();
