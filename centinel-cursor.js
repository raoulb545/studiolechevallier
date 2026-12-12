// Studio Le Chevallier — Custom Centinel Ball Robot Cursor
// Simplified silhouette inspired by Raoul Le Chevallier's Centinel Ball Robot concept sketches:
// - Idle: Minimalist notched ball silhouette with glowing orange iris core that gently rolls with movement
// - Hover (links/buttons/cards): Deploys Centinel's iconic dome head visor & subtle side wheel expansion
// - Click: Crisp mechanical aperture pulse ring

(function () {
  const supportsFinePointer =
    window.matchMedia &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!supportsFinePointer || prefersReduced) return;

  const INTERACTIVE_SEL =
    'a, button, summary, [role="button"], [role="tab"], [role="menuitem"], label, .bento-tile, .port-card, .port-dock-card, .article-card, .articles-mini-card, .article-latest-card, .modal-media img.zoomable';
  const NATIVE_CURSOR_SEL = "input, textarea, select, iframe, video[controls]";

  function buildCursor() {
    if (document.getElementById("slc-centinel-cursor")) return;

    const root = document.createElement("div");
    root.id = "slc-centinel-cursor";
    root.className = "slc-cursor-layer notranslate";
    root.setAttribute("aria-hidden", "true");
    root.innerHTML = `
      <div class="slc-cursor-dot" id="slc-cursor-dot"></div>
      <div class="slc-cursor-bot" id="slc-cursor-bot">
        <svg viewBox="0 0 64 64" width="38" height="38" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Deployed Top Dome Head (emerges smoothly on hover, matching front/side sketch) -->
          <g class="cb-head">
            <rect x="29" y="13" width="6" height="5" rx="1.5" fill="#18181D" stroke="#F4F1EA" stroke-width="1.8"/>
            <path d="M21 13.5C22.2 8.2 26.4 6 32 6C37.6 6 41.8 8.2 43 13.5H21Z" fill="#F4F1EA" stroke="#0C0C0E" stroke-width="1.4" stroke-linejoin="round"/>
            <rect x="25.5" y="11" width="13" height="4.2" rx="2.1" fill="#E05A2B"/>
          </g>

          <!-- Side Axle / Deployed Wheel Flanges (extend subtly on hover) -->
          <g class="cb-wings">
            <rect class="cb-wing-l" x="6.5" y="24" width="5.5" height="16" rx="2.4" fill="#18181D" stroke="#F4F1EA" stroke-width="1.8"/>
            <rect class="cb-wing-r" x="52" y="24" width="5.5" height="16" rx="2.4" fill="#18181D" stroke="#F4F1EA" stroke-width="1.8"/>
          </g>

          <!-- Rolling Notched Outer Tread Ring (from the top-center ball sketch) -->
          <g class="cb-wheel" id="slc-cb-wheel" transform-origin="32 32">
            <!-- 8 crisp wheel lugs around perimeter -->
            <rect x="29.5" y="10.5" width="5" height="3.6" rx="1.1" fill="#F4F1EA"/>
            <rect x="29.5" y="49.9" width="5" height="3.6" rx="1.1" fill="#F4F1EA"/>
            <rect x="10.5" y="29.5" width="3.6" height="5" rx="1.1" fill="#F4F1EA"/>
            <rect x="49.9" y="29.5" width="3.6" height="5" rx="1.1" fill="#F4F1EA"/>
            <rect x="15.8" y="15.8" width="4.4" height="3.4" rx="1" transform="rotate(-45 18 17.5)" fill="#F4F1EA"/>
            <rect x="43.8" y="44.8" width="4.4" height="3.4" rx="1" transform="rotate(-45 46 46.5)" fill="#F4F1EA"/>
            <rect x="43.8" y="15.8" width="4.4" height="3.4" rx="1" transform="rotate(45 46 17.5)" fill="#F4F1EA"/>
            <rect x="15.8" y="44.8" width="4.4" height="3.4" rx="1" transform="rotate(45 18 46.5)" fill="#F4F1EA"/>
            <!-- Outer tire circle -->
            <circle cx="32" cy="32" r="18.5" fill="rgba(12, 12, 16, 0.72)" stroke="#F4F1EA" stroke-width="2.1"/>
          </g>

          <!-- Inner Chassis Ring & Aperture Blades (from the iris sketch) -->
          <circle cx="32" cy="32" r="12.6" fill="rgba(18, 18, 22, 0.86)" stroke="rgba(244, 241, 234, 0.55)" stroke-width="1.3"/>
          <g class="cb-iris" stroke="rgba(224, 90, 43, 0.75)" stroke-width="1.2" stroke-linecap="round">
            <path d="M32 21.5L36.5 27.5"/>
            <path d="M41.5 27.5L36.5 34.5"/>
            <path d="M39 39.5L31 37.5"/>
            <path d="M25.5 39.5L27.5 31.5"/>
            <path d="M23.5 28L31.5 26"/>
          </g>

          <!-- Glowing Centinel Core -->
          <circle class="cb-core" cx="32" cy="32" r="4.6" fill="#E05A2B"/>
          <circle cx="32" cy="32" r="1.9" fill="#FFD8BF"/>
        </svg>
      </div>
      <div class="slc-cursor-pulse" id="slc-cursor-pulse"></div>
    `;

    document.body.appendChild(root);

    const dot = document.getElementById("slc-cursor-dot");
    const bot = document.getElementById("slc-cursor-bot");
    const wheel = document.getElementById("slc-cb-wheel");
    const pulse = document.getElementById("slc-cursor-pulse");

    let targetX = -100;
    let targetY = -100;
    let botX = -100;
    let botY = -100;
    let wheelAngle = 0;
    let visible = false;
    let rafId = null;

    function tick() {
      const dx = targetX - botX;
      const dy = targetY - botY;
      botX += dx * 0.28;
      botY += dy * 0.28;

      // Gently roll the Centinel Ball wheel proportionally to cursor motion
      wheelAngle = (wheelAngle + dx * 0.75 + dy * 0.22) % 360;

      if (bot) {
        bot.style.transform = `translate3d(${botX.toFixed(2)}px, ${botY.toFixed(2)}px, 0)`;
      }
      if (wheel) {
        wheel.setAttribute("transform", `rotate(${wheelAngle.toFixed(1)} 32 32)`);
      }

      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function ensureTick() {
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function updateHoverState(target) {
      if (!target || !(target instanceof Element)) return;
      const isNative = Boolean(target.closest(NATIVE_CURSOR_SEL));
      const isInteractive = !isNative && Boolean(target.closest(INTERACTIVE_SEL));

      document.documentElement.classList.toggle("slc-cursor-native", isNative);
      root.classList.toggle("is-native", isNative);
      root.classList.toggle("is-hover", isInteractive);
    }

    document.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
        targetX = e.clientX;
        targetY = e.clientY;

        if (!visible) {
          visible = true;
          botX = targetX;
          botY = targetY;
          document.documentElement.classList.add("slc-custom-cursor-active");
          root.classList.add("is-visible");
        }

        if (dot) {
          dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
        }
        updateHoverState(e.target);
        ensureTick();
      },
      { passive: true }
    );

    document.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      root.classList.add("is-down");
      if (pulse && !root.classList.contains("is-native")) {
        pulse.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        pulse.classList.remove("fire");
        void pulse.offsetWidth;
        pulse.classList.add("fire");
      }
    });

    document.addEventListener("pointerup", () => {
      root.classList.remove("is-down");
    });

    document.addEventListener("mouseleave", () => {
      visible = false;
      root.classList.remove("is-visible", "is-hover", "is-down");
    });

    window.addEventListener("blur", () => {
      visible = false;
      root.classList.remove("is-visible", "is-hover", "is-down");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildCursor);
  } else {
    buildCursor();
  }
})();
