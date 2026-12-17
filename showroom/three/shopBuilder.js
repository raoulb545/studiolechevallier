import * as THREE from 'three';
import {
  loadArtTexture,
  resolveAssetUrl,
  fitDimensionsToAspect,
  createShopFloorTexture,
  createWoodTexture,
  createWallPlasterTexture,
  createMarqueeTexture,
  createZoneSignTexture,
  createNameplateTexture,
  createBladeSignTexture,
  createArcadeMarqueeTexture,
  createCenterRugTexture,
} from './textures.js?v=5';
import {
  createAnimatedFigurine,
  createXquiaMiniBottle,
  createBrunaGiftBoxes,
} from './characterModels.js?v=5';

/**
 * Builds the Flagship Studio Le Chevallier 3D Neon Boutique on the Floating Island.
 * - Direct Neon Starry-Night Mood (vibrant vermilion & cyan architectural neon + balanced gallery spots)
 * - ZERO DUPLICATES: every single project appears once, large and prominent
 * - EXACT NATIVE ASPECT RATIOS: every photo, poster, monitor, and cover fits completely without stretching or cropping
 */
export function buildStudioShop(scene, catalogItems) {
  const shop = new THREE.Group();
  shop.name = 'studio-lechevallier-shop';
  scene.add(shop);

  const byId = new Map(catalogItems.map((item) => [item.id, item]));
  const interactables = [];
  const itemMeshMap = new Map();
  const displayUpdaters = new Map(); // itemId -> Array<(mediaItem) => void>
  const activeVideos = new Map(); // key -> { videoEl, tex }
  const animatedFigurines = [];

  // ---------------------------------------------------------------------------
  // Shared PBR Materials (Tuned for Direct Neon Flagship Aesthetic)
  // ---------------------------------------------------------------------------
  const floorTex = createShopFloorTexture();
  const walnutTex = createWoodTexture('#623d24', '#382011');
  const plasterTex = createWallPlasterTexture('#14151e');

  const floorMat = new THREE.MeshStandardMaterial({
    map: floorTex,
    roughness: 0.32,
    metalness: 0.1,
    envMapIntensity: 0.95,
  });

  const plinthMat = new THREE.MeshStandardMaterial({
    color: 0x0c0d13,
    roughness: 0.45,
    metalness: 0.3,
  });

  const wallMat = new THREE.MeshStandardMaterial({
    map: plasterTex,
    roughness: 0.82,
    metalness: 0.08,
  });

  const trimDarkMat = new THREE.MeshStandardMaterial({
    color: 0x101118,
    roughness: 0.36,
    metalness: 0.48,
  });

  const steelMat = new THREE.MeshStandardMaterial({
    color: 0x2b2e3a,
    roughness: 0.28,
    metalness: 0.84,
  });

  const walnutMat = new THREE.MeshStandardMaterial({
    map: walnutTex,
    roughness: 0.46,
    metalness: 0.08,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xdcb062,
    roughness: 0.22,
    metalness: 0.92,
  });

  const vermilionLedMat = new THREE.MeshStandardMaterial({
    color: 0xe05a2b,
    emissive: 0xff5a22,
    emissiveIntensity: 2.9,
    roughness: 0.2,
  });

  const cyanLedMat = new THREE.MeshStandardMaterial({
    color: 0x5ec2e6,
    emissive: 0x4fd2ff,
    emissiveIntensity: 2.9,
    roughness: 0.2,
  });

  const warmLedMat = new THREE.MeshStandardMaterial({
    color: 0xfff0d6,
    emissive: 0xffdfad,
    emissiveIntensity: 1.8,
    roughness: 0.2,
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xdff5ff,
    transparent: true,
    opacity: 0.11,
    roughness: 0.15,
    metalness: 0.04,
    reflectivity: 0.45,
    clearcoat: 0.55,
    depthWrite: false,
  });

  function registerInteractable(rootObj, hitMesh, item, focusOffset) {
    if (!item) return;
    hitMesh.userData = {
      interactType: 'item',
      itemId: item.id,
      title: item.title,
      subtitle: item.shelfLabel || item.sourceLabel,
      tag: item.origin === 'canva' ? 'CANVA GALLERY' : item.zoneTag,
      isCanva: item.origin === 'canva',
    };
    const record = {
      root: rootObj,
      hitMesh,
      baseY: rootObj.position.y,
      item,
      focusOffset: focusOffset || new THREE.Vector3(0, 0.35, 2.2),
    };
    interactables.push(record);
    if (!itemMeshMap.has(item.id)) {
      itemMeshMap.set(item.id, record);
    }
  }

  function registerDisplayUpdater(itemId, updaterFn) {
    if (!itemId || typeof updaterFn !== 'function') return;
    if (!displayUpdaters.has(itemId)) displayUpdaters.set(itemId, []);
    displayUpdaters.get(itemId).push(updaterFn);
  }

  /**
   * Swaps an artwork mesh's texture live to a new image or local MP4 video slide,
   * automatically adapting its 3D aspect ratio with zero distortion or cropping.
   */
  function applyMediaToFittedPlane(mesh, maxW, maxH, mediaItem, onFit, slotKey) {
    if (!mesh || !mediaItem) return;

    // Stop any previous video playing in this slot
    if (slotKey && activeVideos.has(slotKey)) {
      const prev = activeVideos.get(slotKey);
      try {
        prev.videoEl.pause();
        prev.videoEl.src = '';
        prev.tex.dispose();
      } catch (_) {}
      activeVideos.delete(slotKey);
    }

    // Live looping 3D VideoTexture for local same-origin MP4 videos (Motion Logos!)
    const isLocalVideo =
      mediaItem.type === 'video' &&
      mediaItem.src &&
      !/^https?:\/\//i.test(mediaItem.src);

    if (isLocalVideo) {
      const video = document.createElement('video');
      video.src = resolveAssetUrl(mediaItem.src);
      video.crossOrigin = 'anonymous';
      video.loop = true;
      video.muted = true;
      video.playsInline = true;
      video.autoplay = true;
      video.addEventListener('loadedmetadata', () => {
        if (video.videoWidth > 0 && video.videoHeight > 0) {
          const { w, h } = fitDimensionsToAspect(maxW, maxH, video.videoWidth / video.videoHeight);
          mesh.scale.set(w, h, 1);
          if (typeof onFit === 'function') onFit(w, h);
        }
      });
      video.play().catch(() => {});
      const vTex = new THREE.VideoTexture(video);
      vTex.colorSpace = THREE.SRGBColorSpace;
      mesh.material.map = vTex;
      mesh.material.emissiveMap = vTex;
      mesh.material.needsUpdate = true;
      if (slotKey) activeVideos.set(slotKey, { videoEl: video, tex: vTex });
      return;
    }

    // For images, YouTube posters, or remote video posters: load cleanly into the 3D frame!
    const imgSrc = mediaItem.type === 'image' ? mediaItem.src : mediaItem.poster || null;
    if (!imgSrc) return;

    const tex = loadArtTexture(imgSrc, {
      onAspect(aspect) {
        const { w, h } = fitDimensionsToAspect(maxW, maxH, aspect);
        mesh.scale.set(w, h, 1);
        if (typeof onFit === 'function') onFit(w, h);
      },
    });
    mesh.material.map = tex;
    mesh.material.emissiveMap = tex;
    mesh.material.needsUpdate = true;
  }

  /**
   * Creates an artwork plane whose width & height automatically adapt to the image's
   * exact natural aspect ratio inside (maxW x maxH) so ZERO images stretch or crop.
   */
  function createFittedArtPlane(relPath, maxW, maxH, { emissiveIntensity = 0.26, onFit = null, itemId = null, slotKey = null } = {}) {
    const mat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.6,
      metalness: 0.0,
      envMapIntensity: 0.16,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
    mesh.scale.set(maxW, maxH, 1);

    const tex = loadArtTexture(relPath, {
      onAspect(aspect) {
        const { w, h } = fitDimensionsToAspect(maxW, maxH, aspect);
        mesh.scale.set(w, h, 1);
        if (typeof onFit === 'function') onFit(w, h);
      },
    });
    mat.map = tex;
    mat.emissive = new THREE.Color(0xffffff);
    mat.emissiveMap = tex;
    mat.emissiveIntensity = emissiveIntensity;
    mat.needsUpdate = true;

    if (itemId) {
      registerDisplayUpdater(itemId, (mediaItem) => {
        applyMediaToFittedPlane(mesh, maxW, maxH, mediaItem, onFit, slotKey || `${itemId}-plane`);
      });
    }
    return mesh;
  }

  // ---------------------------------------------------------------------------
  // 1. FLAGSHIP BOUTIQUE ARCHITECTURE (12.8m W x 9.6m D x 4.85m H)
  // ---------------------------------------------------------------------------
  const W = 12.8;
  const D = 9.6;
  const H = 4.85;

  const floorSlab = new THREE.Mesh(new THREE.BoxGeometry(W + 0.6, 0.34, D + 0.6), floorMat);
  floorSlab.position.set(0, -0.17, 0);
  floorSlab.receiveShadow = true;
  shop.add(floorSlab);

  const entryStep = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.14, 0.65), plinthMat);
  entryStep.position.set(0, -0.18, D / 2 + 0.45);
  entryStep.receiveShadow = true;
  shop.add(entryStep);

  const entryStrip = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.025, 0.06), vermilionLedMat);
  entryStrip.position.set(0, 0.012, D / 2 + 0.15);
  shop.add(entryStrip);

  const rug = new THREE.Mesh(
    new THREE.PlaneGeometry(5.8, 4.2),
    new THREE.MeshStandardMaterial({
      map: createCenterRugTexture(),
      roughness: 0.9,
      metalness: 0.02,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    })
  );
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(0, 0.008, 0.4);
  rug.receiveShadow = true;
  shop.add(rug);

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(W + 0.6, H, 0.32), wallMat);
  backWall.position.set(0, H / 2, -D / 2 - 0.16);
  backWall.receiveShadow = true;
  backWall.castShadow = true;
  shop.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.32, H, D + 0.6), wallMat);
  leftWall.position.set(-W / 2 - 0.16, H / 2, 0);
  leftWall.receiveShadow = true;
  leftWall.castShadow = true;
  shop.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.32, H, D + 0.6), wallMat);
  rightWall.position.set(W / 2 + 0.16, H / 2, 0);
  rightWall.receiveShadow = true;
  rightWall.castShadow = true;
  shop.add(rightWall);

  const capBack = new THREE.Mesh(new THREE.BoxGeometry(W + 0.72, 0.14, 0.42), trimDarkMat);
  capBack.position.set(0, H + 0.07, -D / 2 - 0.16);
  shop.add(capBack);

  const capLeft = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, D + 0.72), trimDarkMat);
  capLeft.position.set(-W / 2 - 0.16, H + 0.07, 0);
  shop.add(capLeft);

  const capRight = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, D + 0.72), trimDarkMat);
  capRight.position.set(W / 2 + 0.16, H + 0.07, 0);
  shop.add(capRight);

  // Subtle walnut slats on outer corners of back wall
  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.075, H - 0.16, 0.075), walnutMat);
      slat.position.set(side * (5.68 + i * 0.17), H / 2, -D / 2 + 0.04);
      slat.castShadow = true;
      shop.add(slat);
    }
  }

  // Flagship Storefront Corner Pillars + Neon Vertical Strips + Low Glass Rails
  for (const side of [-1, 1]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.36, H, 0.36), trimDarkMat);
    pillar.position.set(side * (W / 2 + 0.04), H / 2, D / 2 + 0.1);
    pillar.castShadow = true;
    shop.add(pillar);

    const pillarLed = new THREE.Mesh(
      new THREE.BoxGeometry(0.045, H - 0.55, 0.045),
      side < 0 ? vermilionLedMat : cyanLedMat
    );
    pillarLed.position.set(side * (W / 2 + 0.04), H / 2, D / 2 + 0.29);
    shop.add(pillarLed);

    const railBase = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.42, 0.24), walnutMat);
    railBase.position.set(side * 4.65, 0.21, D / 2 + 0.06);
    railBase.castShadow = true;
    shop.add(railBase);

    const railGlass = new THREE.Mesh(new THREE.BoxGeometry(3.22, 0.78, 0.05), glassMat);
    railGlass.position.set(side * 4.65, 0.81, D / 2 + 0.06);
    shop.add(railGlass);

    const railCap = new THREE.Mesh(new THREE.BoxGeometry(3.32, 0.05, 0.09), brassMat);
    railCap.position.set(side * 4.65, 1.22, D / 2 + 0.06);
    shop.add(railCap);
  }

  // Glowing Vertical Neon Blade Sign ("OPEN · ATELIER")
  const bladeTex = createBladeSignTexture();
  const bladeMat = new THREE.MeshStandardMaterial({
    map: bladeTex,
    emissive: 0xffffff,
    emissiveMap: bladeTex,
    emissiveIntensity: 0.88,
    roughness: 0.22,
  });
  const bladeBox = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.88, 0.1), [
    trimDarkMat,
    trimDarkMat,
    trimDarkMat,
    trimDarkMat,
    bladeMat,
    bladeMat,
  ]);
  bladeBox.position.set(-W / 2 - 0.56, 3.4, D / 2 + 0.1);
  shop.add(bladeBox);

  // Wall-mounted gallery spotlight canisters along back top fascia
  for (let lx = -4.6; lx <= 4.6; lx += 2.3) {
    const can = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.065, 0.14, 12), trimDarkMat);
    can.position.set(lx, H - 0.14, -D / 2 + 0.24);
    can.rotation.x = 0.42;
    shop.add(can);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.048, 12), warmLedMat);
    lens.position.set(lx, H - 0.2, -D / 2 + 0.27);
    lens.rotation.x = Math.PI / 2 + 0.42;
    shop.add(lens);
  }

  // Main Glowing Flagship Marquee on Back Wall Top
  const marqueeTex = createMarqueeTexture();
  const marqueeMat = new THREE.MeshStandardMaterial({
    map: marqueeTex,
    emissive: 0xffffff,
    emissiveMap: marqueeTex,
    emissiveIntensity: 0.85,
    roughness: 0.24,
    metalness: 0.15,
  });
  const marqueeFrame = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.92, 0.16), trimDarkMat);
  marqueeFrame.position.set(0, 4.34, -D / 2 + 0.09);
  shop.add(marqueeFrame);

  const marqueeFace = new THREE.Mesh(new THREE.PlaneGeometry(6.62, 0.82), marqueeMat);
  marqueeFace.position.set(0, 4.34, -D / 2 + 0.18);
  shop.add(marqueeFace);

  // Perimeter Neon Crown Tubes
  const neonBack = new THREE.Mesh(new THREE.BoxGeometry(W - 0.6, 0.045, 0.045), vermilionLedMat);
  neonBack.position.set(0, H - 0.05, -D / 2 + 0.04);
  shop.add(neonBack);

  const neonLeft = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.045, D - 0.8), vermilionLedMat);
  neonLeft.position.set(-W / 2 + 0.04, H - 0.05, 0);
  shop.add(neonLeft);

  const neonRight = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.045, D - 0.8), cyanLedMat);
  neonRight.position.set(W / 2 - 0.04, H - 0.05, 0);
  shop.add(neonRight);

  // ---------------------------------------------------------------------------
  // 2. ZONE 2 (LEFT WALL): 7 ANIMATED 3D CHARACTER FIGURINES (ZERO DUPLICATES!)
  // ---------------------------------------------------------------------------
  const toyZoneTex = createZoneSignTexture(
    'ZONA 01 · FIGURAS ANIMADAS 3D',
    'Colección de Rigging 3D',
    'Modelos 3D en movimiento sobre tornamesa · Maya & Blender',
    '#e05a2b'
  );
  const toyZoneSign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.8, 0.76),
    new THREE.MeshStandardMaterial({
      map: toyZoneTex,
      emissive: 0xffffff,
      emissiveMap: toyZoneTex,
      emissiveIntensity: 0.56,
      roughness: 0.3,
    })
  );
  toyZoneSign.rotation.y = Math.PI / 2;
  toyZoneSign.position.set(-W / 2 + 0.03, 4.22, 0);
  shop.add(toyZoneSign);

  const shelfX = -W / 2 + 0.56;
  const shelfWidthZ = 7.9;
  const shelfDepth = 1.02;

  const shelfBack = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.65, shelfWidthZ), trimDarkMat);
  shelfBack.position.set(-W / 2 + 0.06, 1.85, 0);
  shop.add(shelfBack);

  // Sleek Fluted Obsidian & Walnut Lower Museum Cabinetry (replaces duplicate crates!)
  const cabinetBase = new THREE.Mesh(new THREE.BoxGeometry(shelfDepth + 0.02, 1.16, shelfWidthZ), trimDarkMat);
  cabinetBase.position.set(shelfX + 0.01, 0.62, 0);
  cabinetBase.castShadow = true;
  cabinetBase.receiveShadow = true;
  shop.add(cabinetBase);

  for (let fz = -3.72; fz <= 3.72; fz += 0.24) {
    const flute = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.96, 0.09), walnutMat);
    flute.position.set(shelfX + shelfDepth / 2 + 0.02, 0.62, fz);
    shop.add(flute);
  }
  const cabinetToeLed = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.035, shelfWidthZ - 0.1), vermilionLedMat);
  cabinetToeLed.position.set(shelfX + shelfDepth / 2 + 0.02, 0.06, 0);
  shop.add(cabinetToeLed);

  // Vertical walnut dividers above the base cabinet
  const dividerZs = [-3.92, -1.96, 0, 1.96, 3.92];
  for (const dz of dividerZs) {
    const div = new THREE.Mesh(new THREE.BoxGeometry(shelfDepth, 2.46, 0.09), walnutMat);
    div.position.set(shelfX, 2.45, dz);
    div.castShadow = true;
    div.receiveShadow = true;
    shop.add(div);
  }

  // Shelf planks + recessed LED strips
  const shelfLevels = [1.22, 2.42, 3.64];
  for (let i = 0; i < shelfLevels.length; i++) {
    const sy = shelfLevels[i];
    const plank = new THREE.Mesh(new THREE.BoxGeometry(shelfDepth + 0.08, 0.08, shelfWidthZ + 0.1), walnutMat);
    plank.position.set(shelfX + 0.02, sy, 0);
    plank.castShadow = true;
    plank.receiveShadow = true;
    shop.add(plank);

    if (i > 0) {
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.024, shelfWidthZ - 0.16), warmLedMat);
      led.position.set(shelfX + shelfDepth / 2 - 0.08, sy - 0.05, 0);
      shop.add(led);
    }
  }

  function buildAnimatedFigurineAlcove(item, pos, editionCode, accentHex = '#e05a2b') {
    const g = new THREE.Group();
    g.position.set(pos[0], pos[1], pos[2]);
    g.rotation.y = Math.PI / 2;

    const accentColor = accentHex === '#5ec2e6' ? 0x5ec2e6 : 0xe05a2b;

    // Aspect-fitted backlit ArtStation poster inside the alcove
    const artBackdropMat = new THREE.MeshStandardMaterial({ color: 0x0b0c12, roughness: 0.7 });
    const artBackdrop = new THREE.Mesh(new THREE.PlaneGeometry(1.68, 0.96), artBackdropMat);
    artBackdrop.position.set(0, 0.56, -0.45);
    g.add(artBackdrop);

    const backdrop = createFittedArtPlane(item.image, 1.62, 0.92, {
      emissiveIntensity: 0.28,
      itemId: item.id,
      slotKey: `alcove-${item.id}`,
    });
    backdrop.position.set(0, 0.56, -0.442);
    g.add(backdrop);

    // Glowing Circular Collector Turntable
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.4, 0.08, 28), trimDarkMat);
    plinth.position.set(0, 0.04, 0.06);
    plinth.castShadow = true;
    g.add(plinth);

    const glowRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.365, 0.017, 10, 32),
      new THREE.MeshStandardMaterial({
        color: accentColor,
        emissive: accentColor,
        emissiveIntensity: 2.6,
      })
    );
    glowRing.rotation.x = Math.PI / 2;
    glowRing.position.set(0, 0.082, 0.06);
    g.add(glowRing);

    const haloRing = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.012, 8, 24), warmLedMat);
    haloRing.rotation.x = Math.PI / 2;
    haloRing.position.set(0, 1.04, 0.06);
    g.add(haloRing);

    const turntable = new THREE.Group();
    turntable.position.set(0, 0.085, 0.06);
    g.add(turntable);

    const figCtrl = createAnimatedFigurine(item.id);
    figCtrl.group.scale.setScalar(1.04);
    turntable.add(figCtrl.group);

    animatedFigurines.push({ id: item.id, ctrl: figCtrl, turntable, excited: 0 });

    const plateTex = createNameplateTexture(editionCode, item.title, accentHex);
    const plate = new THREE.Mesh(
      new THREE.PlaneGeometry(0.78, 0.17),
      new THREE.MeshStandardMaterial({
        map: plateTex,
        emissive: 0xffffff,
        emissiveMap: plateTex,
        emissiveIntensity: 0.36,
        roughness: 0.4,
      })
    );
    plate.position.set(0, 0.09, 0.47);
    plate.rotation.x = -0.38;
    g.add(plate);

    const hit = new THREE.Mesh(
      new THREE.BoxGeometry(1.56, 1.06, 0.94),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hit.position.set(0, 0.54, 0.02);
    g.add(hit);

    shop.add(g);
    registerInteractable(g, hit, item, new THREE.Vector3(2.25, 0.35, 0));
    return g;
  }

  const figureSlots = [
    { id: 'centinel-ball-robot', pos: [shelfX + 0.02, 1.26, -2.94], ed: 'MODELO 01 · MAYA RIG', accent: '#e05a2b' },
    { id: 'robomichael', pos: [shelfX + 0.02, 1.26, -0.98], ed: 'MODELO 02 · PECERA 3D', accent: '#5ec2e6' },
    { id: 'metal-sonic', pos: [shelfX + 0.02, 1.26, 0.98], ed: 'MODELO 03 · IK/FK CORE', accent: '#5ec2e6' },
    { id: 'ori-rig', pos: [shelfX + 0.02, 1.26, 2.94], ed: 'MODELO 04 · FACIAL RIG', accent: '#e05a2b' },
    { id: 'tanana', pos: [shelfX + 0.02, 2.46, -2.94], ed: 'MODELO 05 · PROP SWITCH', accent: '#e05a2b' },
    { id: 'lizard', pos: [shelfX + 0.02, 2.46, -0.98], ed: 'MODELO 06 · TAIL DYNAMICS', accent: '#5ec2e6' },
    { id: 'museum-robbery', pos: [shelfX + 0.02, 2.46, 0.98], ed: 'MODELO 07 · CORTOMETRAJE', accent: '#e05a2b' },
  ];

  figureSlots.forEach((slot) => {
    const item = byId.get(slot.id);
    if (item) buildAnimatedFigurineAlcove(item, slot.pos, slot.ed, slot.accent);
  });

  // 8th Upper-Right Cubby: Golden Studio Emblem Trophy inside Glass Bell Jar
  const bellJarGroup = new THREE.Group();
  bellJarGroup.position.set(shelfX + 0.06, 2.46, 2.94);
  const jarBase = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.38, 0.1, 24), brassMat);
  jarBase.position.y = 0.05;
  bellJarGroup.add(jarBase);
  const jarDome = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.66, 24, 1, true), glassMat);
  jarDome.position.y = 0.43;
  bellJarGroup.add(jarDome);
  const jarTop = new THREE.Mesh(
    new THREE.SphereGeometry(0.29, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    glassMat
  );
  jarTop.position.y = 0.76;
  bellJarGroup.add(jarTop);

  const trophyOrb = new THREE.Group();
  trophyOrb.position.y = 0.45;
  trophyOrb.add(new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.048, 14, 24), brassMat));
  trophyOrb.add(new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 16), vermilionLedMat));
  bellJarGroup.add(trophyOrb);
  shop.add(bellJarGroup);

  // ---------------------------------------------------------------------------
  // 3. ZONE 3 (BACK WALL): GRAND LARGE-FORMAT GALLERY (ONE PER ARTWORK, ZERO DUPLICATES!)
  // ---------------------------------------------------------------------------
  function buildLargeGalleryFrame(item, x, y, maxW, maxH, frameAccent = 0x1e202c, plaqueCode = null, zPos = -D / 2 + 0.07, imageOverride = null, titleOverride = null) {
    if (!item) return;
    const g = new THREE.Group();
    g.position.set(x, y, zPos);

    const frameMat = new THREE.MeshStandardMaterial({ color: frameAccent, roughness: 0.3, metalness: 0.58 });
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.09), frameMat);
    frame.scale.set(maxW + 0.14, maxH + 0.14, 1);
    frame.castShadow = true;
    g.add(frame);

    const matBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshStandardMaterial({ color: 0x0d0e14, roughness: 0.75 })
    );
    matBoard.scale.set(maxW + 0.04, maxH + 0.04, 1);
    matBoard.position.z = 0.047;
    g.add(matBoard);

    const lampBar = new THREE.Mesh(new THREE.BoxGeometry(Math.min(maxW * 0.42, 0.95), 0.035, 0.16), brassMat);
    lampBar.position.set(0, maxH / 2 + 0.16, 0.09);
    g.add(lampBar);
    const lampGlow = new THREE.Mesh(new THREE.BoxGeometry(Math.min(maxW * 0.35, 0.8), 0.016, 0.04), warmLedMat);
    lampGlow.position.set(0, maxH / 2 + 0.14, 0.13);
    g.add(lampGlow);

    let plaque = null;
    if (plaqueCode) {
      const accentHex = frameAccent === 0x5ec2e6 ? '#5ec2e6' : '#e05a2b';
      const pTex = createNameplateTexture(plaqueCode, titleOverride || item.title, accentHex);
      plaque = new THREE.Mesh(
        new THREE.PlaneGeometry(Math.min(maxW * 0.65, 1.25), 0.22),
        new THREE.MeshStandardMaterial({
          map: pTex,
          emissive: 0xffffff,
          emissiveMap: pTex,
          emissiveIntensity: 0.36,
          roughness: 0.42,
        })
      );
      plaque.position.set(0, -maxH / 2 - 0.2, 0.04);
      g.add(plaque);
    }

    const hit = new THREE.Mesh(
      new THREE.BoxGeometry(1, 1, 0.22),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hit.scale.set(maxW + 0.16, maxH + 0.3, 1);
    g.add(hit);

    // Automatically hug the frame, mat board, lamp & plaque tightly to the artwork's EXACT native aspect ratio!
    const art = createFittedArtPlane(imageOverride || item.image, maxW, maxH, {
      emissiveIntensity: 0.28,
      itemId: item.id,
      slotKey: `frame-${item.id}`,
      onFit(fitW, fitH) {
        frame.scale.set(fitW + 0.14, fitH + 0.14, 1);
        matBoard.scale.set(fitW + 0.04, fitH + 0.04, 1);
        lampBar.position.y = fitH / 2 + 0.15;
        lampGlow.position.y = fitH / 2 + 0.13;
        if (plaque) plaque.position.y = -fitH / 2 - 0.19;
        hit.scale.set(fitW + 0.18, fitH + 0.32, 1);
      },
    });
    art.position.z = 0.052;
    g.add(art);

    shop.add(g);
    registerInteractable(g, hit, item, new THREE.Vector3(0.65, 0.04, 3.1));
    return g;
  }

  // UPPER GRAND GALLERY ROW: 4 HUGE UNIQUE 2D WORKS (exact native aspect ratio, clean vertical clearance!)
  buildLargeGalleryFrame(byId.get('pita-y-los-girasoles'), -4.05, 2.94, 2.46, 1.32, 0xe05a2b, 'ANIMACIÓN 2D · 4 LÁMINAS');
  buildLargeGalleryFrame(byId.get('lenchos-rescue'), -1.35, 2.94, 2.46, 1.32, 0x5ec2e6, 'CUENTO ILUSTRADO · 6 LÁMINAS', -D / 2 + 0.07, 'assets/artstation/lencho-2.webp');
  buildLargeGalleryFrame(byId.get('museums-anahuacali-tamayo'), 1.35, 2.94, 2.46, 1.32, 0xdcb062, 'SERIE ANIMADA · CULTURA', -D / 2 + 0.07, null, 'MUSEUMS ANAHUACALI & TAMAYO');
  buildLargeGalleryFrame(byId.get('jedis-tlant-show'), 4.05, 2.94, 2.46, 1.32, 0xe05a2b, 'ANIMACIÓN INDEPENDIENTE');

  // LOWER SLEEK FLOATING GALLERY CREDENZA (Displays ONLY the 2 unique Canva Originals + Official Studio Banner!)
  const credenzaW = 10.6;
  const credenzaZ = -D / 2 + 0.56;

  const credenzaBody = new THREE.Mesh(new THREE.BoxGeometry(credenzaW, 0.48, 0.86), walnutMat);
  credenzaBody.position.set(0, 0.36, credenzaZ);
  credenzaBody.castShadow = true;
  credenzaBody.receiveShadow = true;
  shop.add(credenzaBody);

  const credenzaTop = new THREE.Mesh(new THREE.BoxGeometry(credenzaW + 0.08, 0.06, 0.92), trimDarkMat);
  credenzaTop.position.set(0, 0.63, credenzaZ);
  shop.add(credenzaTop);

  const credenzaUnderLed = new THREE.Mesh(new THREE.BoxGeometry(credenzaW - 0.2, 0.03, 0.04), cyanLedMat);
  credenzaUnderLed.position.set(0, 0.1, credenzaZ + 0.36);
  shop.add(credenzaUnderLed);

  // Left of Credenza: LARGE Square Gilded Easel for "Arte Tigre — Serie Pictórica" (1:1 exact!)
  const tigreItem = byId.get('canva-arte-tigre');
  if (tigreItem) {
    const easel = buildLargeGalleryFrame(tigreItem, -3.55, 1.24, 0.98, 0.98, 0xdcb062, 'CANVA · 3 PINTURAS', credenzaZ - 0.08);
    if (easel) easel.rotation.x = -0.1;
  }

  // Center of Credenza: Panoramic Official Studio Le Chevallier Banner (decorative flagship emblem, exact aspect!)
  const bannerGroup = new THREE.Group();
  bannerGroup.position.set(0, 1.22, credenzaZ - 0.14);
  const bannerBacking = new THREE.Mesh(new THREE.BoxGeometry(3.25, 0.92, 0.06), trimDarkMat);
  bannerGroup.add(bannerBacking);
  const bannerArt = createFittedArtPlane('assets/brand/banner-showcase.webp', 3.12, 0.84, {
    emissiveIntensity: 0.32,
    onFit(w, h) {
      bannerBacking.scale.set((w + 0.14) / 3.25, (h + 0.12) / 0.92, 1);
    },
  });
  bannerArt.position.z = 0.035;
  bannerGroup.add(bannerArt);
  shop.add(bannerGroup);

  // Right of Credenza: LARGE 16:9 Illuminated Director's Lightbox for "Museum Robbery — Storyboard Original"
  const storyItem = byId.get('canva-storyboard');
  if (storyItem) {
    const sb = buildLargeGalleryFrame(storyItem, 3.55, 1.24, 1.76, 0.98, 0x5ec2e6, 'CANVA · STORYBOARD', credenzaZ - 0.08);
    if (sb) sb.rotation.x = -0.1;
  }

  // ---------------------------------------------------------------------------
  // 4. ZONE 4 (RIGHT WALL): ARCADE CABINET + STOOL, MAPPING, MOTION TV & WEB LAB
  // ---------------------------------------------------------------------------
  const arcadeZoneTex = createZoneSignTexture(
    'ZONA 03 · INTERACTIVO & MOTION',
    'Arcade, Mapping & Web Lab',
    "Venito's Taqueria · Video Mapping · Motion Logos · Web & Apps",
    '#5ec2e6'
  );
  const arcadeZoneSign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.8, 0.76),
    new THREE.MeshStandardMaterial({
      map: arcadeZoneTex,
      emissive: 0xffffff,
      emissiveMap: arcadeZoneTex,
      emissiveIntensity: 0.56,
      roughness: 0.3,
    })
  );
  arcadeZoneSign.rotation.y = -Math.PI / 2;
  arcadeZoneSign.position.set(W / 2 - 0.03, 4.22, 0);
  shop.add(arcadeZoneSign);

  // 4A. Hero Custom 3D Arcade Cabinet — "Venito's Taqueria The Game" + Retro Stool
  const arcadeItem = byId.get('venitos-taqueria-game');
  if (arcadeItem) {
    const arc = new THREE.Group();
    arc.position.set(W / 2 - 0.64, 0, 2.75);
    arc.rotation.y = -Math.PI / 2;

    const base = new THREE.Mesh(new THREE.BoxGeometry(0.98, 1.02, 0.88), trimDarkMat);
    base.position.y = 0.51;
    base.castShadow = true;
    arc.add(base);

    for (const sx of [-0.495, 0.495]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.028, 2.18, 0.038), cyanLedMat);
      strip.position.set(sx, 1.09, 0.43);
      arc.add(strip);
    }

    const deck = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.14, 0.46), walnutMat);
    deck.position.set(0, 1.04, 0.48);
    deck.rotation.x = 0.15;
    deck.castShadow = true;
    arc.add(deck);

    for (const jx of [-0.26, 0.24]) {
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.1, 10), steelMat);
      stick.position.set(jx, 1.15, 0.52);
      arc.add(stick);
      const knob = new THREE.Mesh(
        new THREE.SphereGeometry(0.034, 12, 12),
        jx < 0 ? vermilionLedMat : cyanLedMat
      );
      knob.position.set(jx, 1.21, 0.52);
      arc.add(knob);
    }
    const btnMats = [vermilionLedMat, cyanLedMat, warmLedMat];
    for (let bi = 0; bi < 6; bi++) {
      const bx = bi < 3 ? -0.1 + bi * 0.055 : 0.34 + (bi - 3) * 0.055;
      const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.022, 12), btnMats[bi % 3]);
      btn.position.set(bx - 0.06, 1.11, 0.56);
      arc.add(btn);
    }

    const hood = new THREE.Mesh(new THREE.BoxGeometry(0.98, 1.18, 0.8), trimDarkMat);
    hood.position.set(0, 1.61, -0.02);
    hood.castShadow = true;
    arc.add(hood);

    const screenBack = new THREE.Mesh(
      new THREE.PlaneGeometry(0.86, 0.64),
      new THREE.MeshBasicMaterial({ color: 0x090a10 })
    );
    screenBack.position.set(0, 1.52, 0.388);
    screenBack.rotation.x = -0.14;
    arc.add(screenBack);

    const screen = createFittedArtPlane(arcadeItem.image, 0.84, 0.62, {
      emissiveIntensity: 0.52,
      itemId: arcadeItem.id,
      slotKey: `arcade-${arcadeItem.id}`,
    });
    screen.position.set(0, 1.52, 0.394);
    screen.rotation.x = -0.14;
    arc.add(screen);

    const arcMarqueeTex = createArcadeMarqueeTexture();
    const marqueeBox = new THREE.Mesh(
      new THREE.PlaneGeometry(0.9, 0.25),
      new THREE.MeshStandardMaterial({
        map: arcMarqueeTex,
        emissive: 0xffffff,
        emissiveMap: arcMarqueeTex,
        emissiveIntensity: 1.0,
        roughness: 0.25,
      })
    );
    marqueeBox.position.set(0, 2.04, 0.4);
    arc.add(marqueeBox);

    for (const cx of [-0.12, 0.12]) {
      const coin = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.09, 0.02), vermilionLedMat);
      coin.position.set(cx, 0.54, 0.45);
      arc.add(coin);
    }

    // Retro Arcade Stool
    const stool = new THREE.Group();
    stool.position.set(0, 0, 1.08);
    const sBase = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.04, 18), steelMat);
    sBase.position.y = 0.02;
    stool.add(sBase);
    const sPole = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.58, 12), steelMat);
    sPole.position.y = 0.31;
    stool.add(sPole);
    const sRing = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.012, 8, 20), brassMat);
    sRing.rotation.x = Math.PI / 2;
    sRing.position.y = 0.22;
    stool.add(sRing);
    const sSeat = new THREE.Mesh(
      new THREE.CylinderGeometry(0.21, 0.2, 0.1, 20),
      new THREE.MeshStandardMaterial({ color: 0xe05a2b, roughness: 0.38 })
    );
    sSeat.position.y = 0.62;
    sSeat.castShadow = true;
    stool.add(sSeat);
    arc.add(stool);

    const hit = new THREE.Mesh(
      new THREE.BoxGeometry(1.08, 2.25, 1.15),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hit.position.y = 1.12;
    arc.add(hit);

    shop.add(arc);
    registerInteractable(arc, hit, arcadeItem, new THREE.Vector3(-2.35, 0.35, 0));
  }

  // 4B. Large Aspect-Fitted Video Mapping Screen
  const mappingItem = byId.get('videomapping-abstract-art');
  if (mappingItem) {
    const mg = new THREE.Group();
    mg.position.set(W / 2 - 0.07, 2.78, 0.55);
    mg.rotation.y = -Math.PI / 2;

    const mFrame = new THREE.Mesh(new THREE.BoxGeometry(2.26, 1.34, 0.1), trimDarkMat);
    mg.add(mFrame);

    const mGlowBorder = new THREE.Mesh(new THREE.BoxGeometry(2.34, 1.42, 0.04), cyanLedMat);
    mGlowBorder.position.z = -0.02;
    mg.add(mGlowBorder);

    const mScreen = createFittedArtPlane(mappingItem.image, 2.14, 1.22, {
      emissiveIntensity: 0.44,
      itemId: mappingItem.id,
      slotKey: `mapping-${mappingItem.id}`,
    });
    mScreen.position.z = 0.056;
    mg.add(mScreen);

    const pTex = createNameplateTexture('PROYECCIÓN ARQUITECTÓNICA', 'Videomapping Abstract Art', '#5ec2e6');
    const plaque = new THREE.Mesh(
      new THREE.PlaneGeometry(1.22, 0.22),
      new THREE.MeshStandardMaterial({ map: pTex, emissive: 0xffffff, emissiveMap: pTex, emissiveIntensity: 0.34 })
    );
    plaque.position.set(0, -0.82, 0.04);
    mg.add(plaque);

    const hit = new THREE.Mesh(
      new THREE.BoxGeometry(2.36, 1.5, 0.18),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    mg.add(hit);

    shop.add(mg);
    registerInteractable(mg, hit, mappingItem, new THREE.Vector3(-2.6, 0.0, 0));
  }

  // 4C. Motion Logo Studio TV Wall (2x2 aspect-fitted screens)
  const motionIds = [
    'chere-monterrey-motion',
    'louvet-motion-logos',
    'lr-brand-explorations',
    'logos-potenciales-motion',
  ];
  const motionCoords = [
    [-1.5, 3.12],
    [-2.92, 3.12],
    [-1.5, 2.08],
    [-2.92, 2.08],
  ];
  motionIds.forEach((mid, idx) => {
    const item = byId.get(mid);
    if (!item) return;
    const [mz, my] = motionCoords[idx];
    const tv = new THREE.Group();
    tv.position.set(W / 2 - 0.08, my, mz);
    tv.rotation.y = -Math.PI / 2;

    const bezel = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.86, 0.07), trimDarkMat);
    tv.add(bezel);

    const scrBg = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 0.76), new THREE.MeshBasicMaterial({ color: 0x0a0b10 }));
    scrBg.position.z = 0.038;
    tv.add(scrBg);

    const scr = createFittedArtPlane(item.image, 1.16, 0.74, {
      emissiveIntensity: 0.38,
      itemId: item.id,
      slotKey: `tv-${item.id}`,
    });
    scr.position.z = 0.042;
    tv.add(scr);

    const dot = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.015, 0.02), vermilionLedMat);
    dot.position.set(0.48, -0.39, 0.04);
    tv.add(dot);

    const hit = new THREE.Mesh(
      new THREE.BoxGeometry(1.32, 0.9, 0.16),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    tv.add(hit);

    shop.add(tv);
    registerInteractable(tv, hit, item, new THREE.Vector3(-2.2, 0.0, 0));
  });

  // 4D. Web & Interactive Apps Studio Desk + Aspect-Fitted Monitors + 3D Mezcal Xquiá Bottle
  const desk = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.075, 5.15), walnutMat);
  desk.position.set(W / 2 - 0.56, 0.86, -1.05);
  desk.castShadow = true;
  desk.receiveShadow = true;
  shop.add(desk);

  const deskEdgeLed = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.028, 5.1), cyanLedMat);
  deskEdgeLed.position.set(W / 2 - 1.04, 0.84, -1.05);
  shop.add(deskEdgeLed);

  for (const lz of [-3.35, -1.05, 1.25]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.84, 0.07), steelMat);
    leg.position.set(W / 2 - 0.56, 0.42, lz);
    shop.add(leg);
  }

  const webSpecs = [
    { id: 'save-democracy-web', z: 0.72 },
    { id: 'fake-detective-app', z: -1.05 },
    { id: 'xquia-mezcal-web', z: -2.76 },
  ];
  webSpecs.forEach((ws) => {
    const item = byId.get(ws.id);
    if (!item) return;
    const mon = new THREE.Group();
    mon.position.set(W / 2 - 0.48, 0.9, ws.z);
    mon.rotation.y = -Math.PI / 2;

    const standBase = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.025, 0.24), steelMat);
    standBase.position.y = 0.012;
    mon.add(standBase);

    const standNeck = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 0.05), steelMat);
    standNeck.position.set(0, 0.12, -0.05);
    mon.add(standNeck);

    const kb = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.02, 0.16), trimDarkMat);
    kb.position.set(0, 0.015, 0.28);
    mon.add(kb);

    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.84, 0.05), trimDarkMat);
    frame.position.set(0, 0.48, 0);
    frame.rotation.x = -0.08;
    frame.castShadow = true;
    mon.add(frame);

    const scr = createFittedArtPlane(item.image, 1.28, 0.78, {
      emissiveIntensity: 0.42,
      itemId: item.id,
      slotKey: `web-${item.id}`,
    });
    scr.position.set(0, 0.48, 0.032);
    scr.rotation.x = -0.08;
    mon.add(scr);

    if (ws.id === 'xquia-mezcal-web') {
      const bottle = createXquiaMiniBottle();
      bottle.scale.setScalar(1.42);
      bottle.position.set(-0.68, 0.0, 0.18);
      mon.add(bottle);
    }

    const hit = new THREE.Mesh(
      new THREE.BoxGeometry(1.44, 0.94, 0.44),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hit.position.y = 0.44;
    mon.add(hit);

    shop.add(mon);
    registerInteractable(mon, hit, item, new THREE.Vector3(-2.15, 0.25, 0));
  });

  // ---------------------------------------------------------------------------
  // 5. ZONE 5 (CENTER ISLAND): GLASS BRAND VITRINE + ASPECT-FITTED HOLOGRAPHIC PEDESTAL
  // ---------------------------------------------------------------------------
  const counterGroup = new THREE.Group();
  counterGroup.position.set(0, 0, 0.4);
  shop.add(counterGroup);

  const cW = 4.1;
  const cD = 1.95;
  const cBaseH = 0.76;

  const counterBase = new THREE.Mesh(new THREE.BoxGeometry(cW, cBaseH, cD), trimDarkMat);
  counterBase.position.y = cBaseH / 2;
  counterBase.castShadow = true;
  counterBase.receiveShadow = true;
  counterGroup.add(counterBase);

  const counterStripe = new THREE.Mesh(new THREE.BoxGeometry(cW + 0.05, 0.045, cD + 0.05), vermilionLedMat);
  counterStripe.position.y = cBaseH - 0.04;
  counterGroup.add(counterStripe);

  const counterDeck = new THREE.Mesh(new THREE.BoxGeometry(cW - 0.08, 0.05, cD - 0.08), walnutMat);
  counterDeck.position.y = cBaseH + 0.025;
  counterDeck.receiveShadow = true;
  counterGroup.add(counterDeck);

  const glassH = 0.5;
  const glassTop = new THREE.Mesh(new THREE.BoxGeometry(cW, 0.03, cD), glassMat);
  glassTop.position.y = cBaseH + glassH + 0.04;
  counterGroup.add(glassTop);

  const glassFront = new THREE.Mesh(new THREE.PlaneGeometry(cW, glassH), glassMat);
  glassFront.position.set(0, cBaseH + glassH / 2 + 0.03, cD / 2);
  counterGroup.add(glassFront);

  const glassBack = new THREE.Mesh(new THREE.PlaneGeometry(cW, glassH), glassMat);
  glassBack.position.set(0, cBaseH + glassH / 2 + 0.03, -cD / 2);
  glassBack.rotation.y = Math.PI;
  counterGroup.add(glassBack);

  for (const sx of [-1, 1]) {
    const gSide = new THREE.Mesh(new THREE.PlaneGeometry(cD, glassH), glassMat);
    gSide.position.set(sx * (cW / 2), cBaseH + glassH / 2 + 0.03, 0);
    gSide.rotation.y = sx * (Math.PI / 2);
    counterGroup.add(gSide);

    for (const sz of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, glassH + 0.04, 10), brassMat);
      post.position.set(sx * (cW / 2 - 0.02), cBaseH + glassH / 2 + 0.03, sz * (cD / 2 - 0.02));
      counterGroup.add(post);
    }
  }

  function buildCounterExhibit(item, lx, lz, maxW, maxH, tilt = -0.42) {
    if (!item) return;
    const eg = new THREE.Group();
    eg.position.set(lx, cBaseH + 0.055, 0.4 + lz);

    const stand = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.055), trimDarkMat);
    stand.scale.set(maxW + 0.04, maxH + 0.04, 1);
    stand.position.y = maxH / 2;
    stand.rotation.x = tilt;
    stand.castShadow = true;
    eg.add(stand);

    const face = createFittedArtPlane(item.image, maxW, maxH, {
      emissiveIntensity: 0.28,
      itemId: item.id,
      slotKey: `counter-${item.id}`,
      onFit(w, h) {
        stand.scale.set(w + 0.04, h + 0.04, 1);
        stand.position.y = h / 2 + 0.02;
        face.position.y = h / 2 + 0.02;
      },
    });
    face.position.set(0, maxH / 2, 0.032);
    face.rotation.x = tilt;
    eg.add(face);

    const hit = new THREE.Mesh(
      new THREE.BoxGeometry(maxW + 0.12, maxH + 0.18, 0.26),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hit.position.y = maxH / 2 + 0.05;
    eg.add(hit);

    shop.add(eg);
    registerInteractable(eg, hit, item, new THREE.Vector3(0, 1.35, 1.9));
  }

  // Real 3D Stacked Bruna Luxury Ribbon Gift Boxes + Live Updating Editorial Card behind them!
  const brunaItem = byId.get('bruna-brand-packaging');
  if (brunaItem) {
    const brunaGrp = new THREE.Group();
    brunaGrp.position.set(-1.5, cBaseH + 0.055, 0.4 + 0.24);
    const boxes = createBrunaGiftBoxes();
    boxes.position.set(0, 0, 0.14);
    brunaGrp.add(boxes);

    const bStand = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.04), trimDarkMat);
    bStand.scale.set(0.56, 0.4, 1);
    bStand.position.set(0, 0.22, -0.14);
    bStand.rotation.x = -0.25;
    brunaGrp.add(bStand);

    const bFace = createFittedArtPlane(brunaItem.image, 0.52, 0.36, {
      emissiveIntensity: 0.28,
      itemId: brunaItem.id,
      slotKey: `counter-${brunaItem.id}`,
      onFit(w, h) {
        bStand.scale.set(w + 0.04, h + 0.04, 1);
        bStand.position.y = h / 2 + 0.03;
        bFace.position.y = h / 2 + 0.03;
      },
    });
    bFace.position.set(0, 0.22, -0.115);
    bFace.rotation.x = -0.25;
    brunaGrp.add(bFace);

    const bHit = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.48, 0.56),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    bHit.position.y = 0.2;
    brunaGrp.add(bHit);
    shop.add(brunaGrp);
    registerInteractable(brunaGrp, bHit, brunaItem, new THREE.Vector3(0, 1.35, 1.9));
  }

  // Larger, aspect-fitted brand exhibits (ZERO stretching or cropping!)
  buildCounterExhibit(byId.get('louvet-positioning-campaign'), -0.68, 0.34, 0.62, 0.42, -0.44);
  buildCounterExhibit(byId.get('louvet-kpi-report'), 0.68, 0.34, 0.68, 0.42, -0.44);
  buildCounterExhibit(byId.get('american-inn-social-media'), 1.5, 0.3, 0.56, 0.42, -0.44);
  buildCounterExhibit(byId.get('alejandra-ramos-brand-guidelines'), -1.24, -0.42, 0.68, 0.42, -0.4);
  buildCounterExhibit(byId.get('save-democracy-brand-campaigns'), 1.24, -0.42, 0.56, 0.44, -0.4);

  // Center Elevated Holographic Pedestal (dynamically adapts aspect ratio to selected artwork!)
  const turntable = new THREE.Group();
  turntable.position.set(0, cBaseH + glassH + 0.06, 0.4);
  shop.add(turntable);

  const ttBase = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.52, 0.1, 32), trimDarkMat);
  ttBase.position.y = 0.05;
  ttBase.castShadow = true;
  turntable.add(ttBase);

  const ttRing = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.018, 12, 36), vermilionLedMat);
  ttRing.rotation.x = Math.PI / 2;
  ttRing.position.y = 0.102;
  turntable.add(ttRing);

  const holoRingA = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.009, 8, 42), cyanLedMat);
  holoRingA.position.y = 0.56;
  turntable.add(holoRingA);

  const holoRingB = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.007, 8, 42), brassMat);
  holoRingB.position.y = 0.56;
  turntable.add(holoRingB);

  const ttSpinGroup = new THREE.Group();
  ttSpinGroup.position.y = 0.56;
  turntable.add(ttSpinGroup);

  const heroSlab = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.06), trimDarkMat);
  heroSlab.castShadow = true;
  ttSpinGroup.add(heroSlab);

  const heroBorder = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.03), brassMat);
  ttSpinGroup.add(heroBorder);

  const heroFrontMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xffffff,
    emissiveIntensity: 0.34,
    roughness: 0.42,
  });
  const heroFront = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), heroFrontMat);
  heroFront.position.z = 0.034;
  ttSpinGroup.add(heroFront);

  const heroBack = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), heroFrontMat);
  heroBack.position.z = -0.034;
  heroBack.rotation.y = Math.PI;
  ttSpinGroup.add(heroBack);

  const ttHit = new THREE.Mesh(
    new THREE.CylinderGeometry(0.56, 0.56, 1.0, 16),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  ttHit.position.y = 0.5;
  turntable.add(ttHit);

  function setTurntableItem(item, mediaOverride = null) {
    if (!item) return;
    const applyHeroFit = (w, h) => {
      heroFront.scale.set(w, h, 1);
      heroBack.scale.set(w, h, 1);
      heroSlab.scale.set(w + 0.06, h + 0.06, 1);
      heroBorder.scale.set(w + 0.1, h + 0.1, 1);
    };

    const imgSrc =
      mediaOverride && mediaOverride.type === 'image'
        ? mediaOverride.src
        : mediaOverride && mediaOverride.poster
          ? mediaOverride.poster
          : item.image;

    if (imgSrc) {
      const tex = loadArtTexture(imgSrc, {
        onAspect(aspect) {
          const { w, h } = fitDimensionsToAspect(0.96, 0.72, aspect);
          applyHeroFit(w, h);
        },
      });
      heroFrontMat.map = tex;
      heroFrontMat.emissiveMap = tex;
      heroFrontMat.needsUpdate = true;
    }

    ttHit.userData.itemId = item.id;
    ttHit.userData.title = item.title;
    ttHit.userData.subtitle = item.shelfLabel || item.sourceLabel;
    ttHit.userData.tag = item.origin === 'canva' ? 'CANVA GALLERY' : item.zoneTag;
    ttHit.userData.isCanva = item.origin === 'canva';

    for (const af of animatedFigurines) {
      if (af.id === item.id) af.excited = 1.0;
    }
  }

  /**
   * Updates the 3D frame, monitor, alcove, vitrine stand, AND central hero pedestal LIVE
   * whenever the visitor switches slides/láminas inside the Collector Inspection Drawer!
   */
  function setItemDisplayMedia(item, mediaItem) {
    if (!item || !mediaItem) return;
    const updaters = displayUpdaters.get(item.id);
    if (Array.isArray(updaters)) {
      updaters.forEach((fn) => fn(mediaItem));
    }
    setTurntableItem(item, mediaItem);
  }

  const initialHeroItem = byId.get('centinel-ball-robot') || catalogItems[0];
  registerInteractable(turntable, ttHit, initialHeroItem, new THREE.Vector3(0, 0.65, 2.3));
  setTurntableItem(initialHeroItem);

  // ---------------------------------------------------------------------------
  // 6. DIRECT NEON NIGHT-GALLERY LIGHTING RIG
  // ---------------------------------------------------------------------------
  const hemi = new THREE.HemisphereLight(0x88b4ff, 0x161426, 0.72);
  shop.add(hemi);

  const key = new THREE.DirectionalLight(0xcbe2ff, 1.05);
  key.position.set(8.5, 13.0, 9.5);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 2;
  key.shadow.camera.far = 38;
  key.shadow.camera.left = -11;
  key.shadow.camera.right = 11;
  key.shadow.camera.top = 11;
  key.shadow.camera.bottom = -11;
  key.shadow.bias = -0.0004;
  shop.add(key);

  // Warm-vermilion accent spotlight on Left 3D Figurines Wall
  const toyFill = new THREE.PointLight(0xff8a54, 10.5, 14, 1.45);
  toyFill.position.set(-2.5, 3.85, 0);
  shop.add(toyFill);

  // Clean gallery wash on Huge Back Wall Frames & Credenza
  const comicFill = new THREE.PointLight(0xffe7cf, 9.5, 15, 1.45);
  comicFill.position.set(0, 4.1, -1.3);
  shop.add(comicFill);

  // Electric cyan wash on Right Arcade, Mapping & Web Lab Wall
  const arcadeFill = new THREE.PointLight(0x4dd8ff, 11.5, 14, 1.45);
  arcadeFill.position.set(2.5, 4.05, 0.4);
  shop.add(arcadeFill);

  // Warm museum spotlight overhead on Center Glass Brand Vitrine
  const centerSpot = new THREE.PointLight(0xfff2dc, 8.2, 11, 1.45);
  centerSpot.position.set(0, 3.9, 0.45);
  shop.add(centerSpot);

  let hoveredItemId = null;

  function setHoveredItem(id) {
    hoveredItemId = id;
  }

  function getFocusForItem(id) {
    const rec = itemMeshMap.get(id);
    if (!rec) return null;
    const worldPos = new THREE.Vector3();
    rec.hitMesh.getWorldPosition(worldPos);
    return {
      target: worldPos,
      offset: rec.focusOffset.clone(),
    };
  }

  function update(elapsed, delta = 0.016) {
    ttSpinGroup.rotation.y = elapsed * 0.55;
    ttSpinGroup.position.y = 0.56 + Math.sin(elapsed * 2.1) * 0.025;
    holoRingA.rotation.x = Math.PI * 0.34 + Math.sin(elapsed * 0.7) * 0.22;
    holoRingA.rotation.y = elapsed * 0.65;
    holoRingB.rotation.x = -Math.PI * 0.28 + Math.cos(elapsed * 0.6) * 0.22;
    holoRingB.rotation.y = -elapsed * 0.48;

    trophyOrb.rotation.y = elapsed * 1.1;
    trophyOrb.position.y = 0.45 + Math.sin(elapsed * 2.4) * 0.02;

    for (let i = 0; i < animatedFigurines.length; i++) {
      const af = animatedFigurines[i];
      const isHovered = af.id === hoveredItemId;
      if (isHovered) {
        af.excited = Math.min(1, af.excited + delta * 3.5);
      } else {
        af.excited = Math.max(0, af.excited - delta * 1.2);
      }
      af.turntable.rotation.y =
        Math.sin(elapsed * 0.55 + i * 0.9) * 0.45 + af.excited * Math.sin(elapsed * 4.5) * 0.35;
      af.ctrl.update(elapsed + i * 0.7, af.excited);
    }

    for (const rec of interactables) {
      if (rec.root === turntable) continue;
      const isFigAlcove = animatedFigurines.some(
        (af) => af.id === rec.item.id && rec.root.rotation.y === Math.PI / 2
      );
      if (isFigAlcove) continue;
      const targetY = rec.item.id === hoveredItemId ? rec.baseY + 0.045 : rec.baseY;
      rec.root.position.y = THREE.MathUtils.lerp(rec.root.position.y, targetY, 0.16);
    }
  }

  return {
    shop,
    setTurntableItem,
    setItemDisplayMedia,
    setHoveredItem,
    getFocusForItem,
    update,
  };
}
