// Studio Le Chevallier — 6 Focused Cinema Chapters & Auto-Gliding Rails Portfolio (/portafolio/)

(function () {
  const UNIVERSES = [
    {
      id: "universo-rigging",
      num: "01",
      accent: "3d",
      title: "Rigging 3D & Producción",
      subtitle: "Rigs mecánicos, personajes faciales, criaturas con dinámica y cortometraje 3D en Maya.",
      categories: ["rig"],
      layout: "rail"
    },
    {
      id: "universo-2d",
      num: "02",
      accent: "2d",
      title: "Animación 2D & Narrativa Visual",
      subtitle: "Cortos animados independientes, documentales culturales y cuentos ilustrados.",
      categories: ["2d"],
      layout: "rail"
    },
    {
      id: "universo-motion",
      num: "03",
      accent: "motion",
      title: "Motion Logos & Identidad en Movimiento",
      subtitle: "Intros 3D, trazos vectoriales y logotipos animados listos para reels y campañas.",
      categories: ["motion"],
      layout: "rail"
    },
    {
      id: "universo-interactivo",
      num: "04",
      accent: "interactive",
      title: "Videojuegos & Video Mapping",
      subtitle: "Experiencias interactivas: videojuego cooperativo en Itch.io y proyección arquitectónica en vivo.",
      categories: ["other"],
      layout: "spotlight"
    },
    {
      id: "universo-web",
      num: "05",
      accent: "web",
      title: "Diseño Web & Apps Interactivas",
      subtitle: "Plataformas publicadas, mapas cívicos interactivos, apps de verificación con IA y e-commerce.",
      categories: ["web"],
      layout: "rail"
    },
    {
      id: "universo-branding",
      num: "06",
      accent: "branding",
      title: "Branding, Packaging & Campañas",
      subtitle: "Identidad visual, empaques de lujo, reportes ejecutivos, manuales de marca y redes sociales.",
      categories: ["marketing"],
      layout: "rail"
    }
  ];

  const CATEGORY_LABELS = {
    rig: "Rigging 3D",
    other: "Interactivo",
    motion: "Motion Logo",
    "2d": "Animación 2D",
    web: "Web & Apps",
    marketing: "Branding"
  };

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

  function bindHoverVideos(root) {
    if (!root) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    root.querySelectorAll("[data-project-id]").forEach((card) => {
      const thumb = card.querySelector(".project-thumb[data-preview-video]");
      if (!thumb || card.dataset.hoverVideoBound) return;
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
    });
  }

  function cinemaCardHTML(p, extraClass = "") {
    const copy = p.es || p.en || { excerpt: "" };
    const previewVid = getProjectPreviewVideo(p);
    const videoAttrs = previewVid
      ? ` data-preview-video="${previewVid.src}" data-preview-poster="${previewVid.poster || p.image}"`
      : "";
    const statusBadge = previewVid
      ? `<span class="project-live-pill"><span class="live-dot"></span>LIVE</span>`
      : (p.liveUrl ? `<span class="project-live-pill is-web-live"><span class="live-dot"></span>WEB EN VIVO</span>` : "");

    return `
      <button type="button" class="cinema-card ${extraClass}" data-project-id="${p.id}">
        <div class="project-thumb cinema-card-media"${videoAttrs}>
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
          <div class="bento-scrim" aria-hidden="true"></div>
          <span class="bento-cat-pill">${CATEGORY_LABELS[p.category] || p.category}</span>
          ${statusBadge}
          <div class="cinema-card-overlay">
            <h3 class="cinema-card-title">${p.title}</h3>
            <p class="cinema-card-excerpt">${copy.excerpt}</p>
            <div class="cinema-card-foot">
              <div class="cinema-card-tools">
                ${(p.tools || []).slice(0, 2).map((t) => `<span class="port-card-chip">${t}</span>`).join("")}
              </div>
              <span class="cinema-card-cta">Ver obra ↗</span>
            </div>
          </div>
        </div>
      </button>
    `;
  }

  let railControllers = [];
  let railRafId = null;

  function stopAutoRails() {
    if (railRafId) {
      cancelAnimationFrame(railRafId);
      railRafId = null;
    }
    railControllers = [];
  }

  function startAutoRails() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!railControllers.length) return;

    function step() {
      const modalBusy = Boolean(state.activeProjectId || showreelState.open || lightboxState.open || document.hidden);
      if (!modalBusy) {
        railControllers.forEach((ctrl) => {
          if (ctrl.paused || ctrl.hovered || ctrl.touching) return;
          const el = ctrl.el;
          const unit = el.scrollWidth / ctrl.copies;
          if (unit <= 120) return;

          ctrl.pos += ctrl.speed;
          if (ctrl.speed > 0 && ctrl.pos >= unit) {
            ctrl.pos -= unit;
          } else if (ctrl.speed < 0 && ctrl.pos <= 0) {
            ctrl.pos += unit;
          }
          el.scrollLeft = ctrl.pos;
        });
      }
      railRafId = requestAnimationFrame(step);
    }

    railRafId = requestAnimationFrame(step);
  }

  function renderUniverses() {
    const stack = document.getElementById("cinema-universes");
    if (!stack) return;

    stopAutoRails();

    const q = state.query.trim().toLowerCase();
    let totalShown = 0;

    const html = UNIVERSES.map((u, uIdx) => {
      let items = [];
      u.categories.forEach((catId) => {
        items = items.concat(projects.filter((p) => p.category === catId));
      });

      if (q) {
        items = items.filter((p) => {
          const copy = p.es || {};
          const hay = `${p.title} ${p.source} ${(p.tools || []).join(" ")} ${copy.role || ""} ${copy.excerpt || ""}`.toLowerCase();
          return hay.includes(q);
        });
      }

      if (!items.length) return "";
      totalShown += items.length;

      const isSpotlight = u.layout === "spotlight";
      const shouldLoop = !isSpotlight && !q && items.length >= 3;
      const copies = shouldLoop ? (items.length <= 4 ? 3 : 2) : 1;
      const cardExtra = isSpotlight ? "cinema-spotlight-card luminous-border" : "";
      const cardsHtml = items.map((item) => cinemaCardHTML(item, cardExtra)).join("");
      const trackHtml = shouldLoop ? cardsHtml.repeat(copies) : cardsHtml;

      const controlsHtml = isSpotlight
        ? `<span class="cinema-spotlight-tag">✦ Destacados de gran formato</span>`
        : `<div class="cinema-rail-controls">
            ${shouldLoop ? `<button type="button" class="carousel-arrow cinema-rail-toggle" data-rail-toggle="rail-${u.id}" aria-pressed="false" aria-label="Pausar o reanudar carrusel" title="Pausar / Reanudar">❚❚</button>` : ""}
            <button type="button" class="carousel-arrow cinema-rail-prev" data-rail-target="rail-${u.id}" aria-label="Deslizar a la izquierda">←</button>
            <button type="button" class="carousel-arrow cinema-rail-next" data-rail-target="rail-${u.id}" aria-label="Deslizar a la derecha">→</button>
          </div>`;

      const bodyHtml = isSpotlight
        ? `<div id="rail-${u.id}" class="cinema-spotlight-grid">${trackHtml}</div>`
        : `<div id="rail-${u.id}" class="cinema-rail ${shouldLoop ? "is-auto-gliding" : ""}" data-loop="${shouldLoop ? "1" : "0"}" data-copies="${copies}" data-dir="${uIdx % 2 === 1 ? "-1" : "1"}">${trackHtml}</div>`;

      return `
        <section id="${u.id}" class="cinema-universe" data-u-accent="${u.accent}">
          <div class="cinema-universe-head">
            <div class="cinema-universe-titles">
              <div class="cinema-u-kicker-row">
                <span class="cinema-u-num">${u.num}</span>
                <span class="cinema-u-count">${items.length} ${items.length === 1 ? "obra" : "obras"}</span>
              </div>
              <h2 class="cinema-u-title">${u.title}</h2>
              <p class="cinema-u-sub">${u.subtitle}</p>
            </div>
            ${controlsHtml}
          </div>
          ${bodyHtml}
        </section>
      `;
    }).join("");

    if (!totalShown) {
      stack.innerHTML = `<div class="empty-state">No encontré obras con "${state.query.trim()}". Prueba con Maya, Web, Motion, Fake Detective o Bruna.</div>`;
      return;
    }

    stack.innerHTML = html;

    stack.querySelectorAll("[data-project-id]").forEach((card) => {
      card.addEventListener("click", () => openModal(card.dataset.projectId));
    });

    // Wire seamless auto-gliding rails
    stack.querySelectorAll('.cinema-rail[data-loop="1"]').forEach((rail, idx) => {
      const dir = Number(rail.dataset.dir) || 1;
      const copies = Math.max(2, Number(rail.dataset.copies) || 2);
      const speedMag = [0.58, 0.50, 0.54, 0.48, 0.52][idx % 5];
      const speed = dir * speedMag;
      const unit = rail.scrollWidth / copies;
      const startPos = dir < 0 ? Math.max(0, unit - 20) : 0;
      rail.scrollLeft = startPos;

      const ctrl = { el: rail, speed, copies, pos: startPos, paused: false, hovered: false, touching: false };
      railControllers.push(ctrl);

      rail.addEventListener("pointerenter", (e) => {
        if (e.pointerType === "mouse") ctrl.hovered = true;
      });
      rail.addEventListener("pointerleave", () => {
        ctrl.pos = rail.scrollLeft;
        ctrl.hovered = false;
      });
      rail.addEventListener("focusin", () => { ctrl.hovered = true; });
      rail.addEventListener("focusout", () => { ctrl.pos = rail.scrollLeft; ctrl.hovered = false; });
      rail.addEventListener("touchstart", () => { ctrl.touching = true; }, { passive: true });
      rail.addEventListener("touchend", () => {
        setTimeout(() => { ctrl.pos = rail.scrollLeft; ctrl.touching = false; }, 1600);
      }, { passive: true });

      const toggleBtn = stack.querySelector(`[data-rail-toggle="${rail.id}"]`);
      if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
          ctrl.paused = !ctrl.paused;
          ctrl.pos = rail.scrollLeft;
          toggleBtn.textContent = ctrl.paused ? "▶" : "❚❚";
          toggleBtn.setAttribute("aria-pressed", String(ctrl.paused));
        });
      }
    });

    stack.querySelectorAll(".cinema-rail-prev, .cinema-rail-next").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rail = document.getElementById(btn.dataset.railTarget);
        if (!rail) return;
        const dir = btn.classList.contains("cinema-rail-next") ? 1 : -1;
        const delta = dir * Math.max(360, rail.clientWidth * 0.72);
        rail.scrollBy({ left: delta, behavior: "smooth" });
        const ctrl = railControllers.find((c) => c.el === rail);
        if (ctrl) {
          ctrl.touching = true;
          setTimeout(() => { ctrl.pos = rail.scrollLeft; ctrl.touching = false; }, 520);
        }
      });
    });

    bindHoverVideos(stack);
    startAutoRails();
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
  document.getElementById("portfolio-search")?.addEventListener("input", (e) => {
    state.query = e.target.value;
    renderUniverses();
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

  renderUniverses();
  initVisitBadge();
})();
