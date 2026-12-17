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
    grad.addColorStop(0.0, '#101428');
    grad.addColorStop(0.24, '#232444');
    grad.addColorStop(0.44, '#4c3556');
    grad.addColorStop(0.58, '#a85346');
    grad.addColorStop(0.68, '#e88b5a');
    grad.addColorStop(0.76, '#f6c38d');
    grad.addColorStop(0.86, '#3a2c38');
    grad.addColorStop(1.0, '#121017');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle glowing horizon sun / aurora bloom
  const sunGlow = ctx.createRadialGradient(740, 325, 10, 740, 325, 220);
  if (mode === 'neon') {
    sunGlow.addColorStop(0, 'rgba(94, 194, 230, 0.42)');
    sunGlow.addColorStop(0.45, 'rgba(224, 90, 43, 0.2)');
    sunGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  } else {
    sunGlow.addColorStop(0, 'rgba(255, 234, 194, 0.65)');
    sunGlow.addColorStop(0.4, 'rgba(235, 118, 66, 0.32)');
    sunGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  }
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, 1024, 512);

  // Crisp stars in upper dome hemisphere
  let seed = mode === 'neon' ? 1337 : 909;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const starCount = mode === 'neon' ? 380 : 170;
  for (let i = 0; i < starCount; i++) {
    const sx = rand() * 1024;
    const sy = rand() * 240;
    const sr = 0.6 + rand() * 1.5;
    ctx.fillStyle = i % 7 === 0 ? '#5ec2e6' : i % 11 === 0 ? '#ffd2a6' : '#f4f1ea';
    ctx.globalAlpha = (mode === 'neon' ? 0.55 : 0.32) + rand() * 0.45;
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
 * Displaces an icosahedron slightly for stylized sculpted floating rock cliffs.
 */
function createSculptedRockGeo(radius, detail = 1, squashY = 0.72, seedOffset = 1) {
  const geo = new THREE.IcosahedronGeometry(radius, detail);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const n =
      Math.sin(x * 1.3 + seedOffset) *
      Math.cos(z * 1.1 - seedOffset) *
      0.14 +
      Math.sin((x + z) * 0.75 + y * 1.6) * 0.08;

    // Flatten top slightly, taper bottom into dramatic floating island cone
    if (y > 0) {
      y *= 0.24;
    } else {
      const taper = 1 + y / (radius * 1.55);
      const factor = Math.max(0.18, taper);
      x *= factor;
      z *= factor;
      y *= squashY * 1.48;
    }

    pos.setXYZ(i, x * (1 + n), y, z * (1 + n));
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a stylized boutique pine / designer bonsai tree for the island terrace.
 */
function createStylizedTree(scale = 1, warmTone = false) {
  const g = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4b301f, roughness: 0.85 });
  const leafColors = warmTone ? [0x3d6654, 0x4f7c66, 0x67947b] : [0x2a544a, 0x36695d, 0x4c8274];

  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08 * scale, 0.14 * scale, 0.75 * scale, 7), trunkMat);
  trunk.position.y = 0.36 * scale;
  trunk.castShadow = true;
  g.add(trunk);

  const tiers = [
    { r: 0.68, h: 0.85, y: 0.95 },
    { r: 0.52, h: 0.75, y: 1.48 },
    { r: 0.34, h: 0.62, y: 1.94 },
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
 * Terrace Patio, Glowing Crystals, and Orbiting Satellite Rocks around the Showroom.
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
  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(128, 36, 24), skyMat);
  world.add(skyDome);

  // 2. Sculpted Floating Island Crust & Stone Terrace beneath the Shop
  const islandGroup = new THREE.Group();
  world.add(islandGroup);

  const rockMat = new THREE.MeshStandardMaterial({
    color: 0x322b33,
    roughness: 0.86,
    metalness: 0.08,
    flatShading: true,
  });

  const deepRockMat = new THREE.MeshStandardMaterial({
    color: 0x1f1b24,
    roughness: 0.9,
    metalness: 0.1,
    flatShading: true,
  });

  const mossMat = new THREE.MeshStandardMaterial({
    color: 0x2f4d43,
    roughness: 0.88,
    metalness: 0.02,
    flatShading: true,
  });

  const terraceStoneMat = new THREE.MeshStandardMaterial({
    color: 0x26242b,
    roughness: 0.72,
    metalness: 0.08,
  });

  const deckWoodMat = new THREE.MeshStandardMaterial({
    color: 0x5d3d28,
    roughness: 0.62,
    metalness: 0.05,
  });

  const crystalVermilionMat = new THREE.MeshStandardMaterial({
    color: 0xe05a2b,
    emissive: 0xe05a2b,
    emissiveIntensity: 1.9,
    roughness: 0.18,
    flatShading: true,
  });

  const crystalCyanMat = new THREE.MeshStandardMaterial({
    color: 0x5ec2e6,
    emissive: 0x5ec2e6,
    emissiveIntensity: 1.9,
    roughness: 0.18,
    flatShading: true,
  });

  const lanternMat = new THREE.MeshStandardMaterial({
    color: 0xffe4bd,
    emissive: 0xffc67d,
    emissiveIntensity: 2.0,
    roughness: 0.2,
  });

  // Top mossy grass rim plateau framing the shop cleanly (sits at y = -0.36 to -0.78)
  const grassPlateau = new THREE.Mesh(new THREE.CylinderGeometry(10.8, 10.1, 0.52, 12), mossMat);
  grassPlateau.scale.set(1.12, 1, 0.92);
  grassPlateau.position.set(0, -0.62, 0.45);
  grassPlateau.receiveShadow = true;
  islandGroup.add(grassPlateau);

  // Architectural stone patio surrounding the showroom
  const terraceDeck = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.22, 13.0), terraceStoneMat);
  terraceDeck.position.set(0, -0.34, 0.75);
  terraceDeck.receiveShadow = true;
  islandGroup.add(terraceDeck);

  // Warm wooden front boardwalk overlooking the clouds
  const frontDeck = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.14, 2.2), deckWoodMat);
  frontDeck.position.set(0, -0.22, 6.25);
  frontDeck.receiveShadow = true;
  islandGroup.add(frontDeck);

  // Main dramatic sculpted rocky underside tapering deep into the clouds
  const mainRock = new THREE.Mesh(createSculptedRockGeo(10.8, 2, 0.84, 2.1), rockMat);
  mainRock.scale.set(1.12, 0.92, 0.92);
  mainRock.position.set(0, -0.82, 0.45);
  islandGroup.add(mainRock);

  // Secondary rocky spires hanging under the main island for rich silhouette
  const underSpireSpecs = [
    { pos: [-5.6, -2.5, -1.5], r: 3.1, sy: 1.25, seed: 4.2, mat: deepRockMat },
    { pos: [5.8, -2.6, 1.4], r: 2.9, sy: 1.15, seed: 7.4, mat: deepRockMat },
    { pos: [-1.4, -4.6, 1.8], r: 2.6, sy: 1.4, seed: 9.1, mat: rockMat },
    { pos: [2.6, -3.9, -2.4], r: 2.8, sy: 1.3, seed: 5.8, mat: deepRockMat },
  ];
  for (const sp of underSpireSpecs) {
    const m = new THREE.Mesh(createSculptedRockGeo(sp.r, 1, sp.sy, sp.seed), sp.mat);
    m.position.set(...sp.pos);
    islandGroup.add(m);
  }

  // Glowing levitation crystals embedded under the island belly (adds magical floating energy!)
  const crystalSpecs = [
    { pos: [-4.6, -2.1, 3.8], rot: [0.3, 0.2, 0.6], s: [0.35, 1.05, 0.35], mat: crystalVermilionMat },
    { pos: [4.8, -2.3, 3.5], rot: [-0.2, 0.4, -0.5], s: [0.34, 1.0, 0.34], mat: crystalCyanMat },
    { pos: [0.2, -5.8, 0.4], rot: [0.1, 0.5, 0.12], s: [0.52, 1.45, 0.52], mat: crystalCyanMat },
    { pos: [-6.4, -1.9, -2.8], rot: [0.4, 0.1, 0.7], s: [0.3, 0.9, 0.3], mat: crystalVermilionMat },
    { pos: [6.5, -2.0, -2.6], rot: [-0.3, 0.2, -0.6], s: [0.32, 0.95, 0.32], mat: crystalVermilionMat },
  ];
  for (const cr of crystalSpecs) {
    const cMesh = new THREE.Mesh(new THREE.OctahedronGeometry(1, 0), cr.mat);
    cMesh.position.set(...cr.pos);
    cMesh.rotation.set(...cr.rot);
    cMesh.scale.set(...cr.s);
    islandGroup.add(cMesh);
  }

  // Stylized Trees & Warm Terrace Bollard Lanterns framing the Boutique Shop
  const treeSpecs = [
    { pos: [-8.6, -0.38, -4.4], s: 1.45, warm: false },
    { pos: [-9.2, -0.4, 1.8], s: 1.15, warm: true },
    { pos: [-7.9, -0.36, 5.4], s: 0.95, warm: false },
    { pos: [8.6, -0.38, -4.2], s: 1.38, warm: true },
    { pos: [9.1, -0.4, 2.4], s: 1.12, warm: false },
    { pos: [7.9, -0.36, 5.5], s: 0.92, warm: true },
  ];
  for (const tr of treeSpecs) {
    const t = createStylizedTree(tr.s, tr.warm);
    t.position.set(...tr.pos);
    islandGroup.add(t);
  }

  // Cozy terrace lantern bollards along the front overlook
  const postMat = new THREE.MeshStandardMaterial({ color: 0x15151a, roughness: 0.4, metalness: 0.7 });
  const bollardCoords = [
    [-4.1, 6.95],
    [-1.9, 6.95],
    [1.9, 6.95],
    [4.1, 6.95],
    [-7.3, 4.2],
    [7.3, 4.2],
  ];
  for (const [bx, bz] of bollardCoords) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.72, 10), postMat);
    post.position.set(bx, 0.14, bz);
    post.castShadow = true;
    islandGroup.add(post);

    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.18, 10), lanternMat);
    lamp.position.set(bx, 0.56, bz);
    islandGroup.add(lamp);
  }

  // 3. Orbiting Satellite Mini Floating Islands (bobbing gently around the main island)
  const satellites = [];
  const satSpecs = [
    { pos: [-16.5, 0.8, -8.5], r: 2.4, hasTree: true, crystal: 'vermilion', speed: 0.7, phase: 0.4 },
    { pos: [17.2, 1.4, -7.8], r: 2.7, hasTree: true, crystal: 'cyan', speed: 0.62, phase: 1.9 },
    { pos: [-15.2, -1.6, 8.2], r: 1.65, hasTree: false, crystal: 'cyan', speed: 0.85, phase: 3.1 },
    { pos: [15.8, -1.2, 8.8], r: 1.85, hasTree: true, crystal: 'vermilion', speed: 0.74, phase: 4.5 },
    { pos: [-6.5, 2.8, -18.5], r: 3.4, hasTree: true, crystal: 'cyan', speed: 0.52, phase: 2.3 },
    { pos: [9.5, 2.2, -17.5], r: 2.9, hasTree: false, crystal: 'vermilion', speed: 0.58, phase: 5.2 },
  ];

  satSpecs.forEach((s, idx) => {
    const sg = new THREE.Group();
    sg.position.set(...s.pos);

    const sRock = new THREE.Mesh(createSculptedRockGeo(s.r, 1, 1.05, idx * 3.7 + 1), rockMat);
    sg.add(sRock);

    const sCap = new THREE.Mesh(new THREE.CylinderGeometry(s.r * 0.92, s.r * 0.86, 0.24, 8), mossMat);
    sCap.position.y = 0.08;
    sg.add(sCap);

    if (s.hasTree) {
      const miniTree = createStylizedTree(s.r * 0.34, idx % 2 === 0);
      miniTree.position.set(0.2, 0.16, -0.1);
      sg.add(miniTree);
    }

    const sCry = new THREE.Mesh(
      new THREE.OctahedronGeometry(s.r * 0.18, 0),
      s.crystal === 'cyan' ? crystalCyanMat : crystalVermilionMat
    );
    sCry.position.y = -s.r * 1.15;
    sCry.scale.set(0.8, 1.7, 0.8);
    sg.add(sCry);

    world.add(sg);
    satellites.push({ group: sg, baseY: s.pos[1], speed: s.speed, phase: s.phase });
  });

  // 4. Stylized Soft Drifting Clouds (gives lush parallax depth in every camera angle!)
  const clouds = [];
  const cloudMat = new THREE.MeshStandardMaterial({
    color: 0xffe4d0,
    emissive: 0x6b3a3a,
    emissiveIntensity: 0.32,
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
    { pos: [0, -7.8, -16], s: 3.1, speed: 0.24 },
    { pos: [-16, -6.5, 18], s: 2.0, speed: 0.38 },
    { pos: [18, -6.2, 16], s: 2.1, speed: 0.31 },
    { pos: [4, 9.5, -36], s: 3.4, speed: 0.22 },
  ];

  cloudSpecs.forEach((cs, idx) => {
    const cl = createCloudCluster(cs.s);
    cl.position.set(...cs.pos);
    cl.rotation.y = idx * 0.7;
    world.add(cl);
    clouds.push({ group: cl, baseX: cs.pos[0], baseY: cs.pos[1], speed: cs.speed, phase: idx * 1.1 });
  });

  // Subtle under-island ambient levitation light
  const underLight = new THREE.PointLight(0xe05a2b, 14, 24, 1.5);
  underLight.position.set(0, -4.5, 0.5);
  world.add(underLight);

  function setMood(mode) {
    const isNeon = mode === 'neon';
    skyMat.map = isNeon ? neonSkyTex : warmSkyTex;
    skyMat.needsUpdate = true;

    cloudMat.color.setHex(isNeon ? 0x263459 : 0xffe4d0);
    cloudMat.emissive.setHex(isNeon ? 0x163854 : 0x6b3a3a);
    cloudMat.emissiveIntensity = isNeon ? 0.52 : 0.32;

    underLight.color.setHex(isNeon ? 0x5ec2e6 : 0xe05a2b);
    underLight.intensity = isNeon ? 20 : 14;
    crystalVermilionMat.emissiveIntensity = isNeon ? 3.2 : 1.9;
    crystalCyanMat.emissiveIntensity = isNeon ? 3.4 : 1.9;
  }

  function update(elapsed) {
    // Gentle satellite rock bobbing
    for (const sat of satellites) {
      sat.group.position.y = sat.baseY + Math.sin(elapsed * sat.speed + sat.phase) * 0.34;
      sat.group.rotation.y = Math.sin(elapsed * 0.18 + sat.phase) * 0.08;
    }

    // Slow atmospheric cloud drift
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
