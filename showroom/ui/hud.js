import { resolveAssetUrl } from '../three/textures.js?v=5';

export function createShowroomHUD({
  catalog,
  stations,
  initialStation,
  onSelectStation,
  onChangeItemMedia,
  onToggleAutoRotate,
  onToggleHotspots,
}) {
  const root = document.getElementById('hud-root');
  let lang = 'es';
  let activeStationId = initialStation.id;
  let activeItem = null;
  let activeMediaIdx = 0;
  let isAutoRotate = false;
  let hotspotsVisible = true;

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
      rotate: 'Girar',
      pins: 'Guías',
      hint: 'Arrastra para orbitar · Clic en cualquier figura, cuadro o pantalla · Teclas 1-5',
      openPortfolio: 'Ver en Portafolio ↗',
      openLive: 'Abrir proyecto en vivo ↗',
      openArtstation: 'Ver en ArtStation ↗',
      canvaBadge: 'CANVA GALLERY',
      webBadge: 'STUDIOLECHEVALLIER.COM',
      liveSyncHint: '✦ Cambia de lámina para actualizar el marco 3D en vivo',
      prev: '◀ Anterior',
      next: 'Siguiente ▶',
    },
    en: {
      sub: '3D SHOWROOM · TOY & COMIC SHOP',
      back: '← Site',
      rotate: 'Orbit',
      pins: 'Pins',
      hint: 'Drag to orbit · Click any figure, frame or screen · Keys 1-5',
      openPortfolio: 'View in Portfolio ↗',
      openLive: 'Open live project ↗',
      openArtstation: 'View on ArtStation ↗',
      canvaBadge: 'CANVA GALLERY',
      webBadge: 'STUDIOLECHEVALLIER.COM',
      liveSyncHint: '✦ Switch slides to update the 3D frame live',
      prev: '◀ Prev',
      next: 'Next ▶',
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

    <div class="hud-minimal-hint" id="hud-minimal-hint">${COPY.es.hint}</div>
  `;

  const stationsEl = document.getElementById('hud-stations');
  const tooltipEl = document.getElementById('hud-tooltip');
  const tooltipTag = document.getElementById('tooltip-tag');
  const tooltipTitle = document.getElementById('tooltip-title');
  const tooltipSub = document.getElementById('tooltip-sub');
  const toastEl = document.getElementById('hud-toast');
  const drawerEl = document.getElementById('inspector-drawer');
  const inspKicker = document.getElementById('insp-kicker');
  const inspTitle = document.getElementById('insp-title');
  const inspBody = document.getElementById('insp-body');
  const btnRotate = document.getElementById('btn-rotate');
  const btnHotspots = document.getElementById('btn-hotspots');
  const btnLang = document.getElementById('btn-lang');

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

  function renderMediaStage(container, mediaItem) {
    if (!mediaItem || !container) return;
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

  function getGallery(item) {
    return Array.isArray(item.mediaGallery) && item.mediaGallery.length > 0
      ? item.mediaGallery
      : [{ type: 'image', src: item.image, label: 'Vista' }];
  }

  function selectSlide(idx) {
    if (!activeItem) return;
    const gallery = getGallery(activeItem);
    const nextIdx = ((idx % gallery.length) + gallery.length) % gallery.length;
    activeMediaIdx = nextIdx;
    const mediaItem = gallery[nextIdx];

    const stageEl = document.getElementById('insp-stage');
    renderMediaStage(stageEl, mediaItem);

    const counterEl = document.getElementById('insp-slide-counter');
    if (counterEl) {
      counterEl.textContent = `${nextIdx + 1} / ${gallery.length}`;
    }

    const thumbsEl = document.getElementById('insp-thumbs');
    if (thumbsEl) {
      thumbsEl.querySelectorAll('.inspector-thumb-btn').forEach((b) => {
        b.classList.toggle('active', Number(b.dataset.midx) === nextIdx);
      });
    }

    // Update the live 3D frame / monitor / vitrine / hero pedestal in real time!
    if (typeof onChangeItemMedia === 'function') {
      onChangeItemMedia(activeItem, mediaItem, nextIdx);
    }
  }

  function openInspector(item, initialSlideIdx = 0) {
    if (!item) return;
    activeItem = item;
    const gallery = getGallery(item);
    activeMediaIdx = Math.max(0, Math.min(initialSlideIdx, gallery.length - 1));

    const t = COPY[lang];
    const locale = item[lang] || item.es || {};
    const isCanva = item.origin === 'canva';

    inspKicker.className = `inspector-kicker ${isCanva ? 'canva' : ''}`;
    inspKicker.textContent = isCanva ? `✦ ${t.canvaBadge}` : `◆ ${item.zoneTag} · ${t.webBadge}`;
    inspTitle.textContent = item.title;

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
          ? `<div class="inspector-slide-nav">
              <button type="button" class="slide-arrow-btn" id="insp-prev">${t.prev}</button>
              <span class="slide-counter" id="insp-slide-counter">${activeMediaIdx + 1} / ${gallery.length}</span>
              <button type="button" class="slide-arrow-btn" id="insp-next">${t.next}</button>
            </div>
            <div class="inspector-live-hint">${t.liveSyncHint}</div>
            <div class="inspector-thumbs" id="insp-thumbs">
              ${gallery
                .map(
                  (m, idx) =>
                    `<button type="button" class="inspector-thumb-btn ${idx === activeMediaIdx ? 'active' : ''}" data-midx="${idx}">${m.type === 'video' || m.type === 'youtube' ? '▶ ' : ''}${m.label || `#${idx + 1}`}</button>`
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
    renderMediaStage(stageEl, gallery[activeMediaIdx]);

    const prevBtn = document.getElementById('insp-prev');
    const nextBtn = document.getElementById('insp-next');
    if (prevBtn) prevBtn.addEventListener('click', () => selectSlide(activeMediaIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => selectSlide(activeMediaIdx + 1));

    const thumbsEl = document.getElementById('insp-thumbs');
    if (thumbsEl) {
      thumbsEl.querySelectorAll('.inspector-thumb-btn').forEach((btn) => {
        btn.addEventListener('click', () => selectSlide(Number(btn.dataset.midx)));
      });
    }

    drawerEl.classList.add('open');
  }

  function closeInspector() {
    drawerEl.classList.remove('open');
    activeItem = null;
    const stageEl = document.getElementById('insp-stage');
    if (stageEl) stageEl.innerHTML = '';
  }

  function isInspectorOpen() {
    return drawerEl.classList.contains('open') && Boolean(activeItem);
  }

  function stepSlide(delta) {
    if (!isInspectorOpen()) return;
    selectSlide(activeMediaIdx + delta);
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
    document.getElementById('lbl-rotate').textContent = t.rotate;
    document.getElementById('lbl-pins').textContent = t.pins;
    document.getElementById('btn-back-web').textContent = t.back;
    document.getElementById('hud-minimal-hint').textContent = t.hint;
    renderStations();
    if (drawerEl.classList.contains('open') && activeItem) {
      openInspector(activeItem, activeMediaIdx);
    }
  }

  document.getElementById('insp-close').addEventListener('click', closeInspector);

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

  renderStations();

  return {
    setActiveStation,
    openInspector,
    closeInspector,
    isInspectorOpen,
    stepSlide,
    showTooltip,
    showToast,
  };
}
