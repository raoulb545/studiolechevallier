import * as THREE from 'three';

/**
 * Generates custom studio PMREM environment maps for the Studio Le Chevallier
 * 3D Comic & Designer Toy Shop so acrylic blister boxes, glossy comic covers,
 * glass display cases, and brushed brass/vermilion accents reflect crisply.
 */
export function createShopEnvironments(renderer) {
  function buildEnv(mode) {
    const envScene = new THREE.Scene();
    const isNeon = mode === 'neon';
    envScene.background = new THREE.Color(isNeon ? 0x070812 : 0x121015);

    const room = new THREE.Mesh(
      new THREE.BoxGeometry(28, 16, 28),
      new THREE.MeshBasicMaterial({
        color: isNeon ? 0x0c0e1c : 0x1c181d,
        side: THREE.BackSide,
      })
    );
    envScene.add(room);

    const panels = isNeon
      ? [
          { pos: [0, 7.2, 0], rot: [Math.PI / 2, 0, 0], size: [11, 8], color: 0x5ec2e6, intensity: 1.8 },
          { pos: [-11, 2.2, 0], rot: [0, Math.PI / 2, 0], size: [12, 4.5], color: 0xe05a2b, intensity: 2.6 },
          { pos: [11, 2.2, 0], rot: [0, -Math.PI / 2, 0], size: [12, 4.5], color: 0x5ec2e6, intensity: 2.5 },
          { pos: [0, 3.4, 11.5], rot: [0, Math.PI, 0], size: [10, 4], color: 0xffd5bd, intensity: 1.5 },
          { pos: [0, 2.8, -11.5], rot: [0, 0, 0], size: [14, 4.5], color: 0xff7b47, intensity: 2.0 },
          { pos: [0, -7, 0], rot: [-Math.PI / 2, 0, 0], size: [16, 16], color: 0x1a2438, intensity: 0.7 },
        ]
      : [
          { pos: [0, 7.2, 0], rot: [Math.PI / 2, 0, 0], size: [12, 9], color: 0xfff1dc, intensity: 2.4 },
          { pos: [-11, 2.5, 1], rot: [0, Math.PI / 2, 0], size: [11, 6], color: 0xffe4c4, intensity: 2.1 },
          { pos: [11, 2.5, -1], rot: [0, -Math.PI / 2, 0], size: [11, 6], color: 0xdff4ff, intensity: 2.0 },
          { pos: [0, 3.8, 11.5], rot: [0, Math.PI, 0], size: [11, 4.2], color: 0xfff6e9, intensity: 2.2 },
          { pos: [0, 3.0, -11.5], rot: [0, 0, 0], size: [14, 5], color: 0xffc694, intensity: 1.9 },
          { pos: [0, -7, 0], rot: [-Math.PI / 2, 0, 0], size: [16, 16], color: 0x4c3f34, intensity: 0.75 },
        ];

    for (const p of panels) {
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(p.color).multiplyScalar(p.intensity),
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(p.size[0], p.size[1]), mat);
      mesh.position.set(...p.pos);
      mesh.rotation.set(...p.rot);
      envScene.add(mesh);
    }

    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const rt = pmrem.fromScene(envScene, 0.032);
    pmrem.dispose();
    return rt.texture;
  }

  return {
    warm: buildEnv('warm'),
    neon: buildEnv('neon'),
  };
}
