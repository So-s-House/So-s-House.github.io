// Channel Talk Startup trial widget for So's House.
// Trial ends 2027-01-10. To remove with zero leftover traces:
//   1. Set CHANNEL_TALK_ENABLED to false, or
//   2. Delete this file together with the matching <script> tag in index.html
//      (reverting that commit restores the previous site).
const CHANNEL_TALK_ENABLED = true;

(function () {
  var LOCAL_KEYS = ["sosh_ct_first", "sosh_ct_last", "sosh_ct_meta"];
  var SESSION_KEY = "sosh_ct_session";
  var memoryLocal = {};
  var memorySession = {};

  function clearTrackingStorage() {
    LOCAL_KEYS.forEach(function (key) {
      try {
        window.localStorage.removeItem(key);
      } catch (err) {}
    });
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch (err) {}
  }

  function bindChatCtas(enabled) {
    document.addEventListener("click", function (event) {
      var target = event.target;
      if (!target || typeof target.closest !== "function") return;
      var trigger = target.closest("[data-open-channeltalk]");
      if (!trigger) return;
      event.preventDefault();
      if (!enabled) return;
      var gallery = document.getElementById("unit-gallery");
      if (gallery && !gallery.hidden) {
        var closeBtn = gallery.querySelector("[data-gallery-close]");
        if (closeBtn) closeBtn.click();
      }
      var lightbox = document.getElementById("lightbox");
      if (lightbox && !lightbox.hidden && window.SoHouseUI && window.SoHouseUI.closeLightbox) {
        window.SoHouseUI.closeLightbox();
      }
      try {
        if (typeof window.ChannelIO === "function") {
          window.ChannelIO("showMessenger");
        }
      } catch (err) {}
    });
  }

  function wantsChatDeepLink() {
    try {
      var params = new URLSearchParams(window.location.search || "");
      var chat = String(params.get("chat") || "").toLowerCase();
      if (chat === "1" || chat === "true" || chat === "open") return true;
    } catch (err) {}
    var hash = String(window.location.hash || "")
      .replace(/^#/, "")
      .toLowerCase();
    return hash === "chat";
  }

  function openChatDeepLink() {
    if (!wantsChatDeepLink()) return;
    try {
      if (typeof window.ChannelIO === "function") {
        window.ChannelIO("showMessenger");
      }
    } catch (err) {}
  }

  function syncHeroDock() {
    var heroCta = document.querySelector(".hero-chat-cta");
    if (!heroCta) return;
    var rect = heroCta.getBoundingClientRect();
    var visible = rect.bottom > 64 && rect.top < window.innerHeight - 24;
    document.body.classList.toggle("hero-cta-visible", visible);
  }

  function readyDom(fn) {
    if (document.body) {
      fn();
    } else {
      document.addEventListener("DOMContentLoaded", fn);
    }
  }

  if (!CHANNEL_TALK_ENABLED) {
    clearTrackingStorage();
    readyDom(function () {
      bindChatCtas(false);
      document.body.classList.add("channeltalk-off");
    });
    return;
  }

  var PLUGIN_KEY = "92ac40dd-f70d-4c4b-aa8f-9a5b48cc5477";
  var SDK_URL = "https://cdn.channel.io/plugin/ch-plugin-web.js";
  var booted = false;
  var syncedLang = null;
  var buttonHidden = false;
  var trackingState = null;
  var messengerOpen = false;
  var deepLinkOpened = false;

  function currentLang() {
    var host = window.SoHouseUI;
    if (host && typeof host.getLang === "function") {
      return host.getLang() === "ko" ? "ko" : "en";
    }
    var htmlLang = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (htmlLang.indexOf("ko") === 0) return "ko";
    var active = document.querySelector(".lang-btn.is-active");
    if (active && active.getAttribute("data-lang") === "ko") return "ko";
    return "en";
  }

  function overlayOpen() {
    var gallery = document.getElementById("unit-gallery");
    var lightbox = document.getElementById("lightbox");
    if (gallery && !gallery.hidden) return true;
    if (lightbox && !lightbox.hidden) return true;
    if (document.body.classList.contains("gallery-open")) return true;
    if (document.body.classList.contains("lightbox-open")) return true;
    return false;
  }

  function channelReady() {
    return booted && typeof window.ChannelIO === "function";
  }

  function syncLanguage() {
    var lang = currentLang();
    if (!channelReady() || lang === syncedLang) return;
    syncedLang = lang;
    window.ChannelIO("updateUser", { language: lang });
  }

  function syncButton() {
    if (!channelReady()) return;
    var shouldHide = overlayOpen();
    if (shouldHide && !buttonHidden) {
      window.ChannelIO("hideChannelButton");
      buttonHidden = true;
    } else if (!shouldHide && buttonHidden) {
      window.ChannelIO("showChannelButton");
      buttonHidden = false;
    }
  }

  function clip(value, max) {
    if (value == null) return "";
    return String(value).slice(0, max || 200);
  }

  function memoryBag(kind) {
    return kind === "session" ? memorySession : memoryLocal;
  }

  function readStore(kind, key) {
    var mem = memoryBag(kind);
    try {
      var store = kind === "session" ? window.sessionStorage : window.localStorage;
      var value = store.getItem(key);
      if (value != null) {
        mem[key] = value;
        return value;
      }
    } catch (err) {}
    return Object.prototype.hasOwnProperty.call(mem, key) ? mem[key] : null;
  }

  function writeStore(kind, key, value) {
    var mem = memoryBag(kind);
    mem[key] = value;
    try {
      var store = kind === "session" ? window.sessionStorage : window.localStorage;
      store.setItem(key, value);
    } catch (err) {}
  }

  function readJson(kind, key) {
    var raw = readStore(kind, key);
    if (!raw) return null;
    try {
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch (err) {
      return null;
    }
  }

  function writeJson(kind, key, value) {
    try {
      writeStore(kind, key, JSON.stringify(value));
    } catch (err) {}
  }

  function referrerHost() {
    try {
      if (!document.referrer) return "";
      return clip(new URL(document.referrer).host);
    } catch (err) {
      return "";
    }
  }

  function currentAttribution() {
    var parsed = {
      utmSource: "",
      utmMedium: "",
      utmCampaign: "",
      utmContent: "",
      utmTerm: "",
      fbclid: "",
      landingUrl: "",
      referrer: referrerHost(),
    };
    try {
      var params = new URLSearchParams(window.location.search || "");
      parsed.utmSource = clip(params.get("utm_source"));
      parsed.utmMedium = clip(params.get("utm_medium"));
      parsed.utmCampaign = clip(params.get("utm_campaign"));
      parsed.utmContent = clip(params.get("utm_content"));
      parsed.utmTerm = clip(params.get("utm_term"));
      parsed.fbclid = clip(params.get("fbclid"));
    } catch (err) {}
    try {
      parsed.landingUrl = clip(window.location.href, 500);
    } catch (err) {}
    parsed.hasCampaign = Boolean(
      parsed.utmSource ||
        parsed.utmMedium ||
        parsed.utmCampaign ||
        parsed.utmContent ||
        parsed.utmTerm ||
        parsed.fbclid
    );
    return parsed;
  }

  function persistAttribution() {
    var nowIso = new Date().toISOString();
    var current = currentAttribution();
    var first = readJson("local", "sosh_ct_first");
    if (!first) {
      first = {
        utmSource: current.utmSource,
        utmMedium: current.utmMedium,
        utmCampaign: current.utmCampaign,
        utmContent: current.utmContent,
        utmTerm: current.utmTerm,
        fbclid: current.fbclid,
        referrer: current.referrer,
        landingUrl: current.landingUrl,
        firstVisitAt: nowIso,
      };
      writeJson("local", "sosh_ct_first", first);
    }

    var last = readJson("local", "sosh_ct_last") || {};
    if (current.hasCampaign) {
      last = {
        utmSource: current.utmSource,
        utmMedium: current.utmMedium,
        utmCampaign: current.utmCampaign,
        utmContent: current.utmContent,
        utmTerm: current.utmTerm,
        fbclid: current.fbclid,
        landingUrl: current.landingUrl,
      };
      writeJson("local", "sosh_ct_last", last);
    }

    var meta = readJson("local", "sosh_ct_meta") || {};
    if (!meta.firstVisitAt) meta.firstVisitAt = first.firstVisitAt || nowIso;
    if (typeof meta.visitCount !== "number" || meta.visitCount < 0) meta.visitCount = 0;
    if (!readStore("session", SESSION_KEY)) {
      meta.visitCount += 1;
      writeStore("session", SESSION_KEY, "1");
    }
    meta.lastVisitAt = nowIso;
    writeJson("local", "sosh_ct_meta", meta);

    trackingState = {
      current: current,
      first: first,
      last: last,
      meta: meta,
    };
    return trackingState;
  }

  function assignIf(profile, key, value) {
    if (value == null || value === "") return;
    profile[key] = value;
  }

  function buildProfile(state) {
    var first = (state && state.first) || {};
    var last = (state && state.last) || {};
    var meta = (state && state.meta) || {};
    var profile = {};
    assignIf(profile, "firstUtmSource", first.utmSource);
    assignIf(profile, "firstUtmMedium", first.utmMedium);
    assignIf(profile, "firstUtmCampaign", first.utmCampaign);
    assignIf(profile, "firstUtmContent", first.utmContent);
    assignIf(profile, "firstUtmTerm", first.utmTerm);
    assignIf(profile, "firstFbclid", first.fbclid);
    assignIf(profile, "firstReferrer", first.referrer);
    assignIf(profile, "firstLandingUrl", first.landingUrl);
    assignIf(profile, "firstVisitAt", meta.firstVisitAt || first.firstVisitAt);
    assignIf(profile, "lastUtmSource", last.utmSource);
    assignIf(profile, "lastUtmMedium", last.utmMedium);
    assignIf(profile, "lastUtmCampaign", last.utmCampaign);
    assignIf(profile, "lastUtmContent", last.utmContent);
    assignIf(profile, "lastUtmTerm", last.utmTerm);
    assignIf(profile, "lastFbclid", last.fbclid);
    assignIf(profile, "lastLandingUrl", last.landingUrl);
    if (typeof meta.visitCount === "number") profile.visitCount = meta.visitCount;
    assignIf(profile, "lastVisitAt", meta.lastVisitAt);
    profile.siteLang = currentLang();
    return profile;
  }

  function isFacebookSource(value) {
    return String(value || "").toLowerCase() === "facebook";
  }

  function trackSafe(name, props) {
    try {
      if (typeof window.ChannelIO === "function") {
        window.ChannelIO("track", name, props || {});
      }
    } catch (err) {}
  }

  function afterBoot(state) {
    var current = (state && state.current) || {};
    var first = (state && state.first) || {};
    var last = (state && state.last) || {};
    var visitCount = state && state.meta ? state.meta.visitCount : 1;

    if (isFacebookSource(current.utmSource) || current.fbclid) {
      trackSafe("fb_ad_landing", {
        utmCampaign: current.utmCampaign || "",
        utmContent: current.utmContent || "",
        fbclid: current.fbclid || "",
        landingUrl: current.landingUrl || "",
        visitCount: visitCount,
      });
    }

    if (visitCount >= 2) {
      trackSafe("site_return", {
        visitCount: visitCount,
        firstUtmCampaign: first.utmCampaign || "",
        lastUtmCampaign: last.utmCampaign || "",
      });
    }

    if (
      isFacebookSource(first.utmSource) ||
      isFacebookSource(last.utmSource) ||
      first.fbclid ||
      last.fbclid ||
      current.fbclid
    ) {
      try {
        window.ChannelIO("addTags", ["src-fb-ad"]);
      } catch (err) {}
    }
  }

  function bindFunnel(state) {
    document.addEventListener("click", function (event) {
      var target = event.target;
      if (!target || typeof target.closest !== "function") return;
      var galleryTrigger = target.closest("[data-open-gallery]");
      if (!galleryTrigger) return;
      trackSafe("unit_gallery_view", {
        unit: galleryTrigger.getAttribute("data-open-gallery") || "",
        firstUtmCampaign: (state.first && state.first.utmCampaign) || "",
      });
    });

    try {
      window.ChannelIO("onShowMessenger", function () {
        messengerOpen = true;
        document.body.classList.add("messenger-open");
        trackSafe("chat_widget_open", {
          visitCount: state.meta && state.meta.visitCount,
          firstUtmCampaign: (state.first && state.first.utmCampaign) || "",
          lastUtmCampaign: (state.last && state.last.utmCampaign) || "",
        });
      });
      window.ChannelIO("onHideMessenger", function () {
        messengerOpen = false;
        document.body.classList.remove("messenger-open");
      });
      window.ChannelIO("onChatCreated", function () {
        trackSafe("chat_created", {
          visitCount: state.meta && state.meta.visitCount,
          firstUtmCampaign: (state.first && state.first.utmCampaign) || "",
          lastUtmCampaign: (state.last && state.last.utmCampaign) || "",
        });
      });
    } catch (err) {}
  }

  function installLoader() {
    var w = window;
    if (w.ChannelIO) return;
    var ch = function () {
      ch.c(arguments);
    };
    ch.q = [];
    ch.c = function (args) {
      ch.q.push(args);
    };
    w.ChannelIO = ch;
    function loadSdk() {
      if (w.ChannelIOInitialized) return;
      w.ChannelIOInitialized = true;
      var script = document.createElement("script");
      script.type = "text/javascript";
      script.async = true;
      script.src = SDK_URL;
      var first = document.getElementsByTagName("script")[0];
      if (first && first.parentNode) {
        first.parentNode.insertBefore(script, first);
      } else {
        document.head.appendChild(script);
      }
    }
    if (document.readyState === "complete") {
      loadSdk();
    } else {
      w.addEventListener("DOMContentLoaded", loadSdk);
      w.addEventListener("load", loadSdk);
    }
  }

  function boot() {
    var lang = currentLang();
    syncedLang = lang;
    window.ChannelIO(
      "boot",
      {
        pluginKey: PLUGIN_KEY,
        language: lang,
        profile: buildProfile(trackingState),
      },
      function (error) {
        if (error) return;
        booted = true;
        syncedLang = null;
        syncLanguage();
        syncButton();
        afterBoot(trackingState);
        if (!deepLinkOpened) {
          deepLinkOpened = true;
          openChatDeepLink();
        }
      }
    );
  }

  function observeSite() {
    window.addEventListener("hashchange", function () {
      openChatDeepLink();
    });

    document.addEventListener("sohouse:lang", function () {
      syncLanguage();
    });

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.setTimeout(syncLanguage, 0);
      });
    });

    var observer = new MutationObserver(function () {
      syncLanguage();
      syncButton();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });

    var gallery = document.getElementById("unit-gallery");
    var lightbox = document.getElementById("lightbox");
    if (gallery) {
      observer.observe(gallery, { attributes: true, attributeFilter: ["hidden"] });
    }
    if (lightbox) {
      observer.observe(lightbox, { attributes: true, attributeFilter: ["hidden"] });
    }
  }

  persistAttribution();
  installLoader();
  boot();
  readyDom(function () {
    bindChatCtas(true);
    bindFunnel(trackingState);
    observeSite();
    syncHeroDock();
    window.addEventListener("scroll", syncHeroDock, { passive: true });
    window.addEventListener("resize", syncHeroDock);
    openChatDeepLink();
  });
})();
