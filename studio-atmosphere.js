// Studio Le Chevallier — Living 3D Viewport Atmosphere (Particles + Constellation Nodes)
// Lightweight 60fps ambient background giving constant studio life across /, /portafolio/, and /articulos/

(function () {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  function initAtmosphere() {
    if (document.getElementById("slc-atmosphere-canvas")) return;

    // 1. Soft drifting ambient color orbs layer (GPU CSS animated)
    const orbs = document.createElement("div");
    orbs.className = "slc-ambient-orbs";
    orbs.setAttribute("aria-hidden", "true");
    orbs.innerHTML = `<span class="slc-orb slc-orb-1"></span><span class="slc-orb slc-orb-2"></span><span class="slc-orb slc-orb-3"></span>`;
    document.body.prepend(orbs);

    // 2. Interactive 3D-rigging-inspired micro-particles & subtle locator connections
    const canvas = document.createElement("canvas");
    canvas.id = "slc-atmosphere-canvas";
    canvas.className = "slc-atmosphere-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.prepend(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const isMobile = window.innerWidth < 768;
    const COUNT = isMobile ? 20 : 42;
    const COLORS = [
      "rgba(224, 90, 43, 0.55)",
      "rgba(255, 168, 120, 0.42)",
      "rgba(99, 212, 232, 0.36)",
      "rgba(244, 241, 234, 0.28)"
    ];

    const mouse = { x: -9999, y: -9999, active: false };
    const nodes = [];

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });

    for (let i = 0; i < COUNT; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.34,
        vy: -0.14 - Math.random() * 0.28,
        r: 1.1 + Math.random() * 1.9,
        color: COLORS[i % COLORS.length],
        phase: Math.random() * Math.PI * 2
      });
    }

    document.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse") return;
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        mouse.active = true;
      },
      { passive: true }
    );
    document.addEventListener("mouseleave", () => { mouse.active = false; });

    let t = 0;
    function frame() {
      if (!document.hidden) {
        t += 0.014;
        ctx.clearRect(0, 0, w, h);

        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.x += n.vx + Math.sin(t + n.phase) * 0.12;
          n.y += n.vy;

          if (n.y < -12) { n.y = h + 12; n.x = Math.random() * w; }
          if (n.x < -12) n.x = w + 12;
          if (n.x > w + 12) n.x = -12;

          // Subtle magnetic drift near pointer
          if (mouse.active) {
            const dx = mouse.x - n.x;
            const dy = mouse.y - n.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 26000 && distSq > 400) {
              const dist = Math.sqrt(distSq);
              n.x += (dx / dist) * 0.24;
              n.y += (dy / dist) * 0.24;

              // Faint rigging locator connection line to cursor
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(mouse.x, mouse.y);
              ctx.strokeStyle = `rgba(224, 90, 43, ${((1 - dist / 162) * 0.16).toFixed(3)})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }

          // Connect nearby floating nodes with faint technical mesh lines
          for (let j = i + 1; j < nodes.length; j++) {
            const m = nodes[j];
            const dx = n.x - m.x;
            const dy = n.y - m.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 14500) {
              const alpha = (1 - Math.sqrt(d2) / 120) * 0.11;
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(m.x, m.y);
              ctx.strokeStyle = `rgba(244, 241, 234, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 0.7;
              ctx.stroke();
            }
          }

          const pulse = 0.75 + Math.sin(t * 2 + n.phase) * 0.25;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r * pulse, 0, Math.PI * 2);
          ctx.fillStyle = n.color;
          ctx.fill();
        }
      }
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAtmosphere);
  } else {
    initAtmosphere();
  }
})();
