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
      sortRecent: "Más recientes",
      sortReads: "Más leídos",
      sortLikes: "Más gustados",
      readCta: "Leer aquí →",
      readTimeUnit: "min de lectura",
      showingCount: "Mostrando {n} artículos",
      emptyState: "No encontré artículos con esa búsqueda. Prueba con otra palabra o año.",
      readerPrev: "← Anterior",
      readerNext: "Siguiente →",
      readerShare: "Compartir",
      shareEmail: "Correo electrónico",
      shareInstagramCopied: "¡Enlace copiado! Abriendo Instagram...",
      readerCopy: "Copiar enlace",
      readerCopied: "¡Enlace copiado!",
      readerExternal: "Ver en La Llave de Pandora ↗",
      visitSingular: "visita",
      visitPlural: "visitas",
      readSingular: "lectura",
      readPlural: "lecturas",
      totalReadsSuffix: "lecturas totales",
      reactionPrompt: "¿Te gustó esta lectura?",
      likeBtn: "Me gustó",
      likedBtn: "¡Te gustó!",
      recommendedTitle: "También te puede interesar",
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
      sortRecent: "Most recent",
      sortReads: "Most read",
      sortLikes: "Most liked",
      readCta: "Read here →",
      readTimeUnit: "min read",
      showingCount: "Showing {n} articles",
      emptyState: "No articles matched your search. Try another keyword or year.",
      readerPrev: "← Previous",
      readerNext: "Next →",
      readerShare: "Share",
      shareEmail: "Email",
      shareInstagramCopied: "Link copied! Opening Instagram...",
      readerCopy: "Copy link",
      readerCopied: "Link copied!",
      readerExternal: "Read on La Llave de Pandora ↗",
      visitSingular: "visit",
      visitPlural: "visits",
      readSingular: "read",
      readPlural: "reads",
      totalReadsSuffix: "total reads",
      reactionPrompt: "Enjoyed this article?",
      likeBtn: "Like",
      likedBtn: "Liked!",
      recommendedTitle: "Recommended reading",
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
    sort: "recent",
    query: "",
    filteredList: [],
    activeArticleId: null,
    stats: null
  };

  const slcConfig = window.SLC_CONFIG || {};
  const articles = Array.isArray(window.STUDIO_ARTICLES) ? window.STUDIO_ARTICLES : [];
  const EYE_ICON_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;

  function formatCount(n) {
    const num = Math.max(0, Number(n) || 0);
    try {
      return new Intl.NumberFormat(state.lang === "es" ? "es-MX" : "en-US").format(num);
    } catch (_) {
      return String(num);
    }
  }

  function getArticleReads(articleId) {
    if (!state.stats || !state.stats.articles) return null;
    const key = String(articleId).toLowerCase();
    return Math.max(0, Number(state.stats.articles[key] || 0));
  }

  function formatReadsText(count) {
    const t = I18N[state.lang];
    return `${formatCount(count)} ${count === 1 ? t.readSingular : t.readPlural}`;
  }

  function updateCountLabel() {
    const countEl = document.getElementById("articles-count-label");
    if (!countEl) return;
    const t = I18N[state.lang];
    let text = t.showingCount.replace("{n}", String(state.filteredList.length));
    if (state.stats && Number(state.stats.total_article_reads) > 0) {
      text += ` · ${formatCount(state.stats.total_article_reads)} ${t.totalReadsSuffix}`;
    }
    countEl.textContent = text;
  }

  function getArticleLikes(articleId) {
    if (!state.stats || !state.stats.likes) return 0;
    const key = String(articleId).toLowerCase();
    return Math.max(0, Number(state.stats.likes[key] || 0));
  }

  function isArticleLiked(articleId) {
    try {
      return localStorage.getItem(`slc_liked_art_${String(articleId).toLowerCase()}`) === "1";
    } catch (_) {
      return false;
    }
  }

  function updateArticleLikeUi(articleId) {
    const btn = document.getElementById("article-like-btn");
    const labelEl = document.getElementById("article-like-label");
    const countEl = document.getElementById("article-like-count");
    if (!btn || !articleId) return;
    const t = I18N[state.lang];
    const liked = isArticleLiked(articleId);
    const count = getArticleLikes(articleId);
    btn.classList.toggle("liked", liked);
    btn.setAttribute("aria-pressed", String(liked));
    if (labelEl) labelEl.textContent = liked ? t.likedBtn : t.likeBtn;
    if (countEl) countEl.textContent = formatCount(count);
  }

  async function toggleArticleLike(articleId) {
    const idStr = String(articleId || "").toLowerCase();
    if (!idStr) return;
    const currentlyLiked = isArticleLiked(idStr);
    const nextLiked = !currentlyLiked;
    try {
      if (nextLiked) localStorage.setItem(`slc_liked_art_${idStr}`, "1");
      else localStorage.removeItem(`slc_liked_art_${idStr}`);
    } catch (_) {}

    if (!state.stats) state.stats = { site_views: 0, articles_page_views: 0, total_article_reads: 0, articles: {}, likes: {} };
    if (!state.stats.likes) state.stats.likes = {};
    const prev = Math.max(0, Number(state.stats.likes[idStr] || 0));
    state.stats.likes[idStr] = nextLiked ? prev + 1 : Math.max(0, prev - 1);
    updateArticleLikeUi(idStr);

    if (window.location.protocol !== "http:" && window.location.protocol !== "https:") return;
    const statsBase = slcConfig.statsUrl || "/wp-json/slc/v1/stats";
    try {
      const resp = await fetch(`${statsBase}/hit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: nextLiked ? "like" : "unlike", id: idStr }),
        cache: "no-store"
      });
      if (!resp.ok) return;
      const data = await resp.json();
      if (data && data.ok) {
        state.stats = data;
        updateStatsUi();
      }
    } catch (_) {}
  }

  function getRecommendedArticles(currentArticle, limit) {
    const curId = String(currentArticle.id);
    const others = articles.filter((a) => String(a.id) !== curId);
    if (!others.length) return [];

    const curIdx = articles.findIndex((a) => String(a.id) === curId);
    const picks = [];
    const seen = new Set();
    const pushPick = (item) => {
      if (!item || seen.has(String(item.id)) || picks.length >= limit) return;
      seen.add(String(item.id));
      picks.push(item);
    };

    if (state.stats && state.stats.articles) {
      const byReads = [...others].sort((a, b) => (getArticleReads(b.id) || 0) - (getArticleReads(a.id) || 0));
      if ((getArticleReads(byReads[0].id) || 0) > 0) pushPick(byReads[0]);
    }
    if (curIdx >= 0 && curIdx + 1 < articles.length) pushPick(articles[curIdx + 1]);
    if (curIdx > 0) pushPick(articles[curIdx - 1]);
    const seed = curId.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const withImg = others.filter((a) => a.image);
    const pool = withImg.length >= limit ? withImg : others;
    for (let i = 0; i < pool.length && picks.length < limit; i++) {
      pushPick(pool[(seed + i * 5) % pool.length]);
    }
    return picks;
  }

  function renderRecommendedArticles(currentArticle) {
    const section = document.getElementById("article-recommended");
    const grid = document.getElementById("article-recommended-grid");
    if (!section || !grid) return;

    const recs = getRecommendedArticles(currentArticle, 3);
    if (!recs.length) {
      section.style.display = "none";
      return;
    }
    section.style.display = "block";
    grid.innerHTML = recs
      .map(
        (a) => `
          <button type="button" class="article-rec-card" data-rec-article-id="${a.id}">
            <div class="article-rec-thumb">
              ${a.image ? `<img src="${a.image}" alt="${a.title.replace(/"/g, "&quot;")}" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none'" />` : ""}
              <span class="article-date-pill">${formatDate(a.date)}</span>
            </div>
            <div class="article-rec-body">
              <h4 class="article-rec-title">${a.title}</h4>
              <div class="article-rec-meta">
                <span>${a.readMinutes || 3} min</span>
                <span class="article-views-inline" data-article-views="${a.id}" style="display: none;"></span>
              </div>
            </div>
          </button>
        `
      )
      .join("");

    grid.querySelectorAll("[data-rec-article-id]").forEach((btn) => {
      btn.addEventListener("click", () => openArticleModal(btn.dataset.recArticleId));
    });
    updateStatsUi();
  }

  function updateStatsUi() {
    if (!state.stats) return;
    const t = I18N[state.lang];

    const counterEl = document.getElementById("site-visit-counter");
    if (counterEl) {
      const totalVisits = Math.max(0, (Number(state.stats.site_views) || 0) + (Number(state.stats.articles_page_views) || 0));
      counterEl.innerHTML = `${EYE_ICON_SVG}<span>${formatCount(totalVisits)} ${totalVisits === 1 ? t.visitSingular : t.visitPlural}</span>`;
      counterEl.style.display = "inline-flex";
    }

    updateCountLabel();

    document.querySelectorAll("[data-article-views]").forEach((el) => {
      const id = el.getAttribute("data-article-views");
      const count = getArticleReads(id);
      if (count !== null) {
        el.innerHTML = `${EYE_ICON_SVG}<span>${formatCount(count)}</span>`;
        el.style.display = "inline-flex";
      }
    });

    if (state.activeArticleId) {
      const modalViewsEl = document.getElementById("article-modal-views");
      const count = getArticleReads(state.activeArticleId);
      if (modalViewsEl && count !== null) {
        modalViewsEl.innerHTML = `· ${EYE_ICON_SVG}<span>${formatReadsText(count)}</span>`;
        modalViewsEl.style.display = "inline-flex";
      }
      updateArticleLikeUi(state.activeArticleId);
    }
  }

  async function initStats() {
    if (window.location.protocol !== "http:" && window.location.protocol !== "https:") return;
    const statsBase = slcConfig.statsUrl || "/wp-json/slc/v1/stats";
    const sessionKey = "slc_hit_artpage_v1";
    let alreadyCounted = false;
    try { alreadyCounted = Boolean(sessionStorage.getItem(sessionKey)); } catch (_) {}

    try {
      const resp = alreadyCounted
        ? await fetch(statsBase, { cache: "no-store" })
        : await fetch(`${statsBase}/hit`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ type: "articles_page" }),
            cache: "no-store"
          });
      if (!resp.ok) return;
      const data = await resp.json();
      if (data && data.ok) {
        if (!alreadyCounted) {
          try { sessionStorage.setItem(sessionKey, "1"); } catch (_) {}
        }
        state.stats = data;
        updateStatsUi();
      }
    } catch (_) {}
  }

  async function recordArticleRead(articleId) {
    if (window.location.protocol !== "http:" && window.location.protocol !== "https:") return;
    const idStr = String(articleId || "").toLowerCase();
    if (!idStr) return;
    const statsBase = slcConfig.statsUrl || "/wp-json/slc/v1/stats";
    const sessionKey = `slc_hit_art_${idStr}`;
    let alreadyCounted = false;
    try { alreadyCounted = Boolean(sessionStorage.getItem(sessionKey)); } catch (_) {}

    if (alreadyCounted && state.stats) {
      updateStatsUi();
      return;
    }

    try {
      const resp = alreadyCounted
        ? await fetch(statsBase, { cache: "no-store" })
        : await fetch(`${statsBase}/hit`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ type: "article", id: idStr }),
            cache: "no-store"
          });
      if (!resp.ok) return;
      const data = await resp.json();
      if (data && data.ok) {
        if (!alreadyCounted) {
          try { sessionStorage.setItem(sessionKey, "1"); } catch (_) {}
        }
        state.stats = data;
        updateStatsUi();
      }
    } catch (_) {}
  }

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
    updateStatsUi();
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
    const modalViewsEl = document.getElementById("article-modal-views");
    if (modalViewsEl) {
      const currentReads = getArticleReads(article.id);
      if (currentReads !== null) {
        modalViewsEl.innerHTML = `· ${EYE_ICON_SVG}<span>${formatReadsText(currentReads)}</span>`;
        modalViewsEl.style.display = "inline-flex";
      } else {
        modalViewsEl.style.display = "none";
      }
    }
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
    const shareUrl = `${window.location.origin}/articulos/${encodeURIComponent(article.slug || article.id)}/`;
    const shareText = `${article.title} — Raoul Le Chevallier`;

    const waEl = document.getElementById("share-whatsapp");
    const igEl = document.getElementById("share-instagram");
    const liEl = document.getElementById("share-linkedin");
    const xEl = document.getElementById("share-x");
    const fbEl = document.getElementById("share-facebook");
    const mailEl = document.getElementById("share-email");
    const copyEl = document.getElementById("share-copy");

    if (waEl) waEl.href = `https://wa.me/?text=${encodeURIComponent(`${shareText}\n${shareUrl}`)}`;
    if (igEl) {
      igEl.textContent = "Instagram";
      igEl.onclick = async (e) => {
        e.stopPropagation();
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(shareUrl);
          }
        } catch (_) {}

        const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || "");
        if (isMobile && typeof navigator.share === "function") {
          try {
            await navigator.share({ title: article.title, text: shareText, url: shareUrl });
            if (sharePopover) sharePopover.classList.remove("open");
            if (shareBtn) shareBtn.setAttribute("aria-expanded", "false");
            return;
          } catch (_) {}
        }

        igEl.textContent = t.shareInstagramCopied;
        window.open("https://www.instagram.com/", "_blank", "noopener");
        setTimeout(() => {
          igEl.textContent = "Instagram";
          if (sharePopover) sharePopover.classList.remove("open");
          if (shareBtn) shareBtn.setAttribute("aria-expanded", "false");
        }, 1800);
      };
    }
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

    const likeBtn = document.getElementById("article-like-btn");
    if (likeBtn) {
      updateArticleLikeUi(article.id);
      likeBtn.onclick = () => toggleArticleLike(article.id);
    }
    renderRecommendedArticles(article);

    const dialog = document.querySelector("#article-modal .article-reader-dialog");
    const progressEl = document.getElementById("article-read-progress");
    if (progressEl) progressEl.style.width = "0%";
    if (dialog) {
      dialog.scrollTop = 0;
      if (!dialog.dataset.progressBound) {
        dialog.dataset.progressBound = "1";
        dialog.addEventListener("scroll", () => {
          const fill = document.getElementById("article-read-progress");
          if (!fill) return;
          const max = dialog.scrollHeight - dialog.clientHeight;
          const pct = max > 0 ? Math.min(100, Math.max(0, (dialog.scrollTop / max) * 100)) : 100;
          fill.style.width = `${pct}%`;
        }, { passive: true });
      }
    }

    document.getElementById("article-modal").classList.add("open");
    document.body.style.overflow = "hidden";
    recordArticleRead(article.id);

    if (!state.defaultDocTitle) {
      state.defaultDocTitle = document.title;
    }
    document.title = `${article.title} — Raoul Le Chevallier | Studio Le Chevallier`;

    try {
      if (window.location.protocol === "http:" || window.location.protocol === "https:") {
        window.history.replaceState({}, "", `/articulos/${encodeURIComponent(article.slug || article.id)}/`);
      }
    } catch (_) {}
  }

  function closeArticleModal() {
    state.activeArticleId = null;
    if (state.defaultDocTitle) {
      document.title = state.defaultDocTitle;
    }
    const sharePopover = document.getElementById("article-share-popover");
    const shareBtn = document.getElementById("article-share-btn");
    if (sharePopover) sharePopover.classList.remove("open");
    if (shareBtn) shareBtn.setAttribute("aria-expanded", "false");
    document.getElementById("article-modal").classList.remove("open");
    document.body.style.overflow = "";
    try {
      if (window.location.protocol === "http:" || window.location.protocol === "https:") {
        window.history.replaceState({}, "", "/articulos/");
      }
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

    if (state.sort === "reads") {
      filtered.sort((a, b) => (getArticleReads(b.id) || 0) - (getArticleReads(a.id) || 0));
    } else if (state.sort === "likes") {
      filtered.sort((a, b) => getArticleLikes(b.id) - getArticleLikes(a.id));
    }

    document.querySelectorAll("#articles-sort-group [data-sort]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.sort === state.sort);
    });

    state.filteredList = filtered;
    updateCountLabel();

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
                <span class="article-meta-left">
                  <span>${sourceLabel} · ${a.readMinutes || 3} min</span>
                  <span class="article-views-inline" data-article-views="${a.id}" style="display: none;"></span>
                </span>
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

    updateStatsUi();
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang;
      try { localStorage.setItem("slc_lang", state.lang); } catch (_) {}
      applyTranslations();
  initStats();
    });
  });

  const searchEl = document.getElementById("articles-search");
  if (searchEl) {
    searchEl.addEventListener("input", (e) => {
      state.query = e.target.value;
      renderArticles();
    });
  }

  document.querySelectorAll("#articles-sort-group [data-sort]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.sort = btn.dataset.sort;
      renderArticles();
    });
  });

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
  initStats();

  // Deep-link support: /articulos/<slug>/ or /articulos/?nota=<slug-or-id> opens the article reader directly
  try {
    const pathMatch = window.location.pathname.match(/^\/articulos\/([^/]+)\/?$/i);
    const params = new URLSearchParams(window.location.search);
    const initialNota = (pathMatch && decodeURIComponent(pathMatch[1])) || params.get("nota");
    if (initialNota) {
      openArticleModal(initialNota);
    }
  } catch (_) {}
})();
