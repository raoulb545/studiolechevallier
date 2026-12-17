import * as THREE from 'three';

/**
 * Raoul's signature Centinel Ball Robot brought to life in 3D inside the showroom!
 * Rolls along a smooth patrol loop around the central counter, pops up its alabaster dome head,
 * scans the room with its glowing vermilion visor, and waves its articulated mechanical claw on click.
 */
export function createCentinelMascot(parent) {
  const root = new THREE.Group();
  root.name = 'centinel-ball-mascot';
  parent.add(root);

  const obsidianMat = new THREE.MeshStandardMaterial({
    color: 0x17171d,
    roughness: 0.34,
    metalness: 0.72,
  });

  const alabasterMat = new THREE.MeshStandardMaterial({
    color: 0xf4f1ea,
    roughness: 0.25,
    metalness: 0.12,
  });

  const darkTrimMat = new THREE.MeshStandardMaterial({
    color: 0x26262f,
    roughness: 0.45,
    metalness: 0.6,
  });

  const coreGlowMat = new THREE.MeshStandardMaterial({
    color: 0xe05a2b,
    emissive: 0xff5a22,
    emissiveIntensity: 2.2,
    roughness: 0.2,
    metalness: 0.1,
  });

  const cyanLedMat = new THREE.MeshStandardMaterial({
    color: 0x5ec2e6,
    emissive: 0x5ec2e6,
    emissiveIntensity: 1.8,
    roughness: 0.2,
  });

  // Main rolling chassis wheel group (spins on X when rolling)
  const wheelGroup = new THREE.Group();
  wheelGroup.position.y = 0.34;
  root.add(wheelGroup);

  // Outer notched spherical wheel / tire
  const outerTire = new THREE.Mesh(
    new THREE.TorusGeometry(0.28, 0.085, 18, 36),
    obsidianMat
  );
  outerTire.rotation.y = Math.PI / 2;
  outerTire.castShadow = true;
  wheelGroup.add(outerTire);

  // Alabaster side rings
  for (const side of [-1, 1]) {
    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(0.22, 0.022, 12, 32),
      alabasterMat
    );
    rim.rotation.y = Math.PI / 2;
    rim.position.x = side * 0.075;
    wheelGroup.add(rim);

    // Glowing Centinel Core hub
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.04, 24), coreGlowMat);
    core.rotation.z = Math.PI / 2;
    core.position.x = side * 0.085;
    wheelGroup.add(core);

    const coreCenter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, 0.05, 16),
      alabasterMat
    );
    coreCenter.rotation.z = Math.PI / 2;
    coreCenter.position.x = side * 0.088;
    wheelGroup.add(coreCenter);
  }

  // Central inner drum
  const innerDrum = new THREE.Mesh(
    new THREE.CylinderGeometry(0.21, 0.21, 0.15, 24),
    darkTrimMat
  );
  innerDrum.rotation.z = Math.PI / 2;
  innerDrum.castShadow = true;
  wheelGroup.add(innerDrum);

  // 10 Mechanical rubber/alabaster tread lugs around outer tire
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const lug = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.038, 0.068), alabasterMat);
    lug.position.set(0, Math.cos(a) * 0.355, Math.sin(a) * 0.355);
    lug.rotation.x = -a;
    lug.castShadow = true;
    wheelGroup.add(lug);
  }

  // Stabilized upper assembly (does not spin with wheel)
  const upperGroup = new THREE.Group();
  upperGroup.position.y = 0.34;
  root.add(upperGroup);

  // Pop-up neck + alabaster dome head
  const headPivot = new THREE.Group();
  headPivot.position.y = 0.36;
  upperGroup.add(headPivot);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.12, 16), darkTrimMat);
  neck.position.y = 0.04;
  headPivot.add(neck);

  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(0.175, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.54),
    alabasterMat
  );
  dome.position.y = 0.08;
  dome.castShadow = true;
  headPivot.add(dome);

  const domeBase = new THREE.Mesh(new THREE.CylinderGeometry(0.172, 0.16, 0.045, 24), obsidianMat);
  domeBase.position.y = 0.075;
  headPivot.add(domeBase);

  // Glowing vermilion visor strip
  const visorSlot = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.055, 0.05), obsidianMat);
  visorSlot.position.set(0, 0.145, 0.145);
  headPivot.add(visorSlot);

  const visorGlow = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.032, 0.03), coreGlowMat);
  visorGlow.position.set(0, 0.145, 0.162);
  headPivot.add(visorGlow);

  // Small cyan telemetry antenna
  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.09, 8), darkTrimMat);
  antenna.position.set(-0.08, 0.27, -0.02);
  headPivot.add(antenna);

  const antennaTip = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 12), cyanLedMat);
  antennaTip.position.set(-0.08, 0.32, -0.02);
  headPivot.add(antennaTip);

  // Articulated right mechanical claw arm
  const armPivot = new THREE.Group();
  armPivot.position.set(0.14, 0.12, 0.04);
  upperGroup.add(armPivot);

  const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.24, 10), alabasterMat);
  upperArm.position.set(0.09, 0.09, 0);
  upperArm.rotation.z = -Math.PI * 0.26;
  armPivot.add(upperArm);

  const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.034, 12, 12), obsidianMat);
  elbow.position.set(0.18, 0.18, 0);
  armPivot.add(elbow);

  const clawGroup = new THREE.Group();
  clawGroup.position.set(0.18, 0.18, 0);
  armPivot.add(clawGroup);

  const fingerA = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.022, 0.022), alabasterMat);
  fingerA.position.set(0.05, 0.03, 0);
  fingerA.rotation.z = 0.45;
  clawGroup.add(fingerA);

  const fingerB = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.022, 0.022), coreGlowMat);
  fingerB.position.set(0.06, 0.0, 0.02);
  clawGroup.add(fingerB);

  const fingerC = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.022, 0.022), alabasterMat);
  fingerC.position.set(0.05, -0.03, 0);
  fingerC.rotation.z = -0.45;
  clawGroup.add(fingerC);

  // Subtle orange underglow light
  const underGlow = new THREE.PointLight(0xe05a2b, 1.1, 2.4, 2);
  underGlow.position.set(0, 0.35, 0);
  root.add(underGlow);

  // Soft floor shadow disc
  const shadowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(0.36, 24),
    new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    })
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.015;
  root.add(shadowDisc);

  // Interactive invisible hitbox
  const hitMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.55, 12, 12),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitMesh.position.y = 0.48;
  hitMesh.userData = {
    interactType: 'centinel',
    projectId: 'centinel-ball-robot',
    title: 'Centinel Ball Robot · Mascota 3D',
    subtitle: 'Haz clic para saludar o inspeccionar su rig mecánico',
    tag: 'MASCOTA EN VIVO',
  };
  root.add(hitMesh);

  // Smooth rectangular patrol path around the central collector counter
  const waypoints = [
    new THREE.Vector3(-2.55, 0, 2.65),
    new THREE.Vector3(2.55, 0, 2.65),
    new THREE.Vector3(2.55, 0, -1.95),
    new THREE.Vector3(-2.55, 0, -1.95),
  ];

  let wpIndex = 0;
  let progress = 0.15;
  let pauseTimer = 0;
  let waveTimer = 0;
  let spinBoost = 0;

  root.position.copy(waypoints[0]);

  function triggerWave() {
    waveTimer = 2.6;
    pauseTimer = Math.max(pauseTimer, 2.2);
    spinBoost = 1.0;
  }

  function update(elapsed, delta) {
    if (waveTimer > 0) {
      waveTimer = Math.max(0, waveTimer - delta);
    }

    if (pauseTimer > 0) {
      pauseTimer = Math.max(0, pauseTimer - delta);
      // Playful bob and wave while paused
      upperGroup.position.y = 0.34 + Math.sin(elapsed * 5.2) * 0.018;
      headPivot.position.y = THREE.MathUtils.lerp(headPivot.position.y, 0.38, 0.12);
      headPivot.rotation.y = Math.sin(elapsed * 2.4) * 0.45;
      armPivot.rotation.z = Math.sin(elapsed * 9.5) * 0.38 + 0.25;
      if (spinBoost > 0) {
        spinBoost = Math.max(0, spinBoost - delta * 1.4);
        root.rotation.y += delta * 5.2 * spinBoost;
      }
      return;
    }

    const from = waypoints[wpIndex];
    const to = waypoints[(wpIndex + 1) % waypoints.length];
    const segLen = from.distanceTo(to);
    const speed = 0.82;
    progress += (speed * delta) / segLen;

    if (progress >= 1) {
      progress = 0;
      wpIndex = (wpIndex + 1) % waypoints.length;
      pauseTimer = 2.0; // Pause at corners to scan the shelves & wave
      return;
    }

    root.position.lerpVectors(from, to, progress);

    // Face travel direction smoothly
    const dx = to.x - from.x;
    const dz = to.z - from.z;
    const targetYaw = Math.atan2(dx, dz);
    let diff = targetYaw - root.rotation.y;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    root.rotation.y += diff * Math.min(1, delta * 7.5);

    // Roll outer wheel accurately
    wheelGroup.rotation.x += (speed * delta) / 0.34;
    upperGroup.position.y = 0.34 + Math.abs(Math.sin(elapsed * 7.0)) * 0.012;
    headPivot.position.y = THREE.MathUtils.lerp(headPivot.position.y, 0.34, 0.1);
    headPivot.rotation.y = Math.sin(elapsed * 1.6) * 0.28;
    armPivot.rotation.z = Math.sin(elapsed * 3.5) * 0.14;
  }

  return {
    root,
    triggerWave,
    update,
  };
}
