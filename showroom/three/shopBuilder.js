import * as THREE from 'three';
import {
  loadArtTexture,
  createShopFloorTexture,
  createWoodTexture,
  createWallPlasterTexture,
  createMarqueeTexture,
  createZoneSignTexture,
  createNameplateTexture,
  createBladeSignTexture,
  createArcadeMarqueeTexture,
  createCenterRugTexture,
} from './textures.js?v=3';
import {
  createAnimatedFigurine,
  createXquiaMiniBottle,
  createBrunaGiftBoxes,
} from './characterModels.js?v=3';

/**
 * Builds the Flagship Studio Le Chevallier 3D Boutique Toy & Comic Shop on the Floating Island.
 * Features:
 *  - Architectural flagship colonnade, glowing ATELIER neon blade sign & warm gallery lighting
 *  - Left Wall: 7 Illuminated Collector Alcoves with REAL SCULPTED & ANIMATED 3D FIGURINES
 *    of Raoul's characters (Centinel, RoboMichael + swimming fish, Metal Sonic, Ori, Tanana, Lizard + Maya NURBS, Museum Robbery Bot)
 *  - Back Wall: Museum shadow-box gallery frames with engraved title plaques + curated comic & artbook stand
 *  - Right Wall: Venito's Taqueria Arcade Cabinet + stool, Videomapping relief display, Motion TV Wall & Web Studio Desk + 3D Mezcal Xquiá Bottle
 *  - Center Island: Tiered glass showcase with 3D Bruna Ribbon Gift Boxes, brand stands & holographic rotating Hero Turntable
 */
export function buildStudioShop(scene, catalogItems) {
  const shop = new THREE.Group();
  shop.name = 'studio-lechevallier-shop';
  scene.add(shop);

  const byId = new Map(catalogItems.map((item) => [item.id, item]));
  const interactables = [];
  const itemMeshMap = new Map();
  const animatedFigurines = []; // { id, ctrl, turntable, excited }

  // ---------------------------------------------------------------------------
  // Shared PBR Materials
  // ---------------------------------------------------------------------------
  const floorTex = createShopFloorTexture();
  const walnutTex = createWoodTexture('#623d24', '#382011');
  const oakTex = createWoodTexture('#8f6745', '#604127');
  const plasterTex = createWallPlasterTexture('#17171e');

  const floorMat = new THREE.MeshStandardMaterial({
    map: floorTex,
    roughness: 0.34,
    metalness: 0.08,
    envMapIntensity: 0.9,
  });

  const plinthMat = new THREE.MeshStandardMaterial({
    color: 0x0d0d11,
    roughness: 0.48,
    metalness: 0.28,
  });

  const wallMat = new THREE.MeshStandardMaterial({
    map: plasterTex,
    roughness: 0.82,
    metalness: 0.06,
  });

  const trimDarkMat = new THREE.MeshStandardMaterial({
    color: 0x121218,
    roughness: 0.38,
    metalness: 0.42,
  });

  const steelMat = new THREE.MeshStandardMaterial({
    color: 0x2c2e38,
    roughness: 0.28,
    metalness: 0.84,
  });

  const walnutMat = new THREE.MeshStandardMaterial({
    map: walnutTex,
    roughness: 0.46,
    metalness: 0.06,
  });

  const oakMat = new THREE.MeshStandardMaterial({
    map: oakTex,
    roughness: 0.54,
    metalness: 0.05,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xdcb062,
    roughness: 0.22,
    metalness: 0.92,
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
    emissiveIntensity: 1.85,
    roughness: 0.2,
  });

  const warmLedMat = new THREE.MeshStandardMaterial({
    color: 0xfff0d6,
    emissive: 0xffdfad,
    emissiveIntensity: 1.6,
    roughness: 0.2,
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xeaf6ff,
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

  // ---------------------------------------------------------------------------
  // 1. FLAGSHIP BOUTIQUE ARCHITECTURE (12.8m W x 9.6m D x 4.75m H)
  // ---------------------------------------------------------------------------
  const W = 12.8;
  const D = 9.6;
  const H = 4.75;

  // Polished terrazzo floor slab (top strictly at y = 0.0)
  const floorSlab = new THREE.Mesh(new THREE.BoxGeometry(W + 0.6, 0.34, D + 0.6), floorMat);
  floorSlab.position.set(0, -0.17, 0);
  floorSlab.receiveShadow = true;
  shop.add(floorSlab);

  // Brass threshold inlay + warm illuminated entry steps leading onto the island's wooden sky deck
  const entryStep = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.14, 0.65), plinthMat);
  entryStep.position.set(0, -0.18, D / 2 + 0.45);
  entryStep.receiveShadow = true;
  shop.add(entryStep);

  const entryStrip = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.025, 0.06), vermilionLedMat);
  entryStrip.position.set(0, 0.012, D / 2 + 0.15);
  shop.add(entryStrip);

  // Center designer woven rug with vermilion border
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

  // Back, Left & Right Architectural Gallery Walls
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

  // Sculpted obsidian cornice caps + glowing architectural accent strips
  const capBack = new THREE.Mesh(new THREE.BoxGeometry(W + 0.72, 0.14, 0.42), trimDarkMat);
  capBack.position.set(0, H + 0.07, -D / 2 - 0.16);
  shop.add(capBack);

  const capLeft = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, D + 0.72), trimDarkMat);
  capLeft.position.set(-W / 2 - 0.16, H + 0.07, 0);
  shop.add(capLeft);

  const capRight = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, D + 0.72), trimDarkMat);
  capRight.position.set(W / 2 + 0.16, H + 0.07, 0);
  shop.add(capRight);

  // Warm vertical walnut architectural fins flanking the back wall corners
  for (const side of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.08, H - 0.15, 0.08), walnutMat);
      slat.position.set(side * (5.38 + i * 0.18), H / 2, -D / 2 + 0.04);
      slat.castShadow = true;
      shop.add(slat);
    }
  }

  // Flagship Storefront Corner Pillars + Low Display Railings (front center wide open!)
  for (const side of [-1, 1]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.36, H, 0.36), trimDarkMat);
    pillar.position.set(side * (W / 2 + 0.04), H / 2, D / 2 + 0.1);
    pillar.castShadow = true;
    shop.add(pillar);

    const pillarLed = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, H - 0.6, 0.04),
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

  // Glowing Vertical Boutique Neon Blade Sign ("OPEN · ATELIER") mounted on left front corner pillar
  const bladeTex = createBladeSignTexture();
  const bladeMat = new THREE.MeshStandardMaterial({
    map: bladeTex,
    emissive: 0xffffff,
    emissiveMap: bladeTex,
    emissiveIntensity: 0.72,
    roughness: 0.25,
  });
  const bladeBox = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.85, 0.1), [
    trimDarkMat,
    trimDarkMat,
    trimDarkMat,
    trimDarkMat,
    bladeMat,
    bladeMat,
  ]);
  bladeBox.position.set(-W / 2 - 0.56, 3.35, D / 2 + 0.1);
  shop.add(bladeBox);

  // Wall-mounted gallery spotlight canisters along back top fascia (unobstructed diorama view)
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
    emissiveIntensity: 0.72,
    roughness: 0.25,
    metalness: 0.15,
  });
  const marqueeFrame = new THREE.Mesh(new THREE.BoxGeometry(6.9, 1.18, 0.16), trimDarkMat);
  marqueeFrame.position.set(0, 4.1, -D / 2 + 0.09);
  shop.add(marqueeFrame);

  const marqueeFace = new THREE.Mesh(new THREE.PlaneGeometry(6.72, 1.04), marqueeMat);
  marqueeFace.position.set(0, 4.1, -D / 2 + 0.18);
  shop.add(marqueeFace);

  // Architectural perimeter LED crown strips
  const neonBack = new THREE.Mesh(new THREE.BoxGeometry(W - 0.6, 0.04, 0.04), vermilionLedMat);
  neonBack.position.set(0, H - 0.06, -D / 2 + 0.04);
  shop.add(neonBack);

  const neonLeft = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, D - 0.8), vermilionLedMat);
  neonLeft.position.set(-W / 2 + 0.04, H - 0.06, 0);
  shop.add(neonLeft);

  const neonRight = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, D - 0.8), cyanLedMat);
  neonRight.position.set(W / 2 - 0.04, H - 0.06, 0);
  shop.add(neonRight);

  // ---------------------------------------------------------------------------
  // 2. ZONE 2 (LEFT WALL): ANIMATED 3D CHARACTER COLLECTOR ALCOVES (RIGGING 3D)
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
      emissiveIntensity: 0.48,
      roughness: 0.3,
    })
  );
  toyZoneSign.rotation.y = Math.PI / 2;
  toyZoneSign.position.set(-W / 2 + 0.03, 4.12, 0);
  shop.add(toyZoneSign);

  // Illuminated Boutique Walnut & Obsidian Showcase Wall
  const shelfX = -W / 2 + 0.56;
  const shelfWidthZ = 7.9;
  const shelfDepth = 1.02;

  const shelfBack = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.55, shelfWidthZ), trimDarkMat);
  shelfBack.position.set(-W / 2 + 0.06, 1.82, 0);
  shop.add(shelfBack);

  const dividerZs = [-3.92, -1.96, 0, 1.96, 3.92];
  for (const dz of dividerZs) {
    const div = new THREE.Mesh(new THREE.BoxGeometry(shelfDepth, 3.55, 0.09), walnutMat);
    div.position.set(shelfX, 1.82, dz);
    div.castShadow = true;
    div.receiveShadow = true;
    shop.add(div);
  }

  const shelfLevels = [0.24, 1.24, 2.38, 3.58];
  for (let i = 0; i < shelfLevels.length; i++) {
    const sy = shelfLevels[i];
    const plank = new THREE.Mesh(new THREE.BoxGeometry(shelfDepth + 0.08, 0.08, shelfWidthZ + 0.1), walnutMat);
    plank.position.set(shelfX + 0.02, sy, 0);
    plank.castShadow = true;
    plank.receiveShadow = true;
    shop.add(plank);

    if (i > 0) {
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.022, shelfWidthZ - 0.16), warmLedMat);
      led.position.set(shelfX + shelfDepth / 2 - 0.08, sy - 0.05, 0);
      shop.add(led);
    }
  }

  // Helper: Build a Museum Collector Alcove featuring the REAL SCULPTED & ANIMATED 3D FIGURINE
  // standing on a glowing turntable pedestal in front of its backlit ArtStation poster + nameplate!
  function buildAnimatedFigurineAlcove(item, pos, editionCode, accentHex = '#e05a2b') {
    const g = new THREE.Group();
    g.position.set(pos[0], pos[1], pos[2]);
    g.rotation.y = Math.PI / 2; // Facing +X into the shop

    const accentColor = accentHex === '#5ec2e6' ? 0x5ec2e6 : 0xe05a2b;

    // Backlit ArtStation Render Poster inside the alcove back wall
    const artTex = loadArtTexture(item.image);
    const backdrop = new THREE.Mesh(
      new THREE.PlaneGeometry(1.48, 0.88),
      new THREE.MeshStandardMaterial({
        map: artTex,
        emissive: 0xffffff,
        emissiveMap: artTex,
        emissiveIntensity: 0.24,
        roughness: 0.65,
        envMapIntensity: 0.15,
      })
    );
    backdrop.position.set(0, 0.54, -0.44);
    g.add(backdrop);

    // Subtle brass framing strips on alcove poster
    const pBorder = new THREE.Mesh(new THREE.BoxGeometry(1.54, 0.94, 0.02), trimDarkMat);
    pBorder.position.set(0, 0.54, -0.46);
    g.add(pBorder);

    // Illuminated Circular Collector Turntable Plinth
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.4, 0.08, 28), trimDarkMat);
    plinth.position.set(0, 0.04, 0.06);
    plinth.castShadow = true;
    g.add(plinth);

    const glowRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.365, 0.016, 10, 32),
      new THREE.MeshStandardMaterial({
        color: accentColor,
        emissive: accentColor,
        emissiveIntensity: 2.0,
      })
    );
    glowRing.rotation.x = Math.PI / 2;
    glowRing.position.set(0, 0.082, 0.06);
    g.add(glowRing);

    // Overhead miniature spotlight halo inside the alcove ceiling
    const haloRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.28, 0.012, 8, 24),
      warmLedMat
    );
    haloRing.rotation.x = Math.PI / 2;
    haloRing.position.set(0, 1.0, 0.06);
    g.add(haloRing);

    // THE ACTUAL SCULPTED & ANIMATED 3D FIGURINE!
    const turntable = new THREE.Group();
    turntable.position.set(0, 0.085, 0.06);
    g.add(turntable);

    const figCtrl = createAnimatedFigurine(item.id);
    figCtrl.group.scale.setScalar(1.02);
    turntable.add(figCtrl.group);

    animatedFigurines.push({
      id: item.id,
      ctrl: figCtrl,
      turntable,
      excited: 0,
    });

    // Crisp Engraved Museum Nameplate on the front shelf edge
    const plateTex = createNameplateTexture(editionCode, item.title, accentHex);
    const plate = new THREE.Mesh(
      new THREE.PlaneGeometry(0.76, 0.165),
      new THREE.MeshStandardMaterial({
        map: plateTex,
        emissive: 0xffffff,
        emissiveMap: plateTex,
        emissiveIntensity: 0.28,
        roughness: 0.4,
      })
    );
    plate.position.set(0, 0.09, 0.47);
    plate.rotation.x = -0.38;
    g.add(plate);

    // Generous invisible hitbox for smooth hover & click
    const hit = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 1.02, 0.92),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hit.position.set(0, 0.52, 0.02);
    g.add(hit);

    shop.add(g);
    registerInteractable(g, hit, item, new THREE.Vector3(2.25, 0.35, 0));
    return g;
  }

  // Place ALL 7 Animated 3D Character Figurines in Illuminated Alcoves!
  const figureSlots = [
    // Eye-level Hero Tier (y = 1.28)
    { id: 'centinel-ball-robot', pos: [shelfX + 0.02, 1.28, -2.94], ed: 'MODELO 01 · MAYA RIG', accent: '#e05a2b' },
    { id: 'robomichael', pos: [shelfX + 0.02, 1.28, -0.98], ed: 'MODELO 02 · PECERA 3D', accent: '#5ec2e6' },
    { id: 'metal-sonic', pos: [shelfX + 0.02, 1.28, 0.98], ed: 'MODELO 03 · IK/FK CORE', accent: '#5ec2e6' },
    { id: 'ori-rig', pos: [shelfX + 0.02, 1.28, 2.94], ed: 'MODELO 04 · FACIAL RIG', accent: '#e05a2b' },
    // Upper Tier (y = 2.42)
    { id: 'tanana', pos: [shelfX + 0.02, 2.42, -2.94], ed: 'MODELO 05 · PROP SWITCH', accent: '#e05a2b' },
    { id: 'lizard', pos: [shelfX + 0.02, 2.42, -0.98], ed: 'MODELO 06 · TAIL DYNAMICS', accent: '#5ec2e6' },
    { id: 'museum-robbery', pos: [shelfX + 0.02, 2.42, 0.98], ed: 'MODELO 07 · CORTOMETRAJE', accent: '#e05a2b' },
  ];

  figureSlots.forEach((slot) => {
    const item = byId.get(slot.id);
    if (item) buildAnimatedFigurineAlcove(item, slot.pos, slot.ed, slot.accent);
  });

  // 8th Upper-Right Cubby: Golden Studio Emblem Trophy inside Glass Bell Jar
  const bellJarGroup = new THREE.Group();
  bellJarGroup.position.set(shelfX + 0.06, 2.42, 2.94);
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

  // Lower Shelf Boutique Art Crates (100% Published Portfolio Highlights)
  const lowerDisplayItems = [
    { id: 'centinel-ball-robot', z: -2.94, img: 'assets/brand/banner-showcase.webp' },
    { id: 'pita-y-los-girasoles', z: -0.98, img: 'assets/artstation/pita-4.webp' },
    { id: 'lenchos-rescue', z: 0.98, img: 'assets/artstation/lencho-6.webp' },
    { id: 'canva-arte-tigre', z: 2.94, img: 'assets/showroom/canva/arte-tigre-p2.jpg' },
  ];
  lowerDisplayItems.forEach((ld) => {
    const crate = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.56, 1.54), oakMat);
    crate.position.set(shelfX + 0.04, 0.56, ld.z);
    crate.castShadow = true;
    shop.add(crate);

    const plaque = new THREE.Mesh(
      new THREE.PlaneGeometry(1.32, 0.42),
      new THREE.MeshStandardMaterial({
        map: loadArtTexture(ld.img),
        roughness: 0.55,
        envMapIntensity: 0.15,
      })
    );
    plaque.rotation.y = Math.PI / 2;
    plaque.position.set(shelfX + 0.41, 0.56, ld.z);
    shop.add(plaque);
  });

  // ---------------------------------------------------------------------------
  // 3. ZONE 3 (BACK WALL): MUSEUM SHADOW-BOX GALLERY & BOUTIQUE COMIC RACK
  // ---------------------------------------------------------------------------
  function buildFramedPoster(item, x, y, w, h, frameAccent = 0x18181f, imageOverride = null, plaqueCode = null) {
    if (!item) return;
    const g = new THREE.Group();
    g.position.set(x, y, -D / 2 + 0.06);

    // Sculpted shadow-box outer frame
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.14, h + 0.14, 0.08),
      new THREE.MeshStandardMaterial({ color: frameAccent, roughness: 0.32, metalness: 0.55 })
    );
    frame.castShadow = true;
    g.add(frame);

    const matBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(w + 0.05, h + 0.05),
      new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.85 })
    );
    matBoard.position.z = 0.043;
    g.add(matBoard);

    const artTex = loadArtTexture(imageOverride || item.image);
    const art = new THREE.Mesh(
      new THREE.PlaneGeometry(w - 0.04, h - 0.04),
      new THREE.MeshStandardMaterial({
        map: artTex,
        emissive: 0xffffff,
        emissiveMap: artTex,
        emissiveIntensity: 0.2,
        roughness: 0.65,
        metalness: 0.0,
        envMapIntensity: 0.18,
      })
    );
    art.position.z = 0.047;
    g.add(art);

    // Individual brass gallery picture lamp above frame
    const lampBar = new THREE.Mesh(new THREE.BoxGeometry(w * 0.44, 0.032, 0.16), brassMat);
    lampBar.position.set(0, h / 2 + 0.15, 0.09);
    g.add(lampBar);
    const lampGlow = new THREE.Mesh(new THREE.BoxGeometry(w * 0.36, 0.015, 0.04), warmLedMat);
    lampGlow.position.set(0, h / 2 + 0.13, 0.13);
    g.add(lampGlow);

    // Engraved museum title plaque beneath the frame
    if (plaqueCode) {
      const accentHex = frameAccent === 0x5ec2e6 ? '#5ec2e6' : '#e05a2b';
      const pTex = createNameplateTexture(plaqueCode, item.title, accentHex);
      const plaque = new THREE.Mesh(
        new THREE.PlaneGeometry(Math.min(w * 0.78, 1.05), 0.2),
        new THREE.MeshStandardMaterial({
          map: pTex,
          emissive: 0xffffff,
          emissiveMap: pTex,
          emissiveIntensity: 0.25,
          roughness: 0.45,
        })
      );
      plaque.position.set(0, -h / 2 - 0.18, 0.03);
      g.add(plaque);
    }

    const hit = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.16, h + 0.28, 0.18),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    g.add(hit);

    shop.add(g);
    registerInteractable(g, hit, item, new THREE.Vector3(0, 0.05, 2.5));
  }

  // Curated Back Wall Museum Exhibition (100% Published Portfolio Highlights + Arte Tigre Wings)
  buildFramedPoster(byId.get('lenchos-rescue'), -3.6, 2.86, 1.56, 0.98, 0x5ec2e6, null, 'CUENTO ILUSTRADO · 2D');
  buildFramedPoster(byId.get('museums-anahuacali-tamayo'), -1.82, 2.86, 1.56, 0.98, 0x24242d, null, 'SERIE ANIMADA · CULTURA');
  buildFramedPoster(byId.get('pita-y-los-girasoles'), 0.0, 2.88, 1.82, 1.04, 0xe05a2b, null, 'OBRA DESTACADA · 2D');
  buildFramedPoster(byId.get('jedis-tlant-show'), 1.82, 2.86, 1.56, 0.98, 0x24242d, null, 'ANIMACIÓN INDEPENDIENTE');
  buildFramedPoster(byId.get('xquia-mezcal-web'), 3.6, 2.86, 1.56, 0.98, 0xdcb062, null, 'WEB & MARCA · XQUIA.MX');

  // Flanking Signature Canva Art Prints (Arte Tigre Esmeralda & Cobalto)
  buildFramedPoster(byId.get('canva-arte-tigre'), -4.88, 2.48, 0.88, 0.88, 0xdcb062, 'assets/showroom/canva/arte-tigre.jpg', 'CANVA GALLERY');
  buildFramedPoster(byId.get('canva-arte-tigre'), 4.88, 2.48, 0.88, 0.88, 0xe05a2b, 'assets/showroom/canva/arte-tigre-p2.jpg', 'CANVA GALLERY');

  // Boutique Tiered Comic & Artbook Stand along Back Wall
  const rackZ = -D / 2 + 0.64;
  const rackW = 8.6;

  const rackBase = new THREE.Mesh(new THREE.BoxGeometry(rackW, 0.52, 0.94), walnutMat);
  rackBase.position.set(0, 0.26, rackZ);
  rackBase.castShadow = true;
  rackBase.receiveShadow = true;
  shop.add(rackBase);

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

  function buildComicBook(item, x, y, z, w = 0.68, h = 0.78, coverOverride = null) {
    if (!item) return;
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.x = -0.22;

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
      emissiveIntensity: 0.2,
      roughness: 0.58,
      metalness: 0.0,
      envMapIntensity: 0.18,
    });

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

  const topRackSpecs = [
    { id: 'pita-y-los-girasoles', w: 0.8, h: 0.66, cover: 'assets/artstation/pita-1.webp' },
    { id: 'pita-y-los-girasoles', w: 0.8, h: 0.66, cover: 'assets/artstation/pita-2.webp' },
    { id: 'lenchos-rescue', w: 0.8, h: 0.66, cover: 'assets/artstation/lencho-1.webp' },
    { id: 'lenchos-rescue', w: 0.8, h: 0.66, cover: 'assets/artstation/lencho-3.webp' },
    { id: 'museums-anahuacali-tamayo', w: 0.8, h: 0.66, cover: null },
    { id: 'jedis-tlant-show', w: 0.8, h: 0.66, cover: null },
    { id: 'canva-arte-tigre', w: 0.68, h: 0.68, cover: 'assets/showroom/canva/arte-tigre.jpg' },
    { id: 'canva-storyboard', w: 0.8, h: 0.62, cover: null },
  ].filter((s) => byId.has(s.id));

  topRackSpecs.forEach((spec, idx) => {
    const spacing = (rackW - 0.9) / Math.max(1, topRackSpecs.length - 1);
    const cx = -(rackW - 0.9) / 2 + idx * spacing;
    buildComicBook(byId.get(spec.id), cx, 1.2, rackZ - 0.14, spec.w, spec.h, spec.cover);
  });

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
    const spacing = (rackW - 0.9) / Math.max(1, bottomRackSpecs.length - 1);
    const cx = -(rackW - 0.9) / 2 + idx * spacing;
    buildComicBook(byId.get(spec.id), cx, 0.58, rackZ + 0.05, 0.74, 0.56, spec.cover);
  });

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
      emissiveIntensity: 0.48,
      roughness: 0.3,
    })
  );
  arcadeZoneSign.rotation.y = -Math.PI / 2;
  arcadeZoneSign.position.set(W / 2 - 0.03, 4.12, 0);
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

    const gameTex = loadArtTexture(arcadeItem.image);
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.84, 0.64),
      new THREE.MeshStandardMaterial({
        map: gameTex,
        emissive: 0xffffff,
        emissiveMap: gameTex,
        emissiveIntensity: 0.48,
        roughness: 0.52,
        envMapIntensity: 0.15,
      })
    );
    screen.position.set(0, 1.52, 0.39);
    screen.rotation.x = -0.14;
    arc.add(screen);

    const arcMarqueeTex = createArcadeMarqueeTexture();
    const marqueeBox = new THREE.Mesh(
      new THREE.PlaneGeometry(0.9, 0.25),
      new THREE.MeshStandardMaterial({
        map: arcMarqueeTex,
        emissive: 0xffffff,
        emissiveMap: arcMarqueeTex,
        emissiveIntensity: 0.95,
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

    // Retro Chrome & Vermilion Arcade Stool in front of the cabinet!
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

  // 4B. Video Mapping Architectural Showcase Frame
  const mappingItem = byId.get('videomapping-abstract-art');
  if (mappingItem) {
    const mg = new THREE.Group();
    mg.position.set(W / 2 - 0.07, 2.72, 0.55);
    mg.rotation.y = -Math.PI / 2;

    const mFrame = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.28, 0.1), trimDarkMat);
    mg.add(mFrame);

    const mGlowBorder = new THREE.Mesh(new THREE.BoxGeometry(2.16, 1.34, 0.04), cyanLedMat);
    mGlowBorder.position.z = -0.02;
    mg.add(mGlowBorder);

    const mTex = loadArtTexture(mappingItem.image);
    const mScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.94, 1.12),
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
    mScreen.position.z = 0.056;
    mg.add(mScreen);

    const pTex = createNameplateTexture('PROYECCIÓN ARQUITECTÓNICA', 'Videomapping Abstract Art', '#5ec2e6');
    const plaque = new THREE.Mesh(
      new THREE.PlaneGeometry(1.15, 0.2),
      new THREE.MeshStandardMaterial({ map: pTex, emissive: 0xffffff, emissiveMap: pTex, emissiveIntensity: 0.25 })
    );
    plaque.position.set(0, -0.78, 0.04);
    mg.add(plaque);

    const hit = new THREE.Mesh(
      new THREE.BoxGeometry(2.18, 1.4, 0.18),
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
    [-1.48, 3.04],
    [-2.82, 3.04],
    [-1.48, 2.06],
    [-2.82, 2.06],
  ];
  motionIds.forEach((mid, idx) => {
    const item = byId.get(mid);
    if (!item) return;
    const [mz, my] = motionCoords[idx];
    const tv = new THREE.Group();
    tv.position.set(W / 2 - 0.08, my, mz);
    tv.rotation.y = -Math.PI / 2;

    const bezel = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.8, 0.07), trimDarkMat);
    tv.add(bezel);

    const tTex = loadArtTexture(item.image);
    const scr = new THREE.Mesh(
      new THREE.PlaneGeometry(1.1, 0.7),
      new THREE.MeshStandardMaterial({
        map: tTex,
        emissive: 0xffffff,
        emissiveMap: tTex,
        emissiveIntensity: 0.34,
        roughness: 0.62,
        metalness: 0.0,
        envMapIntensity: 0.15,
      })
    );
    scr.position.z = 0.04;
    tv.add(scr);

    const dot = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.015, 0.02), vermilionLedMat);
    dot.position.set(0.45, -0.36, 0.04);
    tv.add(dot);

    const hit = new THREE.Mesh(
      new THREE.BoxGeometry(1.24, 0.84, 0.16),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    tv.add(hit);

    shop.add(tv);
    registerInteractable(tv, hit, item, new THREE.Vector3(-2.2, 0.0, 0));
  });

  // 4D. Web & Interactive Apps Studio Desk + Mini Keyboards + 3D Mezcal Xquiá Bottle!
  const desk = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.075, 5.1), walnutMat);
  desk.position.set(W / 2 - 0.56, 0.86, -1.05);
  desk.castShadow = true;
  desk.receiveShadow = true;
  shop.add(desk);

  const deskEdgeLed = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.025, 5.05), cyanLedMat);
  deskEdgeLed.position.set(W / 2 - 1.04, 0.84, -1.05);
  shop.add(deskEdgeLed);

  for (const lz of [-3.35, -1.05, 1.25]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.84, 0.07), steelMat);
    leg.position.set(W / 2 - 0.56, 0.42, lz);
    shop.add(leg);
  }

  const webSpecs = [
    { id: 'save-democracy-web', z: 0.68 },
    { id: 'fake-detective-app', z: -1.05 },
    { id: 'xquia-mezcal-web', z: -2.72 },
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

    // Sleek minimal studio keyboard on desk pad
    const kb = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.02, 0.16), trimDarkMat);
    kb.position.set(0, 0.015, 0.28);
    mon.add(kb);

    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.74, 0.05), trimDarkMat);
    frame.position.set(0, 0.45, 0);
    frame.rotation.x = -0.08;
    frame.castShadow = true;
    mon.add(frame);

    const wTex = loadArtTexture(item.image);
    const scr = new THREE.Mesh(
      new THREE.PlaneGeometry(1.2, 0.66),
      new THREE.MeshStandardMaterial({
        map: wTex,
        emissive: 0xffffff,
        emissiveMap: wTex,
        emissiveIntensity: 0.36,
        roughness: 0.62,
        metalness: 0.0,
        envMapIntensity: 0.15,
      })
    );
    scr.position.set(0, 0.45, 0.03);
    scr.rotation.x = -0.08;
    mon.add(scr);

    // Stand the 3D sculpted Mezcal Xquiá Artisanal Bottle right beside the Xquiá monitor!
    if (ws.id === 'xquia-mezcal-web') {
      const bottle = createXquiaMiniBottle();
      bottle.scale.setScalar(1.35);
      bottle.position.set(-0.62, 0.0, 0.16);
      mon.add(bottle);
    }

    const hit = new THREE.Mesh(
      new THREE.BoxGeometry(1.36, 0.88, 0.42),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hit.position.y = 0.42;
    mon.add(hit);

    shop.add(mon);
    registerInteractable(mon, hit, item, new THREE.Vector3(-2.15, 0.25, 0));
  });

  // ---------------------------------------------------------------------------
  // 5. ZONE 5 (CENTER ISLAND): FLAGSHIP VITRINE, 3D BRUNA BOXES & HOLOGRAPHIC TURNTABLE
  // ---------------------------------------------------------------------------
  const counterGroup = new THREE.Group();
  counterGroup.position.set(0, 0, 0.35);
  shop.add(counterGroup);

  const cW = 3.7;
  const cD = 1.85;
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

  const glassH = 0.46;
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

  function buildCounterExhibit(item, lx, lz, w, h, d, tilt = -0.4) {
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
        emissiveIntensity: 0.22,
        roughness: 0.5,
      })
    );
    face.position.set(0, h / 2, d / 2 + 0.004);
    face.rotation.x = tilt;
    eg.add(face);

    const hit = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.12, h + 0.18, d + 0.22),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hit.position.y = h / 2 + 0.05;
    eg.add(hit);

    shop.add(eg);
    registerInteractable(eg, hit, item, new THREE.Vector3(0, 1.35, 1.9));
  }

  // Real 3D Stacked Bruna Luxury Ribbon Gift Boxes inside left side of glass vitrine!
  const brunaItem = byId.get('bruna-brand-packaging');
  if (brunaItem) {
    const brunaGrp = new THREE.Group();
    brunaGrp.position.set(-1.32, cBaseH + 0.055, 0.35 + 0.24);
    brunaGrp.add(createBrunaGiftBoxes());
    const bHit = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.42, 0.42),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    bHit.position.y = 0.18;
    brunaGrp.add(bHit);
    shop.add(brunaGrp);
    registerInteractable(brunaGrp, bHit, brunaItem, new THREE.Vector3(0, 1.35, 1.9));
  }

  buildCounterExhibit(byId.get('louvet-positioning-campaign'), -0.58, 0.32, 0.46, 0.36, 0.06, -0.45);
  buildCounterExhibit(byId.get('louvet-kpi-report'), 0.58, 0.32, 0.54, 0.35, 0.06, -0.45);
  buildCounterExhibit(byId.get('american-inn-social-media'), 1.32, 0.28, 0.48, 0.36, 0.06, -0.45);
  buildCounterExhibit(byId.get('alejandra-ramos-brand-guidelines'), -1.12, -0.38, 0.54, 0.35, 0.06, -0.42);
  buildCounterExhibit(byId.get('save-democracy-brand-campaigns'), 1.12, -0.38, 0.54, 0.35, 0.06, -0.42);

  // Center Elevated Flagship Hero Pedestal with Rotating Holographic Brass/Vermilion Rings!
  const turntable = new THREE.Group();
  turntable.position.set(0, cBaseH + glassH + 0.06, 0.35);
  shop.add(turntable);

  const ttBase = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.52, 0.1, 32), trimDarkMat);
  ttBase.position.y = 0.05;
  ttBase.castShadow = true;
  turntable.add(ttBase);

  const ttRing = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.018, 12, 36), vermilionLedMat);
  ttRing.rotation.x = Math.PI / 2;
  ttRing.position.y = 0.102;
  turntable.add(ttRing);

  const holoRingA = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.008, 8, 42), cyanLedMat);
  holoRingA.position.y = 0.56;
  turntable.add(holoRingA);

  const holoRingB = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.007, 8, 42), brassMat);
  holoRingB.position.y = 0.56;
  turntable.add(holoRingB);

  const ttSpinGroup = new THREE.Group();
  ttSpinGroup.position.y = 0.56;
  turntable.add(ttSpinGroup);

  const heroSlab = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.74, 0.065), trimDarkMat);
  heroSlab.castShadow = true;
  ttSpinGroup.add(heroSlab);

  const heroBorder = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.78, 0.032), brassMat);
  ttSpinGroup.add(heroBorder);

  const initialHeroItem = byId.get('centinel-ball-robot') || catalogItems[0];
  const heroFrontMat = new THREE.MeshStandardMaterial({
    map: loadArtTexture(initialHeroItem.image),
    emissive: 0xffffff,
    emissiveMap: loadArtTexture(initialHeroItem.image),
    emissiveIntensity: 0.28,
    roughness: 0.35,
  });
  const heroFront = new THREE.Mesh(new THREE.PlaneGeometry(0.74, 0.68), heroFrontMat);
  heroFront.position.z = 0.036;
  ttSpinGroup.add(heroFront);

  const heroBack = new THREE.Mesh(new THREE.PlaneGeometry(0.74, 0.68), heroFrontMat);
  heroBack.position.z = -0.036;
  heroBack.rotation.y = Math.PI;
  ttSpinGroup.add(heroBack);

  const ttHit = new THREE.Mesh(
    new THREE.CylinderGeometry(0.52, 0.52, 1.0, 16),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  ttHit.position.y = 0.5;
  turntable.add(ttHit);
  registerInteractable(turntable, ttHit, initialHeroItem, new THREE.Vector3(0, 0.65, 2.3));

  function setTurntableItem(item) {
    if (!item) return;
    const tex = loadArtTexture(item.image);
    heroFrontMat.map = tex;
    heroFrontMat.emissiveMap = tex;
    heroFrontMat.needsUpdate = true;
    ttHit.userData.itemId = item.id;
    ttHit.userData.title = item.title;
    ttHit.userData.subtitle = item.shelfLabel || item.sourceLabel;
    ttHit.userData.tag = item.origin === 'canva' ? 'CANVA GALLERY' : item.zoneTag;
    ttHit.userData.isCanva = item.origin === 'canva';

    // Excite the matching animated 3D figurine when selected!
    for (const af of animatedFigurines) {
      if (af.id === item.id) af.excited = 1.0;
    }
  }

  // ---------------------------------------------------------------------------
  // 6. ATMOSPHERIC FLAGSHIP GALLERY & NEON LIGHTING RIG
  // ---------------------------------------------------------------------------
  const lights = {};

  lights.hemi = new THREE.HemisphereLight(0xfff1dc, 0x262130, 1.05);
  shop.add(lights.hemi);

  lights.key = new THREE.DirectionalLight(0xffedd4, 1.65);
  lights.key.position.set(8.5, 13.0, 9.5);
  lights.key.castShadow = true;
  lights.key.shadow.mapSize.set(2048, 2048);
  lights.key.shadow.camera.near = 2;
  lights.key.shadow.camera.far = 38;
  lights.key.shadow.camera.left = -11;
  lights.key.shadow.camera.right = 11;
  lights.key.shadow.camera.top = 11;
  lights.key.shadow.camera.bottom = -11;
  lights.key.shadow.bias = -0.0004;
  shop.add(lights.key);

  // Warm spotlight wash illuminating all 7 animated 3D figurines
  lights.toyFill = new THREE.PointLight(0xffd4ab, 6.2, 13, 1.45);
  lights.toyFill.position.set(-2.6, 3.85, 0);
  shop.add(lights.toyFill);

  lights.comicFill = new THREE.PointLight(0xffe9cf, 6.4, 13, 1.45);
  lights.comicFill.position.set(0, 4.15, -1.6);
  shop.add(lights.comicFill);

  lights.arcadeFill = new THREE.PointLight(0x7cdaf8, 5.8, 13, 1.45);
  lights.arcadeFill.position.set(2.6, 4.05, 0.4);
  shop.add(lights.arcadeFill);

  lights.centerSpot = new THREE.PointLight(0xfff3de, 7.2, 10, 1.45);
  lights.centerSpot.position.set(0, 3.9, 0.45);
  shop.add(lights.centerSpot);

  function setLightingMode(mode) {
    const isNeon = mode === 'neon';
    lights.hemi.intensity = isNeon ? 0.56 : 1.05;
    lights.hemi.color.setHex(isNeon ? 0x7aa6ff : 0xfff1dc);
    lights.key.intensity = isNeon ? 0.82 : 1.65;
    lights.key.color.setHex(isNeon ? 0xb4d6ff : 0xffedd4);
    lights.toyFill.color.setHex(isNeon ? 0xff622a : 0xffd4ab);
    lights.toyFill.intensity = isNeon ? 10.5 : 6.2;
    lights.comicFill.color.setHex(isNeon ? 0xff9b66 : 0xffe9cf);
    lights.comicFill.intensity = isNeon ? 7.8 : 6.4;
    lights.arcadeFill.color.setHex(isNeon ? 0x3ad5ff : 0x7cdaf8);
    lights.arcadeFill.intensity = isNeon ? 12.5 : 5.8;
    vermilionLedMat.emissiveIntensity = isNeon ? 3.2 : 1.9;
    cyanLedMat.emissiveIntensity = isNeon ? 3.2 : 1.85;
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

  function update(elapsed, delta = 0.016) {
    // Rotate central flagship hero pedestal + holographic orbital rings
    ttSpinGroup.rotation.y = elapsed * 0.55;
    ttSpinGroup.position.y = 0.56 + Math.sin(elapsed * 2.1) * 0.025;
    holoRingA.rotation.x = Math.PI * 0.34 + Math.sin(elapsed * 0.7) * 0.22;
    holoRingA.rotation.y = elapsed * 0.65;
    holoRingB.rotation.x = -Math.PI * 0.28 + Math.cos(elapsed * 0.6) * 0.22;
    holoRingB.rotation.y = -elapsed * 0.48;

    // Spin miniature golden Centinel inside glass bell jar
    trophyOrb.rotation.y = elapsed * 1.1;
    trophyOrb.position.y = 0.45 + Math.sin(elapsed * 2.4) * 0.02;

    // Continuously animate ALL 7 sculpted 3D Character Figurines!
    for (let i = 0; i < animatedFigurines.length; i++) {
      const af = animatedFigurines[i];
      const isHovered = af.id === hoveredItemId;
      if (isHovered) {
        af.excited = Math.min(1, af.excited + delta * 3.5);
      } else {
        af.excited = Math.max(0, af.excited - delta * 1.2);
      }
      // Smooth turntable showcase sway (spins faster when hovered/selected!)
      af.turntable.rotation.y =
        Math.sin(elapsed * 0.55 + i * 0.9) * 0.45 + af.excited * Math.sin(elapsed * 4.5) * 0.35;
      af.ctrl.update(elapsed + i * 0.7, af.excited);
    }

    // Subtle hover lift on non-alcove items (comics, posters, counter pieces)
    for (const rec of interactables) {
      if (rec.root === turntable) continue;
      const isFigAlcove = animatedFigurines.some((af) => af.id === rec.item.id && rec.root.rotation.y === Math.PI / 2);
      if (isFigAlcove) continue;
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
