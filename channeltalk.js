// Channel Talk Startup trial widget for So's House.
// Trial ends 2027-01-10. To remove with zero leftover traces:
//   1. Set CHANNEL_TALK_ENABLED to false, or
//   2. Delete this file together with the matching <script> tag in index.html
//      (reverting that commit restores the previous site).
const CHANNEL_TALK_ENABLED = true;

(function () {
  if (!CHANNEL_TALK_ENABLED) return;

  var PLUGIN_KEY = "92ac40dd-f70d-4c4b-aa8f-9a5b48cc5477";
  var SDK_URL = "https://cdn.channel.io/plugin/ch-plugin-web.js";
  var booted = false;
  var syncedLang = null;
  var buttonHidden = false;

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
      },
      function (error) {
        if (error) return;
        booted = true;
        syncedLang = null;
        syncLanguage();
        syncButton();
      }
    );
  }

  function observeSite() {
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

  installLoader();
  boot();
  if (document.body) {
    observeSite();
  } else {
    document.addEventListener("DOMContentLoaded", observeSite);
  }
})();
