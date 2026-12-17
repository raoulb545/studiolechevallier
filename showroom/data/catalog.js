/**
 * Unified Showroom 3D Catalog for Studio Le Chevallier
 * Combines all live projects from window.STUDIO_PROJECTS (projects-data.js)
 * with curated Canva Originals exported directly from Raoul's Canva library.
 */

export const CAMERA_STATIONS = [
  {
    id: 'overview',
    shortLabel: 'Maqueta',
    label: 'Vista General · Tienda 3D',
    labelEn: 'Overview · 3D Shop',
    hint: 'Panorama isométrico completo del Showroom',
    hintEn: 'Full isometric view of the Showroom',
    position: [0.4, 7.6, 13.4],
    target: [0, 1.35, -0.4],
    fov: 35,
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
    shortLabel: 'Cómics & Canva',
    label: 'Librero de Cómics & Galería Canva',
    labelEn: 'Comics Rack & Canva Gallery',
    hint: 'Ilustraciones 2D, cuentos, storyboards y pinturas de Canva',
    hintEn: '2D illustrations, storybooks, storyboards & Canva art',
    position: [0.0, 2.18, -0.78],
    target: [0.0, 1.85, -4.45],
    fov: 50,
    accent: 'vermilion',
    hotspotPos: [0.0, 0, -2.25],
  },
  {
    id: 'arcade-motion',
    shortLabel: 'Arcade & Web',
    label: 'Rincón Arcade, Motion & Web Lab',
    labelEn: 'Arcade, Motion & Web Corner',
    hint: "Gabinete Venito's Taqueria, Video Mapping, TV Wall y Web",
    hintEn: "Venito's Taqueria cabinet, Video Mapping, TV Wall & Web",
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
    hint: 'Empaques Bruna, campañas Louvet, Save Democracy y pedestal vivo',
    hintEn: 'Bruna packaging, Louvet campaigns, Save Democracy & turntable',
    position: [0.25, 2.75, 4.15],
    target: [0.0, 1.12, 0.35],
    fov: 38,
    isInspect: true,
    accent: 'cyan',
    hotspotPos: [0.0, 0, 2.05],
  },
];

export const CANVA_ORIGINALS = [
  {
    id: 'canva-arte-tigre',
    title: 'Arte Tigre — Serie Pictórica',
    category: 'canva',
    origin: 'canva',
    zoneTag: 'CANVA ORIGINAL',
    shelfLabel: 'Pintura Digital · 3 Obras en Canva',
    sourceLabel: 'Canva · 3 Láminas',
    image: 'assets/showroom/canva/arte-tigre.jpg',
    mediaGallery: [
      { type: 'image', src: 'assets/showroom/canva/arte-tigre.jpg', label: 'Retrato Esmeralda' },
      { type: 'image', src: 'assets/showroom/canva/arte-tigre-p2.jpg', label: 'Expresionismo Cobalto' },
      { type: 'image', src: 'assets/showroom/canva/arte-tigre-p3.jpg', label: 'Tigre Neón Violeta' },
    ],
    tools: ['Canva', 'Digital Painting', 'Color Exploration'],
    es: {
      role: 'Arte Original de Canva · Colección Pictórica',
      excerpt: 'Trilogía pictórica de tigres explorando paletas contrastantes: retrato clásico esmeralda, pincelada expresionista roja/cobalto y versión neón psicodélica.',
      description: [
        'Colección personal de ilustraciones pictóricas rescatada directamente de tu archivo de Canva y exhibida como cuadro de galería y edición de cómic en el showroom.',
        'Recorre las 3 piezas de la serie usando los botones debajo de la imagen.',
      ],
    },
    en: {
      role: 'Canva Original Artwork · Painterly Series',
      excerpt: 'Painterly tiger trilogy exploring bold palettes: emerald portrait, crimson-cobalt expressionism, and ultraviolet neon.',
      description: [
        'Personal painterly art series curated directly from your Canva archive and framed inside the 3D gallery.',
        'Switch through all 3 plates using the gallery controls above.',
      ],
    },
  },
  {
    id: 'canva-arte-tigre-2',
    title: 'Arte Tigre Vol. II — Edición Cobalto',
    category: 'canva',
    origin: 'canva',
    zoneTag: 'CANVA ORIGINAL',
    shelfLabel: 'Edición Cómic · Arte en Canva',
    sourceLabel: 'Canva · Serie Tigre',
    image: 'assets/showroom/canva/arte-tigre-p2.jpg',
    mediaGallery: [
      { type: 'image', src: 'assets/showroom/canva/arte-tigre-p2.jpg', label: 'Edición Cobalto' },
      { type: 'image', src: 'assets/showroom/canva/arte-tigre-p3.jpg', label: 'Edición Violeta' },
      { type: 'image', src: 'assets/showroom/canva/arte-tigre.jpg', label: 'Retrato Esmeralda' },
    ],
    tools: ['Canva', 'Illustration', 'Pop Art'],
    es: {
      role: 'Ilustración de Portada · Canva Original',
      excerpt: 'Estudio expresivo de alto contraste en bermellón, magenta y azul cobalto exhibido como cómic de colección.',
      description: [
        'Segunda lámina de la serie Arte Tigre en Canva, destacada en el librero principal de cómics y en el muro derecho de galería.',
      ],
    },
    en: {
      role: 'Cover Illustration · Canva Original',
      excerpt: 'High-contrast vermilion, magenta, and cobalt expressive tiger study displayed as a collector comic edition.',
      description: [
        'Second plate from the Arte Tigre Canva series, featured on the main comic rack and right gallery wall.',
      ],
    },
  },
  {
    id: 'canva-ilustraciones-finales',
    title: 'Ilustraciones Finales — Panda & Fogata',
    category: 'canva',
    origin: 'canva',
    zoneTag: 'CANVA ORIGINAL',
    shelfLabel: 'Sketch · Flat · Render (Canva)',
    sourceLabel: 'Canva · Proceso Ilustración',
    image: 'assets/showroom/canva/ilustraciones-finales.jpg',
    mediaGallery: [
      { type: 'image', src: 'assets/showroom/canva/ilustraciones-finales.jpg', label: 'Sketch → Flat → Render' },
      { type: 'image', src: 'assets/showroom/canva/boceto-p2.jpg', label: 'Bocetos Panda' },
    ],
    tools: ['Canva', '2D Illustration', 'Character Art'],
    es: {
      role: 'Ilustración 2D & Proceso de Color (Canva)',
      excerpt: 'Lámina de proceso completo (Sketch, Flat y Render nocturno iluminado por fogata) protagonizada por personajes panda originales.',
      description: [
        'Muestra el flujo completo desde el trazo lineal hasta el color plano y la iluminación atmosférica nocturna de la fogata.',
        'Incluye también la lámina de bocetos exploratorios a lápiz y tinta.',
      ],
    },
    en: {
      role: '2D Illustration & Coloring Process (Canva)',
      excerpt: 'Complete Sketch → Flat → Final Render breakdown of original panda characters gathered around a nighttime campfire.',
      description: [
        'Demonstrates the full illustration pipeline from clean lineart to flat color and warm nocturnal campfire lighting.',
      ],
    },
  },
  {
    id: 'canva-boceto',
    title: 'Bocetos de Exploración — Cuaderno Panda',
    category: 'canva',
    origin: 'canva',
    zoneTag: 'CANVA ORIGINAL',
    shelfLabel: 'Sketchbook a Lápiz & Tinta',
    sourceLabel: 'Canva · Sketchbook',
    image: 'assets/showroom/canva/boceto-p2.jpg',
    mediaGallery: [
      { type: 'image', src: 'assets/showroom/canva/boceto-p2.jpg', label: 'Bocetos de Exploración' },
      { type: 'image', src: 'assets/showroom/canva/ilustraciones-finales.jpg', label: 'Ilustración Final' },
    ],
    tools: ['Sketching', 'Character Design', 'Canva'],
    es: {
      role: 'Diseño de Personaje & Cuaderno de Bocetos',
      excerpt: 'Exploración a lápiz y tinta de poses, proporciones y vestuario para personajes panda (con lentes, hoodie y gorro).',
      description: [
        'Estudio de diseño de personajes recopilado en Canva que revela el proceso artesanal en papel antes de pasar al arte digital final.',
      ],
    },
    en: {
      role: 'Character Design & Sketchbook',
      excerpt: 'Pencil and ink character exploration sheet testing proportions, poses, and outfits for original panda characters.',
      description: [
        'Traditional sketchbook explorations archived in Canva showing early visual development before digital rendering.',
      ],
    },
  },
  {
    id: 'canva-storyboard',
    title: 'Storyboard — El Robo del Museo',
    category: 'canva',
    origin: 'canva',
    zoneTag: 'CANVA ORIGINAL',
    shelfLabel: 'Guion Gráfico Original · 2 Láminas',
    sourceLabel: 'Canva · Storyboard',
    image: 'assets/showroom/canva/storyboard-personaje.jpg',
    mediaGallery: [
      { type: 'image', src: 'assets/showroom/canva/storyboard-personaje.jpg', label: 'Acto I · Inicio' },
      { type: 'image', src: 'assets/showroom/canva/storyboard-p2.jpg', label: 'Acto II · Conexión' },
    ],
    tools: ['Storyboarding', 'Cinematography', 'Canva'],
    es: {
      role: 'Guion Gráfico & Dirección de Cámara (Canva)',
      excerpt: 'Storyboard original de «Museum Robbery Gone Wrong»: encuadres, movimientos de cámara y encuentro entre el tigre ladrón y el robot centinela.',
      description: [
        'Láminas originales de preproducción donde se planearon los planos (Long-shot, Knees-shot, Tilt-tracking y High-angle) del cortometraje 3D.',
      ],
    },
    en: {
      role: 'Storyboarding & Camera Direction (Canva)',
      excerpt: 'Original pre-production storyboard for “Museum Robbery Gone Wrong” detailing shots and staging between the tiger and robot.',
      description: [
        'Hand-drawn storyboard plates laying out camera angles and beat timing prior to 3D modeling and animation.',
      ],
    },
  },
  {
    id: 'canva-boom-anime',
    title: 'El Boom de la Animación Japonesa',
    category: 'canva',
    origin: 'canva',
    zoneTag: 'CANVA ORIGINAL',
    shelfLabel: 'Póster Infográfico Anime (Canva)',
    sourceLabel: 'Canva · Póster Vertical',
    image: 'assets/showroom/canva/boom-animacion-japonesa.jpg',
    mediaGallery: [
      { type: 'image', src: 'assets/showroom/canva/boom-animacion-japonesa.jpg', label: 'Póster Completo' },
    ],
    tools: ['Canva', 'Infographic Design', 'Anime Art'],
    es: {
      role: 'Diseño Editorial & Póster Ilustrado (Canva)',
      excerpt: 'Póster infográfico vertical sobre la historia del anime (Osamu Tezuka, géneros, Studio Ghibli, Kyoto Animation y fandom global).',
      description: [
        'Exhibido en formato póster vertical de tienda de cómics en el ala izquierda del showroom.',
      ],
    },
    en: {
      role: 'Editorial & Illustrated Poster (Canva)',
      excerpt: 'Vertical infographic poster exploring the origins, genres, and iconic studios behind Japanese animation.',
      description: [
        'Displayed as a tall comic-shop wall poster on the left gallery wing.',
      ],
    },
  },
  {
    id: 'canva-creative-pattern',
    title: 'Creative Portraits — Patrón Geométrico',
    category: 'canva',
    origin: 'canva',
    zoneTag: 'CANVA ORIGINAL',
    shelfLabel: 'Arte Gráfico Monocromo (Canva)',
    sourceLabel: 'Canva · Arte Gráfico',
    image: 'assets/showroom/canva/creative-portraits-pattern.jpg',
    mediaGallery: [
      { type: 'image', src: 'assets/showroom/canva/creative-portraits-pattern.jpg', label: 'Patrón Monocromo' },
    ],
    tools: ['Canva', 'Graphic Pattern', 'Minimalist Art'],
    es: {
      role: 'Exploración Gráfica & Patrones (Canva)',
      excerpt: 'Composición modular en alto contraste blanco sobre negro creada a partir de ritmos visuales y repetición geométrica.',
      description: [
        'Pieza gráfica monocroma enmarcada en el muro trasero de la galería del showroom.',
      ],
    },
    en: {
      role: 'Graphic Pattern Exploration (Canva)',
      excerpt: 'High-contrast monochrome modular composition exploring visual rhythm and geometric repetition.',
      description: [
        'Framed monochrome graphic art piece showcased on the back gallery wall.',
      ],
    },
  },
  {
    id: 'canva-retrato-linea',
    title: 'Retrato Creativo — Puntillismo & Tinta',
    category: 'canva',
    origin: 'canva',
    zoneTag: 'CANVA ORIGINAL',
    shelfLabel: 'Ilustración Puntillista (Canva)',
    sourceLabel: 'Canva · Dibujo',
    image: 'assets/showroom/canva/creative-portraits-point-line-p3.jpg',
    mediaGallery: [
      { type: 'image', src: 'assets/showroom/canva/creative-portraits-point-line-p3.jpg', label: 'Retrato Puntillismo' },
    ],
    tools: ['Pointillism', 'Ink Illustration', 'Canva'],
    es: {
      role: 'Ilustración de Retrato en Punto y Línea (Canva)',
      excerpt: 'Autorretrato expresivo construido mediante técnicas de puntillismo y línea fina de alto contraste.',
      description: [
        'Estudio de expresividad facial en tinta y puntillismo exhibido en el librero de cómics del showroom.',
      ],
    },
    en: {
      role: 'Point & Line Portrait Illustration (Canva)',
      excerpt: 'Expressive portrait study crafted with high-contrast stippling and fine ink linework.',
      description: [
        'Facial expression study rendered in pointillism ink and showcased on the showroom comic rack.',
      ],
    },
  },
  {
    id: 'canva-libro-perro',
    title: 'Lencho — Portada Edición Canva',
    category: 'canva',
    origin: 'canva',
    zoneTag: 'CANVA ORIGINAL',
    shelfLabel: 'Portada Original del Cuento',
    sourceLabel: 'Canva · Libro Ilustrado',
    image: 'assets/showroom/canva/libro-perro.jpg',
    mediaGallery: [
      { type: 'image', src: 'assets/showroom/canva/libro-perro.jpg', label: 'Portada Canva' },
      { type: 'image', src: 'assets/artstation/lencho-1.webp', label: 'Lámina 1' },
      { type: 'image', src: 'assets/artstation/lencho-2.webp', label: 'Lámina 2' },
    ],
    tools: ['Canva', 'Book Cover', '2D Illustration'],
    es: {
      role: 'Diseño Editorial & Portada de Cuento (Canva)',
      excerpt: 'Portada ilustrada original del libro «Lencho» creada en Canva para el proyecto de narrativa infantil y rescate animal.',
      description: [
        'Edición especial de portada exhibida junto a las láminas finales de Lencho’s Rescue en el estante principal de cómics.',
      ],
    },
    en: {
      role: 'Editorial & Book Cover Design (Canva)',
      excerpt: 'Original illustrated cover edition for the “Lencho” storybook designed in Canva.',
      description: [
        'Special cover edition showcased right beside the final plates of Lencho’s Rescue on the comic rack.',
      ],
    },
  },
  {
    id: 'canva-logo-reciente',
    title: 'Sello Save Democracy — Edición Neón',
    category: 'canva',
    origin: 'canva',
    zoneTag: 'CANVA ORIGINAL',
    shelfLabel: 'Emblema Cívico en Canva',
    sourceLabel: 'Canva · Identidad',
    image: 'assets/showroom/canva/logo-p1.jpg',
    mediaGallery: [
      { type: 'image', src: 'assets/showroom/canva/logo-p1.jpg', label: 'Sello Neón' },
      { type: 'image', src: 'assets/web/sd-brand-1.jpg', label: 'Aplicación Oficial' },
    ],
    tools: ['Canva', 'Logo Design', 'Brand Identity'],
    es: {
      role: 'Diseño de Emblema & Identidad (Canva)',
      excerpt: 'Versión luminosa en cian del emblema circular de manos entrelazadas creado en Canva para Save Democracy.',
      description: [
        'Arte vectorial y sello luminoso desarrollado en Canva como pieza insignia de la identidad visual de Save Democracy AL.',
      ],
    },
    en: {
      role: 'Emblem & Identity Design (Canva)',
      excerpt: 'Glowing cyan edition of the interlocked-hands circular seal crafted in Canva for Save Democracy.',
      description: [
        'Signature emblem crafted in Canva as the visual centerpiece for Save Democracy AL.',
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
  canva: 'CANVA ORIGINAL',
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
    let mediaGallery = Array.isArray(p.mediaGallery) && p.mediaGallery.length > 0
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
