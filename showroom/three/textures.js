import * as THREE from 'three';

/**
 * Resolves relative asset paths cleanly for both local dev and WordPress theme deployments.
 */
export function resolveAssetUrl(relPath) {
  if (!relPath) return '';
  if (/^(https?:|data:|blob:)/i.test(relPath)) return relPath;
  const base =
    typeof window !== 'undefined' && window.SLC_CONFIG && window.SLC_CONFIG.assetBase
      ? window.SLC_CONFIG.assetBase
      : './';
  return base + relPath.replace(/^\.?\//, '');
}

const textureLoader = new THREE.TextureLoader();
textureLoader.setCrossOrigin('anonymous');
const textureCache = new Map();

export function loadArtTexture(relPath, { repeat = false, onAspect = null } = {}) {
  const url = resolveAssetUrl(relPath);
  if (!url) return createFallbackArtTexture('STUDIO LC');

  const notifyAspect = (texObj) => {
    if (typeof onAspect === 'function' && texObj && texObj.image && texObj.image.naturalWidth > 0) {
      onAspect(texObj.image.naturalWidth / texObj.image.naturalHeight, texObj.image.naturalWidth, texObj.image.naturalHeight);
    }
  };

  if (textureCache.has(url)) {
    const cached = textureCache.get(url);
    if (cached.image && cached.image.naturalWidth > 0) {
      notifyAspect(cached);
    } else if (typeof onAspect === 'function') {
      cached.userData = cached.userData || {};
      cached.userData._aspectWaiters = cached.userData._aspectWaiters || [];
      cached.userData._aspectWaiters.push(onAspect);
    }
    return cached;
  }

  const tex = textureLoader.load(
    url,
    (loaded) => {
      loaded.colorSpace = THREE.SRGBColorSpace;
      loaded.anisotropy = 8;
      loaded.needsUpdate = true;
      notifyAspect(loaded);
      if (loaded.userData && Array.isArray(loaded.userData._aspectWaiters)) {
        const aspect = loaded.image.naturalWidth / loaded.image.naturalHeight;
        loaded.userData._aspectWaiters.forEach((fn) => fn(aspect, loaded.image.naturalWidth, loaded.image.naturalHeight));
        loaded.userData._aspectWaiters = [];
      }
    },
    undefined,
    () => {
      // Fallback safely if any remote URL fails
    }
  );
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  if (repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
  }
  textureCache.set(url, tex);
  return tex;
}

/**
 * Computes exact aspect-ratio-preserving dimensions inside a bounding box (maxW x maxH)
 * so artworks never stretch, squish, or crop.
 */
export function fitDimensionsToAspect(maxW, maxH, aspect) {
  if (!aspect || !Number.isFinite(aspect) || aspect <= 0) {
    return { w: maxW, h: maxH };
  }
  const boxAspect = maxW / maxH;
  if (aspect > boxAspect) {
    return { w: maxW, h: maxW / aspect };
  }
  return { w: maxH * aspect, h: maxH };
}

export function createFallbackArtTexture(title = 'STUDIO LE CHEVALLIER') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, '#18181f');
  grad.addColorStop(1, '#261815');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = '#e05a2b';
  ctx.lineWidth = 8;
  ctx.strokeRect(20, 20, 472, 472);
  ctx.fillStyle = '#f4f1ea';
  ctx.font = '700 32px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title.slice(0, 22), 256, 260);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Polished dark architectural terrazzo / micro-cement gallery floor
 * with subtle warm stone flecks and inlaid grid joints.
 */
export function createShopFloorTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#1b1a1f';
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle tile grid (2x2 large concrete slabs)
  ctx.strokeStyle = 'rgba(244, 241, 234, 0.06)';
  ctx.lineWidth = 3;
  ctx.strokeRect(1, 1, 510, 510);
  ctx.strokeRect(513, 1, 510, 510);
  ctx.strokeRect(1, 513, 510, 510);
  ctx.strokeRect(513, 513, 510, 510);

  // Terrazzo mineral flecks
  const palette = ['#2a2830', '#38343d', '#4b4540', '#705948', '#222027', '#8d4831'];
  let seed = 42;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 2400; i++) {
    const x = rand() * 1024;
    const y = rand() * 1024;
    const r = 1.2 + rand() * 5.2;
    ctx.fillStyle = palette[Math.floor(rand() * palette.length)];
    ctx.globalAlpha = 0.25 + rand() * 0.45;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * (0.55 + rand() * 0.55), rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 4);
  tex.anisotropy = 8;
  return tex;
}

/**
 * Warm boutique walnut / designer oak wood grain for toy shelves and comic racks.
 */
export function createWoodTexture(base = '#5b3922', grain = '#382112') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 2) {
    const wave = Math.sin(y * 0.045) * 14 + Math.cos(y * 0.12) * 5;
    ctx.fillStyle = grain;
    ctx.globalAlpha = 0.08 + ((y * 17) % 10) * 0.015;
    ctx.fillRect(0, y, 512, 1.5);
    ctx.beginPath();
    ctx.strokeStyle = grain;
    ctx.lineWidth = 1.4;
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(170, y + wave, 340, y - wave, 512, y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Matte dark obsidian gallery plaster with subtle architectural micro-texture.
 */
export function createWallPlasterTexture(base = '#15151a') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 6500; i++) {
    const x = (i * 97) % 512;
    const y = (i * 53 + Math.floor(i / 512) * 31) % 512;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.022)' : 'rgba(0,0,0,0.06)';
    ctx.fillRect(x, y, 2, 2);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  return tex;
}

/**
 * Glowing shopfront marquee sign: "STUDIO LE CHEVALLIER · ART · TOYS · COMICS"
 */
export function createMarqueeTexture() {
  const c = document.createElement('canvas');
  c.width = 2048;
  c.height = 384;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#0e0e12';
  ctx.fillRect(0, 0, c.width, c.height);

  // Outer vermilion neon border
  ctx.strokeStyle = '#e05a2b';
  ctx.lineWidth = 10;
  ctx.strokeRect(20, 20, c.width - 40, c.height - 40);

  // Inner cyan hairline
  ctx.strokeStyle = 'rgba(94, 194, 230, 0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(38, 38, c.width - 76, c.height - 76);

  // LC emblem box on left
  ctx.fillStyle = '#e05a2b';
  ctx.beginPath();
  ctx.roundRect(76, 86, 206, 206, 24);
  ctx.fill();

  ctx.fillStyle = '#0c0c0e';
  ctx.font = '900 112px Inter, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('LC', 179, 194);

  // Main title
  ctx.fillStyle = '#f4f1ea';
  ctx.font = '800 110px Inter, system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('STUDIO LE CHEVALLIER', 330, 162);

  // Subtitle
  ctx.fillStyle = '#5ec2e6';
  ctx.font = '700 44px "JetBrains Mono", monospace';
  ctx.fillText('3D RIGGING  ✦  DESIGNER TOYS  ✦  COMICS & VISUAL ART', 334, 256);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Creates a crisp glowing zone header plaque for walls (e.g., "01 · RIGGING & TOY SHELF")
 */
export function createZoneSignTexture(code, title, subtitle, accentHex = '#e05a2b') {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 220;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#111116';
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 0, 18, c.height);
  ctx.fillRect(0, c.height - 8, c.width, 8);

  ctx.fillStyle = accentHex;
  ctx.font = '700 32px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(code, 48, 56);

  ctx.fillStyle = '#f4f1ea';
  ctx.font = '800 58px Inter, system-ui, sans-serif';
  ctx.fillText(title.toUpperCase(), 48, 120);

  ctx.fillStyle = '#b5b0a6';
  ctx.font = '500 28px Inter, system-ui, sans-serif';
  ctx.fillText(subtitle, 48, 174);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Creates a boutique vinyl-toy collector box side/header label texture.
 */
export function createToyBoxHeaderTexture(edition, title, accentHex = '#e05a2b') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 160;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#14141a';
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 0, c.width, 16);

  ctx.fillStyle = accentHex;
  ctx.font = '700 26px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(`SERIES ${edition} · LC COLLECTIBLE`, 24, 54);

  ctx.fillStyle = '#f4f1ea';
  ctx.font = '800 42px Inter, system-ui, sans-serif';
  ctx.fillText(title.slice(0, 20).toUpperCase(), 24, 114);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Custom arcade cabinet marquee texture for Venito's Taqueria The Game.
 */
export function createArcadeMarqueeTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 256;
  const ctx = c.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 1024, 256);
  grad.addColorStop(0, '#ff5924');
  grad.addColorStop(0.5, '#f29f05');
  grad.addColorStop(1, '#e05a2b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.strokeStyle = '#0c0c0e';
  ctx.lineWidth = 14;
  ctx.strokeRect(12, 12, c.width - 24, c.height - 24);

  ctx.fillStyle = '#0c0c0e';
  ctx.font = '900 76px Inter, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText("VENITO'S TAQUERIA", 512, 108);

  ctx.fillStyle = '#fff5e4';
  ctx.font = '800 34px "JetBrains Mono", monospace';
  ctx.fillText('★ TACO CANNON CO-OP ARCADE ★', 512, 184);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Creates a crisp shop rug / floor emblem texture in the center of the showroom.
 */
export function createCenterRugTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#141418';
  ctx.fillRect(0, 0, 1024, 1024);

  ctx.strokeStyle = '#e05a2b';
  ctx.lineWidth = 14;
  ctx.strokeRect(36, 36, 952, 952);

  ctx.strokeStyle = 'rgba(244, 241, 234, 0.16)';
  ctx.lineWidth = 4;
  ctx.strokeRect(68, 68, 888, 888);

  // Subtle corner ticks
  ctx.fillStyle = '#5ec2e6';
  const corners = [
    [54, 54],
    [956, 54],
    [54, 956],
    [956, 956],
  ];
  for (const [x, y] of corners) {
    ctx.beginPath();
    ctx.arc(x, y, 9, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Crisp museum-grade nameplate plaque for 3D figurine pedestals and framed artworks.
 */
export function createNameplateTexture(code, title, accentHex = '#e05a2b') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 112;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#0f0f14';
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 6;
  ctx.strokeRect(4, 4, c.width - 8, c.height - 8);

  ctx.fillStyle = accentHex;
  ctx.font = '700 24px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(code, c.width / 2, 34);

  const label = title.toUpperCase();
  const fontSize = label.length > 26 ? 22 : label.length > 20 ? 26 : 32;
  ctx.fillStyle = '#f4f1ea';
  ctx.font = `800 ${fontSize}px Inter, system-ui, sans-serif`;
  ctx.fillText(label.slice(0, 32), c.width / 2, 74);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Glowing vertical neon blade sign for the boutique storefront facade.
 */
export function createBladeSignTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 768;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#0e0e13';
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.strokeStyle = '#e05a2b';
  ctx.lineWidth = 10;
  ctx.strokeRect(12, 12, c.width - 24, c.height - 24);

  ctx.fillStyle = '#5ec2e6';
  ctx.font = '800 44px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('OPEN', 128, 86);

  ctx.fillStyle = '#f4f1ea';
  ctx.font = '900 84px Inter, system-ui, sans-serif';
  const letters = ['A', 'T', 'E', 'L', 'I', 'E', 'R'];
  letters.forEach((ch, idx) => {
    ctx.fillText(ch, 128, 185 + idx * 78);
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
