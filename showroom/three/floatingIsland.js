import * as THREE from 'three';

/**
 * Generates a rich atmospheric gradient sky texture for the dome.
 * - 'warm': Golden-hour sunset atelier sky (deep twilight zenith → warm violet → vermilion/peach horizon)
 * - 'neon': Cosmic midnight sky (deep cosmos zenith → indigo → glowing cyan/vermilion horizon)
 */
function createSkyDomeTexture(mode = 'warm') {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  if (mode === 'neon') {
    grad.addColorStop(0.0, '#040611');
    grad.addColorStop(0.28, '#0b1026');
    grad.addColorStop(0.48, '#162044');
    grad.addColorStop(0.62, '#1d3c5e');
    grad.addColorStop(0.74, '#2a223d');
    grad.addColorStop(0.86, '#140f1e');
    grad.addColorStop(1.0, '#05060c');
  } else {
    grad.addColorStop(0.0, '#12172e');
    grad.addColorStop(0.24, '#26284a');
    grad.addColorStop(0.44, '#563b60');
    grad.addColorStop(0.58, '#b85c4a');
    grad.addColorStop(0.68, '#ee9460');
    grad.addColorStop(0.76, '#f8ca96');
    grad.addColorStop(0.86, '#3d2e3d');
    grad.addColorStop(1.0, '#14111a');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  const sunGlow = ctx.createRadialGradient(740, 325, 10, 740, 325, 230);
  if (mode === 'neon') {
    sunGlow.addColorStop(0, 'rgba(94, 194, 230, 0.45)');
    sunGlow.addColorStop(0.45, 'rgba(224, 90, 43, 0.22)');
    sunGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  } else {
    sunGlow.addColorStop(0, 'rgba(255, 236, 200, 0.72)');
    sunGlow.addColorStop(0.42, 'rgba(235, 118, 66, 0.34)');
    sunGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  }
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, 1024, 512);

  let seed = mode === 'neon' ? 1337 : 909;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const starCount = mode === 'neon' ? 400 : 180;
  for (let i = 0; i < starCount; i++) {
    const sx = rand() * 1024;
    const sy = rand() * 235;
    const sr = 0.6 + rand() * 1.5;
    ctx.fillStyle = i % 7 === 0 ? '#5ec2e6' : i % 11 === 0 ? '#ffd2a6' : '#f4f1ea';
    ctx.globalAlpha = (mode === 'neon' ? 0.58 : 0.34) + rand() * 0.42;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Creates a flat-topped sculpted floating rock cliff whose vertices are STRICTLY <= 0 in Y,
 * guaranteeing it sits cleanly underneath the showroom floor with zero poke-through.
 */
function createFlatTopRockGeo(radius, detail = 2, depthScale = 0.75, seedOffset = 1) {
  const geo = new THREE.IcosahedronGeometry(radius, detail);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const n =
      Math.sin(x * 0.55 + seedOffset) * Math.cos(z * 0.55 - seedOffset) * 0.14 +
      Math.sin((x + z) * 0.35 + y * 0.9) * 0.08;

    if (y >= 0) {
      // Strictly flat top at y = 0 so it NEVER pokes above the terrace or shop floor
      y = 0;
    } else {
      const normalizedDepth = Math.abs(y) / radius; // 0 at rim, 1 at bottom tip
      const taper = Math.max(0.14, 1 - normalizedDepth * 0.86);
      x *= taper;
      z *= taper;
      y = -Math.pow(normalizedDepth, 1.15) * radius * depthScale;
    }

    pos.setXYZ(i, x * (1 + n), y, z * (1 + n));
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Stylized boutique cypress/bonsai tree for the outer island rim.
 */
function createStylizedTree(scale = 1, warmTone = false) {
  const g = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4b301f, roughness: 0.85 });
  const leafColors = warmTone ? [0x3b6654, 0x4e7e67, 0x67987e] : [0x29544a, 0x366b5e, 0x4b8577];

  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08 * scale, 0.14 * scale, 0.78 * scale, 7),
    trunkMat
  );
  trunk.position.y = 0.38 * scale;
  trunk.castShadow = true;
  g.add(trunk);

  const tiers = [
    { r: 0.65, h: 0.82, y: 0.95 },
    { r: 0.49, h: 0.72, y: 1.46 },
    { r: 0.32, h: 0.58, y: 1.9 },
  ];
  tiers.forEach((t, idx) => {
    const mat = new THREE.MeshStandardMaterial({
      color: leafColors[idx],
      roughness: 0.72,
      flatShading: true,
    });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(t.r * scale, t.h * scale, 7), mat);
    cone.position.y = t.y * scale;
    cone.rotation.y = idx * 0.65;
    cone.castShadow = true;
    g.add(cone);
  });

  return g;
}

/**
 * Builds the Floating Island World, Atmospheric Sky Dome, Stylized Clouds,
 * Clean Terrace Deck (strictly beneath y = -0.30), Glowing Crystals, and Orbiting Rocks.
 */
export function buildFloatingIslandWorld(scene) {
  const world = new THREE.Group();
  world.name = 'floating-island-world';
  scene.add(world);

  // 1. Atmospheric Sky Dome
  const warmSkyTex = createSkyDomeTexture('warm');
  const neonSkyTex = createSkyDomeTexture('neon');
  const skyMat = new THREE.MeshBasicMaterial({
    map: warmSkyTex,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
  });
  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(132, 36, 24), skyMat);
  world.add(skyDome);

  // 2. Sculpted Floating Island strictly underneath the Showroom (top <= -0.34)
  const islandGroup = new THREE.Group();
  world.add(islandGroup);

  const rockMat = new THREE.MeshStandardMaterial({
    color: 0x352e38,
    roughness: 0.86,
    metalness: 0.08,
    flatShading: true,
  });

  const deepRockMat = new THREE.MeshStandardMaterial({
    color: 0x201c26,
    roughness: 0.9,
    metalness: 0.1,
    flatShading: true,
  });

  const mossMat = new THREE.MeshStandardMaterial({
    color: 0x2f5246,
    roughness: 0.86,
    metalness: 0.02,
    flatShading: true,
  });

  const terraceStoneMat = new THREE.MeshStandardMaterial({
    color: 0x24232a,
    roughness: 0.68,
    metalness: 0.1,
  });

  const deckWoodMat = new THREE.MeshStandardMaterial({
    color: 0x624029,
    roughness: 0.58,
    metalness: 0.06,
  });

  const crystalVermilionMat = new THREE.MeshStandardMaterial({
    color: 0xe05a2b,
    emissive: 0xe05a2b,
    emissiveIntensity: 2.0,
    roughness: 0.18,
    flatShading: true,
  });

  const crystalCyanMat = new THREE.MeshStandardMaterial({
    color: 0x5ec2e6,
    emissive: 0x5ec2e6,
    emissiveIntensity: 2.0,
    roughness: 0.18,
    flatShading: true,
  });

  const lanternMat = new THREE.MeshStandardMaterial({
    color: 0xffe4bd,
    emissive: 0xffc67d,
    emissiveIntensity: 2.2,
    roughness: 0.2,
  });

  // Outer sculpted grass terrace plateau (top strictly at y = -0.38, below floor slab)
  const grassPlateau = new THREE.Mesh(new THREE.CylinderGeometry(11.4, 10.6, 0.42, 14), mossMat);
  grassPlateau.scale.set(1.12, 1, 0.92);
  grassPlateau.position.set(0, -0.59, 0.35);
  grassPlateau.receiveShadow = true;
  islandGroup.add(grassPlateau);

  // Clean architectural stone patio wrapping the shop (top at y = -0.32)
  const terraceDeck = new THREE.Mesh(new THREE.BoxGeometry(16.0, 0.22, 12.8), terraceStoneMat);
  terraceDeck.position.set(0, -0.43, 0.6);
  terraceDeck.receiveShadow = true;
  islandGroup.add(terraceDeck);

  // Front wooden sky-balcony overlook (strictly below shop entrance step)
  const frontDeck = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.14, 2.3), deckWoodMat);
  frontDeck.position.set(0, -0.28, 6.25);
  frontDeck.receiveShadow = true;
  islandGroup.add(frontDeck);

  // Main dramatic sculpted rocky cliff strictly BELOW y = -0.78 (zero poke-through!)
  const mainRock = new THREE.Mesh(createFlatTopRockGeo(11.2, 2, 0.68, 2.1), rockMat);
  mainRock.scale.set(1.12, 1.0, 0.92);
  mainRock.position.set(0, -0.78, 0.35);
  islandGroup.add(mainRock);

  // Hanging rocky spires strictly below the main island rim
  const underSpireSpecs = [
    { pos: [-5.8, -1.5, -1.6], r: 3.1, ds: 1.05, seed: 4.2, mat: deepRockMat },
    { pos: [5.9, -1.6, 1.3], r: 2.9, ds: 1.0, seed: 7.4, mat: deepRockMat },
    { pos: [-1.2, -3.6, 1.4], r: 2.8, ds: 1.25, seed: 9.1, mat: rockMat },
    { pos: [2.7, -2.9, -2.2], r: 2.8, ds: 1.15, seed: 5.8, mat: deepRockMat },
  ];
  for (const sp of underSpireSpecs) {
    const m = new THREE.Mesh(createFlatTopRockGeo(sp.r, 1, sp.ds, sp.seed), sp.mat);
    m.position.set(...sp.pos);
    islandGroup.add(m);
  }

  // Glowing levitation crystals embedded under the cliff belly
  const crystalSpecs = [
    { pos: [-4.8, -2.3, 3.8], rot: [0.3, 0.2, 0.6], s: [0.38, 1.1, 0.38], mat: crystalVermilionMat },
    { pos: [4.9, -2.5, 3.6], rot: [-0.2, 0.4, -0.5], s: [0.36, 1.05, 0.36], mat: crystalCyanMat },
    { pos: [0.1, -6.2, 0.3], rot: [0.1, 0.5, 0.12], s: [0.55, 1.55, 0.55], mat: crystalCyanMat },
    { pos: [-6.8, -2.1, -2.8], rot: [0.4, 0.1, 0.7], s: [0.32, 0.95, 0.32], mat: crystalVermilionMat },
    { pos: [6.8, -2.2, -2.6], rot: [-0.3, 0.2, -0.6], s: [0.34, 1.0, 0.34], mat: crystalVermilionMat },
  ];
  for (const cr of crystalSpecs) {
    const cMesh = new THREE.Mesh(new THREE.OctahedronGeometry(1, 0), cr.mat);
    cMesh.position.set(...cr.pos);
    cMesh.rotation.set(...cr.rot);
    cMesh.scale.set(...cr.s);
    islandGroup.add(cMesh);
  }

  // Stylized trees placed strictly OUTSIDE the shop walls on the flanks/rear (never blocking the open front!)
  const treeSpecs = [
    { pos: [-9.1, -0.38, -4.4], s: 1.45, warm: false },
    { pos: [-9.8, -0.38, 0.8], s: 1.2, warm: true },
    { pos: [-8.6, -0.38, 4.9], s: 0.92, warm: false },
    { pos: [9.1, -0.38, -4.3], s: 1.38, warm: true },
    { pos: [9.7, -0.38, 1.1], s: 1.15, warm: false },
    { pos: [8.6, -0.38, 4.9], s: 0.9, warm: true },
  ];
  for (const tr of treeSpecs) {
    const t = createStylizedTree(tr.s, tr.warm);
    t.position.set(...tr.pos);
    islandGroup.add(t);
  }

  // Cozy terrace lantern bollards framing the front wooden overlook
  const postMat = new THREE.MeshStandardMaterial({ color: 0x15151a, roughness: 0.4, metalness: 0.72 });
  const bollardCoords = [
    [-4.2, 7.05],
    [-2.0, 7.05],
    [2.0, 7.05],
    [4.2, 7.05],
    [-7.5, 4.1],
    [7.5, 4.1],
  ];
  for (const [bx, bz] of bollardCoords) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.7, 10), postMat);
    post.position.set(bx, 0.08, bz);
    post.castShadow = true;
    islandGroup.add(post);

    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.17, 10), lanternMat);
    lamp.position.set(bx, 0.48, bz);
    islandGroup.add(lamp);
  }

  // 3. Orbiting Satellite Mini Floating Islands
  const satellites = [];
  const satSpecs = [
    { pos: [-17.2, 0.8, -8.5], r: 2.5, hasTree: true, crystal: 'vermilion', speed: 0.7, phase: 0.4 },
    { pos: [17.8, 1.4, -7.8], r: 2.8, hasTree: true, crystal: 'cyan', speed: 0.62, phase: 1.9 },
    { pos: [-15.8, -1.8, 8.2], r: 1.7, hasTree: false, crystal: 'cyan', speed: 0.85, phase: 3.1 },
    { pos: [16.2, -1.4, 8.8], r: 1.9, hasTree: true, crystal: 'vermilion', speed: 0.74, phase: 4.5 },
    { pos: [-6.8, 2.8, -19.2], r: 3.5, hasTree: true, crystal: 'cyan', speed: 0.52, phase: 2.3 },
    { pos: [9.8, 2.2, -18.0], r: 3.0, hasTree: false, crystal: 'vermilion', speed: 0.58, phase: 5.2 },
  ];

  satSpecs.forEach((s, idx) => {
    const sg = new THREE.Group();
    sg.position.set(...s.pos);

    const sRock = new THREE.Mesh(createFlatTopRockGeo(s.r, 1, 0.95, idx * 3.7 + 1), rockMat);
    sg.add(sRock);

    const sCap = new THREE.Mesh(new THREE.CylinderGeometry(s.r * 0.94, s.r * 0.88, 0.22, 9), mossMat);
    sCap.position.y = 0.08;
    sg.add(sCap);

    if (s.hasTree) {
      const miniTree = createStylizedTree(s.r * 0.34, idx % 2 === 0);
      miniTree.position.set(0.18, 0.16, -0.08);
      sg.add(miniTree);
    }

    const sCry = new THREE.Mesh(
      new THREE.OctahedronGeometry(s.r * 0.18, 0),
      s.crystal === 'cyan' ? crystalCyanMat : crystalVermilionMat
    );
    sCry.position.y = -s.r * 0.95;
    sCry.scale.set(0.8, 1.7, 0.8);
    sg.add(sCry);

    world.add(sg);
    satellites.push({ group: sg, baseY: s.pos[1], speed: s.speed, phase: s.phase });
  });

  // 4. Stylized Soft Drifting Clouds
  const clouds = [];
  const cloudMat = new THREE.MeshStandardMaterial({
    color: 0xffe4d0,
    emissive: 0x6b3a3a,
    emissiveIntensity: 0.34,
    roughness: 0.95,
    metalness: 0.0,
    transparent: true,
    opacity: 0.86,
  });

  function createCloudCluster(scale = 1) {
    const cg = new THREE.Group();
    const puffs = [
      [0, 0, 0, 1.5],
      [-1.3, -0.18, 0.2, 1.1],
      [1.35, -0.14, -0.1, 1.15],
      [0.5, 0.42, 0.25, 1.0],
      [-0.6, 0.32, -0.25, 0.95],
    ];
    for (const [px, py, pz, pr] of puffs) {
      const sphere = new THREE.Mesh(new THREE.IcosahedronGeometry(pr * scale, 2), cloudMat);
      sphere.scale.set(1.25, 0.62, 0.92);
      sphere.position.set(px * scale, py * scale, pz * scale);
      cg.add(sphere);
    }
    return cg;
  }

  const cloudSpecs = [
    { pos: [-26, 4.5, -24], s: 2.3, speed: 0.35 },
    { pos: [24, 6.2, -28], s: 2.7, speed: 0.28 },
    { pos: [-30, -3.5, -6], s: 2.1, speed: 0.42 },
    { pos: [30, -2.8, 4], s: 2.2, speed: 0.32 },
    { pos: [0, -8.5, -16], s: 3.1, speed: 0.24 },
    { pos: [-16, -7.2, 18], s: 2.0, speed: 0.38 },
    { pos: [18, -6.8, 16], s: 2.1, speed: 0.31 },
    { pos: [4, 9.5, -36], s: 3.4, speed: 0.22 },
  ];

  cloudSpecs.forEach((cs, idx) => {
    const cl = createCloudCluster(cs.s);
    cl.position.set(...cs.pos);
    cl.rotation.y = idx * 0.7;
    world.add(cl);
    clouds.push({ group: cl, baseX: cs.pos[0], baseY: cs.pos[1], speed: cs.speed, phase: idx * 1.1 });
  });

  const underLight = new THREE.PointLight(0xe05a2b, 15, 25, 1.5);
  underLight.position.set(0, -5.0, 0.5);
  world.add(underLight);

  function setMood(mode) {
    const isNeon = mode === 'neon';
    skyMat.map = isNeon ? neonSkyTex : warmSkyTex;
    skyMat.needsUpdate = true;

    cloudMat.color.setHex(isNeon ? 0x263459 : 0xffe4d0);
    cloudMat.emissive.setHex(isNeon ? 0x163854 : 0x6b3a3a);
    cloudMat.emissiveIntensity = isNeon ? 0.54 : 0.34;

    underLight.color.setHex(isNeon ? 0x5ec2e6 : 0xe05a2b);
    underLight.intensity = isNeon ? 22 : 15;
    crystalVermilionMat.emissiveIntensity = isNeon ? 3.2 : 2.0;
    crystalCyanMat.emissiveIntensity = isNeon ? 3.4 : 2.0;
  }

  function update(elapsed) {
    for (const sat of satellites) {
      sat.group.position.y = sat.baseY + Math.sin(elapsed * sat.speed + sat.phase) * 0.34;
      sat.group.rotation.y = Math.sin(elapsed * 0.18 + sat.phase) * 0.08;
    }
    for (const cl of clouds) {
      cl.group.position.x = cl.baseX + Math.sin(elapsed * cl.speed * 0.14 + cl.phase) * 3.8;
      cl.group.position.y = cl.baseY + Math.cos(elapsed * cl.speed * 0.2 + cl.phase) * 0.28;
    }
  }

  return {
    world,
    setMood,
    update,
  };
}
