import { resolveAssetUrl } from '../three/textures.js?v=3';

export function createShowroomHUD({
  catalog,
  stations,
  initialStation,
  onSelectStation,
  onSelectItem,
  onToggleNeon,
  onToggleAutoRotate,
  onToggleHotspots,
}) {
  const root = document.getElementById('hud-root');
  let lang = 'es';
  let activeStationId = initialStation.id;
  let activeCategory = 'all';
  let activeItemId = null;
  let isNeon = false;
  let isAutoRotate = false;
  let hotspotsVisible = true;
  let railCollapsed = false;

  const homeHref =
    typeof window !== 'undefined' && window.SLC_CONFIG && window.SLC_CONFIG.homeUrl
      ? window.SLC_CONFIG.homeUrl
      : 'index.html';
  const portfolioHref =
    typeof window !== 'undefined' && window.SLC_CONFIG && window.SLC_CONFIG.portfolioUrl
      ? window.SLC_CONFIG.portfolioUrl
      : 'portafolio.html';

  const COPY = {
    es: {
      sub: 'SHOWROOM 3D · TOY & COMIC SHOP',
      back: '← Web',
      neon: 'Neón',
      warm: 'Galería',
      rotate: 'Girar',
      pins: 'Guías',
      all: 'Todo',
      rig: 'Figuras 3D',
      '2d': 'Cómics 2D',
      canva: '✦ Canva',
      arcade: 'Arcade & Motion',
      web: 'Web & Apps',
      marketing: 'Marcas',
      hint: 'Arrastra para orbitar · Clic en cualquier obra · Teclas 1-5',
      hideRail: 'Ocultar estante ↓',
      showRail: 'Abrir catálogo ↑',
      openPortfolio: 'Ver en Portafolio ↗',
      openLive: 'Abrir proyecto en vivo ↗',
      openArtstation: 'Ver en ArtStation ↗',
      canvaBadge: 'ARTE ORIGINAL DE CANVA',
      webBadge: 'PUBLICADO EN STUDIOLECHEVALLIER.COM',
    },
    en: {
      sub: '3D SHOWROOM · TOY & COMIC SHOP',
      back: '← Site',
      neon: 'Neon',
      warm: 'Gallery',
      rotate: 'Orbit',
      pins: 'Pins',
      all: 'All',
      rig: '3D Figures',
      '2d': '2D Comics',
      canva: '✦ Canva',
      arcade: 'Arcade & Motion',
      web: 'Web & Apps',
      marketing: 'Brands',
      hint: 'Drag to orbit · Click any artwork · Keys 1-5',
      hideRail: 'Hide shelf ↓',
      showRail: 'Open catalog ↑',
      openPortfolio: 'View in Portfolio ↗',
      openLive: 'Open live project ↗',
      openArtstation: 'View on ArtStation ↗',
      canvaBadge: 'CANVA ORIGINAL ARTWORK',
      webBadge: 'LIVE ON STUDIOLECHEVALLIER.COM',
    },
  };

  root.innerHTML = `
    <header class="hud-topbar">
      <a class="hud-brand-pill" href="${homeHref}" target="_top" title="Volver a Studio Le Chevallier">
        <span class="hud-brand-mark">LC</span>
        <span class="hud-brand-copy">
          <span class="hud-brand-name">Studio Le Chevallier</span>
          <span class="hud-brand-sub" id="hud-brand-sub">${COPY.es.sub}</span>
        </span>
      </a>

      <nav class="hud-stations" id="hud-stations" aria-label="Zonas del Showroom"></nav>

      <div class="hud-controls">
        <button type="button" class="hud-icon-btn" id="btn-lighting" title="Cambiar iluminación Galería / Neón">✦ <span id="lbl-lighting">${COPY.es.neon}</span></button>
        <button type="button" class="hud-icon-btn" id="btn-rotate" title="Auto-rotación suave">↻ <span id="lbl-rotate">${COPY.es.rotate}</span></button>
        <button type="button" class="hud-icon-btn active" id="btn-hotspots" title="Mostrar/ocultar marcadores 3D">◎ <span id="lbl-pins">${COPY.es.pins}</span></button>
        <button type="button" class="hud-icon-btn" id="btn-lang" title="Cambiar idioma">ES/EN</button>
        <a class="hud-icon-btn" href="${homeHref}" target="_top" id="btn-back-web">${COPY.es.back}</a>
      </div>
    </header>

    <div class="hud-tooltip" id="hud-tooltip">
      <div class="tooltip-tag" id="tooltip-tag"></div>
      <div class="tooltip-title" id="tooltip-title"></div>
      <div class="tooltip-sub" id="tooltip-sub"></div>
    </div>

    <div class="hud-toast" id="hud-toast"></div>

    <aside class="inspector-drawer" id="inspector-drawer" aria-live="polite">
      <div class="inspector-header">
        <div>
          <div class="inspector-kicker" id="insp-kicker"></div>
          <h2 class="inspector-title" id="insp-title"></h2>
        </div>
        <button type="button" class="inspector-close" id="insp-close" aria-label="Cerrar">✕</button>
      </div>
      <div class="inspector-body" id="insp-body"></div>
    </aside>

    <section class="hud-bottom-dock">
      <div class="dock-toolbar">
        <div class="dock-filters" id="dock-filters"></div>
        <div class="dock-hint">
          <span id="dock-hint-text">${COPY.es.hint}</span>
          <span>·</span>
          <button type="button" class="dock-toggle-btn" id="dock-toggle-btn">${COPY.es.hideRail}</button>
        </div>
      </div>
      <div class="dock-rail" id="dock-rail"></div>
    </section>
  `;

  const stationsEl = document.getElementById('hud-stations');
  const filtersEl = document.getElementById('dock-filters');
  const railEl = document.getElementById('dock-rail');
  const tooltipEl = document.getElementById('hud-tooltip');
  const tooltipTag = document.getElementById('tooltip-tag');
  const tooltipTitle = document.getElementById('tooltip-title');
  const tooltipSub = document.getElementById('tooltip-sub');
  const toastEl = document.getElementById('hud-toast');
  const drawerEl = document.getElementById('inspector-drawer');
  const inspKicker = document.getElementById('insp-kicker');
  const inspTitle = document.getElementById('insp-title');
  const inspBody = document.getElementById('insp-body');
  const btnLighting = document.getElementById('btn-lighting');
  const btnRotate = document.getElementById('btn-rotate');
  const btnHotspots = document.getElementById('btn-hotspots');
  const btnLang = document.getElementById('btn-lang');
  const dockToggleBtn = document.getElementById('dock-toggle-btn');

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('visible'), 3200);
  }

  function renderStations() {
    stationsEl.innerHTML = stations
      .map(
        (st, i) => `
      <button type="button" class="station-btn ${st.id === activeStationId ? 'active' : ''}" data-station="${st.id}">
        <span class="station-num">0${i + 1}</span>
        <span>${lang === 'en' ? st.labelEn.split('·')[0].trim() : st.shortLabel}</span>
      </button>
    `
      )
      .join('');

    stationsEl.querySelectorAll('.station-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        onSelectStation(btn.dataset.station);
      });
    });
  }

  function matchesFilter(item, filterKey) {
    if (filterKey === 'all') return true;
    if (filterKey === 'canva') return item.origin === 'canva';
    if (filterKey === 'arcade') return item.category === 'other' || item.category === 'motion';
    return item.category === filterKey;
  }

  function renderFilters() {
    const t = COPY[lang];
    const filters = [
      { key: 'all', label: `${t.all} (${catalog.length})` },
      { key: 'canva', label: `${t.canva} (${catalog.filter((c) => c.origin === 'canva').length})`, cls: 'canva-chip' },
      { key: 'rig', label: t.rig },
      { key: '2d', label: t['2d'] },
      { key: 'arcade', label: t.arcade },
      { key: 'web', label: t.web },
      { key: 'marketing', label: t.marketing },
    ];

    filtersEl.innerHTML = filters
      .map(
        (f) => `
      <button type="button" class="filter-chip ${f.cls || ''} ${activeCategory === f.key ? 'active' : ''}" data-filter="${f.key}">
        ${f.label}
      </button>
    `
      )
      .join('');

    filtersEl.querySelectorAll('.filter-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.filter;
        renderFilters();
        renderRail();
      });
    });
  }

  function renderRail() {
    const filtered = catalog.filter((item) => matchesFilter(item, activeCategory));
    railEl.innerHTML = filtered
      .map((item) => {
        const isCanva = item.origin === 'canva';
        const thumb = resolveAssetUrl(item.image);
        return `
          <button type="button" class="rail-card ${item.id === activeItemId ? 'active' : ''}" data-item="${item.id}">
            <div class="rail-thumb">
              <img src="${thumb}" alt="${item.title}" loading="lazy" />
              <span class="rail-source-badge ${isCanva ? 'canva' : ''}">${isCanva ? 'CANVA' : item.zoneTag}</span>
            </div>
            <div class="rail-title">${item.title}</div>
            <div class="rail-sub">${item.shelfLabel || item.sourceLabel}</div>
          </button>
        `;
      })
      .join('');

    railEl.querySelectorAll('.rail-card').forEach((card) => {
      card.addEventListener('click', () => {
        const item = catalog.find((c) => c.id === card.dataset.item);
        if (item) onSelectItem(item, { flyToItem: true });
      });
    });
  }

  function renderMediaStage(container, mediaItem) {
    if (!mediaItem) return;
    if (mediaItem.type === 'video') {
      const src = resolveAssetUrl(mediaItem.src);
      const poster = mediaItem.poster ? resolveAssetUrl(mediaItem.poster) : '';
      container.innerHTML = `<video src="${src}" ${poster ? `poster="${poster}"` : ''} controls autoplay loop muted playsinline></video>`;
    } else if (mediaItem.type === 'youtube' && mediaItem.videoId) {
      container.innerHTML = `<iframe src="https://www.youtube.com/embed/${mediaItem.videoId}?rel=0" title="Video" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    } else {
      const src = resolveAssetUrl(mediaItem.src);
      container.innerHTML = `<img src="${src}" alt="${mediaItem.label || ''}" />`;
    }
  }

  function openInspector(item) {
    if (!item) return;
    activeItemId = item.id;
    renderRail();

    const t = COPY[lang];
    const locale = item[lang] || item.es || {};
    const isCanva = item.origin === 'canva';

    inspKicker.className = `inspector-kicker ${isCanva ? 'canva' : ''}`;
    inspKicker.textContent = isCanva ? `✦ ${t.canvaBadge}` : `◆ ${item.zoneTag} · ${t.webBadge}`;
    inspTitle.textContent = item.title;

    const gallery = Array.isArray(item.mediaGallery) && item.mediaGallery.length > 0
      ? item.mediaGallery
      : [{ type: 'image', src: item.image, label: 'Vista' }];

    const descParagraphs = Array.isArray(locale.description)
      ? locale.description
      : locale.excerpt
        ? [locale.excerpt]
        : [];

    const toolsHtml = (item.tools || [])
      .map((tool) => `<span class="inspector-tool-pill">${tool}</span>`)
      .join('');

    const actions = [];
    if (item.liveUrl) {
      actions.push(`<a class="inspector-btn primary" href="${item.liveUrl}" target="_blank" rel="noopener">${t.openLive}</a>`);
    }
    if (item.artstationUrl) {
      actions.push(`<a class="inspector-btn secondary" href="${item.artstationUrl}" target="_blank" rel="noopener">${t.openArtstation}</a>`);
    }
    if (Array.isArray(item.videos)) {
      item.videos.forEach((v) => {
        if (v.url && v.url.includes('itch.io')) {
          actions.push(`<a class="inspector-btn primary" href="${v.url}" target="_blank" rel="noopener">${v.label}</a>`);
        }
      });
    }
    if (!isCanva) {
      const projLink =
        typeof window !== 'undefined' && window.SLC_CONFIG && window.SLC_CONFIG.homeUrl
          ? `${window.SLC_CONFIG.homeUrl}proyecto/${encodeURIComponent(item.id)}/`
          : `${portfolioHref}`;
      actions.push(`<a class="inspector-btn secondary" href="${projLink}" target="_top">${t.openPortfolio}</a>`);
    }

    inspBody.innerHTML = `
      <div class="inspector-stage" id="insp-stage"></div>
      ${
        gallery.length > 1
          ? `<div class="inspector-thumbs" id="insp-thumbs">
              ${gallery
                .map(
                  (m, idx) =>
                    `<button type="button" class="inspector-thumb-btn ${idx === 0 ? 'active' : ''}" data-midx="${idx}">${m.type === 'video' || m.type === 'youtube' ? '▶ ' : ''}${m.label || `#${idx + 1}`}</button>`
                )
                .join('')}
            </div>`
          : ''
      }
      ${locale.role ? `<div class="inspector-role">${locale.role}</div>` : ''}
      ${descParagraphs.map((p) => `<p class="inspector-desc">${p}</p>`).join('')}
      <div class="inspector-tools">${toolsHtml}</div>
      ${actions.length ? `<div class="inspector-actions">${actions.join('')}</div>` : ''}
    `;

    const stageEl = document.getElementById('insp-stage');
    renderMediaStage(stageEl, gallery[0]);

    const thumbsEl = document.getElementById('insp-thumbs');
    if (thumbsEl) {
      thumbsEl.querySelectorAll('.inspector-thumb-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.midx);
          thumbsEl.querySelectorAll('.inspector-thumb-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          renderMediaStage(stageEl, gallery[idx]);
        });
      });
    }

    drawerEl.classList.add('open');
  }

  function closeInspector() {
    drawerEl.classList.remove('open');
    // Stop any playing video when closed
    const stageEl = document.getElementById('insp-stage');
    if (stageEl) stageEl.innerHTML = '';
  }

  function showTooltip(hit, clientX, clientY) {
    if (!hit) {
      tooltipEl.classList.remove('visible');
      return;
    }
    tooltipTag.textContent = hit.tag || 'STUDIO LC';
    tooltipTag.className = `tooltip-tag ${hit.isCanva ? 'cyan' : ''}`;
    tooltipTitle.textContent = hit.title || '';
    tooltipSub.textContent = hit.subtitle || '';

    const x = Math.min(window.innerWidth - 280, Math.max(12, clientX));
    const y = Math.min(window.innerHeight - 110, Math.max(12, clientY));
    tooltipEl.style.left = `${x}px`;
    tooltipEl.style.top = `${y}px`;
    tooltipEl.classList.add('visible');
  }

  function setActiveStation(stationId) {
    activeStationId = stationId;
    renderStations();
  }

  function refreshStaticLabels() {
    const t = COPY[lang];
    document.getElementById('hud-brand-sub').textContent = t.sub;
    document.getElementById('lbl-lighting').textContent = isNeon ? t.warm : t.neon;
    document.getElementById('lbl-rotate').textContent = t.rotate;
    document.getElementById('lbl-pins').textContent = t.pins;
    document.getElementById('btn-back-web').textContent = t.back;
    document.getElementById('dock-hint-text').textContent = t.hint;
    dockToggleBtn.textContent = railCollapsed ? t.showRail : t.hideRail;
    renderStations();
    renderFilters();
    renderRail();
    if (drawerEl.classList.contains('open') && activeItemId) {
      const current = catalog.find((c) => c.id === activeItemId);
      if (current) openInspector(current);
    }
  }

  // Wire buttons
  document.getElementById('insp-close').addEventListener('click', closeInspector);

  btnLighting.addEventListener('click', () => {
    isNeon = !isNeon;
    btnLighting.classList.toggle('active', isNeon);
    onToggleNeon(isNeon);
    refreshStaticLabels();
  });

  btnRotate.addEventListener('click', () => {
    isAutoRotate = !isAutoRotate;
    btnRotate.classList.toggle('active', isAutoRotate);
    onToggleAutoRotate(isAutoRotate);
  });

  btnHotspots.addEventListener('click', () => {
    hotspotsVisible = !hotspotsVisible;
    btnHotspots.classList.toggle('active', hotspotsVisible);
    onToggleHotspots(hotspotsVisible);
  });

  btnLang.addEventListener('click', () => {
    lang = lang === 'es' ? 'en' : 'es';
    refreshStaticLabels();
  });

  dockToggleBtn.addEventListener('click', () => {
    railCollapsed = !railCollapsed;
    railEl.classList.toggle('collapsed', railCollapsed);
    refreshStaticLabels();
  });

  renderStations();
  renderFilters();
  renderRail();

  return {
    setActiveStation,
    openInspector,
    closeInspector,
    showTooltip,
    showToast,
  };
}
