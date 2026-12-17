import * as THREE from 'three';
import {
  loadArtTexture,
  createShopFloorTexture,
  createWoodTexture,
  createWallPlasterTexture,
  createMarqueeTexture,
  createZoneSignTexture,
  createToyBoxHeaderTexture,
  createArcadeMarqueeTexture,
  createCenterRugTexture,
} from './textures.js?v=2';

/**
 * Builds the complete Studio Le Chevallier 3D Boutique Comic & Designer Toy Shop.
 * Every poster, comic cover, collector toy box, arcade cabinet, studio monitor,
 * and luxury packaging piece displays 100% Raoul's real artwork (Web Portfolio + Canva Originals).
 */
export function buildStudioShop(scene, catalogItems) {
  const shop = new THREE.Group();
  shop.name = 'studio-lechevallier-shop';
  scene.add(shop);

  const byId = new Map(catalogItems.map((item) => [item.id, item]));
  const interactables = []; // Array of { mesh, baseY, item, focusPos, focusOffset }
  const itemMeshMap = new Map(); // id -> { mesh, worldPos, focusOffset }

  // ---------------------------------------------------------------------------
  // Shared PBR Materials
  // ---------------------------------------------------------------------------
  const floorTex = createShopFloorTexture();
  const walnutTex = createWoodTexture('#5d3a23', '#361f11');
  const oakTex = createWoodTexture('#8a6343', '#5c3f26');
  const plasterTex = createWallPlasterTexture('#16161c');

  const floorMat = new THREE.MeshStandardMaterial({
    map: floorTex,
    roughness: 0.34,
    metalness: 0.08,
    envMapIntensity: 0.9,
  });

  const plinthMat = new THREE.MeshStandardMaterial({
    color: 0x0b0b0e,
    roughness: 0.52,
    metalness: 0.25,
  });

  const sidewalkMat = new THREE.MeshStandardMaterial({
    color: 0x222128,
    roughness: 0.85,
    metalness: 0.04,
  });

  const wallMat = new THREE.MeshStandardMaterial({
    map: plasterTex,
    roughness: 0.84,
    metalness: 0.06,
  });

  const trimDarkMat = new THREE.MeshStandardMaterial({
    color: 0x111116,
    roughness: 0.42,
    metalness: 0.38,
  });

  const steelMat = new THREE.MeshStandardMaterial({
    color: 0x2a2b34,
    roughness: 0.32,
    metalness: 0.82,
  });

  const walnutMat = new THREE.MeshStandardMaterial({
    map: walnutTex,
    roughness: 0.48,
    metalness: 0.06,
  });

  const oakMat = new THREE.MeshStandardMaterial({
    map: oakTex,
    roughness: 0.56,
    metalness: 0.05,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd9a85b,
    roughness: 0.24,
    metalness: 0.9,
  });

  const vermilionLedMat = new THREE.MeshStandardMaterial({
    color: 0xe05a2b,
    emissive: 0xe05a2b,
    emissiveIntensity: 1.9,
    roughness: 0.2,
  });

  const cyanLedMat = new THREE.MeshStandardMaterial({
    color: 0x5ec2e6,
    emissive: 0x5ec2e6,
    emissiveIntensity: 1.8,
    roughness: 0.2,
  });

  const warmLedMat = new THREE.MeshStandardMaterial({
    color: 0xfff0d6,
    emissive: 0xffdfad,
    emissiveIntensity: 1.5,
    roughness: 0.2,
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xeaf6ff,
    transparent: true,
    opacity: 0.11,
    roughness: 0.16,
    metalness: 0.04,
    reflectivity: 0.45,
    clearcoat: 0.5,
    depthWrite: false,
  });

  // Helper to register clickable items cleanly
  function registerInteractable(rootObj, hitMesh, item, focusOffset) {
    if (!item) return;
    hitMesh.userData = {
      interactType: 'item',
      itemId: item.id,
      title: item.title,
      subtitle: item.shelfLabel || item.sourceLabel,
      tag: item.origin === 'canva' ? 'CANVA ORIGINAL' : item.zoneTag,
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

  // ---------------------------------------------------------------------------
  // 1. ARCHITECTURAL DIORAMA SHELL (12.6m W x 9.6m D x 4.65m H)
  // ---------------------------------------------------------------------------
  const W = 12.6;
  const D = 9.6;
  const H = 4.65;

  // Base architectural plinth + polished terrazzo shop floor
  const floorSlab = new THREE.Mesh(new THREE.BoxGeometry(W + 0.6, 0.36, D + 0.6), floorMat);
  floorSlab.position.set(0, -0.18, 0);
  floorSlab.receiveShadow = true;
  shop.add(floorSlab);

  const outerPlinth = new THREE.Mesh(new THREE.BoxGeometry(W + 1.2, 0.24, D + 2.4), plinthMat);
  outerPlinth.position.set(0, -0.48, 0.7);
  outerPlinth.receiveShadow = true;
  shop.add(outerPlinth);

  // Front gallery sidewalk entry strip
  const sidewalk = new THREE.Mesh(new THREE.BoxGeometry(W + 0.6, 0.3, 1.8), sidewalkMat);
  sidewalk.position.set(0, -0.21, D / 2 + 1.15);
  sidewalk.receiveShadow = true;
  shop.add(sidewalk);

  // Glowing vermilion threshold LED strip at entrance
  const entryStrip = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.025, 0.06), vermilionLedMat);
  entryStrip.position.set(0, 0.012, D / 2 + 0.16);
  shop.add(entryStrip);

  // Center designer woven rug under island counter
  const rug = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 4.1),
    new THREE.MeshStandardMaterial({
      map: createCenterRugTexture(),
      roughness: 0.9,
      metalness: 0.02,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    })
  );
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(0, 0.008, 0.35);
  rug.receiveShadow = true;
  shop.add(rug);

  // Back wall (z = -D/2)
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(W + 0.6, H, 0.3), wallMat);
  backWall.position.set(0, H / 2, -D / 2 - 0.15);
  backWall.receiveShadow = true;
  backWall.castShadow = true;
  shop.add(backWall);

  // Left wall (x = -W/2)
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, H, D + 0.6), wallMat);
  leftWall.position.set(-W / 2 - 0.15, H / 2, 0);
  leftWall.receiveShadow = true;
  leftWall.castShadow = true;
  shop.add(leftWall);

  // Right wall (x = +W/2)
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, H, D + 0.6), wallMat);
  rightWall.position.set(W / 2 + 0.15, H / 2, 0);
  rightWall.receiveShadow = true;
  rightWall.castShadow = true;
  shop.add(rightWall);

  // Matte obsidian wall top caps (clean Sims cutaway architectural silhouette)
  const capBack = new THREE.Mesh(new THREE.BoxGeometry(W + 0.64, 0.1, 0.34), trimDarkMat);
  capBack.position.set(0, H + 0.05, -D / 2 - 0.15);
  shop.add(capBack);

  const capLeft = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.1, D + 0.64), trimDarkMat);
  capLeft.position.set(-W / 2 - 0.15, H + 0.05, 0);
  shop.add(capLeft);

  const capRight = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.1, D + 0.64), trimDarkMat);
  capRight.position.set(W / 2 + 0.15, H + 0.05, 0);
  shop.add(capRight);

  // Subtle decorative vertical walnut slats flanking the back wall corners
  for (const side of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.08, H - 0.2, 0.07), walnutMat);
      slat.position.set(side * (5.25 + i * 0.18), H / 2, -D / 2 + 0.04);
      slat.castShadow = true;
      shop.add(slat);
    }
  }

  // Open boutique storefront glass rails on front left & right wings (keeps center totally open!)
  for (const side of [-1, 1]) {
    const railBase = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.42, 0.22), trimDarkMat);
    railBase.position.set(side * 4.55, 0.21, D / 2 + 0.05);
    railBase.castShadow = true;
    shop.add(railBase);

    const railGlass = new THREE.Mesh(new THREE.BoxGeometry(3.32, 0.85, 0.05), glassMat);
    railGlass.position.set(side * 4.55, 0.85, D / 2 + 0.05);
    shop.add(railGlass);

    const railTop = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.05, 0.09), steelMat);
    railTop.position.set(side * 4.55, 1.3, D / 2 + 0.05);
    shop.add(railTop);
  }

  // Sleek wall-mounted gallery track spotlight canisters along top fascia (keeps cutaway diorama 100% unobstructed)
  for (let lx = -4.5; lx <= 4.5; lx += 2.25) {
    const can = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.065, 0.14, 12), trimDarkMat);
    can.position.set(lx, H - 0.14, -D / 2 + 0.24);
    can.rotation.x = 0.42;
    shop.add(can);

    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.048, 12), warmLedMat);
    lens.position.set(lx, H - 0.2, -D / 2 + 0.27);
    lens.rotation.x = Math.PI / 2 + 0.42;
    shop.add(lens);
  }

  // Main Glowing Shop Marquee on Back Wall Top
  const marqueeMat = new THREE.MeshStandardMaterial({
    map: createMarqueeTexture(),
    emissive: 0xffffff,
    emissiveMap: createMarqueeTexture(),
    emissiveIntensity: 0.72,
    roughness: 0.25,
    metalness: 0.15,
  });
  const marqueeFrame = new THREE.Mesh(new THREE.BoxGeometry(6.8, 1.18, 0.16), trimDarkMat);
  marqueeFrame.position.set(0, 4.02, -D / 2 + 0.09);
  shop.add(marqueeFrame);

  const marqueeFace = new THREE.Mesh(new THREE.PlaneGeometry(6.62, 1.04), marqueeMat);
  marqueeFace.position.set(0, 4.02, -D / 2 + 0.18);
  shop.add(marqueeFace);

  // Subtle neon tubes under wall top caps
  const neonBack = new THREE.Mesh(new THREE.BoxGeometry(W - 0.6, 0.04, 0.04), vermilionLedMat);
  neonBack.position.set(0, H - 0.08, -D / 2 + 0.04);
  shop.add(neonBack);

  const neonLeft = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, D - 0.8), vermilionLedMat);
  neonLeft.position.set(-W / 2 + 0.04, H - 0.08, 0);
  shop.add(neonLeft);

  const neonRight = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, D - 0.8), cyanLedMat);
  neonRight.position.set(W / 2 - 0.04, H - 0.08, 0);
  shop.add(neonRight);

  // ---------------------------------------------------------------------------
  // 2. ZONE 2 (LEFT WALL): DESIGNER TOY & 3D RIGGING COLLECTOR SHELF
  // ---------------------------------------------------------------------------
  const toyZoneSign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 0.72),
    new THREE.MeshStandardMaterial({
      map: createZoneSignTexture('ZONA 01', 'Figuras & Rigging 3D', 'Coleccionables en caja · Maya & Blender', '#e05a2b'),
      emissive: 0xffffff,
      emissiveMap: createZoneSignTexture('ZONA 01', 'Figuras & Rigging 3D', 'Coleccionables en caja · Maya & Blender', '#e05a2b'),
      emissiveIntensity: 0.42,
      roughness: 0.3,
    })
  );
  toyZoneSign.rotation.y = Math.PI / 2;
  toyZoneSign.position.set(-W / 2 + 0.03, 4.05, 0);
  shop.add(toyZoneSign);

  // Main 3-tier Illuminated Walnut Collector Shelving Unit
  const shelfX = -W / 2 + 0.48;
  const shelfWidthZ = 7.6;
  const shelfDepth = 0.84;

  // Backboard behind toy shelf
  const shelfBack = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.45, shelfWidthZ), trimDarkMat);
  shelfBack.position.set(-W / 2 + 0.06, 1.78, 0);
  shop.add(shelfBack);

  // Vertical walnut dividers
  const dividerZs = [-3.76, -1.88, 0, 1.88, 3.76];
  for (const dz of dividerZs) {
    const div = new THREE.Mesh(new THREE.BoxGeometry(shelfDepth, 3.45, 0.09), walnutMat);
    div.position.set(shelfX, 1.78, dz);
    div.castShadow = true;
    div.receiveShadow = true;
    shop.add(div);
  }

  // Horizontal shelves + recessed LED strip lighting
  const shelfLevels = [0.22, 1.18, 2.28, 3.45];
  for (let i = 0; i < shelfLevels.length; i++) {
    const sy = shelfLevels[i];
    const plank = new THREE.Mesh(new THREE.BoxGeometry(shelfDepth + 0.06, 0.08, shelfWidthZ + 0.08), walnutMat);
    plank.position.set(shelfX + 0.02, sy, 0);
    plank.castShadow = true;
    plank.receiveShadow = true;
    shop.add(plank);

    if (i > 0) {
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.02, shelfWidthZ - 0.16), warmLedMat);
      led.position.set(shelfX + shelfDepth / 2 - 0.08, sy - 0.05, 0);
      shop.add(led);
    }
  }

  // Helper: Build a detailed 3D Collector Toy Window-Box
  function buildCollectorToyBox(item, pos, editionNum, accentHex = '#e05a2b') {
    const g = new THREE.Group();
    g.position.set(pos[0], pos[1], pos[2]);
    g.rotation.y = Math.PI / 2; // Facing +X into the room

    const bw = 0.72;
    const bh = 0.88;
    const bd = 0.42;

    // Outer dark collector box body
    const body = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), trimDarkMat);
    body.position.y = bh / 2;
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    // Top collector series header banner
    const headerTex = createToyBoxHeaderTexture(editionNum, item.title, accentHex);
    const headerPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(bw - 0.04, 0.17),
      new THREE.MeshStandardMaterial({
        map: headerTex,
        roughness: 0.35,
      })
    );
    headerPlane.position.set(0, bh - 0.1, bd / 2 + 0.004);
    g.add(headerPlane);

    // High-res artwork mounted proudly in the front collector window
    const artTex = loadArtTexture(item.image);
    const artBackdrop = new THREE.Mesh(
      new THREE.PlaneGeometry(bw - 0.06, bh - 0.24),
      new THREE.MeshStandardMaterial({ color: 0x0b0b0f, roughness: 0.7 })
    );
    artBackdrop.position.set(0, 0.39, bd / 2 + 0.003);
    g.add(artBackdrop);

    const artPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(bw - 0.1, bh - 0.28),
      new THREE.MeshStandardMaterial({
        map: artTex,
        emissive: 0xffffff,
        emissiveMap: artTex,
        emissiveIntensity: 0.24,
        roughness: 0.52,
        metalness: 0.02,
        envMapIntensity: 0.25,
      })
    );
    artPlane.position.set(0, 0.39, bd / 2 + 0.007);
    g.add(artPlane);

    // Subtle protective acrylic rim highlight (no opaque glare)
    const windowPane = new THREE.Mesh(
      new THREE.PlaneGeometry(bw - 0.06, bh - 0.24),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.04,
        depthWrite: false,
      })
    );
    windowPane.position.set(0, 0.39, bd / 2 + 0.012);
    g.add(windowPane);

    // Accent bottom lip & glowing strip
    const accentColor = accentHex === '#5ec2e6' ? 0x5ec2e6 : 0xe05a2b;
    const baseStrip = new THREE.Mesh(
      new THREE.BoxGeometry(bw + 0.01, 0.04, bd + 0.01),
      new THREE.MeshStandardMaterial({
        color: accentColor,
        emissive: accentColor,
        emissiveIntensity: 0.65,
        roughness: 0.3,
      })
    );
    baseStrip.position.y = 0.02;
    g.add(baseStrip);

    // Clean invisible hitbox for raycasting
    const hit = new THREE.Mesh(
      new THREE.BoxGeometry(bw + 0.08, bh + 0.06, bd + 0.12),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hit.position.y = bh / 2;
    g.add(hit);

    shop.add(g);
    registerInteractable(g, hit, item, new THREE.Vector3(2.1, 0.35, 0));
    return g;
  }

  // Place all 7 Rigging 3D Collector Toy Boxes across the illuminated shelf tiers
  const toySlots = [
    // Middle eye-level hero tier (y = 1.22)
    { id: 'centinel-ball-robot', pos: [shelfX + 0.05, 1.22, -2.82], ed: '#01', accent: '#e05a2b' },
    { id: 'robomichael', pos: [shelfX + 0.05, 1.22, -0.94], ed: '#02', accent: '#5ec2e6' },
    { id: 'metal-sonic', pos: [shelfX + 0.05, 1.22, 0.94], ed: '#03', accent: '#5ec2e6' },
    { id: 'ori-rig', pos: [shelfX + 0.05, 1.22, 2.82], ed: '#04', accent: '#e05a2b' },
    // Upper tier (y = 2.32)
    { id: 'tanana', pos: [shelfX + 0.05, 2.32, -2.82], ed: '#05', accent: '#e05a2b' },
    { id: 'lizard', pos: [shelfX + 0.05, 2.32, -0.94], ed: '#06', accent: '#5ec2e6' },
    { id: 'museum-robbery', pos: [shelfX + 0.05, 2.32, 0.94], ed: '#07', accent: '#e05a2b' },
  ];

  toySlots.forEach((slot) => {
    const item = byId.get(slot.id);
    if (item) buildCollectorToyBox(item, slot.pos, slot.ed, slot.accent);
  });

  // Glass Bell Jar Trophy on upper right cubby (Studio Le Chevallier Emblem / Mini Collectible)
  const bellJarGroup = new THREE.Group();
  bellJarGroup.position.set(shelfX + 0.05, 2.32, 2.82);
  const jarBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.35, 0.09, 24), brassMat);
  jarBase.position.y = 0.045;
  bellJarGroup.add(jarBase);
  const jarDome = new THREE.Mesh(
    new THREE.CylinderGeometry(0.27, 0.27, 0.62, 24, 1, true),
    glassMat
  );
  jarDome.position.y = 0.4;
  bellJarGroup.add(jarDome);
  const jarTop = new THREE.Mesh(
    new THREE.SphereGeometry(0.27, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    glassMat
  );
  jarTop.position.y = 0.71;
  bellJarGroup.add(jarTop);

  // Miniature golden Centinel trophy orb spinning inside bell jar
  const trophyOrb = new THREE.Group();
  trophyOrb.position.y = 0.42;
  const miniTire = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.045, 14, 24), brassMat);
  trophyOrb.add(miniTire);
  const miniCore = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 16), vermilionLedMat);
  trophyOrb.add(miniCore);
  bellJarGroup.add(trophyOrb);
  shop.add(bellJarGroup);

  // Lower shelf display crates featuring published Studio Le Chevallier portfolio art
  const lowerDisplayItems = [
    { id: 'centinel-ball-robot', z: -2.82, img: 'assets/brand/banner-showcase.webp' },
    { id: 'pita-y-los-girasoles', z: -0.94, img: 'assets/artstation/pita-4.webp' },
    { id: 'lenchos-rescue', z: 0.94, img: 'assets/artstation/lencho-6.webp' },
    { id: 'canva-arte-tigre', z: 2.82, img: 'assets/showroom/canva/arte-tigre-p2.jpg' },
  ];
  lowerDisplayItems.forEach((ld) => {
    const crate = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.48, 1.38), oakMat);
    crate.position.set(shelfX + 0.06, 0.5, ld.z);
    crate.castShadow = true;
    shop.add(crate);

    const plaque = new THREE.Mesh(
      new THREE.PlaneGeometry(1.16, 0.36),
      new THREE.MeshStandardMaterial({ map: loadArtTexture(ld.img), roughness: 0.35 })
    );
    plaque.rotation.y = Math.PI / 2;
    plaque.position.set(shelfX + 0.38, 0.5, ld.z);
    shop.add(plaque);
  });

  // ---------------------------------------------------------------------------
  // 3. ZONE 3 (BACK WALL): COMIC RACK, STORYBOOKS & CANVA GALLERY WALL
  // ---------------------------------------------------------------------------
  // Helper: Framed Gallery Poster on Back Wall
  function buildFramedPoster(item, x, y, w, h, frameAccent = 0x18181f, imageOverride = null) {
    if (!item) return;
    const g = new THREE.Group();
    g.position.set(x, y, -D / 2 + 0.05);

    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.12, h + 0.12, 0.06),
      new THREE.MeshStandardMaterial({ color: frameAccent, roughness: 0.38, metalness: 0.4 })
    );
    frame.castShadow = true;
    g.add(frame);

    const matBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(w + 0.04, h + 0.04),
      new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.85 })
    );
    matBoard.position.z = 0.032;
    g.add(matBoard);

    const artTex = loadArtTexture(imageOverride || item.image);
    const art = new THREE.Mesh(
      new THREE.PlaneGeometry(w - 0.04, h - 0.04),
      new THREE.MeshStandardMaterial({
        map: artTex,
        emissive: 0xffffff,
        emissiveMap: artTex,
        emissiveIntensity: 0.18,
        roughness: 0.65,
        metalness: 0.0,
        envMapIntensity: 0.2,
      })
    );
    art.position.z = 0.036;
    g.add(art);

    // Individual gallery picture light above frame
    const lampBar = new THREE.Mesh(new THREE.BoxGeometry(w * 0.42, 0.03, 0.14), brassMat);
    lampBar.position.set(0, h / 2 + 0.14, 0.08);
    g.add(lampBar);

    const hit = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.14, h + 0.14, 0.14),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    g.add(hit);

    shop.add(g);
    registerInteractable(g, hit, item, new THREE.Vector3(0, 0.05, 2.5));
  }

  // Upper Framed Gallery Wall — 100% Curated Portfolio Highlights + Arte Tigre Gallery Prints
  buildFramedPoster(byId.get('lenchos-rescue'), -3.55, 2.74, 1.56, 1.0, 0x5ec2e6);
  buildFramedPoster(byId.get('museums-anahuacali-tamayo'), -1.8, 2.74, 1.56, 1.0, 0x1b1b22);
  buildFramedPoster(byId.get('pita-y-los-girasoles'), 0.0, 2.74, 1.78, 1.04, 0xe05a2b);
  buildFramedPoster(byId.get('jedis-tlant-show'), 1.8, 2.74, 1.56, 1.0, 0x1b1b22);
  buildFramedPoster(byId.get('xquia-mezcal-web'), 3.55, 2.74, 1.56, 1.0, 0xd9a85b);

  // Flanking Signature Canva Art Prints (Arte Tigre Esmeralda & Expresionismo Cobalto)
  buildFramedPoster(byId.get('canva-arte-tigre'), -4.82, 2.42, 0.88, 0.88, 0xd9a85b, 'assets/showroom/canva/arte-tigre.jpg');
  buildFramedPoster(byId.get('canva-arte-tigre'), 4.82, 2.42, 0.88, 0.88, 0xe05a2b, 'assets/showroom/canva/arte-tigre-p2.jpg');

  // Multi-Tier Angled Wooden Comic Book & Artbook Rack along Back Wall (z = -4.18)
  const rackZ = -D / 2 + 0.62;
  const rackW = 8.4;

  const rackBase = new THREE.Mesh(new THREE.BoxGeometry(rackW, 0.52, 0.92), walnutMat);
  rackBase.position.set(0, 0.26, rackZ);
  rackBase.castShadow = true;
  rackBase.receiveShadow = true;
  shop.add(rackBase);

  // Angled comic display riser tier 1 & tier 2
  const tier1Back = new THREE.Mesh(new THREE.BoxGeometry(rackW - 0.1, 0.62, 0.08), oakMat);
  tier1Back.position.set(0, 0.82, rackZ - 0.14);
  tier1Back.rotation.x = -0.24;
  shop.add(tier1Back);

  const tier1Lip = new THREE.Mesh(new THREE.BoxGeometry(rackW - 0.08, 0.06, 0.14), brassMat);
  tier1Lip.position.set(0, 0.56, rackZ + 0.2);
  shop.add(tier1Lip);

  const tier2Back = new THREE.Mesh(new THREE.BoxGeometry(rackW - 0.1, 0.66, 0.08), walnutMat);
  tier2Back.position.set(0, 1.46, rackZ - 0.32);
  tier2Back.rotation.x = -0.22;
  shop.add(tier2Back);

  const tier2Lip = new THREE.Mesh(new THREE.BoxGeometry(rackW - 0.08, 0.06, 0.14), vermilionLedMat);
  tier2Lip.position.set(0, 1.18, rackZ - 0.02);
  shop.add(tier2Lip);

  // Helper: 3D Physical Comic Issue / Hardcover Artbook
  function buildComicBook(item, x, y, z, w = 0.62, h = 0.82, coverOverride = null) {
    if (!item) return;
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.x = -0.22; // Angled back cleanly on the comic rack

    const depth = 0.055;
    const pagesMat = new THREE.MeshStandardMaterial({ color: 0xeae4d7, roughness: 0.8 });
    const spineMat = new THREE.MeshStandardMaterial({
      color: item.origin === 'canva' ? 0x5ec2e6 : 0xe05a2b,
      roughness: 0.4,
    });
    const coverTex = loadArtTexture(coverOverride || item.image);
    const coverMat = new THREE.MeshStandardMaterial({
      map: coverTex,
      emissive: 0xffffff,
      emissiveMap: coverTex,
      emissiveIntensity: 0.18,
      roughness: 0.58,
      metalness: 0.0,
      envMapIntensity: 0.22,
    });

    // Multi-material book mesh: [+x pages, -x spine, +y pages, -y pages, +z front cover, -z back]
    const bookMesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, depth), [
      pagesMat,
      spineMat,
      pagesMat,
      pagesMat,
      coverMat,
      trimDarkMat,
    ]);
    bookMesh.position.y = h / 2;
    bookMesh.castShadow = true;
    g.add(bookMesh);

    const hit = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.08, h + 0.08, 0.18),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hit.position.y = h / 2;
    g.add(hit);

    shop.add(g);
    registerInteractable(g, hit, item, new THREE.Vector3(0, 0.3, 2.0));
  }

  // Top Comic Rack Row (8 Highlighted Editions from Published Portfolio + Arte Tigre & Storyboard)
  const topRackSpecs = [
    { id: 'pita-y-los-girasoles', w: 0.78, h: 0.66, cover: 'assets/artstation/pita-1.webp' },
    { id: 'pita-y-los-girasoles', w: 0.78, h: 0.66, cover: 'assets/artstation/pita-2.webp' },
    { id: 'lenchos-rescue', w: 0.78, h: 0.66, cover: 'assets/artstation/lencho-1.webp' },
    { id: 'lenchos-rescue', w: 0.78, h: 0.66, cover: 'assets/artstation/lencho-3.webp' },
    { id: 'museums-anahuacali-tamayo', w: 0.78, h: 0.66, cover: null },
    { id: 'jedis-tlant-show', w: 0.78, h: 0.66, cover: null },
    { id: 'canva-arte-tigre', w: 0.66, h: 0.68, cover: 'assets/showroom/canva/arte-tigre.jpg' },
    { id: 'canva-storyboard', w: 0.78, h: 0.62, cover: null },
  ].filter((s) => byId.has(s.id));

  topRackSpecs.forEach((spec, idx) => {
    const count = topRackSpecs.length;
    const spacing = (rackW - 0.9) / Math.max(1, count - 1);
    const cx = -(rackW - 0.9) / 2 + idx * spacing;
    buildComicBook(byId.get(spec.id), cx, 1.2, rackZ - 0.14, spec.w, spec.h, spec.cover);
  });

  // Lower Comic Rack Row (Additional Storybook Plates & Editorial Editions from studiolechevallier.com)
  const bottomRackSpecs = [
    { id: 'pita-y-los-girasoles', cover: 'assets/artstation/pita-3.webp' },
    { id: 'pita-y-los-girasoles', cover: 'assets/artstation/pita-4.webp' },
    { id: 'lenchos-rescue', cover: 'assets/artstation/lencho-2.webp' },
    { id: 'lenchos-rescue', cover: 'assets/artstation/lencho-4.webp' },
    { id: 'lenchos-rescue', cover: 'assets/artstation/lencho-5.webp' },
    { id: 'xquia-mezcal-web', cover: 'assets/web/xquia-web-2.jpg' },
    { id: 'save-democracy-brand-campaigns', cover: 'assets/web/sd-brand-4.jpg' },
    { id: 'bruna-brand-packaging', cover: 'assets/louvet/bruna-2.webp' },
  ].filter((s) => byId.has(s.id));

  bottomRackSpecs.forEach((spec, idx) => {
    const count = bottomRackSpecs.length;
    const spacing = (rackW - 0.9) / Math.max(1, count - 1);
    const cx = -(rackW - 0.9) / 2 + idx * spacing;
    buildComicBook(byId.get(spec.id), cx, 0.58, rackZ + 0.05, 0.72, 0.56, spec.cover);
  });

  // ---------------------------------------------------------------------------
  // 4. ZONE 4 (RIGHT WALL): ARCADE CABINET, VIDEO MAPPING, MOTION TV WALL & WEB LAB
  // ---------------------------------------------------------------------------
  const arcadeZoneSign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 0.72),
    new THREE.MeshStandardMaterial({
      map: createZoneSignTexture('ZONA 03', 'Arcade, Motion & Web', 'Videojuegos · Mapping · Sitios Interactivos', '#5ec2e6'),
      emissive: 0xffffff,
      emissiveMap: createZoneSignTexture('ZONA 03', 'Arcade, Motion & Web', 'Videojuegos · Mapping · Sitios Interactivos', '#5ec2e6'),
      emissiveIntensity: 0.45,
      roughness: 0.3,
    })
  );
  arcadeZoneSign.rotation.y = -Math.PI / 2;
  arcadeZoneSign.position.set(W / 2 - 0.03, 4.05, 0);
  shop.add(arcadeZoneSign);

  // 4A. Hero Custom 3D Arcade Cabinet — "Venito's Taqueria The Game"
  const arcadeItem = byId.get('venitos-taqueria-game');
  if (arcadeItem) {
    const arc = new THREE.Group();
    arc.position.set(W / 2 - 0.62, 0, 2.75);
    arc.rotation.y = -Math.PI / 2; // Facing -X into the shop

    // Lower pedestal body
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.96, 1.02, 0.86), trimDarkMat);
    base.position.y = 0.51;
    base.castShadow = true;
    arc.add(base);

    // Side cyan neon T-molding accents
    for (const sx of [-0.485, 0.485]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.025, 2.15, 0.035), cyanLedMat);
      strip.position.set(sx, 1.08, 0.42);
      arc.add(strip);
    }

    // Control deck shelf (protruding forward)
    const deck = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.14, 0.44), walnutMat);
    deck.position.set(0, 1.04, 0.48);
    deck.rotation.x = 0.15;
    deck.castShadow = true;
    arc.add(deck);

    // 2 Joysticks + 6 Glowing Arcade Buttons
    for (const jx of [-0.26, 0.24]) {
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.1, 10), steelMat);
      stick.position.set(jx, 1.15, 0.52);
      arc.add(stick);
      const knob = new THREE.Mesh(
        new THREE.SphereGeometry(0.032, 12, 12),
        jx < 0 ? vermilionLedMat : cyanLedMat
      );
      knob.position.set(jx, 1.21, 0.52);
      arc.add(knob);
    }
    const btnColors = [vermilionLedMat, cyanLedMat, warmLedMat];
    for (let bi = 0; bi < 6; bi++) {
      const bx = bi < 3 ? -0.1 + bi * 0.055 : 0.34 + (bi - 3) * 0.055;
      const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.022, 0.02, 12), btnColors[bi % 3]);
      btn.position.set(bx - 0.06, 1.11, 0.56);
      arc.add(btn);
    }

    // Upper CRT monitor hood
    const hood = new THREE.Mesh(new THREE.BoxGeometry(0.96, 1.18, 0.78), trimDarkMat);
    hood.position.set(0, 1.61, -0.02);
    hood.castShadow = true;
    arc.add(hood);

    // Glowing CRT Screen showing Venito's Taqueria art
    const gameTex = loadArtTexture(arcadeItem.image);
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.82, 0.62),
      new THREE.MeshStandardMaterial({
        map: gameTex,
        emissive: 0xffffff,
        emissiveMap: gameTex,
        emissiveIntensity: 0.55,
        roughness: 0.15,
      })
    );
    screen.position.set(0, 1.52, 0.38);
    screen.rotation.x = -0.14;
    arc.add(screen);

    // Backlit Marquee Box at top
    const marqueeBox = new THREE.Mesh(
      new THREE.PlaneGeometry(0.88, 0.24),
      new THREE.MeshStandardMaterial({
        map: createArcadeMarqueeTexture(),
        emissive: 0xffffff,
        emissiveMap: createArcadeMarqueeTexture(),
        emissiveIntensity: 0.95,
        roughness: 0.2,
      })
    );
    marqueeBox.position.set(0, 2.04, 0.39);
    arc.add(marqueeBox);

    // Glowing red coin return slots
    for (const cx of [-0.12, 0.12]) {
      const coin = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.09, 0.02), vermilionLedMat);
      coin.position.set(cx, 0.54, 0.44);
      arc.add(coin);
    }

    const hit = new THREE.Mesh(
      new THREE.BoxGeometry(1.06, 2.25, 1.0),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hit.position.y = 1.12;
    arc.add(hit);

    shop.add(arc);
    registerInteractable(arc, hit, arcadeItem, new THREE.Vector3(-2.35, 0.35, 0));
  }

  // 4B. Video Mapping Architectural Screen on Right Wall
  const mappingItem = byId.get('videomapping-abstract-art');
  if (mappingItem) {
    const mg = new THREE.Group();
    mg.position.set(W / 2 - 0.06, 2.68, 0.55);
    mg.rotation.y = -Math.PI / 2;

    const mFrame = new THREE.Mesh(new THREE.BoxGeometry(2.05, 1.24, 0.09), trimDarkMat);
    mg.add(mFrame);

    const mGlowBorder = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.29, 0.04), cyanLedMat);
    mGlowBorder.position.z = -0.02;
    mg.add(mGlowBorder);

    const mTex = loadArtTexture(mappingItem.image);
    const mScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.9, 1.1),
      new THREE.MeshStandardMaterial({
        map: mTex,
        emissive: 0xffffff,
        emissiveMap: mTex,
        emissiveIntensity: 0.38,
        roughness: 0.62,
        metalness: 0.0,
        envMapIntensity: 0.18,
      })
    );
    mScreen.position.z = 0.052;
    mg.add(mScreen);

    const hit = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 1.3, 0.16),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    mg.add(hit);

    shop.add(mg);
    registerInteractable(mg, hit, mappingItem, new THREE.Vector3(-2.6, 0.0, 0));
  }

  // 4C. Motion Logo Studio TV Wall (2x2 sleek monitors)
  const motionIds = [
    'chere-monterrey-motion',
    'louvet-motion-logos',
    'lr-brand-explorations',
    'logos-potenciales-motion',
  ];
  const motionCoords = [
    [-1.45, 3.0],
    [-2.78, 3.0],
    [-1.45, 2.02],
    [-2.78, 2.02],
  ];
  motionIds.forEach((mid, idx) => {
    const item = byId.get(mid);
    if (!item) return;
    const [mz, my] = motionCoords[idx];
    const tv = new THREE.Group();
    tv.position.set(W / 2 - 0.08, my, mz);
    tv.rotation.y = -Math.PI / 2;

    const bezel = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.78, 0.07), trimDarkMat);
    tv.add(bezel);

    const tTex = loadArtTexture(item.image);
    const scr = new THREE.Mesh(
      new THREE.PlaneGeometry(1.08, 0.68),
      new THREE.MeshStandardMaterial({
        map: tTex,
        emissive: 0xffffff,
        emissiveMap: tTex,
        emissiveIntensity: 0.32,
        roughness: 0.62,
        metalness: 0.0,
        envMapIntensity: 0.15,
      })
    );
    scr.position.z = 0.04;
    tv.add(scr);

    // Tiny status LED
    const dot = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.015, 0.02), vermilionLedMat);
    dot.position.set(0.45, -0.36, 0.04);
    tv.add(dot);

    const hit = new THREE.Mesh(
      new THREE.BoxGeometry(1.22, 0.82, 0.14),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    tv.add(hit);

    shop.add(tv);
    registerInteractable(tv, hit, item, new THREE.Vector3(-2.2, 0.0, 0));
  });

  // 4D. Web & Interactive Apps Studio Desk along Right Wall (below monitors)
  const desk = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.07, 4.95), walnutMat);
  desk.position.set(W / 2 - 0.52, 0.86, -1.05);
  desk.castShadow = true;
  desk.receiveShadow = true;
  shop.add(desk);

  for (const lz of [-3.3, -1.05, 1.2]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.84, 0.07), steelMat);
    leg.position.set(W / 2 - 0.52, 0.42, lz);
    shop.add(leg);
  }

  const webSpecs = [
    { id: 'save-democracy-web', z: 0.65 },
    { id: 'fake-detective-app', z: -1.05 },
    { id: 'xquia-mezcal-web', z: -2.65 },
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

    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.72, 0.05), trimDarkMat);
    frame.position.set(0, 0.44, 0);
    frame.rotation.x = -0.08;
    frame.castShadow = true;
    mon.add(frame);

    const wTex = loadArtTexture(item.image);
    const scr = new THREE.Mesh(
      new THREE.PlaneGeometry(1.18, 0.64),
      new THREE.MeshStandardMaterial({
        map: wTex,
        emissive: 0xffffff,
        emissiveMap: wTex,
        emissiveIntensity: 0.34,
        roughness: 0.62,
        metalness: 0.0,
        envMapIntensity: 0.15,
      })
    );
    scr.position.set(0, 0.44, 0.03);
    scr.rotation.x = -0.08;
    mon.add(scr);

    const hit = new THREE.Mesh(
      new THREE.BoxGeometry(1.3, 0.85, 0.32),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hit.position.y = 0.42;
    mon.add(hit);

    shop.add(mon);
    registerInteractable(mon, hit, item, new THREE.Vector3(-2.15, 0.25, 0));
  });

  // ---------------------------------------------------------------------------
  // 5. ZONE 5 (CENTER ISLAND): COLLECTOR GLASS COUNTER, LUXURY PACKAGING & TURNTABLE
  // ---------------------------------------------------------------------------
  const counterGroup = new THREE.Group();
  counterGroup.position.set(0, 0, 0.35);
  shop.add(counterGroup);

  const cW = 3.55;
  const cD = 1.75;
  const cBaseH = 0.76;

  // Obsidian fluted counter pedestal
  const counterBase = new THREE.Mesh(new THREE.BoxGeometry(cW, cBaseH, cD), trimDarkMat);
  counterBase.position.y = cBaseH / 2;
  counterBase.castShadow = true;
  counterBase.receiveShadow = true;
  counterGroup.add(counterBase);

  // Brass / Vermilion perimeter reveal stripe
  const counterStripe = new THREE.Mesh(new THREE.BoxGeometry(cW + 0.04, 0.04, cD + 0.04), vermilionLedMat);
  counterStripe.position.y = cBaseH - 0.04;
  counterGroup.add(counterStripe);

  // Warm walnut display deck inside glass vitrine
  const counterDeck = new THREE.Mesh(new THREE.BoxGeometry(cW - 0.08, 0.05, cD - 0.08), walnutMat);
  counterDeck.position.y = cBaseH + 0.025;
  counterDeck.receiveShadow = true;
  counterGroup.add(counterDeck);

  // Glass vitrine enclosure (height 0.44m)
  const glassH = 0.44;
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

    // 4 Corner brass vitrine posts
    for (const sz of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, glassH + 0.04, 10), brassMat);
      post.position.set(sx * (cW / 2 - 0.02), cBaseH + glassH / 2 + 0.03, sz * (cD / 2 - 0.02));
      counterGroup.add(post);
    }
  }

  // Helper: Luxury Packaging / Editorial Stand on Center Counter
  function buildCounterExhibit(item, lx, lz, w, h, d, tilt = -0.35) {
    if (!item) return;
    const eg = new THREE.Group();
    eg.position.set(lx, cBaseH + 0.055, 0.35 + lz);

    const stand = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), trimDarkMat);
    stand.position.y = h / 2;
    stand.rotation.x = tilt;
    stand.castShadow = true;
    eg.add(stand);

    const artTex = loadArtTexture(item.image);
    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(w - 0.03, h - 0.03),
      new THREE.MeshStandardMaterial({
        map: artTex,
        emissive: 0xffffff,
        emissiveMap: artTex,
        emissiveIntensity: 0.18,
        roughness: 0.25,
      })
    );
    face.position.set(0, h / 2, d / 2 + 0.004);
    face.rotation.x = tilt;
    eg.add(face);

    const hit = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.1, h + 0.16, d + 0.18),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hit.position.y = h / 2 + 0.05;
    eg.add(hit);

    shop.add(eg);
    registerInteractable(eg, hit, item, new THREE.Vector3(0, 1.35, 1.85));
  }

  // Place Branding & Packaging items cleanly inside the glass counter
  buildCounterExhibit(byId.get('bruna-brand-packaging'), -1.25, 0.28, 0.56, 0.36, 0.32, 0);
  buildCounterExhibit(byId.get('louvet-positioning-campaign'), -0.58, 0.32, 0.44, 0.36, 0.06, -0.45);
  buildCounterExhibit(byId.get('louvet-kpi-report'), 0.58, 0.32, 0.52, 0.34, 0.06, -0.45);
  buildCounterExhibit(byId.get('american-inn-social-media'), 1.28, 0.28, 0.46, 0.36, 0.06, -0.45);
  buildCounterExhibit(byId.get('alejandra-ramos-brand-guidelines'), -1.1, -0.38, 0.52, 0.34, 0.06, -0.42);
  buildCounterExhibit(byId.get('save-democracy-brand-campaigns'), 1.1, -0.38, 0.52, 0.34, 0.06, -0.42);

  // Center Glowing Turntable Pedestal atop the Glass Counter!
  // Displays a live rotating holographic/acrylic collectible card of the currently selected project!
  const turntable = new THREE.Group();
  turntable.position.set(0, cBaseH + glassH + 0.06, 0.35);
  shop.add(turntable);

  const ttBase = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.09, 32), trimDarkMat);
  ttBase.position.y = 0.045;
  ttBase.castShadow = true;
  turntable.add(ttBase);

  const ttRing = new THREE.Mesh(new THREE.TorusGeometry(0.41, 0.015, 12, 36), vermilionLedMat);
  ttRing.rotation.x = Math.PI / 2;
  ttRing.position.y = 0.092;
  turntable.add(ttRing);

  const ttSpinGroup = new THREE.Group();
  ttSpinGroup.position.y = 0.54;
  turntable.add(ttSpinGroup);

  const heroSlab = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.72, 0.06), trimDarkMat);
  heroSlab.castShadow = true;
  ttSpinGroup.add(heroSlab);

  const heroBorder = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.76, 0.03), brassMat);
  ttSpinGroup.add(heroBorder);

  const initialHeroItem = byId.get('centinel-ball-robot') || catalogItems[0];
  const heroFrontMat = new THREE.MeshStandardMaterial({
    map: loadArtTexture(initialHeroItem.image),
    emissive: 0xffffff,
    emissiveMap: loadArtTexture(initialHeroItem.image),
    emissiveIntensity: 0.25,
    roughness: 0.2,
  });
  const heroFront = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.66), heroFrontMat);
  heroFront.position.z = 0.035;
  ttSpinGroup.add(heroFront);

  const heroBack = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.66), heroFrontMat);
  heroBack.position.z = -0.035;
  heroBack.rotation.y = Math.PI;
  ttSpinGroup.add(heroBack);

  const ttHit = new THREE.Mesh(
    new THREE.CylinderGeometry(0.48, 0.48, 0.95, 16),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  ttHit.position.y = 0.48;
  turntable.add(ttHit);
  registerInteractable(turntable, ttHit, initialHeroItem, new THREE.Vector3(0, 0.65, 2.2));

  function setTurntableItem(item) {
    if (!item) return;
    const tex = loadArtTexture(item.image);
    heroFrontMat.map = tex;
    heroFrontMat.emissiveMap = tex;
    heroFrontMat.needsUpdate = true;
    ttHit.userData.itemId = item.id;
    ttHit.userData.title = item.title;
    ttHit.userData.subtitle = item.shelfLabel || item.sourceLabel;
    ttHit.userData.tag = item.origin === 'canva' ? 'CANVA ORIGINAL' : item.zoneTag;
    ttHit.userData.isCanva = item.origin === 'canva';
  }

  // ---------------------------------------------------------------------------
  // 6. ATMOSPHERIC GALLERY & NEON LIGHTING RIG
  // ---------------------------------------------------------------------------
  const lights = {};

  lights.hemi = new THREE.HemisphereLight(0xfff1dc, 0x1b1822, 0.95);
  shop.add(lights.hemi);

  lights.key = new THREE.DirectionalLight(0xfff0da, 1.55);
  lights.key.position.set(7.5, 11.5, 8.5);
  lights.key.castShadow = true;
  lights.key.shadow.mapSize.set(2048, 2048);
  lights.key.shadow.camera.near = 2;
  lights.key.shadow.camera.far = 32;
  lights.key.shadow.camera.left = -9;
  lights.key.shadow.camera.right = 9;
  lights.key.shadow.camera.top = 9;
  lights.key.shadow.camera.bottom = -9;
  lights.key.shadow.bias = -0.0004;
  shop.add(lights.key);

  // Warm gallery fill on Toy Wall (Left — positioned high to avoid direct reflection)
  lights.toyFill = new THREE.PointLight(0xffcfa0, 5.2, 12, 1.5);
  lights.toyFill.position.set(-2.5, 4.1, 0);
  shop.add(lights.toyFill);

  // Gallery spot wash on Comic & Canva Wall (Back)
  lights.comicFill = new THREE.PointLight(0xffe9cf, 5.8, 13, 1.5);
  lights.comicFill.position.set(0, 4.15, -1.6);
  shop.add(lights.comicFill);

  // Cyan/Neon wash on Arcade & Motion Wall (Right)
  lights.arcadeFill = new THREE.PointLight(0x7cdaf8, 5.2, 12, 1.5);
  lights.arcadeFill.position.set(2.5, 4.1, 0.4);
  shop.add(lights.arcadeFill);

  // Overhead center counter museum highlight
  lights.centerSpot = new THREE.PointLight(0xfff3de, 6.2, 10, 1.5);
  lights.centerSpot.position.set(0, 3.85, 0.45);
  shop.add(lights.centerSpot);

  function setLightingMode(mode) {
    const isNeon = mode === 'neon';
    lights.hemi.intensity = isNeon ? 0.5 : 0.95;
    lights.hemi.color.setHex(isNeon ? 0x7aa6ff : 0xfff1dc);
    lights.key.intensity = isNeon ? 0.78 : 1.55;
    lights.key.color.setHex(isNeon ? 0xb4d6ff : 0xfff0da);
    lights.toyFill.color.setHex(isNeon ? 0xff5a22 : 0xffb580);
    lights.toyFill.intensity = isNeon ? 10.5 : 7.5;
    lights.comicFill.color.setHex(isNeon ? 0xff9b66 : 0xffe6c7);
    lights.comicFill.intensity = isNeon ? 7.5 : 8.5;
    lights.arcadeFill.color.setHex(isNeon ? 0x3ad5ff : 0x6fd4f7);
    lights.arcadeFill.intensity = isNeon ? 12.5 : 7.5;
    vermilionLedMat.emissiveIntensity = isNeon ? 3.2 : 1.9;
    cyanLedMat.emissiveIntensity = isNeon ? 3.2 : 1.8;
  }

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

  function update(elapsed) {
    // Rotate hero turntable gently
    ttSpinGroup.rotation.y = elapsed * 0.55;
    ttSpinGroup.position.y = 0.54 + Math.sin(elapsed * 2.1) * 0.025;

    // Spin miniature golden Centinel inside glass bell jar
    trophyOrb.rotation.y = elapsed * 1.1;
    trophyOrb.position.y = 0.42 + Math.sin(elapsed * 2.4) * 0.02;

    // Subtle lift animation on hovered collectible
    for (const rec of interactables) {
      if (rec.root === turntable) continue;
      const targetY = rec.item.id === hoveredItemId ? rec.baseY + 0.045 : rec.baseY;
      rec.root.position.y = THREE.MathUtils.lerp(rec.root.position.y, targetY, 0.16);
    }
  }

  return {
    shop,
    setTurntableItem,
    setLightingMode,
    setHoveredItem,
    getFocusForItem,
    update,
  };
}
