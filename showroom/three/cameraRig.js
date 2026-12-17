import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export function createCameraRig(camera, domElement, initialStation) {
  const controls = new OrbitControls(camera, domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.068;
  controls.enablePan = true;
  controls.panSpeed = 0.65;
  controls.rotateSpeed = 0.68;
  controls.zoomSpeed = 0.9;
  controls.autoRotate = false;
  controls.autoRotateSpeed = 0.42;

  camera.fov = initialStation.fov || 34;
  camera.updateProjectionMatrix();
  camera.position.set(...initialStation.position);
  controls.target.set(...initialStation.target);

  function applyLimits(station) {
    if (station.isInspect) {
      controls.minDistance = 0.9;
      controls.maxDistance = 6.5;
      controls.minPolarAngle = Math.PI * 0.16;
      controls.maxPolarAngle = Math.PI * 0.54;
    } else if (station.isDiorama) {
      controls.minDistance = 6.0;
      controls.maxDistance = 38.0;
      controls.minPolarAngle = Math.PI * 0.12;
      controls.maxPolarAngle = Math.PI * 0.56;
    } else {
      controls.minDistance = 1.6;
      controls.maxDistance = 16.0;
      controls.minPolarAngle = Math.PI * 0.16;
      controls.maxPolarAngle = Math.PI * 0.53;
    }
  }

  applyLimits(initialStation);
  controls.update();

  let transition = null;
  const keys = new Set();

  controls.addEventListener('start', () => {
    transition = null;
  });

  window.addEventListener('keydown', (e) => {
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    const k = e.key.toLowerCase();
    const drawerOpen = Boolean(document.querySelector('.inspector-drawer.open'));
    if (drawerOpen && (k === 'arrowleft' || k === 'arrowright')) return;
    if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
      keys.add(k);
    }
  });

  window.addEventListener('keyup', (e) => {
    keys.delete(e.key.toLowerCase());
  });

  function flyTo(station, duration = 1.05) {
    applyLimits(station);
    transition = {
      startPos: camera.position.clone(),
      endPos: new THREE.Vector3(...station.position),
      startTarget: controls.target.clone(),
      endTarget: new THREE.Vector3(...station.target),
      startFov: camera.fov,
      endFov: station.fov || 40,
      elapsed: 0,
      duration,
    };
  }

  function focusPoint(targetVec, offsetVec, fov = 38, duration = 0.9) {
    controls.minDistance = 1.0;
    controls.maxDistance = 18.0;
    controls.minPolarAngle = Math.PI * 0.14;
    controls.maxPolarAngle = Math.PI * 0.54;

    const endTarget = targetVec.clone();
    const endPos = targetVec.clone().add(offsetVec);
    endPos.y = Math.max(1.05, endPos.y);

    transition = {
      startPos: camera.position.clone(),
      endPos,
      startTarget: controls.target.clone(),
      endTarget,
      startFov: camera.fov,
      endFov: fov,
      elapsed: 0,
      duration,
    };
  }

  function setAutoRotate(enabled) {
    controls.autoRotate = enabled;
  }

  const fwd = new THREE.Vector3();
  const right = new THREE.Vector3();
  const move = new THREE.Vector3();

  function update(delta) {
    if (transition) {
      transition.elapsed += delta;
      const t = Math.min(1, transition.elapsed / transition.duration);
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      camera.position.lerpVectors(transition.startPos, transition.endPos, ease);
      controls.target.lerpVectors(transition.startTarget, transition.endTarget, ease);
      camera.fov = THREE.MathUtils.lerp(transition.startFov, transition.endFov, ease);
      camera.updateProjectionMatrix();
      if (t >= 1) transition = null;
    } else if (keys.size > 0) {
      camera.getWorldDirection(fwd);
      fwd.y = 0;
      if (fwd.lengthSq() > 0.0001) fwd.normalize();
      right.crossVectors(fwd, THREE.Object3D.DEFAULT_UP).normalize();
      move.set(0, 0, 0);
      if (keys.has('w') || keys.has('arrowup')) move.add(fwd);
      if (keys.has('s') || keys.has('arrowdown')) move.sub(fwd);
      if (keys.has('d') || keys.has('arrowright')) move.add(right);
      if (keys.has('a') || keys.has('arrowleft')) move.sub(right);
      if (move.lengthSq() > 0) {
        move.normalize().multiplyScalar(delta * 4.5);
        camera.position.add(move);
        controls.target.add(move);
      }
    }

    // Clamp target comfortably inside shop area
    controls.target.x = THREE.MathUtils.clamp(controls.target.x, -6.5, 6.5);
    controls.target.z = THREE.MathUtils.clamp(controls.target.z, -5.8, 5.8);
    controls.target.y = THREE.MathUtils.clamp(controls.target.y, 0.35, 3.8);
    camera.position.y = Math.max(0.75, camera.position.y);

    controls.update();
  }

  return {
    controls,
    flyTo,
    focusPoint,
    setAutoRotate,
    update,
  };
}
