// Studio Le Chevallier — Playful Centinel Ball Robot Cameos Engine
// Multiple SVG silhouettes drawn from Raoul's Centinel Ball Robot concept sketches:
// 1. Rolling Ball Patrol across viewport bottom (rolls, brakes, pops dome head, waves claw, zips off)
// 2. Side-Edge Peek & Claw Wave popping out randomly from left/right edges
// 3. Perched Curious Sentinels on key cards whose orange visors track your cursor & wave on click

(function () {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const QUIPS = [
    "¡Hola! Soy Centinel 🤖",
    "Rigged en Autodesk Maya ✦",
    "¿Ya viste el Showreel? ▶",
    "¡Beep boop! Explora el portafolio",
    "Transformación 100% mecánica ⚡",
    "Hecho por Raoul Le Chevallier ✨"
  ];

  let quipIdx = 0;
  function nextQuip() {
    const q = QUIPS[quipIdx % QUIPS.length];
    quipIdx++;
    return q;
  }

  function isModalOpen() {
    return Boolean(document.querySelector(".modal-backdrop.open, .lightbox-backdrop.open"));
  }

  // Silhouette 1: Rolling / Deploying Centinel Ball with articulated claw & dome head
  function centinelRollerSvg() {
    return `
      <svg class="cb-cameo-svg" viewBox="0 0 96 86" width="76" height="68" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Mechanical Articulated Claw Arm (from bottom-right concept sketch) -->
        <g class="cb-claw-arm" transform-origin="62 46">
          <path d="M59 46L76 34" stroke="#F4F1EA" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="76" cy="34" r="3" fill="#18181D" stroke="#F4F1EA" stroke-width="1.8"/>
          <path d="M77 32L85 24" stroke="#F4F1EA" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M78 35L88 33" stroke="#E05A2B" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M76 36L83 42" stroke="#F4F1EA" stroke-width="2.2" stroke-linecap="round"/>
        </g>

        <!-- Pop-up Dome Head with Visor (from top-left & top-right sketches) -->
        <g class="cb-cameo-head">
          <rect x="44" y="23" width="8" height="8" rx="2" fill="#16161B" stroke="#F4F1EA" stroke-width="2"/>
          <path d="M32 24C33.8 15.5 39.8 12 48 12C56.2 12 62.2 15.5 64 24H32Z" fill="#F4F1EA" stroke="#0C0C0E" stroke-width="1.8" stroke-linejoin="round"/>
          <rect class="cb-visor-glow" x="38.5" y="19.5" width="19" height="5.5" rx="2.75" fill="#E05A2B"/>
          <circle class="cb-visor-pupil" cx="48" cy="22.2" r="2" fill="#FFF3E6"/>
        </g>

        <!-- Rolling Notched Outer Wheel (from top-center ball sketch) -->
        <g class="cb-cameo-wheel" transform-origin="48 52">
          <g fill="#F4F1EA" stroke="#0C0C0E" stroke-width="0.8">
            <rect x="44.5" y="24.5" width="7" height="4.8" rx="1.4"/>
            <rect x="44.5" y="74.7" width="7" height="4.8" rx="1.4"/>
            <rect x="20.5" y="48.5" width="4.8" height="7" rx="1.4"/>
            <rect x="70.7" y="48.5" width="4.8" height="7" rx="1.4"/>
            <rect x="27" y="31.5" width="6" height="4.4" rx="1.2" transform="rotate(-45 30 33.7)"/>
            <rect x="63" y="68" width="6" height="4.4" rx="1.2" transform="rotate(-45 66 70.2)"/>
            <rect x="63" y="31.5" width="6" height="4.4" rx="1.2" transform="rotate(45 66 33.7)"/>
            <rect x="27" y="68" width="6" height="4.4" rx="1.2" transform="rotate(45 30 70.2)"/>
          </g>
          <circle cx="48" cy="52" r="23.5" fill="#121216" stroke="#F4F1EA" stroke-width="2.6"/>
          <circle cx="48" cy="52" r="15.5" fill="#1A1A20" stroke="rgba(244,241,234,0.45)" stroke-width="1.5"/>
          <!-- Aperture Iris Lines -->
          <g stroke="rgba(224,90,43,0.72)" stroke-width="1.4" stroke-linecap="round">
            <path d="M48 39L53.5 46"/>
            <path d="M59.5 46.5L53.5 55.5"/>
            <path d="M56 62L46.5 59"/>
            <path d="M39.5 61L42 51"/>
            <path d="M37.5 47.5L47.5 45"/>
          </g>
        </g>

        <!-- Glowing Centinel Core -->
        <circle class="cb-core-pulse" cx="48" cy="52" r="6" fill="#E05A2B"/>
        <circle cx="48" cy="52" r="2.3" fill="#FFF2E6"/>
      </svg>
    `;
  }

  // Silhouette 2: Front-Facing Peeking & Perched Centinel (from top-left deployed sketch)
  function centinelFrontSvg(size = 64) {
    return `
      <svg class="cb-front-svg" viewBox="0 0 88 74" width="${size}" height="${Math.round(size * 0.84)}" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Waving Mechanical Claw Arm -->
        <g class="cb-wave-arm" transform-origin="68 42">
          <path d="M67 42L79 25" stroke="#F4F1EA" stroke-width="3" stroke-linecap="round"/>
          <path d="M77 23L82 15" stroke="#F4F1EA" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M79 25L86 22" stroke="#E05A2B" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M79 27L84 31" stroke="#F4F1EA" stroke-width="2" stroke-linecap="round"/>
        </g>
        <!-- Head Dome + Tracking Visor -->
        <g class="cb-front-head">
          <rect x="40" y="21" width="8" height="6" rx="1.8" fill="#15151A" stroke="#F4F1EA" stroke-width="2"/>
          <path d="M29 22C30.8 13.8 36.4 10 44 10C51.6 10 57.2 13.8 59 22H29Z" fill="#F4F1EA" stroke="#0C0C0E" stroke-width="1.6" stroke-linejoin="round"/>
          <rect x="35" y="17.5" width="18" height="5.2" rx="2.6" fill="#18181D"/>
          <circle class="cb-track-eye" cx="44" cy="20.1" r="2.4" fill="#FF6633"/>
        </g>
        <!-- Left & Right Tread Wheels -->
        <rect x="13" y="27" width="11" height="36" rx="5" fill="#141419" stroke="#F4F1EA" stroke-width="2.2"/>
        <path d="M16.5 34L18.5 37L20.5 34M16.5 43L18.5 46L20.5 43M16.5 52L18.5 55L20.5 52" stroke="rgba(244,241,234,0.65)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="64" y="27" width="11" height="36" rx="5" fill="#141419" stroke="#F4F1EA" stroke-width="2.2"/>
        <path d="M67.5 34L69.5 37L71.5 34M67.5 43L69.5 46L71.5 43M67.5 52L69.5 55L71.5 52" stroke="rgba(244,241,234,0.65)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Axles -->
        <line x1="24" y1="45" x2="29" y2="45" stroke="#F4F1EA" stroke-width="2.6"/>
        <line x1="59" y1="45" x2="64" y2="45" stroke="#F4F1EA" stroke-width="2.6"/>
        <!-- Central Chassis -->
        <rect x="28" y="27.5" width="32" height="34" rx="13" fill="#18181E" stroke="#F4F1EA" stroke-width="2.3"/>
        <!-- Glowing Core -->
        <circle cx="44" cy="45" r="6" fill="#E05A2B"/>
        <circle cx="44" cy="45" r="2.3" fill="#FFF3E8"/>
      </svg>
    `;
  }

  function showBubble(anchorEl, text) {
    if (!anchorEl) return;
    let b = anchorEl.querySelector(".cb-speech-bubble");
    if (!b) {
      b = document.createElement("span");
      b.className = "cb-speech-bubble notranslate";
      anchorEl.appendChild(b);
    }
    b.textContent = text;
    b.classList.remove("show");
    void b.offsetWidth;
    b.classList.add("show");
    clearTimeout(b._t);
    b._t = setTimeout(() => b.classList.remove("show"), 2600);
  }

  // 1. Fixed Stage Layer for Rolling Patrols & Side-Edge Peeks
  function initStageCameos() {
    if (document.getElementById("slc-cameo-stage")) return;
    const stage = document.createElement("div");
    stage.id = "slc-cameo-stage";
    stage.className = "cb-cameo-stage notranslate";
    stage.setAttribute("aria-hidden", "true");
    document.body.appendChild(stage);

    // A) Rolling Patrol Bot
    const roller = document.createElement("button");
    roller.type = "button";
    roller.className = "cb-roller";
    roller.setAttribute("aria-label", "Centinel Ball Robot");
    roller.innerHTML = `<span class="cb-roller-trail" aria-hidden="true"></span>${centinelRollerSvg()}`;
    stage.appendChild(roller);

    roller.addEventListener("click", (e) => {
      e.stopPropagation();
      roller.classList.remove("cb-hop");
      void roller.offsetWidth;
      roller.classList.add("cb-hop");
      showBubble(roller, nextQuip());
    });

    let rollerBusy = false;
    let rollDir = 1;

    function launchRoll() {
      if (rollerBusy || isModalOpen() || document.hidden) return;
      rollerBusy = true;
      const goingRight = rollDir > 0;
      rollDir *= -1;

      roller.classList.remove("is-active", "is-paused", "dir-left", "dir-right", "cb-hop");
      roller.classList.add(goingRight ? "dir-right" : "dir-left");
      void roller.offsetWidth;
      roller.classList.add("is-active");

      // Mid-run playful stop: pop dome head + wave claw!
      setTimeout(() => {
        if (!rollerBusy) return;
        roller.classList.add("is-paused");
      }, 2600);

      // Fold back into ball and zip off!
      setTimeout(() => {
        roller.classList.remove("is-paused");
      }, 4900);

      setTimeout(() => {
        roller.classList.remove("is-active", "is-paused");
        rollerBusy = false;
      }, 7900);
    }

    // B) Edge Peek & Wave Bot (pops from left or right edge randomly!)
    const peeker = document.createElement("button");
    peeker.type = "button";
    peeker.className = "cb-peeker";
    peeker.setAttribute("aria-label", "Centinel saludando");
    peeker.innerHTML = centinelFrontSvg(70);
    stage.appendChild(peeker);

    peeker.addEventListener("click", (e) => {
      e.stopPropagation();
      peeker.classList.add("is-excited");
      showBubble(peeker, nextQuip());
      setTimeout(() => peeker.classList.remove("is-excited"), 900);
    });

    let peekBusy = false;
    let peekSide = "left";

    function launchPeek() {
      if (peekBusy || isModalOpen() || document.hidden) return;
      peekBusy = true;
      const side = peekSide;
      peekSide = side === "left" ? "right" : "left";

      // Random comfortable height (24%–66% viewport height, avoiding header & bottom-right widgets)
      const topPct = side === "right" ? 26 + Math.floor(Math.random() * 28) : 28 + Math.floor(Math.random() * 38);
      peeker.style.top = `${topPct}%`;
      peeker.classList.remove("side-left", "side-right", "is-out", "is-excited");
      peeker.classList.add(`side-${side}`);
      void peeker.offsetWidth;
      peeker.classList.add("is-out");

      setTimeout(() => {
        peeker.classList.remove("is-out");
        setTimeout(() => { peekBusy = false; }, 650);
      }, 4200);
    }

    // First playful appearances right away so visitors feel the site come alive!
    setTimeout(launchRoll, 2600);
    setTimeout(launchPeek, 8200);

    // Recurring lively cadence
    setInterval(() => {
      if (Math.random() < 0.55) launchRoll();
      else launchPeek();
    }, 11500);
  }

  // 2. Perched Curious Sentinels on Key Cards (Visor tracks your cursor + waves on click!)
  function mountPerchedSentinels() {
    const targets = [
      { sel: ".cv-launcher-card", tip: "¡Despliega mi CV interactivo! ↓", pos: "top-right" },
      { sel: ".quote-form", tip: "¡Escríbele a Raoul! ✉", pos: "top-right" },
      { sel: ".port-billboard", tip: "¡Explora los 3 universos! ✦", pos: "top-right" },
      { sel: ".author-card", tip: "¡33 crónicas listas para leer! ✦", pos: "top-right" }
    ];

    const mountedEyes = [];

    targets.forEach((cfg) => {
      const host = document.querySelector(cfg.sel);
      if (!host || host.querySelector(".cb-perched-bot")) return;

      const style = window.getComputedStyle(host);
      if (style.position === "static") host.style.position = "relative";

      const bot = document.createElement("button");
      bot.type = "button";
      bot.className = `cb-perched-bot cb-perched-${cfg.pos} notranslate`;
      bot.setAttribute("aria-label", "Centinel Ball Robot");
      bot.setAttribute("title", cfg.tip);
      bot.innerHTML = centinelFrontSvg(58);

      bot.addEventListener("click", (e) => {
        e.stopPropagation();
        bot.classList.remove("cb-wave-now");
        void bot.offsetWidth;
        bot.classList.add("cb-wave-now");
        showBubble(bot, cfg.tip);
        setTimeout(() => bot.classList.remove("cb-wave-now"), 1500);
      });

      host.appendChild(bot);
      const eye = bot.querySelector(".cb-track-eye");
      if (eye) mountedEyes.push({ bot, eye });
    });

    if (mountedEyes.length) {
      document.addEventListener(
        "pointermove",
        (e) => {
          if (e.pointerType !== "mouse") return;
          mountedEyes.forEach(({ bot, eye }) => {
            const r = bot.getBoundingClientRect();
            if (r.bottom < -40 || r.top > window.innerHeight + 40) return;
            const cx = r.left + r.width / 2;
            const cy = r.top + r.height * 0.28;
            const angle = Math.atan2(e.clientY - cy, e.clientX - cx);
            const dx = Math.cos(angle) * 4.2;
            const dy = Math.sin(angle) * 1.1;
            eye.setAttribute("cx", (44 + dx).toFixed(1));
            eye.setAttribute("cy", (20.1 + dy).toFixed(1));
          });
        },
        { passive: true }
      );
    }
  }

  function init() {
    initStageCameos();
    mountPerchedSentinels();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
