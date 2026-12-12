// Studio Le Chevallier — Interactive Curated Portfolio Experience (/portafolio/)

(function () {
  const DISCIPLINES = [
    {
      id: "rig",
      num: "01",
      label: "Rigging 3D",
      accent: "rig",
      heroProjectId: "centinel-ball-robot",
      tagline: "Rigs mecánicos, bípedos, cuadrúpedos y faciales construidos para producción en Maya y Blender."
    },
    {
      id: "web",
      num: "02",
      label: "Diseño Web & Apps",
      accent: "web",
      heroProjectId: "save-democracy-web",
      tagline: "Plataformas interactivas, experiencias de marca y sitios web publicados en producción."
    },
    {
      id: "motion",
      num: "03",
      label: "Motion Logos",
      accent: "motion",
      heroProjectId: "louvet-motion-logos",
      tagline: "Logotipos animados en 3D y 2D con identidad en movimiento y reproducción inmediata."
    },
    {
      id: "marketing",
      num: "04",
      label: "Branding & Marca",
      accent: "marketing",
      heroProjectId: "bruna-brand-packaging",
      tagline: "Identidad visual, empaque editorial, manuales de marca y campañas digitales."
    },
    {
      id: "2d",
      num: "05",
      label: "Animación 2D",
      accent: "2d",
      heroProjectId: "pita-y-los-girasoles",
      tagline: "Cortos animados, narrativa cultural, ilustración y desarrollo visual."
    },
    {
      id: "other",
      num: "06",
      label: "Mapping & Juegos",
      accent: "other",
      heroProjectId: "videomapping-abstract-art",
      tagline: "Proyección arquitectónica en vivo sobre fachada y desarrollo de videojuegos indie."
    }
  ];

  const CATEGORY_LABELS = Object.fromEntries(DISCIPLINES.map((d) => [d.id, d.label]));

  const slcConfig = window.SLC_CONFIG || {};
  const assetBase = slcConfig.assetBase || "";
  const resolveAsset = (p) => (!p || /^(https?:|data:|\/)/i.test(p)) ? p : `${assetBase}${p}`;

  const projects = (window.STUDIO_PROJECTS || []).map((p) => ({
    ...p,
    image: resolveAsset(p.image),
    gallery: Array.isArray(p.gallery) ? p.gallery.map(resolveAsset) : p.gallery,
    mediaGallery: Array.isArray(p.mediaGallery)
      ? p.mediaGallery.map((m) => ({
          ...m,
          src: resolveAsset(m.src),
          poster: resolveAsset(m.poster)
        }))
      : p.mediaGallery
  }));

  const state = {
    activeDiscipline: "rig", // Starts curated & uncluttered on flagship Rigging 3D!
    showAllArchive: false,
    query: "",
    activeProjectId: null,
    selectModalSlide: null,
    getModalSlideIdx: null,
    defaultDocTitle: document.title
  };

  let showreelState = { open: false, idx: 0 };
  let lightboxState = { open: false, slides: [], idx: 0 };

  const SHOWREEL_CHAPTERS = [
    { projectId: "centinel-ball-robot", title: "Centinel Ball Robot", role: "Rigging Mecánico & Transformación", src: "https://cdn.artstation.com/p/video_sources/003/232/293/trans-rota-bola.mp4", poster: resolveAsset("assets/artstation/centinel-ball-robot.webp") },
    { projectId: "robomichael", title: "RoboMichael", role: "Rigging de Personaje & Válvulas", src: "https://cdn.artstation.com/p/video_sources/003/332/320/robotdani-final-0001.mp4", poster: resolveAsset("assets/artstation/robomichael.webp") },
    { projectId: "metal-sonic", title: "Metal Sonic", role: "Rigging Bípedo & Controles", src: "https://cdn.artstation.com/p/video_sources/003/324/579/metalsonic-rig-0001.mp4", poster: resolveAsset("assets/artstation/metal-sonic.webp") },
    { projectId: "louvet-motion-logos", title: "Louvet & Partners", role: "Motion Logo 3D", src: resolveAsset("assets/videos/louvet-3d-spin.mp4"), poster: resolveAsset("assets/louvet/louvet-motion-poster.webp") },
    { projectId: "chere-monterrey-motion", title: "Chère Monterrey", role: "Motion Branding & Identidad", src: resolveAsset("assets/videos/chere-logo2.mp4"), poster: resolveAsset("assets/louvet/chere-poster.webp") },
    { projectId: "pita-y-los-girasoles", title: "Pita y los Girasoles", role: "Animación 2D & Narrativa", src: "https://cdn.artstation.com/p/video_sources/003/221/518/portafolio-oficial-4.mp4", poster: resolveAsset("assets/artstation/pita-1.webp") }
  ];

  function getProjectPreviewVideo(p) {
    if (!p || !Array.isArray(p.mediaGallery)) return null;
    return p.mediaGallery.find((m) => m && m.type === "video" && typeof m.src === "string" && /\.mp4(\?|$)/i.test(m.src)) || null;
  }

  function bindHoverVideoAndTilt(root) {
    if (!root) return;
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    root.querySelectorAll("[data-project-id]").forEach((card) => {
      const thumb = card.querySelector(".project-thumb[data-preview-video]");
      if (thumb && !card.dataset.hoverVideoBound && !reduceMotion) {
        card.dataset.hoverVideoBound = "1";

        const stopPreview = () => {
          thumb.classList.remove("is-playing");
          const vid = thumb.querySelector("video.project-hover-video");
          if (vid) { try { vid.pause(); } catch (_) {} }
        };

        const startPreview = () => {
          const src = thumb.dataset.previewVideo;
          if (!src) return;
          let vid = thumb.querySelector("video.project-hover-video");
          if (!vid) {
            vid = document.createElement("video");
            vid.className = "project-hover-video";
            vid.muted = true;
            vid.defaultMuted = true;
            vid.loop = true;
            vid.playsInline = true;
            vid.preload = "metadata";
            vid.setAttribute("muted", "");
            vid.setAttribute("playsinline", "");
            vid.setAttribute("aria-hidden", "true");
            if (thumb.dataset.previewPoster) vid.poster = thumb.dataset.previewPoster;
            vid.src = src;
            vid.addEventListener("playing", () => {
              if (card.matches(":hover") || card.matches(":focus-within")) thumb.classList.add("is-playing");
            });
            thumb.appendChild(vid);
          }
          const playPromise = vid.play();
          if (playPromise && typeof playPromise.then === "function") {
            playPromise.then(() => {
              if (card.matches(":hover") || card.matches(":focus-within")) thumb.classList.add("is-playing");
            }).catch(() => {});
          }
        };

        card.addEventListener("pointerenter", (e) => {
          if (e.pointerType === "touch") return;
          startPreview();
        });
        card.addEventListener("pointerleave", stopPreview);
        card.addEventListener("focusin", startPreview);
        card.addEventListener("focusout", stopPreview);
      }

      // Subtle 3D perspective tilt + cursor spotlight
      if (!card.dataset.tiltBound && !reduceMotion) {
        card.dataset.tiltBound = "1";
        card.addEventListener("pointermove", (e) => {
          if (e.pointerType === "touch") return;
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width;
          const y = (e.clientY - r.top) / r.height;
          const rx = (0.5 - y) * 5.5;
          const ry = (x - 0.5) * 6.5;
          card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
          card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
          card.style.setProperty("--mx", `${(e.clientX - r.left).toFixed(0)}px`);
          card.style.setProperty("--my", `${(e.clientY - r.top).toFixed(0)}px`);
        }, { passive: true });
        card.addEventListener("pointerleave", () => {
          card.style.setProperty("--rx", "0deg");
          card.style.setProperty("--ry", "0deg");
        });
      }
    });
  }

  function renderStage() {
    const disc = DISCIPLINES.find((d) => d.id === state.activeDiscipline) || DISCIPLINES[0];
    const discProjects = projects.filter((p) => p.category === disc.id);
    const heroProj = projects.find((p) => p.id === disc.heroProjectId) || discProjects[0];
    if (!heroProj) return;

    document.body.setAttribute("data-accent", disc.accent);

    const stage = document.getElementById("port-stage");
    if (stage) {
      stage.classList.remove("stage-morph");
      void stage.offsetWidth;
      stage.classList.add("stage-morph");
    }

    const imgEl = document.getElementById("stage-img");
    const vidEl = document.getElementById("stage-video");
    const liveEl = document.getElementById("stage-live-badge");
    const previewVid = getProjectPreviewVideo(heroProj);

    if (imgEl) {
      imgEl.src = heroProj.image;
      imgEl.alt = heroProj.title;
    }

    if (vidEl) {
      if (previewVid && !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
        vidEl.poster = previewVid.poster || heroProj.image;
        vidEl.src = previewVid.src;
        vidEl.style.display = "block";
        vidEl.load();
        vidEl.play().catch(() => { vidEl.style.display = "none"; });
        if (liveEl) liveEl.style.display = "inline-flex";
      } else {
        vidEl.pause();
        vidEl.removeAttribute("src");
        vidEl.style.display = "none";
        if (liveEl) liveEl.style.display = "none";
      }
    }

    const numEl = document.getElementById("stage-num");
    const discEl = document.getElementById("stage-discipline");
    const titleEl = document.getElementById("stage-title");
    const tagEl = document.getElementById("stage-tagline");
    const toolsEl = document.getElementById("stage-tools");
    const inspectBtn = document.getElementById("stage-inspect-btn");

    if (numEl) numEl.textContent = `${disc.num} / 0${DISCIPLINES.length}`;
    if (discEl) discEl.textContent = `${disc.label} · ${discProjects.length} ${discProjects.length === 1 ? "obra" : "obras"}`;
    if (titleEl) titleEl.textContent = heroProj.title;
    if (tagEl) tagEl.textContent = (heroProj.es && heroProj.es.excerpt) || disc.tagline;
    if (toolsEl) {
      toolsEl.innerHTML = (heroProj.tools || [])
        .slice(0, 4)
        .map((tool) => `<span class="port-stage-tool">${tool}</span>`)
        .join("");
    }
    if (inspectBtn) {
      inspectBtn.onclick = () => openModal(heroProj.id);
    }
  }

  function renderDock() {
    const dock = document.getElementById("port-discipline-dock");
    if (!dock) return;

    dock.innerHTML = DISCIPLINES.map((disc) => {
      const discProjects = projects.filter((p) => p.category === disc.id);
      const coverProj = projects.find((p) => p.id === disc.heroProjectId) || discProjects[0];
      const active = !state.showAllArchive && !state.query.trim() && state.activeDiscipline === disc.id;
      return `
        <button type="button" class="port-dock-card ${active ? "active" : ""}" data-disc-id="${disc.id}" data-disc-accent="${disc.accent}" role="tab" aria-selected="${active}">
          <div class="port-dock-thumb">
            ${coverProj ? `<img src="${coverProj.image}" alt="${disc.label}" loading="lazy" />` : ""}
            <span class="port-dock-count">${discProjects.length}</span>
          </div>
          <div class="port-dock-meta">
            <span class="port-dock-num">${disc.num}</span>
            <span class="port-dock-name">${disc.label}</span>
          </div>
        </button>
      `;
    }).join("");

    dock.querySelectorAll("[data-disc-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeDiscipline = btn.dataset.discId;
        state.showAllArchive = false;
        state.query = "";
        const searchEl = document.getElementById("portfolio-search");
        if (searchEl) searchEl.value = "";
        updateAllToggleUi();
        renderStage();
        renderDock();
        renderShowcase();
      });
    });
  }

  function updateAllToggleUi() {
    const btn = document.getElementById("port-all-toggle");
    if (!btn) return;
    btn.classList.toggle("active", state.showAllArchive);
    btn.setAttribute("aria-pressed", String(state.showAllArchive));
    btn.textContent = state.showAllArchive ? "Volver a vista por disciplina" : `Ver archivo completo (${projects.length})`;
  }

  function cardHTML(p, isHeroTile) {
    const copy = p.es || p.en || { excerpt: "", role: "" };
    const previewVid = getProjectPreviewVideo(p);
    const videoAttrs = previewVid
      ? ` data-preview-video="${previewVid.src}" data-preview-poster="${previewVid.poster || p.image}"`
      : "";

    return `
      <button type="button" class="port-card ${isHeroTile ? "port-card-hero" : ""}" data-project-id="${p.id}">
        <div class="project-thumb port-card-media"${videoAttrs}>
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
          <div class="bento-scrim" aria-hidden="true"></div>
          <span class="bento-cat-pill">${CATEGORY_LABELS[p.category] || p.category}</span>
          ${previewVid ? `<span class="project-live-pill"><span class="live-dot"></span>LIVE</span>` : ""}
          <div class="port-card-overlay">
            <div class="port-card-top-line">
              <h3 class="port-card-title">${p.title}</h3>
              <span class="port-card-arrow" aria-hidden="true">↗</span>
            </div>
            <p class="port-card-excerpt">${copy.excerpt}</p>
            <div class="port-card-chips">
              ${(p.tools || []).slice(0, 3).map((tool) => `<span class="port-card-chip">${tool}</span>`).join("")}
            </div>
          </div>
        </div>
      </button>
    `;
  }

  function renderShowcase() {
    const grid = document.getElementById("portfolio-gallery");
    const eyebrowEl = document.getElementById("active-disc-eyebrow");
    const titleEl = document.getElementById("active-disc-title");
    const descEl = document.getElementById("active-disc-desc");
    if (!grid) return;

    const q = state.query.trim().toLowerCase();

    // 1. Search mode (searches across all 23 cleanly)
    if (q) {
      const found = projects.filter((p) => {
        const copy = p.es || {};
        const hay = `${p.title} ${p.source} ${(p.tools || []).join(" ")} ${copy.role || ""} ${copy.excerpt || ""}`.toLowerCase();
        return hay.includes(q);
      });
      if (eyebrowEl) eyebrowEl.textContent = "BÚSQUEDA GLOBAL";
      if (titleEl) titleEl.textContent = `Resultados para "${state.query.trim()}" (${found.length})`;
      if (descEl) descEl.textContent = "";

      grid.className = "port-curated-grid";
      grid.innerHTML = found.length
        ? found.map((p) => cardHTML(p, false)).join("")
        : `<div class="empty-state">No encontré obras con esa palabra. Prueba con Maya, Web, Bruna o Motion.</div>`;
    }
    // 2. Full Archive mode (cleanly grouped by discipline chapters, NOT an undifferentiated wall!)
    else if (state.showAllArchive) {
      if (eyebrowEl) eyebrowEl.textContent = "ARCHIVO ORGANIZADO POR CAPÍTULOS";
      if (titleEl) titleEl.textContent = `Todas las obras (${projects.length})`;
      if (descEl) descEl.textContent = "Cada disciplina agrupada en su propio capítulo visual.";

      grid.className = "port-archive-chapters";
      grid.innerHTML = DISCIPLINES.map((disc) => {
        const items = projects.filter((p) => p.category === disc.id);
        return `
          <div class="port-chapter" data-chapter-accent="${disc.accent}">
            <div class="port-chapter-head">
              <span class="port-chapter-num">${disc.num}</span>
              <h3 class="port-chapter-title">${disc.label}</h3>
              <span class="port-chapter-count">${items.length} ${items.length === 1 ? "obra" : "obras"}</span>
            </div>
            <div class="port-curated-grid">
              ${items.map((p, i) => cardHTML(p, i === 0 && items.length % 2 === 1 && items.length > 2)).join("")}
            </div>
          </div>
        `;
      }).join("");
    }
    // 3. Default Curated Active Discipline mode (spacious, focused, 2–7 works only!)
    else {
      const disc = DISCIPLINES.find((d) => d.id === state.activeDiscipline) || DISCIPLINES[0];
      const items = projects.filter((p) => p.category === disc.id);
      if (eyebrowEl) eyebrowEl.textContent = `${disc.num} · DISCIPLINA SELECCIONADA`;
      if (titleEl) titleEl.textContent = `${disc.label} (${items.length})`;
      if (descEl) descEl.textContent = disc.tagline;

      grid.className = "port-curated-grid port-fade-in";
      grid.innerHTML = items
        .map((p, idx) => cardHTML(p, idx === 0 && items.length >= 3))
        .join("");
    }

    grid.querySelectorAll("[data-project-id]").forEach((card) => {
      card.addEventListener("click", () => openModal(card.dataset.projectId));
    });
    bindHoverVideoAndTilt(grid);
  }

  function openModal(id) {
    const project = projects.find((p) => p.id === id);
    if (!project) return;
    state.activeProjectId = id;
    const copy = project.es || project.en || {};

    const modalImg = document.getElementById("modal-img");
    const modalVideo = document.getElementById("modal-video");
    const modalYoutube = document.getElementById("modal-youtube");
    const modalPrevBtn = document.getElementById("modal-prev-btn");
    const modalNextBtn = document.getElementById("modal-next-btn");
    const modalZoomBtn = document.getElementById("modal-zoom-btn");
    const galleryEl = document.getElementById("modal-gallery");

    function showMediaItem(item) {
      if (!item) return;
      if (item.type === "youtube" && modalYoutube) {
        modalVideo.pause();
        modalVideo.removeAttribute("src");
        modalVideo.style.display = "none";
        modalImg.style.display = "none";
        modalImg.classList.remove("zoomable");
        if (modalZoomBtn) modalZoomBtn.style.display = "none";
        modalYoutube.style.display = "block";
        modalYoutube.src = `https://www.youtube-nocookie.com/embed/${item.videoId}?rel=0`;
      } else if (item.type === "video") {
        if (modalYoutube) { modalYoutube.src = ""; modalYoutube.style.display = "none"; }
        modalImg.style.display = "none";
        modalImg.classList.remove("zoomable");
        if (modalZoomBtn) modalZoomBtn.style.display = "none";
        modalVideo.style.display = "block";
        modalVideo.poster = item.poster || project.image || "";
        modalVideo.src = item.src;
        modalVideo.load();
        modalVideo.play().catch(() => {});
      } else {
        modalVideo.pause();
        modalVideo.removeAttribute("src");
        modalVideo.style.display = "none";
        if (modalYoutube) { modalYoutube.src = ""; modalYoutube.style.display = "none"; }
        modalImg.style.display = "block";
        modalImg.classList.add("zoomable");
        modalImg.src = item.src;
        modalImg.alt = item.label || project.title;
        if (modalZoomBtn) modalZoomBtn.style.display = "inline-flex";
      }
    }

    let mediaItems = [];
    if (Array.isArray(project.mediaGallery) && project.mediaGallery.length) {
      mediaItems = project.mediaGallery;
    } else if (Array.isArray(project.gallery) && project.gallery.length) {
      mediaItems = project.gallery.map((src, idx) => ({ type: "image", src, label: `${idx + 1}` }));
    } else if (project.image) {
      mediaItems = [{ type: "image", src: project.image, label: project.title }];
    }

    const imageSlides = mediaItems
      .filter((m) => m && m.type !== "video" && m.type !== "youtube" && m.src)
      .map((m) => ({
        src: m.src,
        label: m.label && isNaN(Number(m.label)) ? `${project.title} — ${m.label}` : project.title
      }));

    let currentIdx = 0;
    const triggerCurrentLightbox = () => {
      const cur = mediaItems[currentIdx];
      if (!cur || cur.type === "video" || cur.type === "youtube" || !imageSlides.length) return;
      const imgIdx = Math.max(0, imageSlides.findIndex((s) => s.src === cur.src));
      openLightbox(imageSlides, imgIdx);
    };
    modalImg.onclick = triggerCurrentLightbox;
    if (modalZoomBtn) modalZoomBtn.onclick = triggerCurrentLightbox;

    function selectSlide(idx) {
      if (!mediaItems.length) return;
      currentIdx = (idx + mediaItems.length) % mediaItems.length;
      showMediaItem(mediaItems[currentIdx]);
      galleryEl.querySelectorAll(".modal-gallery-thumb").forEach((b) => {
        b.classList.toggle("active", Number(b.dataset.galleryIdx) === currentIdx);
      });
      const activeThumb = galleryEl.querySelector(`.modal-gallery-thumb[data-gallery-idx="${currentIdx}"]`);
      if (activeThumb) activeThumb.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
    }

    state.selectModalSlide = selectSlide;
    state.getModalSlideIdx = () => currentIdx;
    showMediaItem(mediaItems[0] || null);

    if (mediaItems.length > 1) {
      if (modalPrevBtn) { modalPrevBtn.style.display = "grid"; modalPrevBtn.onclick = () => selectSlide(currentIdx - 1); }
      if (modalNextBtn) { modalNextBtn.style.display = "grid"; modalNextBtn.onclick = () => selectSlide(currentIdx + 1); }
      galleryEl.style.display = "flex";
      galleryEl.innerHTML = mediaItems
        .map((item, idx) => {
          const isPlayable = item.type === "video" || item.type === "youtube";
          const thumbSrc = isPlayable ? (item.poster || project.image) : item.src;
          const badge = isPlayable
            ? `<span class="thumb-badge">▶ ${item.label || "Video"}</span>`
            : (item.label && isNaN(Number(item.label)) ? `<span class="thumb-badge">${item.label}</span>` : "");
          return `
            <button type="button" class="modal-gallery-thumb ${idx === 0 ? "active" : ""}" data-gallery-idx="${idx}">
              <img src="${thumbSrc}" alt="${item.label || project.title}" referrerpolicy="no-referrer" />
              ${badge}
            </button>
          `;
        })
        .join("");
      galleryEl.querySelectorAll("[data-gallery-idx]").forEach((thumbBtn) => {
        thumbBtn.addEventListener("click", () => selectSlide(Number(thumbBtn.dataset.galleryIdx)));
      });
    } else {
      if (modalPrevBtn) modalPrevBtn.style.display = "none";
      if (modalNextBtn) modalNextBtn.style.display = "none";
      galleryEl.style.display = "none";
      galleryEl.innerHTML = "";
    }

    document.getElementById("modal-cat").textContent = `${CATEGORY_LABELS[project.category] || project.category} · ${project.source}`;
    document.getElementById("modal-role").textContent = copy.role || "";
    document.getElementById("modal-title").textContent = project.title;

    const descEl = document.getElementById("modal-desc");
    descEl.innerHTML = Array.isArray(copy.description)
      ? copy.description.map((para) => `<p>${para}</p>`).join("")
      : `<p>${copy.description || copy.excerpt || ""}</p>`;

    const videosEl = document.getElementById("modal-videos");
    const videos = Array.isArray(project.videos) ? project.videos : [];
    if (videos.length) {
      videosEl.style.display = "flex";
      videosEl.innerHTML = videos.map((v) => `<a href="${v.url}" target="_blank" rel="noopener" class="video-link-btn">▶ ${v.label}</a>`).join("");
    } else {
      videosEl.style.display = "none";
      videosEl.innerHTML = "";
    }

    document.getElementById("modal-tools").innerHTML = (project.tools || [])
      .map((tool) => `<span class="stack-tag">${tool}</span>`)
      .join("");

    const liveBtn = document.getElementById("modal-live-btn");
    if (liveBtn) {
      if (project.liveUrl) { liveBtn.href = project.liveUrl; liveBtn.style.display = "inline-flex"; }
      else { liveBtn.style.display = "none"; }
    }

    const shareUrl = `${window.location.origin}/proyecto/${encodeURIComponent(project.id)}/`;
    const shareText = `${project.title} — Studio Le Chevallier`;

    const newTabBtn = document.getElementById("modal-newtab-btn");
    if (newTabBtn) newTabBtn.href = shareUrl;

    const shareBtn = document.getElementById("project-share-btn");
    const sharePopover = document.getElementById("project-share-popover");
    const pWa = document.getElementById("proj-share-whatsapp");
    const pIg = document.getElementById("proj-share-instagram");
    const pLi = document.getElementById("proj-share-linkedin");
    const pX = document.getElementById("proj-share-x");
    const pFb = document.getElementById("proj-share-facebook");
    const pMail = document.getElementById("proj-share-email");
    const pCopy = document.getElementById("proj-share-copy");

    if (pWa) pWa.href = `https://wa.me/?text=${encodeURIComponent(`${shareText}\n${shareUrl}`)}`;
    if (pIg) {
      pIg.textContent = "Instagram";
      pIg.onclick = async (e) => {
        e.stopPropagation();
        try { if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(shareUrl); } catch (_) {}
        const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || "");
        if (isMobile && typeof navigator.share === "function") {
          try {
            await navigator.share({ title: project.title, text: shareText, url: shareUrl });
            sharePopover?.classList.remove("open");
            shareBtn?.setAttribute("aria-expanded", "false");
            return;
          } catch (_) {}
        }
        pIg.textContent = "¡Enlace copiado! Abriendo Instagram...";
        window.open("https://www.instagram.com/", "_blank", "noopener");
        setTimeout(() => {
          pIg.textContent = "Instagram";
          sharePopover?.classList.remove("open");
          shareBtn?.setAttribute("aria-expanded", "false");
        }, 1800);
      };
    }
    if (pLi) pLi.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
    if (pX) pX.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
    if (pFb) pFb.href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
    if (pMail) pMail.href = `mailto:?subject=${encodeURIComponent(shareText)}&body=${encodeURIComponent(`${shareText}\n\n${shareUrl}`)}`;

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
    if (pCopy) {
      pCopy.textContent = "Copiar enlace";
      pCopy.onclick = (e) => {
        e.stopPropagation();
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(shareUrl).then(() => {
            pCopy.textContent = "¡Enlace copiado!";
            setTimeout(() => {
              pCopy.textContent = "Copiar enlace";
              sharePopover?.classList.remove("open");
              shareBtn?.setAttribute("aria-expanded", "false");
            }, 1400);
          }).catch(() => {});
        }
      };
    }

    document.title = `${project.title} — Studio Le Chevallier`;
    document.getElementById("project-modal").classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    state.activeProjectId = null;
    state.selectModalSlide = null;
    document.getElementById("project-share-popover")?.classList.remove("open");
    document.getElementById("project-share-btn")?.setAttribute("aria-expanded", "false");
    document.title = state.defaultDocTitle;
    const modalVideo = document.getElementById("modal-video");
    if (modalVideo) { modalVideo.pause(); modalVideo.removeAttribute("src"); }
    const modalYoutube = document.getElementById("modal-youtube");
    if (modalYoutube) { modalYoutube.src = ""; modalYoutube.style.display = "none"; }
    document.getElementById("project-modal").classList.remove("open");
    document.body.style.overflow = "";
  }

  function renderShowreelChapters() {
    const wrap = document.getElementById("showreel-chapters");
    if (!wrap) return;
    wrap.innerHTML = SHOWREEL_CHAPTERS.map((ch, i) => `
      <button type="button" class="showreel-chapter-btn ${i === showreelState.idx ? "active" : ""}" data-reel-idx="${i}" role="tab" aria-selected="${i === showreelState.idx}">
        <span class="showreel-chap-num">0${i + 1}</span>
        <span class="showreel-chap-name">${ch.title}</span>
        <span class="showreel-chap-role">${ch.role}</span>
      </button>
    `).join("");
    wrap.querySelectorAll("[data-reel-idx]").forEach((btn) => {
      btn.addEventListener("click", () => loadShowreelChapter(Number(btn.dataset.reelIdx)));
    });
  }

  function loadShowreelChapter(idx) {
    const total = SHOWREEL_CHAPTERS.length;
    showreelState.idx = (idx + total) % total;
    const ch = SHOWREEL_CHAPTERS[showreelState.idx];
    const vid = document.getElementById("showreel-video");
    document.getElementById("showreel-title").textContent = ch.title;
    document.getElementById("showreel-subtitle").textContent = ch.role;
    document.getElementById("showreel-counter").textContent = `0${showreelState.idx + 1} / 0${total}`;
    document.getElementById("showreel-progress-fill").style.width = "0%";
    document.getElementById("showreel-play-btn").textContent = "❚❚";
    document.getElementById("showreel-inspect-btn").onclick = () => {
      closeShowreel();
      openModal(ch.projectId);
    };
    renderShowreelChapters();
    if (vid) {
      vid.poster = ch.poster || "";
      vid.src = ch.src;
      vid.load();
      vid.play().catch(() => { document.getElementById("showreel-play-btn").textContent = "▶"; });
    }
  }

  function openShowreel(startIdx = 0) {
    showreelState.open = true;
    document.getElementById("showreel-modal").classList.add("open");
    document.body.style.overflow = "hidden";
    loadShowreelChapter(startIdx);
  }

  function closeShowreel() {
    showreelState.open = false;
    const vid = document.getElementById("showreel-video");
    if (vid) { vid.pause(); vid.removeAttribute("src"); }
    document.getElementById("showreel-modal").classList.remove("open");
    if (!state.activeProjectId) document.body.style.overflow = "";
  }

  function showLightboxSlide(idx) {
    const slides = lightboxState.slides;
    if (!slides.length) return;
    lightboxState.idx = (idx + slides.length) % slides.length;
    const item = slides[lightboxState.idx];
    document.getElementById("lightbox-img").src = item.src;
    document.getElementById("lightbox-img").alt = item.label || "";
    document.getElementById("lightbox-title").textContent = item.label || "";
    document.getElementById("lightbox-counter").textContent = slides.length > 1 ? `${lightboxState.idx + 1} / ${slides.length}` : "";
    document.getElementById("lightbox-prev-btn").style.display = slides.length > 1 ? "grid" : "none";
    document.getElementById("lightbox-next-btn").style.display = slides.length > 1 ? "grid" : "none";
  }

  function openLightbox(slides, startIdx = 0) {
    if (!Array.isArray(slides) || !slides.length) return;
    lightboxState = { open: true, slides, idx: startIdx };
    showLightboxSlide(startIdx);
    document.getElementById("lightbox-modal").classList.add("open");
  }

  function closeLightbox() {
    lightboxState.open = false;
    document.getElementById("lightbox-modal").classList.remove("open");
  }

  async function initVisitBadge() {
    if (window.location.protocol !== "http:" && window.location.protocol !== "https:") return;
    const statsBase = slcConfig.statsUrl || "/wp-json/slc/v1/stats";
    try {
      const resp = await fetch(statsBase, { cache: "no-store" });
      if (!resp.ok) return;
      const data = await resp.json();
      const el = document.getElementById("site-visit-counter");
      if (data && data.ok && el) {
        const total = Math.max(0, (Number(data.site_views) || 0) + (Number(data.articles_page_views) || 0));
        const eye = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;
        el.innerHTML = `${eye}<span>${total} ${total === 1 ? "visita" : "visitas"}</span>`;
        el.style.display = "inline-flex";
      }
    } catch (_) {}
  }

  // Event bindings
  document.getElementById("stage-next-disc-btn")?.addEventListener("click", () => {
    const idx = DISCIPLINES.findIndex((d) => d.id === state.activeDiscipline);
    const next = DISCIPLINES[(idx + 1) % DISCIPLINES.length];
    state.activeDiscipline = next.id;
    state.showAllArchive = false;
    state.query = "";
    const searchEl = document.getElementById("portfolio-search");
    if (searchEl) searchEl.value = "";
    updateAllToggleUi();
    renderStage();
    renderDock();
    renderShowcase();
  });

  document.getElementById("port-all-toggle")?.addEventListener("click", () => {
    state.showAllArchive = !state.showAllArchive;
    state.query = "";
    const searchEl = document.getElementById("portfolio-search");
    if (searchEl) searchEl.value = "";
    updateAllToggleUi();
    renderDock();
    renderShowcase();
  });

  document.getElementById("portfolio-search")?.addEventListener("input", (e) => {
    state.query = e.target.value;
    renderDock();
    renderShowcase();
  });

  document.getElementById("modal-close-btn")?.addEventListener("click", closeModal);
  document.getElementById("project-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "project-modal") closeModal();
  });

  document.getElementById("open-showreel-btn")?.addEventListener("click", () => openShowreel(0));
  document.getElementById("showreel-close-btn")?.addEventListener("click", closeShowreel);
  document.getElementById("showreel-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "showreel-modal") closeShowreel();
  });
  document.getElementById("showreel-prev-btn")?.addEventListener("click", () => loadShowreelChapter(showreelState.idx - 1));
  document.getElementById("showreel-next-btn")?.addEventListener("click", () => loadShowreelChapter(showreelState.idx + 1));
  const srVid = document.getElementById("showreel-video");
  document.getElementById("showreel-play-btn")?.addEventListener("click", () => {
    if (!srVid) return;
    if (srVid.paused) { srVid.play().catch(() => {}); document.getElementById("showreel-play-btn").textContent = "❚❚"; }
    else { srVid.pause(); document.getElementById("showreel-play-btn").textContent = "▶"; }
  });
  document.getElementById("showreel-mute-btn")?.addEventListener("click", () => {
    if (!srVid) return;
    srVid.muted = !srVid.muted;
    document.getElementById("showreel-mute-btn").textContent = srVid.muted ? "🔇" : "🔊";
  });
  srVid?.addEventListener("timeupdate", () => {
    if (!srVid.duration) return;
    document.getElementById("showreel-progress-fill").style.width = `${Math.min(100, (srVid.currentTime / srVid.duration) * 100)}%`;
  });
  srVid?.addEventListener("ended", () => {
    if (showreelState.open) loadShowreelChapter(showreelState.idx + 1);
  });

  document.getElementById("lightbox-close-btn")?.addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev-btn")?.addEventListener("click", () => showLightboxSlide(lightboxState.idx - 1));
  document.getElementById("lightbox-next-btn")?.addEventListener("click", () => showLightboxSlide(lightboxState.idx + 1));
  document.getElementById("lightbox-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "lightbox-modal") closeLightbox();
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".share-menu-wrap")) {
      document.getElementById("project-share-popover")?.classList.remove("open");
      document.getElementById("project-share-btn")?.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightboxState.open) { closeLightbox(); return; }
      if (showreelState.open) { closeShowreel(); return; }
      if (state.activeProjectId) closeModal();
      document.getElementById("mobile-drawer")?.classList.remove("open");
    } else if (lightboxState.open) {
      if (e.key === "ArrowRight") showLightboxSlide(lightboxState.idx + 1);
      if (e.key === "ArrowLeft") showLightboxSlide(lightboxState.idx - 1);
    } else if (showreelState.open) {
      if (e.key === "ArrowRight") loadShowreelChapter(showreelState.idx + 1);
      if (e.key === "ArrowLeft") loadShowreelChapter(showreelState.idx - 1);
    } else if (state.activeProjectId && typeof state.selectModalSlide === "function") {
      if (e.key === "ArrowRight") state.selectModalSlide(state.getModalSlideIdx() + 1);
      if (e.key === "ArrowLeft") state.selectModalSlide(state.getModalSlideIdx() - 1);
    }
  });

  const progressBar = document.getElementById("scroll-progress-bar");
  const backTopBtn = document.getElementById("back-to-top");
  const updateScroll = () => {
    if (progressBar) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = `${h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0}%`;
    }
    if (backTopBtn) backTopBtn.classList.toggle("visible", window.scrollY > 420);
  };
  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();
  backTopBtn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", () => mobileDrawer.classList.toggle("open"));
    mobileDrawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => mobileDrawer.classList.remove("open")));
  }

  try {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("cat");
    if (cat && CATEGORY_LABELS[cat]) state.activeDiscipline = cat;
  } catch (_) {}

  updateAllToggleUi();
  renderStage();
  renderDock();
  renderShowcase();
  initVisitBadge();
})();
