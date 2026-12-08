// Studio Le Chevallier — Dedicated Articles Archive Page (La Llave de Pandora)

(function () {
  const I18N = {
    es: {
      navWork: "Portafolio",
      navServices: "Servicios",
      navAbout: "Perfil",
      navArticles: "Artículos",
      navCta: "Contactar",
      backHome: "← Volver al inicio",
      pageEyebrow: "ARCHIVO EDITORIAL · REVISTA LA LLAVE DE PANDORA",
      pageTitle: "Crónicas de un Universitario",
      pageSubtitle: "Archivo completo de mis 33 columnas publicadas en Revista La Llave de Pandora (2018–2025): anécdotas, humor y reflexiones sobre la vida universitaria, la animación y el crecimiento creativo.",
      searchPlaceholder: "Buscar columna por título o tema...",
      articlesColBtn: "Columna oficial en Pandora ↗",
      articlesAuthorBtn: "Perfil de autor ↗",
      allFilter: "Todos",
      readCta: "Leer artículo ↗",
      showingCount: "Mostrando {n} columnas",
      emptyState: "No encontré columnas con esa búsqueda. Prueba con otra palabra o año.",
      footerCopy: "© 2026 Studio Le Chevallier · Raoul Bernard Le Chevallier Jiménez"
    },
    en: {
      navWork: "Portfolio",
      navServices: "Services",
      navAbout: "Profile",
      navArticles: "Writing",
      navCta: "Contact",
      backHome: "← Back to home",
      pageEyebrow: "EDITORIAL ARCHIVE · LA LLAVE DE PANDORA MAGAZINE",
      pageTitle: "Crónicas de un Universitario",
      pageSubtitle: "Complete archive of all 33 Spanish-language columns published in La Llave de Pandora Magazine (2018–2025): stories, humor, and reflections on university life, animation, and creative growth.",
      searchPlaceholder: "Search articles by title or topic...",
      articlesColBtn: "Official column on Pandora ↗",
      articlesAuthorBtn: "Author profile ↗",
      allFilter: "All",
      readCta: "Read article ↗",
      showingCount: "Showing {n} columns",
      emptyState: "No columns matched your search. Try another keyword or year.",
      footerCopy: "© 2026 Studio Le Chevallier · Raoul Bernard Le Chevallier Jiménez"
    }
  };

  const savedLang = (() => {
    try { return localStorage.getItem("slc_lang"); } catch (_) { return null; }
  })();

  const state = {
    lang: savedLang === "en" ? "en" : "es",
    year: "all",
    query: ""
  };

  const articles = Array.isArray(window.STUDIO_ARTICLES) ? window.STUDIO_ARTICLES : [];

  function formatDate(isoDate) {
    if (!isoDate) return "";
    const [y, m] = isoDate.split("-");
    const monthsEs = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
    const monthsEn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const idx = Math.max(0, Math.min(11, parseInt(m, 10) - 1));
    return `${(state.lang === "es" ? monthsEs : monthsEn)[idx]} ${y}`;
  }

  function applyTranslations() {
    const t = I18N[state.lang];
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (t[key]) el.textContent = t[key];
    });
    const searchEl = document.getElementById("articles-search");
    if (searchEl) searchEl.placeholder = t.searchPlaceholder;

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });

    renderArticles();
  }

  function renderArticles() {
    const grid = document.getElementById("articles-grid");
    const filtersEl = document.getElementById("articles-filters");
    const countEl = document.getElementById("articles-count-label");
    if (!grid) return;

    const t = I18N[state.lang];
    const years = Array.from(new Set(articles.map((a) => a.year))).sort((a, b) => b - a);

    if (filtersEl) {
      const pills = [
        { key: "all", label: `${t.allFilter} (${articles.length})` },
        ...years.map((y) => ({
          key: String(y),
          label: `${y} (${articles.filter((a) => a.year === y).length})`
        }))
      ];
      filtersEl.innerHTML = pills
        .map(
          (p) =>
            `<button type="button" class="article-filter-pill ${state.year === p.key ? "active" : ""}" data-year="${p.key}">${p.label}</button>`
        )
        .join("");

      filtersEl.querySelectorAll("[data-year]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.year = btn.dataset.year;
          renderArticles();
        });
      });
    }

    const q = state.query.trim().toLowerCase();
    const filtered = articles.filter((a) => {
      const matchYear = state.year === "all" || String(a.year) === state.year;
      if (!matchYear) return false;
      if (!q) return true;
      return `${a.title} ${a.excerpt} ${a.year}`.toLowerCase().includes(q);
    });

    if (countEl) {
      countEl.textContent = t.showingCount.replace("{n}", String(filtered.length));
    }

    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state">${t.emptyState}</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (a) => `
          <a href="${a.url}" target="_blank" rel="noopener" class="article-card">
            <div class="article-thumb">
              ${a.image ? `<img src="${a.image}" alt="${a.title.replace(/"/g, "&quot;")}" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none'" />` : ""}
              <span class="article-date-pill">${formatDate(a.date)}</span>
            </div>
            <div class="article-body">
              <h2 class="article-title">${a.title}</h2>
              <p class="article-excerpt">${a.excerpt}</p>
              <span class="article-cta">
                <span>La Llave de Pandora</span>
                <span>${t.readCta}</span>
              </span>
            </div>
          </a>
        `
      )
      .join("");
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang;
      try { localStorage.setItem("slc_lang", state.lang); } catch (_) {}
      applyTranslations();
    });
  });

  const searchEl = document.getElementById("articles-search");
  if (searchEl) {
    searchEl.addEventListener("input", (e) => {
      state.query = e.target.value;
      renderArticles();
    });
  }

  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", () => mobileDrawer.classList.toggle("open"));
    mobileDrawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => mobileDrawer.classList.remove("open"));
    });
  }

  applyTranslations();
})();
