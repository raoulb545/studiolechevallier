// Studio Le Chevallier — Dedicated Articles Archive & Inline Reader Modal

(function () {
  const I18N = {
    es: {
      navWork: "Portafolio",
      navServices: "Servicios",
      navAbout: "Perfil",
      navArticles: "Artículos",
      navCta: "Contactar",
      backHome: "← Volver al inicio",
      pageEyebrow: "ARTÍCULOS & COLUMNA EDITORIAL",
      pageTitle: "Crónicas & Notas",
      pageSubtitle: "Lee aquí mismo mis notas propias y el archivo completo de «Crónicas de un Universitario» publicado en Revista La Llave de Pandora. Haz clic en cualquier artículo para leerlo completo sin salir del sitio.",
      authorBadge: "Autor & Columnista · Desde 2014",
      authorBio: "Licenciado en Arte Digital (Tecnológico de Monterrey), Rigger 3D (Coco School) y columnista en Revista La Llave de Pandora. Aquí reúno mis crónicas sobre vida universitaria, humor y procesos creativos junto con nuevas notas publicadas directamente en Studio Le Chevallier.",
      articlesColBtn: "Columna en La Llave de Pandora ↗",
      authorFullProfile: "Perfil profesional →",
      searchPlaceholder: "Buscar artículo por título o contenido...",
      allFilter: "Todos",
      originAll: "Todos los orígenes",
      originStudio: "Notas propias",
      originPandora: "La Llave de Pandora",
      readCta: "Leer aquí →",
      readTimeUnit: "min de lectura",
      showingCount: "Mostrando {n} artículos",
      emptyState: "No encontré artículos con esa búsqueda. Prueba con otra palabra o año.",
      readerPrev: "← Anterior",
      readerNext: "Siguiente →",
      readerShare: "Compartir",
      shareEmail: "Correo electrónico",
      readerCopy: "Copiar enlace",
      readerCopied: "¡Enlace copiado!",
      readerExternal: "Ver en La Llave de Pandora ↗",
      footerCopy: "© 2026 Studio Le Chevallier · Raoul Bernard Le Chevallier Jiménez"
    },
    en: {
      navWork: "Portfolio",
      navServices: "Services",
      navAbout: "Profile",
      navArticles: "Writing",
      navCta: "Contact",
      backHome: "← Back to home",
      pageEyebrow: "ARTICLES & EDITORIAL COLUMN",
      pageTitle: "Columns & Notes",
      pageSubtitle: "Read my standalone notes and the complete Spanish-language archive of “Crónicas de un Universitario” published in La Llave de Pandora Magazine—all readable right inside this page.",
      authorBadge: "Author & Columnist · Since 2014",
      authorBio: "B.A. in Digital Arts (Tecnológico de Monterrey), 3D Rigger (Coco School), and columnist for La Llave de Pandora Magazine. Here I gather my university columns alongside original essays published directly on Studio Le Chevallier.",
      articlesColBtn: "Official column on Pandora ↗",
      authorFullProfile: "Full profile →",
      searchPlaceholder: "Search articles by title or keyword...",
      allFilter: "All",
      originAll: "All sources",
      originStudio: "Original notes",
      originPandora: "La Llave de Pandora",
      readCta: "Read here →",
      readTimeUnit: "min read",
      showingCount: "Showing {n} articles",
      emptyState: "No articles matched your search. Try another keyword or year.",
      readerPrev: "← Previous",
      readerNext: "Next →",
      readerShare: "Share",
      shareEmail: "Email",
      readerCopy: "Copy link",
      readerCopied: "Link copied!",
      readerExternal: "Read on La Llave de Pandora ↗",
      footerCopy: "© 2026 Studio Le Chevallier · Raoul Bernard Le Chevallier Jiménez"
    }
  };

  const savedLang = (() => {
    try { return localStorage.getItem("slc_lang"); } catch (_) { return null; }
  })();

  const state = {
    lang: savedLang === "en" ? "en" : "es",
    origin: "all",
    year: "all",
    query: "",
    filteredList: [],
    activeArticleId: null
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
    if (state.activeArticleId) openArticleModal(state.activeArticleId);
  }

  function openArticleModal(articleId) {
    const article = articles.find((a) => String(a.id) === String(articleId) || a.slug === articleId);
    if (!article) return;

    state.activeArticleId = String(article.id);
    const t = I18N[state.lang];

    const heroEl = document.getElementById("article-modal-hero");
    const imgEl = document.getElementById("article-modal-img");
    if (article.image) {
      heroEl.classList.remove("no-image");
      imgEl.style.display = "block";
      imgEl.src = article.image;
      imgEl.alt = article.title;
      imgEl.onerror = () => {
        imgEl.style.display = "none";
        heroEl.classList.add("no-image");
      };
    } else {
      imgEl.style.display = "none";
      imgEl.removeAttribute("src");
      heroEl.classList.add("no-image");
    }

    const sourceEl = document.getElementById("article-modal-source");
    sourceEl.textContent = article.source || (article.origin === "studio" ? "Studio Le Chevallier" : "Revista La Llave de Pandora");
    sourceEl.classList.toggle("origin-studio", article.origin === "studio");

    document.getElementById("article-modal-date").textContent = formatDate(article.date);
    document.getElementById("article-modal-readtime").textContent = `· ${article.readMinutes || 3} ${t.readTimeUnit}`;
    document.getElementById("article-modal-title").textContent = article.title;

    const bodyEl = document.getElementById("article-modal-body");
    const paras = Array.isArray(article.paragraphs) && article.paragraphs.length
      ? article.paragraphs
      : [article.excerpt || ""];
    bodyEl.innerHTML = paras.map((p) => `<p>${p}</p>`).join("");

    const extBtn = document.getElementById("article-external-btn");
    if (article.url) {
      extBtn.href = article.url;
      extBtn.textContent = t.readerExternal;
      extBtn.style.display = "inline-flex";
    } else {
      extBtn.style.display = "none";
    }

    const shareBtn = document.getElementById("article-share-btn");
    const sharePopover = document.getElementById("article-share-popover");
    const shareUrl = `${window.location.origin}${window.location.pathname}?nota=${encodeURIComponent(article.slug || article.id)}`;
    const shareText = `${article.title} — Raoul Le Chevallier`;

    const waEl = document.getElementById("share-whatsapp");
    const liEl = document.getElementById("share-linkedin");
    const xEl = document.getElementById("share-x");
    const fbEl = document.getElementById("share-facebook");
    const mailEl = document.getElementById("share-email");
    const copyEl = document.getElementById("share-copy");

    if (waEl) waEl.href = `https://wa.me/?text=${encodeURIComponent(`${shareText}\n${shareUrl}`)}`;
    if (liEl) liEl.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
    if (xEl) xEl.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
    if (fbEl) fbEl.href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
    if (mailEl) {
      mailEl.href = `mailto:?subject=${encodeURIComponent(shareText)}&body=${encodeURIComponent(`${shareText}\n\n${shareUrl}`)}`;
      mailEl.textContent = t.shareEmail;
    }

    if (sharePopover) sharePopover.classList.remove("open");
    if (shareBtn) {
      shareBtn.setAttribute("aria-expanded", "false");
      shareBtn.onclick = (e) => {
        e.stopPropagation();
        if (!sharePopover) return;
        const isOpen = sharePopover.classList.toggle("open");
        shareBtn.setAttribute("aria-expanded", String(isOpen));
      };
    }

    if (copyEl) {
      copyEl.textContent = t.readerCopy;
      copyEl.onclick = (e) => {
        e.stopPropagation();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(() => {
            copyEl.textContent = t.readerCopied;
            setTimeout(() => {
              copyEl.textContent = t.readerCopy;
              if (sharePopover) sharePopover.classList.remove("open");
              if (shareBtn) shareBtn.setAttribute("aria-expanded", "false");
            }, 1400);
          }).catch(() => {});
        }
      };
    }

    const navList = state.filteredList.length ? state.filteredList : articles;
    const idx = navList.findIndex((a) => String(a.id) === String(article.id));
    const prevBtn = document.getElementById("article-prev-btn");
    const nextBtn = document.getElementById("article-next-btn");
    prevBtn.textContent = t.readerPrev;
    nextBtn.textContent = t.readerNext;

    if (idx > 0) {
      prevBtn.disabled = false;
      prevBtn.onclick = () => openArticleModal(navList[idx - 1].id);
    } else {
      prevBtn.disabled = true;
      prevBtn.onclick = null;
    }

    if (idx >= 0 && idx < navList.length - 1) {
      nextBtn.disabled = false;
      nextBtn.onclick = () => openArticleModal(navList[idx + 1].id);
    } else {
      nextBtn.disabled = true;
      nextBtn.onclick = null;
    }

    const dialog = document.querySelector("#article-modal .article-reader-dialog");
    if (dialog) dialog.scrollTop = 0;

    document.getElementById("article-modal").classList.add("open");
    document.body.style.overflow = "hidden";

    try {
      const url = new URL(window.location.href);
      url.searchParams.set("nota", article.slug || article.id);
      window.history.replaceState({}, "", url.toString());
    } catch (_) {}
  }

  function closeArticleModal() {
    state.activeArticleId = null;
    const sharePopover = document.getElementById("article-share-popover");
    const shareBtn = document.getElementById("article-share-btn");
    if (sharePopover) sharePopover.classList.remove("open");
    if (shareBtn) shareBtn.setAttribute("aria-expanded", "false");
    document.getElementById("article-modal").classList.remove("open");
    document.body.style.overflow = "";
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete("nota");
      window.history.replaceState({}, "", url.toString());
    } catch (_) {}
  }

  function renderArticles() {
    const grid = document.getElementById("articles-grid");
    const filtersEl = document.getElementById("articles-filters");
    const originFiltersEl = document.getElementById("articles-origin-filters");
    const countEl = document.getElementById("articles-count-label");
    if (!grid) return;

    const t = I18N[state.lang];
    const hasStudio = articles.some((a) => a.origin === "studio");
    const hasPandora = articles.some((a) => a.origin !== "studio");

    if (originFiltersEl) {
      if (hasStudio && hasPandora) {
        const studioCount = articles.filter((a) => a.origin === "studio").length;
        const pandoraCount = articles.length - studioCount;
        const originPills = [
          { key: "all", label: `${t.originAll} (${articles.length})` },
          { key: "studio", label: `${t.originStudio} (${studioCount})` },
          { key: "pandora", label: `${t.originPandora} (${pandoraCount})` }
        ];
        originFiltersEl.innerHTML = originPills
          .map(
            (p) =>
              `<button type="button" class="article-filter-pill ${state.origin === p.key ? "active" : ""}" data-origin="${p.key}">${p.label}</button>`
          )
          .join("");
        originFiltersEl.querySelectorAll("[data-origin]").forEach((btn) => {
          btn.addEventListener("click", () => {
            state.origin = btn.dataset.origin;
            renderArticles();
          });
        });
      } else {
        originFiltersEl.innerHTML = "";
      }
    }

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
      if (state.origin === "studio" && a.origin !== "studio") return false;
      if (state.origin === "pandora" && a.origin === "studio") return false;
      if (state.year !== "all" && String(a.year) !== state.year) return false;
      if (!q) return true;
      const bodyText = Array.isArray(a.paragraphs) ? a.paragraphs.join(" ") : "";
      return `${a.title} ${a.excerpt} ${a.year} ${a.source || ""} ${bodyText}`.toLowerCase().includes(q);
    });

    state.filteredList = filtered;

    if (countEl) {
      countEl.textContent = t.showingCount.replace("{n}", String(filtered.length));
    }

    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state">${t.emptyState}</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((a) => {
        const sourceLabel = a.origin === "studio" ? "Studio Le Chevallier" : "La Llave de Pandora";
        const isStudio = a.origin === "studio";
        return `
          <button type="button" class="article-card article-card-btn" data-article-id="${a.id}">
            <div class="article-thumb">
              ${a.image ? `<img src="${a.image}" alt="${a.title.replace(/"/g, "&quot;")}" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none'" />` : ""}
              <span class="article-date-pill">${formatDate(a.date)}</span>
              ${isStudio ? `<span class="article-origin-pill">Studio</span>` : ""}
            </div>
            <div class="article-body">
              <h2 class="article-title">${a.title}</h2>
              <p class="article-excerpt">${a.excerpt}</p>
              <span class="article-cta">
                <span>${sourceLabel} · ${a.readMinutes || 3} min</span>
                <span>${t.readCta}</span>
              </span>
            </div>
          </button>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-article-id]").forEach((card) => {
      card.addEventListener("click", () => openArticleModal(card.dataset.articleId));
    });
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

  const closeBtn = document.getElementById("article-modal-close");
  const modalEl = document.getElementById("article-modal");
  if (closeBtn) closeBtn.addEventListener("click", closeArticleModal);
  if (modalEl) {
    modalEl.addEventListener("click", (e) => {
      if (e.target.id === "article-modal") closeArticleModal();
    });
  }
  document.addEventListener("click", (e) => {
    const sharePopover = document.getElementById("article-share-popover");
    const shareBtn = document.getElementById("article-share-btn");
    if (sharePopover && sharePopover.classList.contains("open") && !e.target.closest(".share-menu-wrap")) {
      sharePopover.classList.remove("open");
      if (shareBtn) shareBtn.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (state.activeArticleId) closeArticleModal();
      if (mobileDrawer && mobileDrawer.classList.contains("open")) mobileDrawer.classList.remove("open");
    }
  });

  const backTopBtn = document.getElementById("back-to-top");
  if (backTopBtn) {
    const toggleBackTop = () => backTopBtn.classList.toggle("visible", window.scrollY > 420);
    window.addEventListener("scroll", toggleBackTop, { passive: true });
    toggleBackTop();
    backTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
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

  // Deep-link support: /articulos/?nota=<slug-or-id> opens the article reader directly
  try {
    const params = new URLSearchParams(window.location.search);
    const initialNota = params.get("nota");
    if (initialNota) {
      openArticleModal(initialNota);
    }
  } catch (_) {}
})();
