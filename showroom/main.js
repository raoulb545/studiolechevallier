import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { CAMERA_STATIONS, buildUnifiedCatalog } from './data/catalog.js?v=5';
import { createShopEnvironments } from './three/studioEnv.js?v=5';
import { buildFloatingIslandWorld } from './three/floatingIsland.js?v=5';
import { buildStudioShop } from './three/shopBuilder.js?v=5';
import { buildCameraHotspots } from './three/hotspots.js?v=5';
import { createCentinelMascot } from './three/centinel3d.js?v=5';
import { createCameraRig } from './three/cameraRig.js?v=5';
import { createShowroomHUD } from './ui/hud.js?v=5';

const CENTINEL_QUIPS = [
  'Centinel: ¡Bienvenido al Showroom 3D de Studio Le Chevallier! 🤖',
  'Centinel: Cada proyecto aparece una sola vez en formato galería ✦',
  'Centinel: Haz clic en cualquier figura 3D animada, cuadro o gabinete arcade ⚡',
  'Centinel: Usa las teclas 1-5 o arrastra para orbitar toda la isla flotante ✨',
];

function initShowroom() {
  if (window.self !== window.top) {
    document.body.classList.add('embedded-mode');
  }
  const container = document.getElementById('canvas-container');
  const loaderEl = document.getElementById('showroom-loader');
  const catalog = buildUnifiedCatalog();
  const initialStation = CAMERA_STATIONS[0];

  // Scene & Starry Neon Night Horizon Fog (Direct Neon Mood)
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x070a18);
  scene.fog = new THREE.FogExp2(0x0a1228, 0.0048);

  const camera = new THREE.PerspectiveCamera(
    initialStation.fov,
    window.innerWidth / window.innerHeight,
    0.15,
    240
  );

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  // Direct Neon Cyberpunk Studio PMREM Environment
  const envs = createShopEnvironments(renderer);
  scene.environment = envs.neon;
  scene.environmentIntensity = 0.88;

  // Bloom Post-Processing tuned for vibrant Neon + crisp artwork readability
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.34,
    0.45,
    0.84
  );
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());

  // Build Floating Island World + 3D Comic & Designer Toy Shop + Hotspots + Centinel Mascot
  const islandWorld = buildFloatingIslandWorld(scene);
  const shopCtrl = buildStudioShop(scene, catalog);
  const hotspots = buildCameraHotspots(shopCtrl.shop, CAMERA_STATIONS);
  hotspots.setActiveStation(initialStation.id);
  const centinel = createCentinelMascot(shopCtrl.shop);
  const cameraRig = createCameraRig(camera, renderer.domElement, initialStation);

  let quipIdx = 0;

  function goToStation(stationId) {
    const st = CAMERA_STATIONS.find((s) => s.id === stationId);
    if (!st) return;
    hud.setActiveStation(st.id);
    hotspots.setActiveStation(st.id);
    cameraRig.flyTo(st, 1.05);
  }

  function selectCatalogItem(item, { flyToItem = true } = {}) {
    if (!item) return;
    shopCtrl.setTurntableItem(item);
    hud.openInspector(item);
    if (flyToItem) {
      const focus = shopCtrl.getFocusForItem(item.id);
      if (focus) {
        cameraRig.focusPoint(focus.target, focus.offset, 38, 0.92);
      } else if (item.stationId) {
        goToStation(item.stationId);
      }
    }
  }

  const hud = createShowroomHUD({
    catalog,
    stations: CAMERA_STATIONS,
    initialStation,
    onSelectStation: goToStation,
    onChangeItemMedia(item, mediaItem) {
      shopCtrl.setItemDisplayMedia(item, mediaItem);
    },
    onToggleAutoRotate(enabled) {
      cameraRig.setAutoRotate(enabled);
    },
    onToggleHotspots(visible) {
      hotspots.setVisible(visible);
    },
  });

  // Raycasting for Hover & Click across every Toy Box, Comic, Poster, Arcade, Monitor & Centinel
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let pointerDown = { x: 0, y: 0 };

  function pickInteractable(clientX, clientY) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(shopCtrl.shop.children, true);
    for (const h of hits) {
      if (h.object.userData && h.object.userData.interactType) {
        return h.object.userData;
      }
    }
    return null;
  }

  renderer.domElement.addEventListener('pointermove', (e) => {
    const hit = pickInteractable(e.clientX, e.clientY);
    if (hit) {
      container.classList.add('pointer-hover');
      hud.showTooltip(hit, e.clientX, e.clientY);
      hotspots.setHoveredStation(hit.interactType === 'hotspot' ? hit.stationId : null);
      shopCtrl.setHoveredItem(hit.interactType === 'item' ? hit.itemId : null);
    } else {
      container.classList.remove('pointer-hover');
      hud.showTooltip(null);
      hotspots.setHoveredStation(null);
      shopCtrl.setHoveredItem(null);
    }
  });

  renderer.domElement.addEventListener('pointerdown', (e) => {
    pointerDown = { x: e.clientX, y: e.clientY };
  });

  renderer.domElement.addEventListener('pointerup', (e) => {
    const dist = Math.hypot(e.clientX - pointerDown.x, e.clientY - pointerDown.y);
    if (dist > 6) return;

    const hit = pickInteractable(e.clientX, e.clientY);
    if (!hit) return;

    if (hit.interactType === 'hotspot' && hit.stationId) {
      goToStation(hit.stationId);
      return;
    }

    if (hit.interactType === 'centinel') {
      centinel.triggerWave();
      hud.showToast(CENTINEL_QUIPS[quipIdx % CENTINEL_QUIPS.length]);
      quipIdx++;
      const centinelProj = catalog.find((c) => c.id === 'centinel-ball-robot');
      if (centinelProj) shopCtrl.setTurntableItem(centinelProj);
      return;
    }

    if (hit.interactType === 'item' && hit.itemId) {
      const item = catalog.find((c) => c.id === hit.itemId);
      if (item) selectCatalogItem(item, { flyToItem: true });
    }
  });

  // Keyboard shortcuts (1-5 zones, Left/Right arrows switch slides live when inspector is open, Esc closes, R resets)
  window.addEventListener('keydown', (e) => {
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (e.key === 'Escape') {
      hud.closeInspector();
    } else if (hud.isInspectorOpen() && e.key === 'ArrowRight') {
      e.preventDefault();
      hud.stepSlide(1);
    } else if (hud.isInspectorOpen() && e.key === 'ArrowLeft') {
      e.preventDefault();
      hud.stepSlide(-1);
    } else if (e.key.toLowerCase() === 'r') {
      goToStation('overview');
    } else if (/^[1-5]$/.test(e.key)) {
      const idx = Number(e.key) - 1;
      if (CAMERA_STATIONS[idx]) goToStation(CAMERA_STATIONS[idx].id);
    }
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    composer.setSize(window.innerWidth, window.innerHeight);
  });

  // Initial render & smooth loader fade-out
  requestAnimationFrame(() => {
    composer.render();
    setTimeout(() => {
      if (loaderEl) loaderEl.classList.add('hidden');
      hud.showToast('✦ Bienvenido al Showroom 3D · Haz clic en cualquier figura, cómic o cuadro');
    }, 420);
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const delta = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.getElapsedTime();

    cameraRig.update(delta);
    islandWorld.update(elapsed);
    shopCtrl.update(elapsed, delta);
    hotspots.update(elapsed);
    centinel.update(elapsed, delta);
    composer.render();
  }
  animate();
}

try {
  initShowroom();
} catch (err) {
  console.error('Error iniciando Studio Le Chevallier Showroom 3D:', err);
  const loaderEl = document.getElementById('showroom-loader');
  if (loaderEl) {
    loaderEl.innerHTML = `<div class="loader-title">WebGL no disponible</div><div class="loader-sub">${err.message || err}</div>`;
  }
}
