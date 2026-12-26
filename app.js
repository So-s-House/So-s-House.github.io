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
      meaningSauce: "서로 다른 문화가 자연스럽게 어우러지는 자리",
      placesEyebrow: "지금 머물 수 있는 동네",
      placesTitle: "용산, 두 골목",
      placesLead: "지도 위의 점은 동네의 공기만 가리킵니다.",
      hoodSamgakji: "삼각지",
      hoodHyochang: "효창공원",
      spaceSamgakji: "Samgakji · 삼각지",
      spaceHyochang: "Hyochang · 효창공원",
      noteSamgakji: "남산과 서울 한가운데 가까운, 조용한 골목의 동네.",
      noteHyochang: "효창공원 곁, 햇살이 드는 옥탑의 동네.",
      spacesEyebrow: "공간",
      viewerLoading: "공간을 불러오는 중",
      viewerMore: "3D 뷰어 크게 보기 ↗",
      mapLabel: "용산 동네 지도",
      viewerAltSamgakji: "삼각지 공간",
      viewerAltHyochang: "효창공원 공간",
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
      meaningSauce: "Where different cultures blend naturally",
      placesEyebrow: "Neighborhoods you can stay in",
      placesTitle: "Yongsan, two quiet streets",
      placesLead: "The marks on the map point only to the feeling of each neighborhood.",
      hoodSamgakji: "Samgakji",
      hoodHyochang: "Hyochang Park",
      spaceSamgakji: "Samgakji",
      spaceHyochang: "Hyochang Park",
      noteSamgakji: "Quiet neighborhood alleys near Namsan and central Seoul.",
      noteHyochang: "A sunlit rooftop neighborhood near Hyochang Park.",
      spacesEyebrow: "Spaces",
      viewerLoading: "Opening the space",
      viewerMore: "Open the 3D viewer ↗",
      mapLabel: "Yongsan neighborhood map",
      viewerAltSamgakji: "Samgakji space",
      viewerAltHyochang: "Hyochang Park space",
      title: "So's House — We Got This.",
      description:
        "Your first days in Seoul — whatever happens, we'll figure it out together.",
    },
  };

  const HOODS = {
    samgakji: {
      lat: 37.5347,
      lng: 126.9731,
      noteKey: "noteSamgakji",
      zoom: 15,
    },
    hyochang: {
      lat: 37.5393,
      lng: 126.9614,
      noteKey: "noteHyochang",
      zoom: 15,
    },
  };

  const SPACES = {
    samgakji: { src: "assets/unit2.glb", altKey: "viewerAltSamgakji" },
    hyochang: { src: "assets/unit3.glb", altKey: "viewerAltHyochang" },
  };

  const state = {
    lang: "ko",
    hood: "samgakji",
    space: "samgakji",
  };

  const mapEl = document.getElementById("map");
  const noteEl = document.getElementById("hood-note");
  const viewer = document.getElementById("space-viewer");
  const viewerStatus = document.getElementById("viewer-status");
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
    updateHoodNote();
    if (viewer) viewer.setAttribute("alt", t(SPACES[state.space].altKey));
  }

  function updateHoodNote() {
    noteEl.setAttribute("data-i18n", HOODS[state.hood].noteKey);
    noteEl.textContent = t(HOODS[state.hood].noteKey);
  }

  function setHood(hood, fly) {
    state.hood = hood;
    document.querySelectorAll("[data-hood]").forEach(function (btn) {
      const active = btn.getAttribute("data-hood") === hood;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    Object.keys(markers).forEach(function (key) {
      const el = markers[key].getElement();
      if (el) el.classList.toggle("is-active", key === hood);
    });
    updateHoodNote();
    if (fly && map) {
      map.flyTo([HOODS[hood].lat, HOODS[hood].lng], HOODS[hood].zoom, {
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
    viewerStatus.classList.remove("is-hidden");
    viewerStatus.setAttribute("data-i18n", "viewerLoading");
    viewerStatus.textContent = t("viewerLoading");
    viewer.setAttribute("src", SPACES[space].src);
    viewer.setAttribute("alt", t(SPACES[space].altKey));
  }

  function makeIcon(active) {
    return L.divIcon({
      className: "ink-marker" + (active ? " is-active" : ""),
      html: "<span></span>",
      iconSize: [12, 12],
      iconAnchor: [6, 6],
    });
  }

  function initMap() {
    if (!window.L || !mapEl) return;
    map = L.map(mapEl, {
      center: [37.537, 126.968],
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

    Object.keys(HOODS).forEach(function (key) {
      const marker = L.marker([HOODS[key].lat, HOODS[key].lng], {
        icon: makeIcon(key === state.hood),
        keyboard: true,
        title: key,
      }).addTo(map);
      marker.on("click", function () {
        setHood(key, true);
      });
      markers[key] = marker;
    });

    const bounds = L.latLngBounds(
      Object.keys(HOODS).map(function (key) {
        return [HOODS[key].lat, HOODS[key].lng];
      })
    );
    map.fitBounds(bounds.pad(0.45));
    setTimeout(function () {
      map.invalidateSize();
    }, 80);
  }

  function initViewer() {
    if (!viewer) return;
    viewer.addEventListener("load", function () {
      viewerStatus.classList.add("is-hidden");
    });
    viewer.addEventListener("error", function () {
      viewerStatus.classList.remove("is-hidden");
    });
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  document.querySelectorAll("[data-hood]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setHood(btn.getAttribute("data-hood"), true);
    });
  });

  document.querySelectorAll("[data-space]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setSpace(btn.getAttribute("data-space"));
    });
  });

  applyLanguage("ko");
  initMap();
  initViewer();
})();
