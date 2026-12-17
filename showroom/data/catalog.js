/**
 * Curated Showroom 3D Catalog for Studio Le Chevallier
 * Spotlights all 19 published portfolio projects from studiolechevallier.com
 * paired with Raoul's signature Canva gallery series (Arte Tigre) & Storyboard behind-the-scenes.
 */

export const CAMERA_STATIONS = [
  {
    id: 'overview',
    shortLabel: 'Isla 3D',
    label: 'Vista General · Isla Flotante',
    labelEn: 'Overview · Floating Island',
    hint: 'Panorama de la tienda flotando sobre las nubes',
    hintEn: 'Full view of the shop floating above the clouds',
    position: [1.0, 9.2, 20.6],
    target: [0, 1.0, -0.2],
    fov: 39,
    isDiorama: true,
    accent: 'vermilion',
    hotspotPos: [0, 0, 3.85],
  },
  {
    id: 'toys-shelf',
    shortLabel: 'Figuras 3D',
    label: 'Estantería de Figuras & Rigging',
    labelEn: '3D Figures & Rigging Shelf',
    hint: '7 coleccionables en caja de tus rigs en Maya',
    hintEn: '7 boxed collectibles from your Maya rigs',
    position: [-1.15, 2.22, 0.12],
    target: [-5.8, 1.95, 0.0],
    fov: 50,
    accent: 'vermilion',
    hotspotPos: [-3.4, 0, 0.0],
  },
  {
    id: 'comics-rack',
    shortLabel: 'Galería 2D',
    label: 'Galería de Ilustración 2D & Canva',
    labelEn: '2D Illustration & Canva Gallery',
    hint: 'Cuadros de gran formato: Pita, Lencho, Museos, Jedi, Arte Tigre y Storyboard',
    hintEn: 'Large-format frames: Pita, Lencho, Museums, Jedi, Tiger Art & Storyboard',
    position: [0.0, 2.22, -0.78],
    target: [0.0, 1.98, -4.65],
    fov: 58,
    accent: 'vermilion',
    hotspotPos: [0.0, 0, -2.25],
  },
  {
    id: 'arcade-motion',
    shortLabel: 'Arcade & Web',
    label: 'Rincón Arcade, Motion & Web Lab',
    labelEn: 'Arcade, Motion & Web Corner',
    hint: "Venito's Taqueria, Video Mapping, Motion Logos y Sitios Web",
    hintEn: "Venito's Taqueria, Video Mapping, Motion Logos & Websites",
    position: [1.35, 2.15, 0.85],
    target: [5.85, 1.78, 0.55],
    fov: 52,
    accent: 'cyan',
    hotspotPos: [3.4, 0, 0.45],
  },
  {
    id: 'counter-hub',
    shortLabel: 'Vitrina Central',
    label: 'Mostrador de Marcas & Pedestal',
    labelEn: 'Brand Counter & Turntable',
    hint: 'Bruna, Louvet & Partners, American Inn, Save Democracy y pedestal',
    hintEn: 'Bruna, Louvet & Partners, American Inn, Save Democracy & pedestal',
    position: [0.25, 2.75, 4.15],
    target: [0.0, 1.12, 0.35],
    fov: 38,
    isInspect: true,
    accent: 'cyan',
    hotspotPos: [0.0, 0, 2.05],
  },
];

// Curated Canva gallery highlights only (zero school filler)
export const CANVA_ORIGINALS = [
  {
    id: 'canva-arte-tigre',
    title: 'Arte Tigre — Serie Pictórica',
    category: 'canva',
    origin: 'canva',
    zoneTag: 'CANVA GALLERY',
    shelfLabel: 'Trilogía Pictórica · Canva',
    sourceLabel: 'Canva · 3 Pinturas',
    image: 'assets/showroom/canva/arte-tigre.jpg',
    mediaGallery: [
      { type: 'image', src: 'assets/showroom/canva/arte-tigre.jpg', label: 'Retrato Esmeralda' },
      { type: 'image', src: 'assets/showroom/canva/arte-tigre-p2.jpg', label: 'Expresionismo Cobalto' },
      { type: 'image', src: 'assets/showroom/canva/arte-tigre-p3.jpg', label: 'Tigre Neón Violeta' },
    ],
    tools: ['Canva', 'Digital Painting', 'Color Direction'],
    es: {
      role: 'Arte Original de Canva · Colección Pictórica',
      excerpt: 'Trilogía pictórica de tigres explorando paletas contrastantes: retrato clásico esmeralda, pincelada expresionista roja/cobalto y versión neón violeta.',
      description: [
        'Selección pictórica personal rescatada de Canva y exhibida como cuadros de colección dentro del showroom.',
        'Alterna entre las 3 pinturas de la serie usando las pestañas debajo de la imagen.',
      ],
    },
    en: {
      role: 'Canva Original Artwork · Painterly Series',
      excerpt: 'Painterly tiger trilogy exploring bold palettes: emerald portrait, crimson-cobalt expressionism, and ultraviolet neon.',
      description: [
        'Curated painterly art series from Canva framed as boutique prints inside the showroom.',
        'Switch through all 3 paintings using the tabs above.',
      ],
    },
  },
  {
    id: 'canva-storyboard',
    title: 'Museum Robbery — Storyboard Original',
    category: 'canva',
    origin: 'canva',
    zoneTag: 'CANVA · PREPRODUCCIÓN',
    shelfLabel: 'Guion Gráfico · 2 Láminas',
    sourceLabel: 'Canva · Storyboard',
    image: 'assets/showroom/canva/storyboard-personaje.jpg',
    mediaGallery: [
      { type: 'image', src: 'assets/showroom/canva/storyboard-personaje.jpg', label: 'Acto I · Inicio' },
      { type: 'image', src: 'assets/showroom/canva/storyboard-p2.jpg', label: 'Acto II · Conexión' },
    ],
    tools: ['Storyboarding', 'Cinematography', 'Canva'],
    es: {
      role: 'Preproducción & Guion Gráfico (Canva)',
      excerpt: 'Storyboard original de «Museum Robbery Gone Wrong»: encuadres, ritmo de cámara y el enfrentamiento entre el tigre ladrón y el robot.',
      description: [
        'Láminas originales de preproducción creadas antes del modelado y animación 3D del cortometraje Museum Robbery.',
      ],
    },
    en: {
      role: 'Pre-production & Storyboarding (Canva)',
      excerpt: 'Original storyboard for “Museum Robbery Gone Wrong” mapping camera angles and pacing between the tiger and robot.',
      description: [
        'Hand-drawn pre-production storyboard plates created prior to the 3D short film.',
      ],
    },
  },
];

const CATEGORY_TO_TAG = {
  rig: 'RIGGING 3D',
  '2d': 'CÓMIC & 2D',
  other: 'ARCADE & MAPPING',
  motion: 'MOTION LOGO',
  web: 'WEB & APPS',
  marketing: 'BRAND & PACKAGING',
  canva: 'CANVA GALLERY',
};

const CATEGORY_TO_STATION = {
  rig: 'toys-shelf',
  '2d': 'comics-rack',
  canva: 'comics-rack',
  other: 'arcade-motion',
  motion: 'arcade-motion',
  web: 'arcade-motion',
  marketing: 'counter-hub',
};

export function buildUnifiedCatalog() {
  const webProjects = (typeof window !== 'undefined' && Array.isArray(window.STUDIO_PROJECTS))
    ? window.STUDIO_PROJECTS
    : [];

  const normalizedWeb = webProjects.map((p) => {
    const mediaGallery = Array.isArray(p.mediaGallery) && p.mediaGallery.length > 0
      ? p.mediaGallery
      : Array.isArray(p.gallery) && p.gallery.length > 0
        ? p.gallery.map((src, i) => ({ type: 'image', src, label: `Lámina ${i + 1}` }))
        : [{ type: 'image', src: p.image, label: 'Vista' }];

    return {
      ...p,
      origin: 'web',
      zoneTag: CATEGORY_TO_TAG[p.category] || 'PORTAFOLIO',
      stationId: CATEGORY_TO_STATION[p.category] || 'overview',
      shelfLabel: p.source || p.es?.role || '',
      sourceLabel: p.source || 'Portafolio Web',
      mediaGallery,
    };
  });

  const normalizedCanva = CANVA_ORIGINALS.map((c) => ({
    ...c,
    stationId: 'comics-rack',
  }));

  return [...normalizedWeb, ...normalizedCanva];
}
