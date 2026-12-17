import * as THREE from 'three';

/**
 * Sculpted & Continuously Animated 3D Collectible Figurines based faithfully on Raoul's
 * real 3D Rigging characters and signature brand pieces:
 *  - Centinel Ball Robot (collectible scale)
 *  - RoboMichael (coral-orange mech + crystal fishbowl head with swimming goldfish!)
 *  - Metal Sonic (cobalt-blue metallic hedgehog-bot with spinning golden core & crimson visor)
 *  - Ori_Rig (luminous ice-white spirit with tall bunny+elf ears, waving arm & orbiting spirit orb)
 *  - Tanana (earthy robe, draped white hair/hood & animated wooden shaman staff)
 *  - Lizard (Maya-clay bipedal creature with glowing NURBS rig curves & wagging multi-segment tail)
 *  - Museum Robbery Bot (obsidian stealth armor, flared crimson crest, twin red blades & cyan eyes)
 *  - Mezcal Xquiá Artisanal 3D Bottle & Bruna Luxury Ribbon Gift Box
 */

export function createAnimatedFigurine(id) {
  switch (id) {
    case 'centinel-ball-robot':
      return buildMiniCentinel();
    case 'robomichael':
      return buildRoboMichael();
    case 'metal-sonic':
      return buildMetalSonic();
    case 'ori-rig':
      return buildOriSpirit();
    case 'tanana':
      return buildTanana();
    case 'lizard':
      return buildLizardRig();
    case 'museum-robbery':
      return buildMuseumRobberyBot();
    default:
      return buildMiniCentinel();
  }
}

/* -------------------------------------------------------------------------- */
/* 1. CENTINEL BALL ROBOT (Collectible Display Edition)                       */
/* -------------------------------------------------------------------------- */
function buildMiniCentinel() {
  const g = new THREE.Group();
  const obsidian = new THREE.MeshStandardMaterial({ color: 0x16161d, roughness: 0.3, metalness: 0.78 });
  const alabaster = new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.25, metalness: 0.1 });
  const glow = new THREE.MeshStandardMaterial({ color: 0xe05a2b, emissive: 0xff5a22, emissiveIntensity: 2.2 });

  const wheel = new THREE.Group();
  wheel.position.y = 0.28;
  g.add(wheel);

  const tire = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.068, 16, 28), obsidian);
  tire.rotation.y = Math.PI / 2;
  wheel.add(tire);

  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.18, 20), glow);
  core.rotation.z = Math.PI / 2;
  wheel.add(core);

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const lug = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.032, 0.055), alabaster);
    lug.position.set(0, Math.cos(a) * 0.27, Math.sin(a) * 0.27);
    lug.rotation.x = -a;
    wheel.add(lug);
  }

  const head = new THREE.Group();
  head.position.y = 0.56;
  g.add(head);

  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(0.135, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.54),
    alabaster
  );
  head.add(dome);
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.028, 0.03), glow);
  visor.position.set(0, 0.055, 0.125);
  head.add(visor);

  const clawArm = new THREE.Group();
  clawArm.position.set(0.12, 0.36, 0.03);
  g.add(clawArm);
  const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.2, 8), alabaster);
  seg.position.set(0.08, 0.08, 0);
  seg.rotation.z = -0.7;
  clawArm.add(seg);
  const pincer = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.022, 0.022), glow);
  pincer.position.set(0.16, 0.15, 0);
  clawArm.add(pincer);

  return {
    group: g,
    update(t, excited = 0) {
      wheel.rotation.x = t * (1.2 + excited * 4.0);
      head.position.y = 0.56 + Math.sin(t * 3.0) * 0.025 + excited * 0.05;
      head.rotation.y = Math.sin(t * 1.8) * 0.45;
      clawArm.rotation.z = Math.sin(t * (3.2 + excited * 8)) * 0.35;
    },
  };
}

/* -------------------------------------------------------------------------- */
/* 2. ROBOMICHAEL (Coral-Orange Mech + Crystal Fishbowl Head & Swimming Fish) */
/* -------------------------------------------------------------------------- */
function buildRoboMichael() {
  const g = new THREE.Group();
  const coral = new THREE.MeshStandardMaterial({ color: 0xe65f45, roughness: 0.38, metalness: 0.32 });
  const silver = new THREE.MeshStandardMaterial({ color: 0xbec4ce, roughness: 0.28, metalness: 0.8 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x2b2d35, roughness: 0.4, metalness: 0.7 });
  const glassBowl = new THREE.MeshPhysicalMaterial({
    color: 0xdcf4ff,
    transparent: true,
    opacity: 0.32,
    roughness: 0.05,
    metalness: 0.02,
    clearcoat: 1.0,
    depthWrite: false,
  });
  const fishOrange = new THREE.MeshStandardMaterial({
    color: 0xff9429,
    emissive: 0xff6f14,
    emissiveIntensity: 0.65,
    roughness: 0.3,
  });

  // Chunky robot feet & legs
  for (const sx of [-0.09, 0.09]) {
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.065, 0.14), coral);
    foot.position.set(sx, 0.035, 0.01);
    g.add(foot);
    const toe = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.045, 0.05), silver);
    toe.position.set(sx, 0.025, 0.08);
    g.add(toe);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 0.14, 10), coral);
    leg.position.set(sx, 0.12, 0);
    g.add(leg);
  }

  // Cylindrical coral-orange torso + openable round belly valve hatch
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.135, 0.26, 20), coral);
  torso.position.y = 0.31;
  g.add(torso);

  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.155, 0.075, 20), coral);
  collar.position.y = 0.44;
  g.add(collar);

  const hatchHole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.02, 16), darkMetal);
  hatchHole.rotation.x = Math.PI / 2;
  hatchHole.position.set(0, 0.29, 0.14);
  g.add(hatchHole);

  const hatchDoor = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.014, 16), coral);
  hatchDoor.rotation.x = Math.PI / 2;
  hatchDoor.position.set(-0.085, 0.29, 0.15);
  hatchDoor.rotation.y = -0.65;
  g.add(hatchDoor);

  // Oversized boxy coral forearms with silver articulated fingers
  const leftArm = new THREE.Group();
  leftArm.position.set(-0.18, 0.37, 0);
  g.add(leftArm);
  const lFore = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.17, 0.11), coral);
  lFore.position.set(-0.06, 0.05, 0.03);
  lFore.rotation.z = 0.65;
  leftArm.add(lFore);
  for (let f = -1; f <= 1; f++) {
    const finger = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.08, 0.024), silver);
    finger.position.set(-0.14 + f * 0.022, 0.14 + f * 0.015, 0.03);
    finger.rotation.z = 0.65;
    leftArm.add(finger);
  }

  const rightArm = new THREE.Group();
  rightArm.position.set(0.18, 0.37, 0);
  g.add(rightArm);
  const rFore = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.17, 0.11), coral);
  rFore.position.set(0.06, -0.02, 0.05);
  rFore.rotation.z = -0.45;
  rightArm.add(rFore);
  for (let f = -1; f <= 1; f++) {
    const finger = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.075, 0.024), silver);
    finger.position.set(0.11 + f * 0.022, 0.06, 0.09);
    finger.rotation.x = 0.5;
    rightArm.add(finger);
  }

  // Big clear spherical Fishbowl Head + Animated Swimming Goldfish inside!
  const bowlPivot = new THREE.Group();
  bowlPivot.position.y = 0.67;
  g.add(bowlPivot);

  const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 18), glassBowl);
  bowlPivot.add(bowl);

  const waterRim = new THREE.Mesh(
    new THREE.CircleGeometry(0.19, 20),
    new THREE.MeshBasicMaterial({ color: 0x99e0ff, transparent: true, opacity: 0.25, side: THREE.DoubleSide })
  );
  waterRim.rotation.x = -Math.PI / 2;
  waterRim.position.y = 0.08;
  bowlPivot.add(waterRim);

  const fishPivot = new THREE.Group();
  bowlPivot.add(fishPivot);

  const fishBody = new THREE.Mesh(new THREE.SphereGeometry(0.048, 14, 12), fishOrange);
  fishBody.scale.set(1.25, 0.9, 0.72);
  fishBody.position.set(0.055, -0.01, 0);
  fishPivot.add(fishBody);

  const fishTail = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.06, 4), fishOrange);
  fishTail.rotation.z = Math.PI / 2;
  fishTail.position.set(0.055, -0.01, -0.055);
  fishPivot.add(fishTail);

  return {
    group: g,
    update(t, excited = 0) {
      // Goldfish swims happily in circles inside the glass head!
      fishPivot.rotation.y = t * (1.8 + excited * 3.5);
      fishBody.position.y = Math.sin(t * 3.8) * 0.032;
      fishTail.position.y = fishBody.position.y;
      fishTail.rotation.y = Math.sin(t * 14) * 0.45;
      leftArm.rotation.z = Math.sin(t * (2.6 + excited * 5)) * 0.28;
      rightArm.rotation.x = Math.cos(t * 2.2) * 0.2;
      g.rotation.y = Math.sin(t * 0.9) * 0.25;
    },
  };
}

/* -------------------------------------------------------------------------- */
/* 3. METAL SONIC (Cobalt-Blue Sleek Mech + Spinning Yellow Energy Core)      */
/* -------------------------------------------------------------------------- */
function buildMetalSonic() {
  const g = new THREE.Group();
  const cobalt = new THREE.MeshStandardMaterial({ color: 0x1649c9, roughness: 0.22, metalness: 0.82 });
  const red = new THREE.MeshStandardMaterial({ color: 0xcf1c24, roughness: 0.28, metalness: 0.55 });
  const silver = new THREE.MeshStandardMaterial({ color: 0x9aa2b0, roughness: 0.3, metalness: 0.85 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xe6a825, emissive: 0xffaa14, emissiveIntensity: 1.3, metalness: 0.7 });
  const visorRed = new THREE.MeshStandardMaterial({ color: 0xff1e2d, emissive: 0xff2233, emissiveIntensity: 1.9 });
  const white = new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.35 });

  // Red speed shoes with white stripes + slim mechanical legs
  for (const sx of [-0.1, 0.1]) {
    const shoe = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 12), red);
    shoe.scale.set(0.85, 0.72, 1.45);
    shoe.position.set(sx, 0.055, 0.03);
    g.add(shoe);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.018, 0.2), white);
    stripe.position.set(sx, 0.025, 0.03);
    g.add(stripe);
    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.024, 0.18, 10), cobalt);
    shin.position.set(sx, 0.17, 0);
    g.add(shin);
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.14, 8), silver);
    thigh.position.set(sx * 0.8, 0.29, 0);
    thigh.rotation.z = sx > 0 ? 0.22 : -0.22;
    g.add(thigh);
  }

  // Torso + pulsing golden energy turbine core
  const bodyPivot = new THREE.Group();
  bodyPivot.position.y = 0.42;
  g.add(bodyPivot);

  const torso = new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 14), cobalt);
  torso.scale.set(0.92, 1.12, 0.88);
  bodyPivot.add(torso);

  const coreRing = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.018, 10, 20), gold);
  coreRing.position.set(0, 0.01, 0.095);
  bodyPivot.add(coreRing);

  const coreHole = new THREE.Mesh(new THREE.CircleGeometry(0.04, 14), new THREE.MeshBasicMaterial({ color: 0x0a0a10 }));
  coreHole.position.set(0, 0.01, 0.098);
  bodyPivot.add(coreHole);

  // Arms with red mechanical fists
  const arms = [];
  for (const sx of [-1, 1]) {
    const arm = new THREE.Group();
    arm.position.set(sx * 0.12, 0.06, 0);
    bodyPivot.add(arm);
    const limb = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.16, 8), silver);
    limb.rotation.z = sx * 0.85;
    limb.position.set(sx * 0.06, -0.04, 0.04);
    arm.add(limb);
    const fist = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.07, 0.08), red);
    fist.position.set(sx * 0.13, -0.07, 0.09);
    arm.add(fist);
    arms.push(arm);
  }

  // Iconic pointed Metal Sonic head + swept metallic quills + glowing red visor
  const head = new THREE.Group();
  head.position.y = 0.25;
  bodyPivot.add(head);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.145, 18, 16), cobalt);
  skull.scale.set(1.05, 0.95, 1.1);
  head.add(skull);

  const muzzle = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.055, 0.09), silver);
  muzzle.position.set(0, -0.06, 0.11);
  head.add(muzzle);

  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.062, 0.05), visorRed);
  visor.position.set(0, 0.005, 0.13);
  head.add(visor);

  // Swept-back metallic quills + ears
  const quillSpecs = [
    [0, 0.12, -0.1, -0.85, 0],
    [-0.11, 0.04, -0.11, -0.7, 0.45],
    [0.11, 0.04, -0.11, -0.7, -0.45],
  ];
  for (const [qx, qy, qz, rx, rz] of quillSpecs) {
    const q = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.24, 6), cobalt);
    q.position.set(qx, qy, qz);
    q.rotation.set(rx, 0, rz);
    head.add(q);
  }
  for (const sx of [-0.085, 0.085]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.1, 4), cobalt);
    ear.position.set(sx, 0.14, 0.03);
    ear.rotation.z = sx > 0 ? -0.3 : 0.3;
    head.add(ear);
  }

  return {
    group: g,
    update(t, excited = 0) {
      // Dynamic floating hover & energy core pulse!
      bodyPivot.position.y = 0.42 + Math.sin(t * 3.6) * 0.022;
      coreRing.rotation.z = t * (2.8 + excited * 6.0);
      gold.emissiveIntensity = 1.1 + Math.sin(t * 5.0) * 0.5 + excited * 1.4;
      head.rotation.y = Math.sin(t * 1.9) * 0.32;
      arms[0].rotation.x = Math.sin(t * 3.6) * 0.22;
      arms[1].rotation.x = -Math.sin(t * 3.6) * 0.22;
    },
  };
}

/* -------------------------------------------------------------------------- */
/* 4. ORI_RIG (Luminous Ice-White Forest Spirit + Orbiting Spirit Orb)        */
/* -------------------------------------------------------------------------- */
function buildOriSpirit() {
  const g = new THREE.Group();
  const spiritMat = new THREE.MeshStandardMaterial({
    color: 0xd8ecff,
    emissive: 0x7cb8ff,
    emissiveIntensity: 0.48,
    roughness: 0.35,
  });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x0b0e18, roughness: 0.12, metalness: 0.1 });
  const glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const orbMat = new THREE.MeshStandardMaterial({
    color: 0x8ae8ff,
    emissive: 0x5ec2e6,
    emissiveIntensity: 2.8,
  });

  // Slender spirit legs + torso
  for (const sx of [-0.055, 0.055]) {
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.15, 6, 10), spiritMat);
    leg.position.set(sx, 0.11, 0);
    g.add(leg);
  }

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.18, 8, 12), spiritMat);
  torso.position.y = 0.33;
  g.add(torso);

  // Expressive curved tail
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0.24, -0.07);
  g.add(tailPivot);
  const tail = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.025, 8, 16, Math.PI * 1.15), spiritMat);
  tail.rotation.y = Math.PI / 2;
  tail.position.set(0, 0.04, -0.09);
  tailPivot.add(tail);

  // Waving left arm & resting right arm
  const waveArm = new THREE.Group();
  waveArm.position.set(0.08, 0.4, 0);
  g.add(waveArm);
  const lArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.18, 6, 10), spiritMat);
  lArm.position.set(0.08, 0.09, 0.02);
  lArm.rotation.z = -0.78;
  waveArm.add(lArm);

  const rArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.16, 6, 10), spiritMat);
  rArm.position.set(-0.11, 0.34, 0.02);
  rArm.rotation.z = 0.55;
  g.add(rArm);

  // Iconic Ori Head: tall twin bunny ears + side leaf ears + huge glossy eyes
  const head = new THREE.Group();
  head.position.y = 0.55;
  g.add(head);

  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.13, 18, 16), spiritMat);
  cranium.scale.set(1.06, 0.92, 0.95);
  head.add(cranium);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 10), new THREE.MeshStandardMaterial({ color: 0x2a4570 }));
  nose.position.set(0, -0.015, 0.12);
  head.add(nose);

  for (const sx of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 12), eyeMat);
    eye.scale.set(0.95, 1.12, 0.55);
    eye.position.set(sx * 0.055, 0.015, 0.105);
    head.add(eye);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 8), glintMat);
    glint.position.set(sx * 0.055 + 0.01, 0.026, 0.126);
    head.add(glint);

    // Tall top ears
    const topEar = new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.16, 6, 10), spiritMat);
    topEar.position.set(sx * 0.055, 0.19, -0.01);
    topEar.rotation.z = -sx * 0.14;
    head.add(topEar);

    // Flared side elf ears
    const sideEar = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.15, 8), spiritMat);
    sideEar.position.set(sx * 0.16, 0.05, -0.01);
    sideEar.rotation.z = -sx * 1.15;
    head.add(sideEar);
  }

  // Orbiting Sein Spirit Light Orb!
  const orbPivot = new THREE.Group();
  orbPivot.position.y = 0.62;
  g.add(orbPivot);
  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.038, 12, 12), orbMat);
  orb.position.set(0.24, 0.08, 0.06);
  orbPivot.add(orb);

  return {
    group: g,
    update(t, excited = 0) {
      waveArm.rotation.z = Math.sin(t * (3.2 + excited * 6)) * 0.25;
      tailPivot.rotation.y = Math.sin(t * 2.4) * 0.35;
      head.rotation.z = Math.sin(t * 1.6) * 0.08;
      orbPivot.rotation.y = t * (2.2 + excited * 3);
      orb.position.y = 0.08 + Math.sin(t * 4.2) * 0.045;
    },
  };
}

/* -------------------------------------------------------------------------- */
/* 5. TANANA (Brother Bear Shaman Robe, Draped White Hair & Animated Staff)   */
/* -------------------------------------------------------------------------- */
function buildTanana() {
  const g = new THREE.Group();
  const robeMat = new THREE.MeshStandardMaterial({ color: 0x61482c, roughness: 0.78 });
  const cuffMat = new THREE.MeshStandardMaterial({ color: 0x3a3b2a, roughness: 0.72 });
  const whiteHair = new THREE.MeshStandardMaterial({ color: 0xeeeef0, roughness: 0.45 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xd99b82, roughness: 0.55 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x9c7248, roughness: 0.65 });
  const spiritEmber = new THREE.MeshStandardMaterial({
    color: 0xffd07a,
    emissive: 0xffa833,
    emissiveIntensity: 2.2,
  });

  // Earthy brown A-line robe + belt
  const robe = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.19, 0.46, 16), robeMat);
  robe.position.y = 0.23;
  g.add(robe);

  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.132, 0.018, 8, 18), cuffMat);
  belt.rotation.x = Math.PI / 2;
  belt.position.y = 0.3;
  g.add(belt);

  // Head + sculpted draping white hair
  const head = new THREE.Group();
  head.position.y = 0.56;
  g.add(head);

  const face = new THREE.Mesh(new THREE.SphereGeometry(0.095, 16, 14), skinMat);
  head.add(face);

  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.112, 16, 14), whiteHair);
  hairCap.position.set(0, 0.02, -0.025);
  hairCap.scale.set(1.06, 1.05, 1.12);
  head.add(hairCap);

  const hairDrape = new THREE.Mesh(new THREE.CapsuleGeometry(0.082, 0.14, 6, 12), whiteHair);
  hairDrape.position.set(0, -0.07, -0.065);
  head.add(hairDrape);

  // Wide sleeves & Animated Shaman Staff
  const staffRig = new THREE.Group();
  staffRig.position.set(0, 0.41, 0.08);
  g.add(staffRig);

  for (const sx of [-1, 1]) {
    const sleeve = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.18, 10), robeMat);
    sleeve.position.set(sx * 0.14, 0, 0);
    sleeve.rotation.z = sx * 1.1;
    staffRig.add(sleeve);
  }

  const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.019, 0.78, 10), woodMat);
  staff.rotation.z = 0.72;
  staff.position.set(0, 0.05, 0.06);
  staffRig.add(staff);

  const ember = new THREE.Mesh(new THREE.OctahedronGeometry(0.032, 0), spiritEmber);
  ember.position.set(-0.27, 0.34, 0.06);
  staffRig.add(ember);

  return {
    group: g,
    update(t, excited = 0) {
      staffRig.rotation.z = Math.sin(t * (2.0 + excited * 4)) * 0.18;
      head.rotation.y = Math.sin(t * 1.4) * 0.25;
      ember.rotation.y = t * 3.0;
      ember.scale.setScalar(1 + Math.sin(t * 5) * 0.22);
    },
  };
}

/* -------------------------------------------------------------------------- */
/* 6. LIZARD (Maya Clay Creature + Glowing NURBS Rig Rings + Wagging Tail)    */
/* -------------------------------------------------------------------------- */
function buildLizardRig() {
  const g = new THREE.Group();
  const clayMat = new THREE.MeshStandardMaterial({ color: 0x8f949c, roughness: 0.48, metalness: 0.12 });
  const rigCyan = new THREE.MeshBasicMaterial({ color: 0x5ec2e6 });
  const rigYellow = new THREE.MeshBasicMaterial({ color: 0xf2d04e });

  // Muscular dino legs
  for (const sx of [-0.09, 0.09]) {
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.12, 6, 10), clayMat);
    thigh.position.set(sx, 0.21, 0);
    g.add(thigh);
    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.032, 0.14, 8), clayMat);
    shin.position.set(sx, 0.09, 0.01);
    g.add(shin);
    const claw = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.025, 0.11), clayMat);
    claw.position.set(sx, 0.015, 0.03);
    g.add(claw);
  }

  // Torso + iconic dorsal head crest
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.18, 8, 12), clayMat);
  torso.position.y = 0.4;
  g.add(torso);

  const head = new THREE.Group();
  head.position.set(0, 0.56, 0.04);
  g.add(head);

  const snout = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.16, 8), clayMat);
  snout.rotation.x = Math.PI / 2;
  snout.position.z = 0.06;
  head.add(snout);

  const crest = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.22, 6), clayMat);
  crest.position.set(0, 0.12, -0.02);
  crest.rotation.x = -0.25;
  head.add(crest);

  // Arms in heroic ready pose
  const lArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.028, 0.2, 6, 10), clayMat);
  lArm.position.set(-0.19, 0.45, 0.02);
  lArm.rotation.z = 1.1;
  g.add(lArm);
  const rArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.028, 0.2, 6, 10), clayMat);
  rArm.position.set(0.19, 0.45, 0.02);
  rArm.rotation.z = -1.1;
  g.add(rArm);

  // Multi-segment dynamic wagging tail!
  const tailJoints = [];
  let prev = g;
  for (let i = 0; i < 4; i++) {
    const j = new THREE.Group();
    j.position.set(0, i === 0 ? 0.28 : 0, i === 0 ? -0.1 : -0.11);
    const seg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045 - i * 0.009, 0.052 - i * 0.009, 0.12, 8),
      clayMat
    );
    seg.rotation.x = Math.PI / 2;
    seg.position.z = -0.055;
    j.add(seg);
    prev.add(j);
    tailJoints.push(j);
    prev = j;
  }

  // Authentic Autodesk Maya NURBS Control Curves floating around the rig!
  const waistCtrl = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.006, 6, 28), rigCyan);
  waistCtrl.rotation.x = Math.PI / 2;
  waistCtrl.position.y = 0.32;
  g.add(waistCtrl);

  const rootCtrl = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.006, 6, 32), rigYellow);
  rootCtrl.rotation.x = Math.PI / 2;
  rootCtrl.position.y = 0.02;
  g.add(rootCtrl);

  return {
    group: g,
    update(t, excited = 0) {
      // Smooth wave propagation down the lizard's physics tail!
      tailJoints.forEach((j, idx) => {
        j.rotation.y = Math.sin(t * (3.2 + excited * 4.5) - idx * 0.7) * (0.28 + idx * 0.06);
      });
      head.rotation.y = Math.sin(t * 1.7) * 0.22;
      waistCtrl.rotation.z = t * 0.8;
      rootCtrl.rotation.z = -t * 0.5;
    },
  };
}

/* -------------------------------------------------------------------------- */
/* 7. MUSEUM ROBBERY STEALTH BOT (Obsidian Armor, Crimson Crest & Cyan Eyes)  */
/* -------------------------------------------------------------------------- */
function buildMuseumRobberyBot() {
  const g = new THREE.Group();
  const armor = new THREE.MeshStandardMaterial({ color: 0x161622, roughness: 0.32, metalness: 0.78 });
  const meshAccent = new THREE.MeshStandardMaterial({ color: 0x4f1830, roughness: 0.5, metalness: 0.4 });
  const crimsonGlow = new THREE.MeshStandardMaterial({
    color: 0xff2838,
    emissive: 0xff1e2d,
    emissiveIntensity: 2.1,
    roughness: 0.2,
  });
  const cyanEye = new THREE.MeshStandardMaterial({
    color: 0x9ceeff,
    emissive: 0x5ec2e6,
    emissiveIntensity: 2.6,
  });

  // Stealth legs & armored torso
  for (const sx of [-0.08, 0.08]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.028, 0.26, 10), armor);
    leg.position.set(sx, 0.13, 0);
    g.add(leg);
  }

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.095, 0.27, 12), armor);
  torso.position.y = 0.38;
  g.add(torso);

  const chestMesh = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.16, 0.05), meshAccent);
  chestMesh.position.set(0, 0.4, 0.09);
  g.add(chestMesh);

  // Crimson-trimmed shoulder pauldrons + twin glowing back blades!
  for (const sx of [-1, 1]) {
    const pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.072, 12, 10), armor);
    pauldron.position.set(sx * 0.16, 0.47, 0);
    g.add(pauldron);
    const pTrim = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.01, 6, 14, Math.PI), crimsonGlow);
    pTrim.position.set(sx * 0.16, 0.48, 0.02);
    g.add(pTrim);

    const blade = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.22, 5), crimsonGlow);
    blade.position.set(sx * 0.13, 0.65, -0.07);
    blade.rotation.z = -sx * 0.35;
    g.add(blade);
  }

  // Iconic Stealth Head with bright crimson flared crest + glowing cyan eyes
  const head = new THREE.Group();
  head.position.y = 0.6;
  g.add(head);

  const face = new THREE.Mesh(new THREE.SphereGeometry(0.095, 14, 12), armor);
  face.scale.set(0.95, 1.15, 1.0);
  head.add(face);

  const crest = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 10), crimsonGlow);
  crest.scale.set(1.25, 0.55, 1.05);
  crest.position.set(0, 0.085, 0.01);
  head.add(crest);

  for (const sx of [-0.038, 0.038]) {
    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.022, 0.02), cyanEye);
    eye.position.set(sx, 0.01, 0.092);
    eye.rotation.z = sx > 0 ? 0.18 : -0.18;
    head.add(eye);
  }

  return {
    group: g,
    update(t, excited = 0) {
      // Scanning museum security stance!
      head.rotation.y = Math.sin(t * (1.8 + excited * 4)) * 0.55;
      g.position.y = Math.sin(t * 2.5) * 0.012;
      crimsonGlow.emissiveIntensity = 1.8 + Math.sin(t * 4) * 0.5 + excited * 1.4;
    },
  };
}

/* -------------------------------------------------------------------------- */
/* BONUS 3D BRAND OBJECTS: MEZCAL XQUIÁ BOTTLE & BRUNA LUXURY GIFT BOX        */
/* -------------------------------------------------------------------------- */
export function createXquiaMiniBottle() {
  const g = new THREE.Group();
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0x202722,
    roughness: 0.1,
    metalness: 0.08,
    clearcoat: 1.0,
    transmission: 0.25,
  });
  const labelMat = new THREE.MeshStandardMaterial({ color: 0xf4eee0, roughness: 0.72 });
  const corkMat = new THREE.MeshStandardMaterial({ color: 0x8c5c34, roughness: 0.78 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xd9a85b, roughness: 0.22, metalness: 0.92 });

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.072, 0.22, 20), glass);
  body.position.y = 0.11;
  g.add(body);
  const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.068, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), glass);
  shoulder.position.y = 0.22;
  g.add(shoulder);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.03, 0.09, 14), glass);
  neck.position.y = 0.31;
  g.add(neck);
  const cork = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.028, 0.04, 14), corkMat);
  cork.position.y = 0.37;
  g.add(cork);
  const label = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.072, 0.12, 20, 1, true, -1.1, 2.2), labelMat);
  label.position.y = 0.11;
  g.add(label);
  const emblem = new THREE.Mesh(new THREE.CircleGeometry(0.024, 14), goldMat);
  emblem.position.set(0, 0.13, 0.073);
  g.add(emblem);
  return g;
}

export function createBrunaGiftBoxes() {
  const g = new THREE.Group();
  const blush = new THREE.MeshStandardMaterial({ color: 0xd9a6a1, roughness: 0.42 });
  const burgundy = new THREE.MeshStandardMaterial({ color: 0x5c1c29, roughness: 0.38 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xdab45e, roughness: 0.2, metalness: 0.92 });

  const box1 = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.26), burgundy);
  box1.position.set(0, 0.08, 0);
  box1.castShadow = true;
  g.add(box1);

  const ribbon1 = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.165, 0.035), gold);
  ribbon1.position.set(0, 0.08, 0);
  g.add(ribbon1);

  const box2 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.2), blush);
  box2.position.set(0.02, 0.22, -0.01);
  box2.rotation.y = 0.22;
  box2.castShadow = true;
  g.add(box2);

  const ribbon2 = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.125, 0.21), gold);
  ribbon2.position.set(0.02, 0.22, -0.01);
  ribbon2.rotation.y = 0.22;
  g.add(ribbon2);

  return g;
}
