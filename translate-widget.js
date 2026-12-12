// Studio Le Chevallier — Floating All-Languages Translator Widget
// Compact bottom-right floating button with 12 flagship languages + 100+ Google Translate languages

(function () {
  const QUICK_LANGS = [
    { code: "es", label: "Español", short: "ES" },
    { code: "en", label: "English", short: "EN" },
    { code: "fr", label: "Français", short: "FR" },
    { code: "de", label: "Deutsch", short: "DE" },
    { code: "pt", label: "Português", short: "PT" },
    { code: "it", label: "Italiano", short: "IT" },
    { code: "ja", label: "日本語", short: "JA" },
    { code: "ko", label: "한국어", short: "KO" },
    { code: "zh-CN", label: "中文 (简体)", short: "ZH" },
    { code: "ar", label: "العربية", short: "AR" },
    { code: "ru", label: "Русский", short: "RU" },
    { code: "nl", label: "Nederlands", short: "NL" }
  ];

  const EXTRA_LANGS = [
    ["zh-TW", "中文 (繁體)"], ["hi", "हिन्दी"], ["tr", "Türkçe"], ["pl", "Polski"],
    ["sv", "Svenska"], ["da", "Dansk"], ["no", "Norsk"], ["fi", "Suomi"],
    ["cs", "Čeština"], ["el", "Ελληνικά"], ["he", "עברית"], ["th", "ไทย"],
    ["vi", "Tiếng Việt"], ["id", "Bahasa Indonesia"], ["ms", "Bahasa Melayu"],
    ["uk", "Українська"], ["ro", "Română"], ["hu", "Magyar"], ["ca", "Català"],
    ["eu", "Euskara"], ["gl", "Galego"], ["bg", "Български"], ["hr", "Hrvatski"],
    ["sr", "Српски"], ["sk", "Slovenčina"], ["sl", "Slovenščina"], ["et", "Eesti"],
    ["lv", "Latviešu"], ["lt", "Lietuvių"], ["fa", "فارسی"], ["ur", "اردو"],
    ["bn", "বাংলা"], ["ta", "தமிழ்"], ["te", "తెలుగు"], ["tl", "Filipino"],
    ["sw", "Kiswahili"], ["af", "Afrikaans"], ["is", "Íslenska"], ["ga", "Gaeilge"]
  ];

  let gtScriptRequested = false;
  let pendingLang = null;

  function getCookieLang() {
    const m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/;]+\/([^;]+)/);
    return m && m[1] ? decodeURIComponent(m[1]) : "es";
  }

  function setGoogTransCookie(lang) {
    const val = lang && lang !== "es" ? `/es/${lang}` : "";
    const host = window.location.hostname;
    const expiry = val ? "" : "; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    document.cookie = `googtrans=${val}; path=/${expiry}`;
    if (host && host.includes(".")) {
      const parts = host.split(".");
      const rootDomain = parts.slice(-2).join(".");
      document.cookie = `googtrans=${val}; path=/; domain=.${rootDomain}${expiry}`;
      document.cookie = `googtrans=${val}; path=/; domain=${host}${expiry}`;
    }
  }

  function shortCode(lang) {
    const found = QUICK_LANGS.find((l) => l.code.toLowerCase() === String(lang || "es").toLowerCase());
    if (found) return found.short;
    return String(lang || "ES").split("-")[0].toUpperCase().slice(0, 3);
  }

  function ensureHiddenMount() {
    let mount = document.getElementById("google_translate_element");
    if (!mount) {
      mount = document.createElement("div");
      mount.id = "google_translate_element";
      mount.className = "slc-gt-hidden-mount";
      mount.setAttribute("aria-hidden", "true");
      document.body.appendChild(mount);
    }
    return mount;
  }

  function populateAllLanguagesFromCombo() {
    const gtCombo = document.querySelector(".goog-te-combo");
    const customSelect = document.getElementById("slc-all-langs-select");
    if (!gtCombo || !customSelect || gtCombo.options.length < 5) return;

    const current = getCookieLang();
    const existing = new Set(QUICK_LANGS.map((l) => l.code));
    const opts = ['<option value="">+ Todos los idiomas (100+)</option>'];
    Array.from(gtCombo.options).forEach((o) => {
      if (!o.value || existing.has(o.value)) return;
      const sel = o.value === current ? " selected" : "";
      opts.push(`<option value="${o.value}"${sel}>${o.textContent}</option>`);
    });
    customSelect.innerHTML = opts.join("");
  }

  function applyComboLanguage(lang) {
    const gtCombo = document.querySelector(".goog-te-combo");
    if (!gtCombo) return false;
    populateAllLanguagesFromCombo();
    gtCombo.value = lang === "es" ? "" : lang;
    gtCombo.dispatchEvent(new Event("change", { bubbles: true }));
    return true;
  }

  function loadGoogleTranslate() {
    ensureHiddenMount();
    if (gtScriptRequested) return;
    gtScriptRequested = true;

    window.slcInitGoogleTranslate = function () {
      if (!window.google || !window.google.translate) return;
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "es",
          autoDisplay: false,
          layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE
        },
        "google_translate_element"
      );

      let tries = 0;
      const timer = setInterval(() => {
        tries++;
        const gtCombo = document.querySelector(".goog-te-combo");
        if (gtCombo && gtCombo.options.length > 5) {
          clearInterval(timer);
          populateAllLanguagesFromCombo();
          if (pendingLang && pendingLang !== "es") {
            applyComboLanguage(pendingLang);
            pendingLang = null;
          }
        } else if (tries > 40) {
          clearInterval(timer);
        }
      }, 150);
    };

    const s = document.createElement("script");
    s.src = "https://translate.google.com/translate_a/element.js?cb=slcInitGoogleTranslate";
    s.async = true;
    document.head.appendChild(s);
  }

  function updateActiveUi(lang) {
    const codeEl = document.getElementById("slc-translate-code");
    if (codeEl) codeEl.textContent = shortCode(lang);
    document.querySelectorAll("#slc-translate-popover [data-tr-lang]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.trLang === lang);
    });
    const customSelect = document.getElementById("slc-all-langs-select");
    if (customSelect) {
      const hasOpt = Array.from(customSelect.options).some((o) => o.value === lang);
      customSelect.value = hasOpt ? lang : "";
    }
  }

  function selectLanguage(lang) {
    const target = lang || "es";
    setGoogTransCookie(target);
    updateActiveUi(target);

    try {
      localStorage.setItem("slc_lang", target === "en" ? "en" : "es");
    } catch (_) {}

    if (target === "es") {
      // Cleanly restore original Spanish text
      if (document.documentElement.classList.contains("translated-ltr") || document.documentElement.classList.contains("translated-rtl")) {
        window.location.reload();
        return;
      }
      applyComboLanguage("es");
      closePopover();
      return;
    }

    pendingLang = target;
    loadGoogleTranslate();
    if (!applyComboLanguage(target)) {
      let attempts = 0;
      const retry = setInterval(() => {
        attempts++;
        if (applyComboLanguage(target) || attempts > 35) {
          clearInterval(retry);
        }
      }, 150);
    }
    closePopover();
  }

  function closePopover() {
    const pop = document.getElementById("slc-translate-popover");
    const btn = document.getElementById("slc-translate-fab");
    if (pop) pop.classList.remove("open");
    if (btn) btn.setAttribute("aria-expanded", "false");
  }

  function buildWidget() {
    if (document.getElementById("slc-translate-widget")) return;

    const currentLang = getCookieLang();
    const wrap = document.createElement("div");
    wrap.id = "slc-translate-widget";
    wrap.className = "slc-translate-wrap notranslate";
    wrap.setAttribute("translate", "no");

    const quickHtml = QUICK_LANGS.map(
      (l) =>
        `<button type="button" class="slc-tr-item ${l.code === currentLang ? "active" : ""}" data-tr-lang="${l.code}">${l.label}</button>`
    ).join("");

    const extraOpts = EXTRA_LANGS.map(
      ([code, name]) => `<option value="${code}"${code === currentLang ? " selected" : ""}>${name}</option>`
    ).join("");

    wrap.innerHTML = `
      <div id="slc-translate-popover" class="slc-translate-popover" role="dialog" aria-label="Traducir página">
        <div class="slc-tr-head">
          <span class="slc-tr-title">Idioma / Language</span>
          <button type="button" id="slc-tr-reset" class="slc-tr-reset">Original (ES)</button>
        </div>
        <div class="slc-tr-grid">${quickHtml}</div>
        <div class="slc-tr-more">
          <select id="slc-all-langs-select" class="slc-tr-select" aria-label="Más idiomas">
            <option value="">+ Más idiomas (100+)</option>
            ${extraOpts}
          </select>
        </div>
      </div>
      <button type="button" id="slc-translate-fab" class="slc-translate-fab" aria-expanded="false" aria-haspopup="true" aria-label="Traducir sitio a cualquier idioma" title="Traducir / Translate">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="2" y1="12" x2="22" y2="12"></line>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
        </svg>
        <span id="slc-translate-code">${shortCode(currentLang)}</span>
      </button>
    `;

    document.body.appendChild(wrap);

    const fab = document.getElementById("slc-translate-fab");
    const pop = document.getElementById("slc-translate-popover");
    const resetBtn = document.getElementById("slc-tr-reset");
    const allSelect = document.getElementById("slc-all-langs-select");

    fab.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = pop.classList.toggle("open");
      fab.setAttribute("aria-expanded", String(isOpen));
      if (isOpen) loadGoogleTranslate();
    });

    pop.querySelectorAll("[data-tr-lang]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        selectLanguage(btn.dataset.trLang);
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        selectLanguage("es");
      });
    }

    if (allSelect) {
      allSelect.addEventListener("change", (e) => {
        if (e.target.value) selectLanguage(e.target.value);
      });
    }

    document.addEventListener("click", (e) => {
      if (!e.target.closest("#slc-translate-widget")) closePopover();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closePopover();
    });

    // If visitor already chose another language on a previous page, activate translation automatically
    if (currentLang && currentLang !== "es") {
      pendingLang = currentLang;
      loadGoogleTranslate();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildWidget);
  } else {
    buildWidget();
  }
})();
