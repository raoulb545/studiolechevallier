import * as THREE from 'three';

function makeMarkerLabelTexture(code, label, accentHex = '#e05a2b') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');

  ctx.clearRect(0, 0, c.width, c.height);

  // Pill background
  const r = 44;
  ctx.beginPath();
  ctx.roundRect(14, 18, c.width - 28, c.height - 36, r);
  ctx.fillStyle = 'rgba(14, 14, 18, 0.88)';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = accentHex;
  ctx.stroke();

  // Number badge circle
  ctx.beginPath();
  ctx.arc(62, 64, 26, 0, Math.PI * 2);
  ctx.fillStyle = accentHex;
  ctx.fill();

  ctx.fillStyle = '#0c0c0e';
  ctx.font = '800 28px Inter, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(code, 62, 65);

  ctx.fillStyle = '#f4f1ea';
  ctx.font = '700 28px Inter, system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(label.toUpperCase(), 106, 65);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function buildCameraHotspots(parent, stations) {
  const group = new THREE.Group();
  group.name = 'shop-hotspots';
  parent.add(group);

  const items = [];
  let activeId = null;
  let hoveredId = null;

  stations.forEach((st, idx) => {
    if (!st.hotspotPos) return;
    const holder = new THREE.Group();
    holder.position.set(...st.hotspotPos);

    const accentColor = st.accent === 'cyan' ? 0x5ec2e6 : 0xe05a2b;
    const accentHex = st.accent === 'cyan' ? '#5ec2e6' : '#e05a2b';

    const outerRing = new THREE.Mesh(
      new THREE.RingGeometry(0.28, 0.36, 40),
      new THREE.MeshBasicMaterial({
        color: accentColor,
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    outerRing.rotation.x = -Math.PI / 2;
    outerRing.position.y = 0.025;
    holder.add(outerRing);

    const innerDisk = new THREE.Mesh(
      new THREE.CircleGeometry(0.22, 32),
      new THREE.MeshBasicMaterial({
        color: accentColor,
        transparent: true,
        opacity: 0.24,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    innerDisk.rotation.x = -Math.PI / 2;
    innerDisk.position.y = 0.02;
    holder.add(innerDisk);

    const pulseRing = new THREE.Mesh(
      new THREE.RingGeometry(0.37, 0.42, 40),
      new THREE.MeshBasicMaterial({
        color: 0xf4f1ea,
        transparent: true,
        opacity: 0.35,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    pulseRing.rotation.x = -Math.PI / 2;
    pulseRing.position.y = 0.022;
    holder.add(pulseRing);

    // Floating label sprite
    const spriteTex = makeMarkerLabelTexture(String(idx + 1), st.shortLabel, accentHex);
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: spriteTex,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
      })
    );
    sprite.scale.set(1.55, 0.39, 1);
    sprite.position.set(0, 0.48, 0);
    holder.add(sprite);

    // Generous invisible hit cylinder
    const hitMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.46, 0.55, 16),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitMesh.position.y = 0.28;
    hitMesh.userData = {
      interactType: 'hotspot',
      stationId: st.id,
      title: st.label,
      subtitle: st.hint,
      tag: `ZONA 0${idx + 1}`,
    };
    holder.add(hitMesh);

    group.add(holder);
    items.push({ id: st.id, holder, outerRing, innerDisk, pulseRing, sprite });
  });

  function setActiveStation(id) {
    activeId = id;
  }

  function setHoveredStation(id) {
    hoveredId = id;
  }

  function setVisible(visible) {
    group.visible = visible;
  }

  function update(elapsed) {
    items.forEach((it, idx) => {
      const isAct = it.id === activeId;
      const isHov = it.id === hoveredId;
      const phase = (elapsed * 1.15 + idx * 0.45) % 1;
      const pulseScale = 1 + phase * 0.55;
      it.pulseRing.scale.set(pulseScale, pulseScale, 1);
      it.pulseRing.material.opacity = (1 - phase) * (isHov ? 0.65 : 0.32);

      const targetScale = isHov ? 1.16 : isAct ? 1.08 : 1.0;
      it.outerRing.scale.lerp(new THREE.Vector3(targetScale, targetScale, 1), 0.14);
      it.outerRing.material.opacity = isAct ? 0.98 : isHov ? 0.92 : 0.68;
      it.innerDisk.material.opacity = isAct ? 0.42 : isHov ? 0.36 : 0.18;

      it.sprite.position.y = 0.46 + Math.sin(elapsed * 2.2 + idx) * 0.035;
      it.sprite.material.opacity = isHov ? 1.0 : isAct ? 0.96 : 0.78;
    });
  }

  return {
    group,
    setActiveStation,
    setHoveredStation,
    setVisible,
    update,
  };
}
