// Studio Le Chevallier — Interactive Portfolio Logic
// Preview Carousel + 5 Categorized Disciplines + Native Video/Image Modal + ES/EN + Quote Form

(function () {
  const I18N = {
    es: {
      navWork: "Portafolio",
      navShowroom: "✦ Showroom 3D",
      navServices: "Servicios",
      navAbout: "CV & Perfil",
      navArticles: "Artículos",
      navCv: "CV & Perfil",
      navCta: "Contactar",

      heroEyebrow: "RAOUL LE CHEVALLIER · MÉXICO · DISPONIBLE REMOTO",
      heroTitle: "Rigging 3D, Animación & Dirección Visual.",
      heroDesc: "Artista digital y rigger técnico creando personajes vivos, motion logos, sitios web y marcas.",
      heroBtnShowroom: "✦ Showroom 3D",
      heroBtnWork: "Ver portafolio →",
      heroBtnReel: "Ver Showreel",
      heroBtnContact: "Contactar",
      showroomEyebrow: "EXPERIENCIA VIRTUAL 3D · EN VIVO",
      showroomTitle: "Showroom 3D · Tienda de Figuras & Cómics",
      showroomSubtitle: "Recorre mis proyectos publicados y arte original de Canva exhibidos como figuras de colección, cómics, pósters y gabinete arcade.",
      showroomFullscreenBtn: "Abrir en pantalla completa ↗",
      trustLabel: "COLABORACIONES & FORMACIÓN",
      modalZoom: "Ampliar",
      modalOpenTab: "Abrir en pestaña ↗",
      showreelInspect: "Ver ficha →",
      btnCv: "CV interactivo ↓",
      btnCvFull: "PDF ↓",
      cvUnfoldBtn: "Desplegar CV interactivo",
      cvFoldBtn: "Plegar CV",
      btnCvPreview: "Vista previa CV",
      btnCvShort: "Descargar CV (PDF) ↓",
      metricProjectsLabel: "Proyectos reales (3D, Web & Marca)",
      metricDisciplinesLabel: "Categorías especializadas",
      metricAvailLabel: "Freelance, contrato y empleo",
      heroKicker: "RIGGING 3D · EN VIVO",
      heroCaptionBtn: "Ver ficha",

      workEyebrow: "PORTAFOLIO",
      workTitle: "Obras destacadas",
      workAllBtn: "Ver portafolio completo (26) →",
      workExploreAll: "Explorar las 26 obras en Portafolio →",
      workSubtitle: "",
      allProjectsLabel: "Todos",
      expandAllProjects: "Explorar los {n} proyectos ↓",
      collapseProjects: "Mostrar destacados ↑",
      carouselLabel: "VISTA PREVIA DESTACADA · SELECCIÓN DE LAS 6 DISCIPLINAS",
      catEyebrow: "EXPLORAR POR TIPO DE PROYECTO",
      catTitle: "Elige una categoría para abrir sus proyectos",
      catPromptText: "Haz clic en cualquiera de las 6 categorías arriba para desplegar únicamente los proyectos de esa disciplina.",
      catPromptBtn: "Abrir Rigging 3D",
      catExploreCta: "Ver proyectos →",
      catOpenCta: "Abierta ✓",
      drawerClose: "Ocultar proyectos ✕",
      searchPlaceholder: "Buscar proyecto o software (Maya, Canva, Bruna...)",
      searchResultsTitle: "Resultados de búsqueda",
      viewDetails: "Ver ficha →",
      emptyState: "No encontré proyectos con esa búsqueda. Prueba con otra palabra clave.",
      canvaSlotHint: "Espacio listo para tus archivos reales exportados de Canva.",

      servicesEyebrow: "SERVICIOS",
      servicesTitle: "Qué produzco",
      servicesSubtitle: "Haz clic en cada disciplina para desplegar alcances y entregables.",
      s1Title: "Rigging 3D para Producción",
      s1Desc: "Personajes, criaturas y rigs mecánicos listos para animar en Maya.",
      s1List: [
        "Rigs bípedos, cuadrúpedos y mecánicos en Maya",
        "Controles limpios IK/FK y rigging facial expresivo",
        "Skinning optimizado y pruebas de deformación"
      ],
      s1Meta: "Entrega según complejidad",
      s2Title: "Animación 2D, Motion & Mapping",
      s2Desc: "Logos animados, narrativa 2D, edición y proyección arquitectónica.",
      s2List: [
        "Animación 2D tradicional/digital en Toon Boom",
        "Logos animados, motion graphics y edición en After Effects",
        "Visuales para video mapping y storytelling de marca"
      ],
      s2Meta: "Proyectos a medida",
      s3Title: "Diseño Web, Apps & Branding",
      s3Desc: "Sitios web interactivos, identidad visual y campañas de marca.",
      s3List: [
        "Sitios web a medida, portales interactivos y e-commerce",
        "Identidad visual, manuales de marca y mockups de empaque",
        "Campañas de redes sociales, anuncios y creatividad en Canva / Photoshop"
      ],
      s3Meta: "Proyectos o colaboraciones",
      serviceCta: "Contactar →",

      aboutEyebrow: "PERFIL & CURRÍCULUM INTERACTIVO",
      aboutTitle: "Arte técnico con visión comercial",
      aboutLead: "Lic. en Arte Digital (Tec de Monterrey) · Especialidad en Rigging (Coco School) · INSIDE LVMH · México",
      aboutP1: "Desde sistemas de rigging mecánico, facial y orgánico en Maya y Blender hasta animación 2D, videojuegos, diseño web (Save Democracy AL) y campañas de marca en agencia (Louvet & Partners), combino rigor técnico con sensibilidad creativa.",
      aboutP2: "Además colaboro desde hace más de 10 años como columnista en la revista La Llave de Pandora («Crónicas de un Universitario»). Disponible para proyectos freelance internacionales, estudios de animación/videojuegos y agencias.",
      exp1Role: "Auxiliar de Diseño Gráfico & Motion",
      exp1Place: "Louvet & Partners · Monterrey (Remoto)",
      exp1Tag: "Jun – Sept 2026",
      exp2Role: "Encargado de Diseño y Página Web",
      exp2Place: "Save Democracy AL · México",
      exp2Tag: "2023 – Actualidad",
      exp3Role: "Rigging & Technical Artist Independiente",
      exp3Place: "Studio Le Chevallier · México",
      exp3Tag: "3D / 2D / Freelance",
      exp4Role: "Columnista — «Crónicas de un Universitario»",
      exp4Place: "Revista La Llave de Pandora",
      exp4Link: "Leer columna ↗",
      exp4Tag: "2014 – Actualidad",
      exp5Role: "Lic. en Arte Digital + Especialidad en Rigging",
      exp5Place: "Tecnológico de Monterrey (2022–2026) · Coco School (2025)",
      exp5Tag: "Formación",
      stackTitle1: "Software & Pipeline",
      stackTitle2: "Especialidades",
      stackTitleCerts: "Certificaciones Verificadas",
      cert1Meta: "LVMH · Creation & Branding, Retail & Client Experience · Nov 2026",
      cert2Title: "Fundamentos Personales para el Liderazgo",
      cert2Meta: "Tecnológico de Monterrey · Jun 2026",
      certVerify: "Ver ↗",
      stackTitleLangs: "Idiomas",
      languages: ["Español · Nativo", "Inglés · C1 Avanzado"],
      stackTitle3: "Modalidades de trabajo",
      modalities: ["Freelance por proyecto", "Contrato por producción", "Tiempo completo (Remoto / Híbrido)"],

      articlesEyebrow: "COLUMNA EDITORIAL · REVISTA LA LLAVE DE PANDORA",
      articlesTitle: "Crónicas de un Universitario",
      articlesAllPageBtn: "Ver las 33 columnas →",
      articlesLatestKicker: "ÚLTIMA COLUMNA PUBLICADA",
      articlesMiniLabel: "COLUMNAS RECIENTES · VISTA PREVIA",
      articlesMoreBtn: "Mostrar más — Ir a todas las columnas (33) →",
      articlesColBtn: "Revista La Llave de Pandora ↗",
      articlesReadCta: "Leer aquí →",
      readerShare: "Compartir",
      shareEmail: "Correo electrónico",
      shareInstagramCopied: "¡Enlace copiado! Abriendo Instagram...",
      readerCopy: "Copiar enlace",
      readerCopied: "¡Enlace copiado!",
      readerExternal: "Ver en La Llave de Pandora ↗",
      readTimeUnit: "min de lectura",
      visitSingular: "visita",
      visitPlural: "visitas",
      readSingular: "lectura",
      readPlural: "lecturas",
      reactionPrompt: "¿Te gustó esta lectura?",
      likeBtn: "Me gustó",
      likedBtn: "¡Te gustó!",
      recommendedTitle: "También te puede interesar",

      contactEyebrow: "CONTACTO DIRECTO",
      contactTitle: "¿Trabajamos juntos?",
      contactDesc: "Cuéntame tu proyecto o vacante y te respondo directo a tu correo.",
      contactEmailLabel: "Correo directo",
      contactLocationLabel: "Ubicación",
      contactLocationVal: "México · Proyectos internacionales",
      contactProfilesLabel: "Perfiles & CV",

      formName: "Tu nombre",
      formEmail: "Tu correo electrónico",
      formService: "Motivo de contacto",
      formServiceOpts: [
        "Rigging 3D (Personaje / Criatura / Mecánico)",
        "Animación 2D / Motion Logos / Video Mapping",
        "Diseño Web, Apps & Identidad de Marca",
        "Diseño Visual, Branding & Marketing Digital",
        "Oferta de empleo / Colaboración con estudio",
        "Consulta general"
      ],
      formMessage: "Mensaje",
      formPlaceholder: "Hola Raoul, me gustaría platicar contigo sobre un proyecto, vacante o colaboración...",
      formSubmit: "Enviar mensaje a raoul@studiolechevallier.com",
      formSending: "Enviando mensaje...",
      formSentOk: "¡Mensaje enviado con éxito a raoul@studiolechevallier.com! Gracias por escribir, te responderé pronto.",
      formSuccess: "¡Mensaje listo! Puedes enviarlo directo desde tu cliente de correo:",
      formMailtoBtn: "Abrir en mi cliente de correo →",

      cvModalTitle: "Currículum · Raoul Bernard Le Chevallier Jiménez",
      cvDownloadBtn: "Descargar PDF ↓",
      cvOpenTab: "Abrir PDF ↗",
      cvFooterHint: "Vista previa directa en PDF. Si tu navegador no muestra el visor integrado, descárgalo con un clic.",
      cvDirectLink: "Descargar PDF ↓",

      modalArtstation: "Ver proyecto en ArtStation ↗",
      modalLiveSite: "Visitar sitio en vivo ↗",
      modalContactSimilar: "Contactar sobre este proyecto",
      footerCopy: "© 2026 Studio Le Chevallier · Raoul Bernard Le Chevallier Jiménez"
    },
    en: {
      navWork: "Portfolio",
      navShowroom: "✦ 3D Showroom",
      navServices: "Services",
      navAbout: "Profile",
      navArticles: "Writing",
      navCv: "Resume",
      navCta: "Contact",

      heroEyebrow: "RAOUL LE CHEVALLIER · MEXICO · AVAILABLE WORLDWIDE",
      heroBtnShowroom: "✦ 3D Showroom",
      showroomEyebrow: "LIVE INTERACTIVE 3D SPACE",
      showroomTitle: "3D Showroom · Designer Toy & Comic Shop",
      showroomSubtitle: "Explore my published portfolio and original Canva artworks showcased as boxed collectible figures, indie comics, posters, and a retro arcade cabinet.",
      showroomFullscreenBtn: "Open full screen ↗",
      heroTitle: "3D Rigging, Animation & Visual Direction built to move audiences.",
      heroDesc: "I'm Raoul Bernard Le Chevallier Jiménez—a Digital Artist, Rigger, and Visual Designer combining technical Maya rigging and 2D/3D animation with real-world digital marketing experience for studios, games, and brands.",
      heroBtnWork: "Explore portfolio",
      heroBtnReel: "Watch Showreel",
      heroBtnContact: "Contact",
      trustLabel: "COLLABORATIONS & CREDENTIALS",
      modalZoom: "Expand",
      showreelInspect: "Inspect project →",
      btnCv: "Download Resume (PDF) ↓",
      btnCvFull: "Download Resume (PDF) ↓",
      btnCvPreview: "Preview Resume",
      btnCvShort: "Download Resume (PDF) ↓",
      metricProjectsLabel: "Real works (3D, Web & Brand)",
      metricDisciplinesLabel: "Specialized categories",
      metricAvailLabel: "Freelance, contract & full-time",
      heroKicker: "3D RIGGING · LIVE",
      heroCaptionBtn: "Inspect",

      workEyebrow: "SELECTED PORTFOLIO",
      workTitle: "Preview Reel & Categorized Disciplines",
      workSubtitle: "Browse a quick visual preview in the carousel or open any discipline below to inspect its dedicated projects, live websites, galleries, and looping animations.",
      carouselLabel: "FEATURED PREVIEW · HIGHLIGHTS ACROSS ALL 6 DISCIPLINES",
      catEyebrow: "EXPLORE BY PROJECT TYPE",
      catTitle: "Choose a category to open its projects",
      catPromptText: "Click any of the 6 categories above to reveal only the works from that discipline.",
      catPromptBtn: "Open 3D Rigging",
      catExploreCta: "Open category →",
      catOpenCta: "Opened ✓",
      drawerClose: "Collapse projects ✕",
      searchPlaceholder: "Search project or software (Maya, Canva, Bruna...)",
      searchResultsTitle: "Search results",
      viewDetails: "View details →",
      emptyState: "No projects match that search query. Try another keyword.",
      canvaSlotHint: "Dedicated slot ready for your exported Canva assets.",

      servicesEyebrow: "SERVICES & HIRE",
      servicesTitle: "How we can collaborate and grow your brand or production",
      servicesSubtitle: "Available for freelance commissions, brand campaigns, and studio contracts across animation, games, and digital media.",
      s1Title: "Production 3D Rigging",
      s1Desc: "Animator-friendly character, creature, and mechanical rigs engineered for film, shorts, and game pipelines.",
      s1List: [
        "Biped, creature, and mechanical rigs in Autodesk Maya",
        "Clean IK/FK switches and expressive facial controls",
        "Optimized skinning and deformation stress-testing"
      ],
      s1Meta: "Scoped per asset",
      s2Title: "2D Animation, Motion & Mapping",
      s2Desc: "Expressive visual storytelling for cultural projects, games, animated logos, and architectural projection mapping.",
      s2List: [
        "Hand-crafted 2D animation in Toon Boom Studio",
        "Animated logos, motion graphics & editing in After Effects",
        "Projection mapping visuals and branded motion pieces"
      ],
      s2Meta: "Custom production timelines",
      s3Title: "Web Design, Branding & Digital Marketing",
      s3Desc: "Custom websites and interactive web apps (Save Democracy, Mezcal Xquiá) paired with agency-tested brand identity & campaigns (Louvet & Partners).",
      s3List: [
        "Custom websites, interactive civic/web apps & e-commerce",
        "Visual identity manuals, brand systems & packaging mockups",
        "Social media campaigns, ad sets & editorial graphics in Canva / Photoshop"
      ],
      s3Meta: "Projects & collaborations",
      serviceCta: "Contact",

      aboutEyebrow: "ARTIST PROFILE",
      aboutTitle: "Technical craft meets commercial clarity",
      aboutLead: "Bachelor's Degree in Digital Arts from Tecnológico de Monterrey, Rigging Specialization (Coco School), and INSIDE LVMH Certificate holder.",
      aboutP1: "From mechanical, facial, and creature rigs in Maya and Blender to 2D animation, indie games, web design (Save Democracy AL), and agency brand campaigns (Louvet & Partners), I build creative work engineered for real production pipelines.",
      aboutP2: "Also a long-standing columnist for La Llave de Pandora magazine (“Crónicas de un Universitario”). Open to international freelance projects, studio roles in animation/games, and agency collaborations.",
      exp1Role: "Graphic Design & Motion Assistant",
      exp1Place: "Louvet & Partners · Monterrey (Remote)",
      exp1Tag: "Jun – Sep 2026",
      exp2Role: "Web & Visual Design Lead",
      exp2Place: "Save Democracy AL · Mexico",
      exp2Tag: "2023 – Present",
      exp3Role: "Independent Rigging & Technical Artist",
      exp3Place: "Studio Le Chevallier · Mexico",
      exp3Tag: "3D / 2D / Freelance",
      exp4Role: "Columnist — “Crónicas de un Universitario”",
      exp4Place: "La Llave de Pandora Magazine",
      exp4Link: "Read column ↗",
      exp4Tag: "2014 – Present",
      exp5Role: "B.A. in Digital Arts + Rigging Specialization",
      exp5Place: "Tecnológico de Monterrey (2022–2026) · Coco School (2025)",
      exp5Tag: "Education",
      stackTitle1: "Software & Pipeline",
      stackTitle2: "Core Skills",
      stackTitleCerts: "Verified Certifications",
      cert1Meta: "LVMH · Creation & Branding, Retail & Client Experience · Nov 2026",
      cert2Title: "Personal Foundations for Leadership",
      cert2Meta: "Tecnológico de Monterrey · Jun 2026",
      certVerify: "Verify ↗",
      stackTitleLangs: "Languages",
      languages: ["Spanish · Native", "English · C1 Advanced"],
      stackTitle3: "Availability",
      modalities: ["Project-based Freelance", "Production Contracts", "Full-time (Remote / Hybrid)"],

      articlesEyebrow: "EDITORIAL COLUMN · LA LLAVE DE PANDORA MAGAZINE",
      articlesTitle: "Crónicas de un Universitario",
      articlesAllPageBtn: "View all 33 columns →",
      articlesLatestKicker: "LATEST PUBLISHED COLUMN",
      articlesMiniLabel: "RECENT COLUMNS · QUICK PREVIEW",
      articlesMoreBtn: "Show more — Browse all 33 columns →",
      articlesColBtn: "La Llave de Pandora Magazine ↗",
      articlesReadCta: "Read here →",
      readerShare: "Share",
      shareEmail: "Email",
      shareInstagramCopied: "Link copied! Opening Instagram...",
      readerCopy: "Copy link",
      readerCopied: "Link copied!",
      readerExternal: "Read on La Llave de Pandora ↗",
      readTimeUnit: "min read",
      visitSingular: "visit",
      visitPlural: "visits",
      readSingular: "read",
      readPlural: "reads",
      reactionPrompt: "Enjoyed this article?",
      likeBtn: "Like",
      likedBtn: "Liked!",
      recommendedTitle: "Recommended reading",

      contactEyebrow: "DIRECT INQUIRY",
      contactTitle: "Have a project, studio role, or campaign in mind?",
      contactDesc: "Tell me what you want to build—a character rig, animated piece, motion logo, brand campaign, or studio collaboration—and I'll reply straight to your inbox.",
      contactEmailLabel: "Direct email",
      contactLocationLabel: "Location",
      contactLocationVal: "Mexico · Worldwide remote",
      contactProfilesLabel: "Profiles & Resume",

      formName: "Your name",
      formEmail: "Your email",
      formService: "Reason for reaching out",
      formServiceOpts: [
        "3D Rigging (Character / Creature / Mechanical)",
        "2D Animation / Motion Logos / Video Mapping",
        "Web Design, Apps & Brand Identity",
        "Visual Design, Branding & Digital Marketing",
        "Job opportunity / Studio collaboration",
        "General inquiry"
      ],
      formMessage: "Message",
      formPlaceholder: "Hi Raoul, I'd love to connect about a project, studio role, or collaboration...",
      formSubmit: "Send message to raoul@studiolechevallier.com",
      formSending: "Sending message...",
      formSentOk: "Message sent to raoul@studiolechevallier.com! Thanks for reaching out—I'll reply soon.",
      formSuccess: "Message ready! You can send it directly via your email app:",
      formMailtoBtn: "Open in email app →",

      cvModalTitle: "Resume · Raoul Bernard Le Chevallier Jiménez",
      cvDownloadBtn: "Download PDF ↓",
      cvOpenTab: "Open PDF ↗",
      cvFooterHint: "Direct PDF preview hosted on studiolechevallier.com. If your browser blocks inline PDFs, download it directly.",
      cvDirectLink: "Download PDF ↓",

      modalArtstation: "Open on ArtStation ↗",
      modalLiveSite: "Visit live website ↗",
      modalContactSimilar: "Contact about this project",
      footerCopy: "© 2026 Studio Le Chevallier · Raoul Bernard Le Chevallier Jiménez"
    }
  };

  const CATEGORIES = [
    {
      id: "rig",
      coverProjectId: "centinel-ball-robot",
      es: {
        title: "Rigging 3D",
        shortDesc: "Rigs mecánicos, de personajes, criaturas y faciales en Maya.",
        drawerSub: "7 proyectos técnicos de rigging y pipeline 3D."
      },
      en: {
        title: "3D Rigging",
        shortDesc: "Mechanical, character, creature, and facial rigs in Maya.",
        drawerSub: "7 technical 3D rigging and pipeline works."
      }
    },
    {
      id: "2d",
      coverProjectId: "pita-y-los-girasoles",
      es: {
        title: "Animación 2D & Ilustración",
        shortDesc: "Cortos animados, cuentos ilustrados y narrativa cultural.",
        drawerSub: "4 obras de animación 2D, desarrollo visual e ilustración narrativa."
      },
      en: {
        title: "2D Animation & Illustration",
        shortDesc: "Animated shorts, illustrated tales, and cultural storytelling.",
        drawerSub: "4 works spanning 2D animation, visual development, and illustrated storytelling."
      }
    },
    {
      id: "motion",
      coverProjectId: "louvet-motion-logos",
      es: {
        title: "Motion Logos & Identidad",
        shortDesc: "Logotipos animados en 3D y 2D con reproducción en vivo.",
        drawerSub: "3 proyectos de animación de logotipo y motion branding con videos integrados."
      },
      en: {
        title: "Motion Logos & Identity",
        shortDesc: "Animated 3D & 2D brand reveals with live video playback.",
        drawerSub: "3 logo animation and motion branding projects playable right inside the page."
      }
    },
    {
      id: "web",
      coverProjectId: "save-democracy-web",
      es: {
        title: "Diseño Web, Apps & Marca",
        shortDesc: "Sitios web reales, apps interactivas e identidad digital en vivo.",
        drawerSub: "Sitios web y aplicaciones interactivas diseñados y publicados en producción."
      },
      en: {
        title: "Web, Apps & Brand Design",
        shortDesc: "Live websites, interactive web apps, and digital brand experiences.",
        drawerSub: "Production websites and interactive web apps designed and launched live."
      }
    },
    {
      id: "marketing",
      coverProjectId: "bruna-brand-packaging",
      es: {
        title: "Branding & Marketing Digital",
        shortDesc: "Identidad, empaques, redes y campañas para marcas y ONGs.",
        drawerSub: "5 casos reales de branding, packaging y estrategia de redes en agencia y organizaciones."
      },
      en: {
        title: "Branding & Digital Marketing",
        shortDesc: "Brand identity, luxury packaging, social media & campaigns.",
        drawerSub: "5 real branding, packaging, and digital campaign cases for clients and organizations."
      }
    },
    {
      id: "other",
      coverProjectId: "videomapping-abstract-art",
      es: {
        title: "Video Mapping & Videojuegos",
        shortDesc: "Proyección arquitectónica en fachada y desarrollo de videojuego.",
        drawerSub: "2 proyectos de video mapping arquitectónico y desarrollo de videojuegos."
      },
      en: {
        title: "Video Mapping & Games",
        shortDesc: "Live architectural projection mapping and a playable co-op game.",
        drawerSub: "2 projects spanning architectural façade mapping and indie game development."
      }
    }
  ];

  // Curated highlights order for the top Preview Carousel
  const PREVIEW_IDS = [
    "centinel-ball-robot",
    "save-democracy-web",
    "xquia-mezcal-web",
    "louvet-motion-logos",
    "bruna-brand-packaging",
    "pita-y-los-girasoles",
    "chere-monterrey-motion",
    "robomichael",
    "videomapping-abstract-art"
  ];

  const CATEGORY_LABELS = {
    es: {
      rig: "Rigging 3D",
      "2d": "Animación 2D",
      motion: "Motion Logos",
      web: "Diseño Web & Apps",
      marketing: "Branding & Marketing",
      other: "Mapping & Juegos"
    },
    en: {
      rig: "3D Rigging",
      "2d": "2D Animation",
      motion: "Motion Logos",
      web: "Web & Apps",
      marketing: "Branding & Marketing",
      other: "Mapping & Games"
    }
  };

  const savedLang = (() => {
    try { return localStorage.getItem("slc_lang"); } catch (_) { return null; }
  })();

  let state = {
    lang: "es",
    activeCategory: "all",
    showAllProjects: false,
    cvOpen: false,
    query: "",
    activeProjectId: null,
    stats: null
  };

  const articles = Array.isArray(window.STUDIO_ARTICLES) ? window.STUDIO_ARTICLES : [];

  const slcConfig = window.SLC_CONFIG || {};
  const assetBase = slcConfig.assetBase || "";
  const resolveAsset = (p) => (!p || /^(https?:|data:|\/)/i.test(p)) ? p : `${assetBase}${p}`;
  const projects = (window.STUDIO_PROJECTS || []).map((p) => ({
    ...p,
    image: resolveAsset(p.image),
    gallery: Array.isArray(p.gallery) ? p.gallery.map(resolveAsset) : p.gallery,
    mediaGallery: Array.isArray(p.mediaGallery)
      ? p.mediaGallery.map((m) => ({
          ...m,
          src: resolveAsset(m.src),
          poster: resolveAsset(m.poster)
        }))
      : p.mediaGallery
  }));

  function setText(selector, text) {
    document.querySelectorAll(selector).forEach((el) => {
      el.textContent = text;
    });
  }

  function applyTranslations() {
    const t = I18N[state.lang];

    document.documentElement.lang = state.lang;
    setText("[data-i18n='navWork']", t.navWork);
    setText("[data-i18n='navServices']", t.navServices);
    setText("[data-i18n='navAbout']", t.navAbout);
    setText("[data-i18n='navArticles']", t.navArticles);
    setText("[data-i18n='navCv']", t.navCv);
    setText("[data-i18n='navCta']", t.navCta);
    setText("[data-i18n='cvModalTitle']", t.cvModalTitle);
    setText("[data-i18n='cvDownloadBtn']", t.cvDownloadBtn);
    setText("[data-i18n='cvOpenTab']", t.cvOpenTab);
    setText("[data-i18n='cvFooterHint']", t.cvFooterHint);
    setText("[data-i18n='cvDirectLink']", t.cvDirectLink);

    setText("[data-i18n='heroEyebrow']", t.heroEyebrow);
    setText("[data-i18n='heroTitle']", t.heroTitle);
    setText("[data-i18n='heroDesc']", t.heroDesc);
    setText("[data-i18n='heroBtnWork']", t.heroBtnWork);
    setText("[data-i18n='heroBtnReel']", t.heroBtnReel);
    setText("[data-i18n='heroBtnContact']", t.heroBtnContact);
    setText("[data-i18n='trustLabel']", t.trustLabel);
    setText("[data-i18n='modalZoom']", t.modalZoom);
    setText("[data-i18n='showreelInspect']", t.showreelInspect);
    setText("[data-i18n='btnCv']", t.btnCv);
    setText("[data-i18n='btnCvFull']", t.btnCvFull);
    setText("[data-i18n='btnCvPreview']", t.btnCvPreview);
    setText("[data-i18n='btnCvShort']", t.btnCvShort);
    setText("[data-i18n='metricProjectsLabel']", t.metricProjectsLabel);
    setText("[data-i18n='metricDisciplinesLabel']", t.metricDisciplinesLabel);
    setText("[data-i18n='metricAvailLabel']", t.metricAvailLabel);
    setText("[data-i18n='heroKicker']", t.heroKicker);
    setText("[data-i18n='heroCaptionBtn']", t.heroCaptionBtn);

    setText("[data-i18n='workEyebrow']", t.workEyebrow);
    setText("[data-i18n='workTitle']", t.workTitle);
    setText("[data-i18n='workAllBtn']", t.workAllBtn);
    setText("[data-i18n='workExploreAll']", t.workExploreAll);
    setText("[data-i18n='workSubtitle']", t.workSubtitle);
    setText("[data-i18n='carouselLabel']", t.carouselLabel);
    setText("[data-i18n='catEyebrow']", t.catEyebrow);
    setText("[data-i18n='catTitle']", t.catTitle);
    setText("[data-i18n='catPromptText']", t.catPromptText);
    setText("[data-i18n='catPromptBtn']", t.catPromptBtn);
    setText("[data-i18n='drawerClose']", t.drawerClose);

    const searchInput = document.getElementById("portfolio-search");
    if (searchInput) searchInput.placeholder = t.searchPlaceholder;

    setText("[data-i18n='servicesEyebrow']", t.servicesEyebrow);
    setText("[data-i18n='servicesTitle']", t.servicesTitle);
    setText("[data-i18n='servicesSubtitle']", t.servicesSubtitle);
    setText("[data-i18n='s1Title']", t.s1Title);
    setText("[data-i18n='s1Desc']", t.s1Desc);
    setText("[data-i18n='s1Meta']", t.s1Meta);
    setText("[data-i18n='s2Title']", t.s2Title);
    setText("[data-i18n='s2Desc']", t.s2Desc);
    setText("[data-i18n='s2Meta']", t.s2Meta);
    setText("[data-i18n='s3Title']", t.s3Title);
    setText("[data-i18n='s3Desc']", t.s3Desc);
    setText("[data-i18n='s3Meta']", t.s3Meta);
    setText("[data-i18n='serviceCta']", t.serviceCta);

    renderList("s1-list", t.s1List);
    renderList("s2-list", t.s2List);
    renderList("s3-list", t.s3List);

    setText("[data-i18n='aboutEyebrow']", t.aboutEyebrow);
    setText("[data-i18n='aboutTitle']", t.aboutTitle);
    setText("[data-i18n='aboutLead']", t.aboutLead);
    setText("[data-i18n='aboutP1']", t.aboutP1);
    setText("[data-i18n='aboutP2']", t.aboutP2);
    setText("[data-i18n='exp1Role']", t.exp1Role);
    setText("[data-i18n='exp1Place']", t.exp1Place);
    setText("[data-i18n='exp1Tag']", t.exp1Tag);
    setText("[data-i18n='exp2Role']", t.exp2Role);
    setText("[data-i18n='exp2Place']", t.exp2Place);
    setText("[data-i18n='exp2Tag']", t.exp2Tag);
    setText("[data-i18n='exp3Role']", t.exp3Role);
    setText("[data-i18n='exp3Place']", t.exp3Place);
    setText("[data-i18n='exp3Tag']", t.exp3Tag);
    setText("[data-i18n='exp4Role']", t.exp4Role);
    setText("[data-i18n='exp4Place']", t.exp4Place);
    setText("[data-i18n='exp4Link']", t.exp4Link);
    setText("[data-i18n='exp4Tag']", t.exp4Tag);
    setText("[data-i18n='exp5Role']", t.exp5Role);
    setText("[data-i18n='exp5Place']", t.exp5Place);
    setText("[data-i18n='exp5Tag']", t.exp5Tag);
    setText("[data-i18n='stackTitle1']", t.stackTitle1);
    setText("[data-i18n='stackTitle2']", t.stackTitle2);
    setText("[data-i18n='stackTitleCerts']", t.stackTitleCerts);
    setText("[data-i18n='cert1Meta']", t.cert1Meta);
    setText("[data-i18n='cert2Title']", t.cert2Title);
    setText("[data-i18n='cert2Meta']", t.cert2Meta);
    setText("[data-i18n='certVerify']", t.certVerify);
    setText("[data-i18n='stackTitleLangs']", t.stackTitleLangs);
    setText("[data-i18n='stackTitle3']", t.stackTitle3);

    const langWrap = document.getElementById("languages-tags");
    if (langWrap) {
      langWrap.innerHTML = t.languages.map((l) => `<span class="stack-tag">${l}</span>`).join("");
    }

    const modWrap = document.getElementById("modalities-tags");
    if (modWrap) {
      modWrap.innerHTML = t.modalities.map((m) => `<span class="stack-tag">${m}</span>`).join("");
    }

    setText("[data-i18n='articlesEyebrow']", t.articlesEyebrow);
    setText("[data-i18n='articlesTitle']", t.articlesTitle);
    setText("[data-i18n='articlesAllPageBtn']", t.articlesAllPageBtn);
    setText("[data-i18n='articlesMiniLabel']", t.articlesMiniLabel);
    setText("[data-i18n='articlesMoreBtn']", t.articlesMoreBtn);
    setText("[data-i18n='articlesColBtn']", t.articlesColBtn);
    setText("[data-i18n='readerShare']", t.readerShare);
    setText("[data-i18n='shareEmail']", t.shareEmail);
    setText("[data-i18n='readerCopy']", t.readerCopy);
    setText("[data-i18n='reactionPrompt']", t.reactionPrompt);
    setText("[data-i18n='recommendedTitle']", t.recommendedTitle);

    setText("[data-i18n='contactEyebrow']", t.contactEyebrow);
    setText("[data-i18n='contactTitle']", t.contactTitle);
    setText("[data-i18n='contactDesc']", t.contactDesc);
    setText("[data-i18n='contactEmailLabel']", t.contactEmailLabel);
    setText("[data-i18n='contactLocationLabel']", t.contactLocationLabel);
    setText("[data-i18n='contactLocationVal']", t.contactLocationVal);
    setText("[data-i18n='contactProfilesLabel']", t.contactProfilesLabel);

    setText("[data-i18n='formName']", t.formName);
    setText("[data-i18n='formEmail']", t.formEmail);
    setText("[data-i18n='formService']", t.formService);
    setText("[data-i18n='formMessage']", t.formMessage);
    setText("[data-i18n='formSubmit']", t.formSubmit);
    setText("[data-i18n='footerCopy']", t.footerCopy);

    const msgEl = document.getElementById("q-message");
    if (msgEl) msgEl.placeholder = t.formPlaceholder;

    populateSelect("q-service", t.formServiceOpts);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });

    renderPortfolioFilters();
    renderPortfolioGallery();
    renderArticles();
    updateStatsUi();
    if (state.activeProjectId) openModal(state.activeProjectId);
    if (state.activeArticleId) openHomeArticleModal(state.activeArticleId);
  }

  const EYE_ICON_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;

  function formatCount(n) {
    const num = Math.max(0, Number(n) || 0);
    try {
      return new Intl.NumberFormat(state.lang === "es" ? "es-MX" : "en-US").format(num);
    } catch (_) {
      return String(num);
    }
  }

  function getArticleReads(articleId) {
    if (!state.stats || !state.stats.articles) return null;
    const key = String(articleId).toLowerCase();
    return Math.max(0, Number(state.stats.articles[key] || 0));
  }

  function formatReadsText(count) {
    const t = I18N[state.lang];
    return `${formatCount(count)} ${count === 1 ? t.readSingular : t.readPlural}`;
  }

  function getArticleLikes(articleId) {
    if (!state.stats || !state.stats.likes) return 0;
    const key = String(articleId).toLowerCase();
    return Math.max(0, Number(state.stats.likes[key] || 0));
  }

  function isArticleLiked(articleId) {
    try {
      return localStorage.getItem(`slc_liked_art_${String(articleId).toLowerCase()}`) === "1";
    } catch (_) {
      return false;
    }
  }

  function updateArticleLikeUi(articleId) {
    const btn = document.getElementById("article-like-btn");
    const labelEl = document.getElementById("article-like-label");
    const countEl = document.getElementById("article-like-count");
    if (!btn || !articleId) return;
    const t = I18N[state.lang];
    const liked = isArticleLiked(articleId);
    const count = getArticleLikes(articleId);
    btn.classList.toggle("liked", liked);
    btn.setAttribute("aria-pressed", String(liked));
    if (labelEl) labelEl.textContent = liked ? t.likedBtn : t.likeBtn;
    if (countEl) countEl.textContent = formatCount(count);
  }

  async function toggleArticleLike(articleId) {
    const idStr = String(articleId || "").toLowerCase();
    if (!idStr) return;
    const currentlyLiked = isArticleLiked(idStr);
    const nextLiked = !currentlyLiked;
    try {
      if (nextLiked) localStorage.setItem(`slc_liked_art_${idStr}`, "1");
      else localStorage.removeItem(`slc_liked_art_${idStr}`);
    } catch (_) {}

    if (!state.stats) state.stats = { site_views: 0, articles_page_views: 0, total_article_reads: 0, articles: {}, likes: {} };
    if (!state.stats.likes) state.stats.likes = {};
    const prev = Math.max(0, Number(state.stats.likes[idStr] || 0));
    state.stats.likes[idStr] = nextLiked ? prev + 1 : Math.max(0, prev - 1);
    updateArticleLikeUi(idStr);

    if (window.location.protocol !== "http:" && window.location.protocol !== "https:") return;
    const statsBase = slcConfig.statsUrl || "/wp-json/slc/v1/stats";
    try {
      const resp = await fetch(`${statsBase}/hit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: nextLiked ? "like" : "unlike", id: idStr }),
        cache: "no-store"
      });
      if (!resp.ok) return;
      const data = await resp.json();
      if (data && data.ok) {
        state.stats = data;
        updateStatsUi();
      }
    } catch (_) {}
  }

  function getRecommendedArticles(currentArticle, limit) {
    const curId = String(currentArticle.id);
    const others = articles.filter((a) => String(a.id) !== curId);
    if (!others.length) return [];

    const curIdx = articles.findIndex((a) => String(a.id) === curId);
    const picks = [];
    const seen = new Set();
    const pushPick = (item) => {
      if (!item || seen.has(String(item.id)) || picks.length >= limit) return;
      seen.add(String(item.id));
      picks.push(item);
    };

    // 1. Most-read article (if any reads exist)
    if (state.stats && state.stats.articles) {
      const byReads = [...others].sort((a, b) => (getArticleReads(b.id) || 0) - (getArticleReads(a.id) || 0));
      if ((getArticleReads(byReads[0].id) || 0) > 0) pushPick(byReads[0]);
    }
    // 2. Immediate next & previous columns in timeline
    if (curIdx >= 0 && curIdx + 1 < articles.length) pushPick(articles[curIdx + 1]);
    if (curIdx > 0) pushPick(articles[curIdx - 1]);
    // 3. Fill remaining with varied picks that have cover images
    const seed = curId.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const withImg = others.filter((a) => a.image);
    const pool = withImg.length >= limit ? withImg : others;
    for (let i = 0; i < pool.length && picks.length < limit; i++) {
      pushPick(pool[(seed + i * 5) % pool.length]);
    }
    return picks;
  }

  function renderRecommendedArticles(currentArticle) {
    const section = document.getElementById("article-recommended");
    const grid = document.getElementById("article-recommended-grid");
    if (!section || !grid) return;

    const recs = getRecommendedArticles(currentArticle, 3);
    if (!recs.length) {
      section.style.display = "none";
      return;
    }
    section.style.display = "block";
    grid.innerHTML = recs
      .map(
        (a) => `
          <button type="button" class="article-rec-card" data-rec-article-id="${a.id}">
            <div class="article-rec-thumb">
              ${a.image ? `<img src="${a.image}" alt="${a.title.replace(/"/g, "&quot;")}" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none'" />` : ""}
              <span class="article-date-pill">${formatArticleDate(a.date)}</span>
            </div>
            <div class="article-rec-body">
              <h4 class="article-rec-title">${a.title}</h4>
              <div class="article-rec-meta">
                <span>${a.readMinutes || 3} min</span>
                <span class="article-views-inline" data-article-views="${a.id}" style="display: none;"></span>
              </div>
            </div>
          </button>
        `
      )
      .join("");

    grid.querySelectorAll("[data-rec-article-id]").forEach((btn) => {
      btn.addEventListener("click", () => openHomeArticleModal(btn.dataset.recArticleId));
    });
    updateStatsUi();
  }

  function updateStatsUi() {
    if (!state.stats) return;
    const t = I18N[state.lang];

    const counterEl = document.getElementById("site-visit-counter");
    if (counterEl) {
      const totalVisits = Math.max(0, (Number(state.stats.site_views) || 0) + (Number(state.stats.articles_page_views) || 0));
      counterEl.innerHTML = `${EYE_ICON_SVG}<span>${formatCount(totalVisits)} ${totalVisits === 1 ? t.visitSingular : t.visitPlural}</span>`;
      counterEl.style.display = "inline-flex";
    }

    document.querySelectorAll("[data-article-views]").forEach((el) => {
      const id = el.getAttribute("data-article-views");
      const count = getArticleReads(id);
      if (count !== null) {
        el.innerHTML = `${EYE_ICON_SVG}<span>${formatCount(count)}</span>`;
        el.style.display = "inline-flex";
      }
    });

    if (state.activeArticleId) {
      const modalViewsEl = document.getElementById("article-modal-views");
      const count = getArticleReads(state.activeArticleId);
      if (modalViewsEl && count !== null) {
        modalViewsEl.innerHTML = `· ${EYE_ICON_SVG}<span>${formatReadsText(count)}</span>`;
        modalViewsEl.style.display = "inline-flex";
      }
      updateArticleLikeUi(state.activeArticleId);
    }
  }

  async function initStats() {
    if (window.location.protocol !== "http:" && window.location.protocol !== "https:") return;
    const statsBase = slcConfig.statsUrl || "/wp-json/slc/v1/stats";
    const sessionKey = "slc_hit_site_v1";
    let alreadyCounted = false;
    try { alreadyCounted = Boolean(sessionStorage.getItem(sessionKey)); } catch (_) {}

    try {
      const resp = alreadyCounted
        ? await fetch(statsBase, { cache: "no-store" })
        : await fetch(`${statsBase}/hit`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ type: "site" }),
            cache: "no-store"
          });
      if (!resp.ok) return;
      const data = await resp.json();
      if (data && data.ok) {
        if (!alreadyCounted) {
          try { sessionStorage.setItem(sessionKey, "1"); } catch (_) {}
        }
        state.stats = data;
        updateStatsUi();
      }
    } catch (_) {}
  }

  async function recordArticleRead(articleId) {
    if (window.location.protocol !== "http:" && window.location.protocol !== "https:") return;
    const idStr = String(articleId || "").toLowerCase();
    if (!idStr) return;
    const statsBase = slcConfig.statsUrl || "/wp-json/slc/v1/stats";
    const sessionKey = `slc_hit_art_${idStr}`;
    let alreadyCounted = false;
    try { alreadyCounted = Boolean(sessionStorage.getItem(sessionKey)); } catch (_) {}

    if (alreadyCounted && state.stats) {
      updateStatsUi();
      return;
    }

    try {
      const resp = alreadyCounted
        ? await fetch(statsBase, { cache: "no-store" })
        : await fetch(`${statsBase}/hit`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ type: "article", id: idStr }),
            cache: "no-store"
          });
      if (!resp.ok) return;
      const data = await resp.json();
      if (data && data.ok) {
        if (!alreadyCounted) {
          try { sessionStorage.setItem(sessionKey, "1"); } catch (_) {}
        }
        state.stats = data;
        updateStatsUi();
      }
    } catch (_) {}
  }

  function formatArticleDate(isoDate) {
    if (!isoDate) return "";
    const [y, m] = isoDate.split("-");
    const monthsEs = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
    const monthsEn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const idx = Math.max(0, Math.min(11, parseInt(m, 10) - 1));
    return `${(state.lang === "es" ? monthsEs : monthsEn)[idx]} ${y}`;
  }

  function renderArticles() {
    const latestEl = document.getElementById("article-latest");
    const miniTrack = document.getElementById("articles-mini-carousel");
    if (!articles.length) return;

    const t = I18N[state.lang];
    const latest = articles[0];

    if (latestEl && latest) {
      const latestSource = latest.source || (latest.origin === "studio" ? "Studio Le Chevallier" : "Revista La Llave de Pandora");
      latestEl.innerHTML = `
        <button type="button" class="article-latest-card article-card-btn luminous-border" data-home-article-id="${latest.id}">
          <div class="article-latest-media">
            ${latest.image ? `<img src="${latest.image}" alt="${latest.title.replace(/"/g, "&quot;")}" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none'" />` : ""}
            <span class="article-date-pill">${formatArticleDate(latest.date)}</span>
          </div>
          <div class="article-latest-body">
            <span class="article-latest-kicker">${t.articlesLatestKicker}</span>
            <h3 class="article-latest-title">${latest.title}</h3>
            <p class="article-latest-excerpt">${latest.excerpt}</p>
            <div class="article-latest-meta">
              <span class="article-meta-left">
                <span>${latestSource} · ${latest.readMinutes || 3} min</span>
                <span class="article-views-inline" data-article-views="${latest.id}" style="display: none;"></span>
              </span>
              <span class="article-latest-cta">${t.articlesReadCta}</span>
            </div>
          </div>
        </button>
      `;
      latestEl.querySelector("[data-home-article-id]")?.addEventListener("click", () => openHomeArticleModal(latest.id));
    }

    if (miniTrack) {
      const recent = articles.slice(1, 9);
      const cardMarkup = recent
        .map(
          (a) => `
            <button type="button" class="articles-mini-card article-card-btn" data-home-article-id="${a.id}">
              <div class="articles-mini-thumb">
                ${a.image ? `<img src="${a.image}" alt="${a.title.replace(/"/g, "&quot;")}" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none'" />` : ""}
                <span class="article-date-pill">${formatArticleDate(a.date)}</span>
              </div>
              <div class="articles-mini-body">
                <h4 class="articles-mini-title">${a.title}</h4>
                <p class="articles-mini-excerpt">${a.excerpt}</p>
                <div class="articles-mini-foot">
                  <span class="articles-mini-cta">${t.articlesReadCta}</span>
                  <span class="article-views-inline" data-article-views="${a.id}" style="display: none;"></span>
                </div>
              </div>
            </button>
          `
        )
        .join("");
      miniTrack.innerHTML = cardMarkup + cardMarkup;
      miniTrack.classList.add("is-auto-gliding");

      miniTrack.querySelectorAll("[data-home-article-id]").forEach((card) => {
        card.addEventListener("click", () => openHomeArticleModal(card.dataset.homeArticleId));
      });

      if (!miniTrack.dataset.autoGlideBound && !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
        miniTrack.dataset.autoGlideBound = "1";
        const glideCtrl = { paused: false, pos: 0 };
        miniTrack._glideCtrl = glideCtrl;
        miniTrack.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") glideCtrl.paused = true; });
        miniTrack.addEventListener("pointerleave", () => { glideCtrl.pos = miniTrack.scrollLeft; glideCtrl.paused = false; });
        miniTrack.addEventListener("focusin", () => { glideCtrl.paused = true; });
        miniTrack.addEventListener("focusout", () => { glideCtrl.pos = miniTrack.scrollLeft; glideCtrl.paused = false; });
        miniTrack.addEventListener("touchstart", () => { glideCtrl.paused = true; }, { passive: true });
        miniTrack.addEventListener("touchend", () => { setTimeout(() => { glideCtrl.pos = miniTrack.scrollLeft; glideCtrl.paused = false; }, 1600); }, { passive: true });

        const glideArticles = () => {
          if (!glideCtrl.paused && !state.activeArticleId && !state.activeProjectId && !showreelState.open && !document.hidden) {
            const half = miniTrack.scrollWidth / 2;
            if (half > miniTrack.clientWidth * 0.5) {
              glideCtrl.pos += 0.52;
              if (glideCtrl.pos >= half) glideCtrl.pos -= half;
              miniTrack.scrollLeft = glideCtrl.pos;
            }
          }
          requestAnimationFrame(glideArticles);
        };
        requestAnimationFrame(glideArticles);
      }
    }

    updateStatsUi();
  }

  function openHomeArticleModal(articleId) {
    const article = articles.find((a) => String(a.id) === String(articleId));
    const modal = document.getElementById("article-modal");
    if (!article || !modal) return;

    state.activeArticleId = String(article.id);
    const t = I18N[state.lang];

    const heroEl = document.getElementById("article-modal-hero");
    const imgEl = document.getElementById("article-modal-img");
    if (article.image) {
      heroEl.classList.remove("no-image");
      imgEl.style.display = "block";
      imgEl.src = article.image;
      imgEl.alt = article.title;
      imgEl.onerror = () => {
        imgEl.style.display = "none";
        heroEl.classList.add("no-image");
      };
    } else {
      imgEl.style.display = "none";
      imgEl.removeAttribute("src");
      heroEl.classList.add("no-image");
    }

    const sourceEl = document.getElementById("article-modal-source");
    sourceEl.textContent = article.source || (article.origin === "studio" ? "Studio Le Chevallier" : "Revista La Llave de Pandora");
    sourceEl.classList.toggle("origin-studio", article.origin === "studio");

    document.getElementById("article-modal-date").textContent = formatArticleDate(article.date);
    document.getElementById("article-modal-readtime").textContent = `· ${article.readMinutes || 3} ${t.readTimeUnit}`;
    const modalViewsEl = document.getElementById("article-modal-views");
    if (modalViewsEl) {
      const currentReads = getArticleReads(article.id);
      if (currentReads !== null) {
        modalViewsEl.innerHTML = `· ${EYE_ICON_SVG}<span>${formatReadsText(currentReads)}</span>`;
        modalViewsEl.style.display = "inline-flex";
      } else {
        modalViewsEl.style.display = "none";
      }
    }
    document.getElementById("article-modal-title").textContent = article.title;

    const bodyEl = document.getElementById("article-modal-body");
    const paras = Array.isArray(article.paragraphs) && article.paragraphs.length
      ? article.paragraphs
      : [article.excerpt || ""];
    bodyEl.innerHTML = paras.map((p) => `<p>${p}</p>`).join("");

    const extBtn = document.getElementById("article-external-btn");
    if (article.url) {
      extBtn.href = article.url;
      extBtn.textContent = t.readerExternal;
      extBtn.style.display = "inline-flex";
    } else {
      extBtn.style.display = "none";
    }

    const shareBtn = document.getElementById("article-share-btn");
    const sharePopover = document.getElementById("article-share-popover");
    const shareUrl = `${window.location.origin}/articulos/${encodeURIComponent(article.slug || article.id)}/`;
    const shareText = `${article.title} — Raoul Le Chevallier`;

    const waEl = document.getElementById("share-whatsapp");
    const igEl = document.getElementById("share-instagram");
    const liEl = document.getElementById("share-linkedin");
    const xEl = document.getElementById("share-x");
    const fbEl = document.getElementById("share-facebook");
    const mailEl = document.getElementById("share-email");
    const copyEl = document.getElementById("share-copy");

    if (waEl) waEl.href = `https://wa.me/?text=${encodeURIComponent(`${shareText}\n${shareUrl}`)}`;
    if (igEl) {
      igEl.textContent = "Instagram";
      igEl.onclick = async (e) => {
        e.stopPropagation();
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(shareUrl);
          }
        } catch (_) {}

        const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || "");
        if (isMobile && typeof navigator.share === "function") {
          try {
            await navigator.share({ title: article.title, text: shareText, url: shareUrl });
            if (sharePopover) sharePopover.classList.remove("open");
            if (shareBtn) shareBtn.setAttribute("aria-expanded", "false");
            return;
          } catch (_) {}
        }

        igEl.textContent = t.shareInstagramCopied;
        window.open("https://www.instagram.com/", "_blank", "noopener");
        setTimeout(() => {
          igEl.textContent = "Instagram";
          if (sharePopover) sharePopover.classList.remove("open");
          if (shareBtn) shareBtn.setAttribute("aria-expanded", "false");
        }, 1800);
      };
    }
    if (liEl) liEl.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
    if (xEl) xEl.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
    if (fbEl) fbEl.href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
    if (mailEl) {
      mailEl.href = `mailto:?subject=${encodeURIComponent(shareText)}&body=${encodeURIComponent(`${shareText}\n\n${shareUrl}`)}`;
      mailEl.textContent = t.shareEmail;
    }

    if (sharePopover) sharePopover.classList.remove("open");
    if (shareBtn) {
      shareBtn.setAttribute("aria-expanded", "false");
      shareBtn.onclick = (e) => {
        e.stopPropagation();
        if (!sharePopover) return;
        const isOpen = sharePopover.classList.toggle("open");
        shareBtn.setAttribute("aria-expanded", String(isOpen));
      };
    }

    if (copyEl) {
      copyEl.textContent = t.readerCopy;
      copyEl.onclick = (e) => {
        e.stopPropagation();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(() => {
            copyEl.textContent = t.readerCopied;
            setTimeout(() => {
              copyEl.textContent = t.readerCopy;
              if (sharePopover) sharePopover.classList.remove("open");
              if (shareBtn) shareBtn.setAttribute("aria-expanded", "false");
            }, 1400);
          }).catch(() => {});
        }
      };
    }

    const likeBtn = document.getElementById("article-like-btn");
    if (likeBtn) {
      updateArticleLikeUi(article.id);
      likeBtn.onclick = () => toggleArticleLike(article.id);
    }
    renderRecommendedArticles(article);

    const dialog = modal.querySelector(".article-reader-dialog");
    const progressEl = document.getElementById("article-read-progress");
    if (progressEl) progressEl.style.width = "0%";
    if (dialog) {
      dialog.scrollTop = 0;
      if (!dialog.dataset.progressBound) {
        dialog.dataset.progressBound = "1";
        dialog.addEventListener("scroll", () => {
          const fill = document.getElementById("article-read-progress");
          if (!fill) return;
          const max = dialog.scrollHeight - dialog.clientHeight;
          const pct = max > 0 ? Math.min(100, Math.max(0, (dialog.scrollTop / max) * 100)) : 100;
          fill.style.width = `${pct}%`;
        }, { passive: true });
      }
    }

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    recordArticleRead(article.id);
  }

  function closeHomeArticleModal() {
    state.activeArticleId = null;
    const sharePopover = document.getElementById("article-share-popover");
    const shareBtn = document.getElementById("article-share-btn");
    if (sharePopover) sharePopover.classList.remove("open");
    if (shareBtn) shareBtn.setAttribute("aria-expanded", "false");
    const modal = document.getElementById("article-modal");
    if (modal) modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  function renderList(id, items) {
    const ul = document.getElementById(id);
    if (!ul) return;
    ul.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
  }

  function populateSelect(id, options) {
    const sel = document.getElementById(id);
    if (!sel) return;
    const prevIdx = sel.selectedIndex >= 0 ? sel.selectedIndex : 0;
    sel.innerHTML = options.map((opt, idx) => `<option value="${idx}">${opt}</option>`).join("");
    sel.selectedIndex = Math.min(prevIdx, options.length - 1);
  }

  function getProjectPreviewVideo(p) {
    if (!p || !Array.isArray(p.mediaGallery)) return null;
    return p.mediaGallery.find((m) => m && m.type === "video" && typeof m.src === "string" && /\.mp4(\?|$)/i.test(m.src)) || null;
  }

  function bindHoverVideoPreviews(root) {
    if (!root) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    root.querySelectorAll("[data-project-id]").forEach((card) => {
      const thumb = card.querySelector(".project-thumb[data-preview-video]");
      if (!thumb || card.dataset.hoverVideoBound) return;
      card.dataset.hoverVideoBound = "1";

      const stopPreview = () => {
        thumb.classList.remove("is-playing");
        const vid = thumb.querySelector("video.project-hover-video");
        if (vid) {
          try { vid.pause(); } catch (_) {}
        }
      };

      const startPreview = () => {
        const src = thumb.dataset.previewVideo;
        if (!src) return;
        let vid = thumb.querySelector("video.project-hover-video");
        if (!vid) {
          vid = document.createElement("video");
          vid.className = "project-hover-video";
          vid.muted = true;
          vid.defaultMuted = true;
          vid.loop = true;
          vid.playsInline = true;
          vid.preload = "metadata";
          vid.setAttribute("muted", "");
          vid.setAttribute("playsinline", "");
          vid.setAttribute("aria-hidden", "true");
          if (thumb.dataset.previewPoster) vid.poster = thumb.dataset.previewPoster;
          vid.src = src;
          vid.addEventListener("playing", () => {
            if (card.matches(":hover") || card.matches(":focus-within")) {
              thumb.classList.add("is-playing");
            }
          });
          thumb.appendChild(vid);
        }
        const playPromise = vid.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise
            .then(() => {
              if (card.matches(":hover") || card.matches(":focus-within")) {
                thumb.classList.add("is-playing");
              }
            })
            .catch(() => {});
        }
      };

      card.addEventListener("pointerenter", (e) => {
        if (e.pointerType === "touch") return;
        startPreview();
      });
      card.addEventListener("pointerleave", stopPreview);
      card.addEventListener("focusin", startPreview);
      card.addEventListener("focusout", stopPreview);
    });
  }

  function bentoTileHTML(p, isWide) {
    const copy = p[state.lang];
    const catLabels = CATEGORY_LABELS[state.lang];
    const previewVid = getProjectPreviewVideo(p);
    const videoAttrs = previewVid
      ? ` data-preview-video="${previewVid.src}" data-preview-poster="${previewVid.poster || p.image}"`
      : "";

    return `
      <button type="button" class="bento-tile ${isWide ? "bento-wide" : ""}" data-project-id="${p.id}">
        <div class="project-thumb bento-media"${videoAttrs}>
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
          <div class="bento-scrim" aria-hidden="true"></div>
          <span class="bento-cat-pill">${catLabels[p.category]}</span>
          ${previewVid ? `<span class="project-live-pill"><span class="live-dot"></span>LIVE</span>` : ""}
          <div class="bento-overlay">
            <h3 class="bento-title">${p.title}</h3>
            <p class="bento-hover-desc">${copy.excerpt}</p>
          </div>
        </div>
      </button>
    `;
  }

  function renderPortfolioFilters() {
    const bar = document.getElementById("portfolio-filters");
    if (!bar) return;
    const t = I18N[state.lang];
    const pills = [
      { id: "all", label: `${t.allProjectsLabel} (${projects.length})` },
      ...CATEGORIES.map((c) => ({
        id: c.id,
        label: `${CATEGORY_LABELS[state.lang][c.id]} (${projects.filter((p) => p.category === c.id).length})`
      }))
    ];

    bar.innerHTML = pills
      .map(
        (pill) =>
          `<button type="button" class="portfolio-filter-pill ${state.activeCategory === pill.id && !state.query.trim() ? "active" : ""}" data-filter-cat="${pill.id}" role="tab" aria-selected="${state.activeCategory === pill.id}">${pill.label}</button>`
      )
      .join("");

    bar.querySelectorAll("[data-filter-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeCategory = btn.dataset.filterCat;
        state.query = "";
        state.showAllProjects = false;
        const searchInput = document.getElementById("portfolio-search");
        if (searchInput) searchInput.value = "";
        renderPortfolioFilters();
        renderPortfolioGallery();
      });
    });
  }

  function renderPortfolioGallery() {
    const grid = document.getElementById("portfolio-gallery");
    if (!grid) return;

    // Clean 4-tile homepage highlight preview (full 23-project gallery lives on /portafolio/)
    const HOME_TEASER_IDS = [
      "centinel-ball-robot",
      "save-democracy-web",
      "xquia-mezcal-web",
      "louvet-motion-logos"
    ];
    const items = HOME_TEASER_IDS.map((id) => projects.find((p) => p.id === id)).filter(Boolean);

    grid.innerHTML = items
      .map((p, idx) => bentoTileHTML(p, idx === 0 || idx === 3))
      .join("");

    grid.querySelectorAll("[data-project-id]").forEach((card) => {
      card.addEventListener("click", () => openModal(card.dataset.projectId));
    });
    bindHoverVideoPreviews(grid);
  }

  function openModal(id) {
    const project = projects.find((p) => p.id === id);
    if (!project) return;
    state.activeProjectId = id;

    const t = I18N[state.lang];
    const copy = project[state.lang];
    const catLabel = CATEGORY_LABELS[state.lang][project.category];

    const modalImg = document.getElementById("modal-img");
    const modalVideo = document.getElementById("modal-video");
    const modalYoutube = document.getElementById("modal-youtube");
    const modalPrevBtn = document.getElementById("modal-prev-btn");
    const modalNextBtn = document.getElementById("modal-next-btn");
    const modalZoomBtn = document.getElementById("modal-zoom-btn");
    const canvaSlot = document.getElementById("modal-canva-slot");
    const galleryEl = document.getElementById("modal-gallery");

    function showMediaItem(item) {
      if (!item) {
        modalVideo.pause();
        modalVideo.removeAttribute("src");
        modalVideo.style.display = "none";
        if (modalYoutube) {
          modalYoutube.src = "";
          modalYoutube.style.display = "none";
        }
        modalImg.style.display = "none";
        modalImg.classList.remove("zoomable");
        if (modalZoomBtn) modalZoomBtn.style.display = "none";
        canvaSlot.style.display = "flex";
        document.getElementById("modal-canva-heading").textContent = project.title;
        return;
      }
      canvaSlot.style.display = "none";
      if (item.type === "youtube" && modalYoutube) {
        modalVideo.pause();
        modalVideo.removeAttribute("src");
        modalVideo.style.display = "none";
        modalImg.style.display = "none";
        modalImg.classList.remove("zoomable");
        if (modalZoomBtn) modalZoomBtn.style.display = "none";
        modalYoutube.style.display = "block";
        modalYoutube.src = `https://www.youtube-nocookie.com/embed/${item.videoId}?rel=0`;
      } else if (item.type === "video") {
        if (modalYoutube) {
          modalYoutube.src = "";
          modalYoutube.style.display = "none";
        }
        modalImg.style.display = "none";
        modalImg.classList.remove("zoomable");
        if (modalZoomBtn) modalZoomBtn.style.display = "none";
        modalVideo.style.display = "block";
        modalVideo.poster = item.poster || project.image || "";
        modalVideo.src = item.src;
        modalVideo.load();
        modalVideo.play().catch(() => {});
      } else {
        modalVideo.pause();
        modalVideo.removeAttribute("src");
        modalVideo.style.display = "none";
        if (modalYoutube) {
          modalYoutube.src = "";
          modalYoutube.style.display = "none";
        }
        modalImg.style.display = "block";
        modalImg.classList.add("zoomable");
        modalImg.src = item.src;
        modalImg.alt = item.label || project.title;
        if (modalZoomBtn) modalZoomBtn.style.display = "inline-flex";
      }
    }

    let mediaItems = [];
    if (Array.isArray(project.mediaGallery) && project.mediaGallery.length) {
      mediaItems = project.mediaGallery;
    } else if (Array.isArray(project.gallery) && project.gallery.length) {
      mediaItems = project.gallery.map((src, idx) => ({ type: "image", src, label: `${idx + 1}` }));
    } else if (project.image) {
      mediaItems = [{ type: "image", src: project.image, label: project.title }];
    }

    const imageSlides = mediaItems
      .filter((m) => m && m.type !== "video" && m.type !== "youtube" && m.src)
      .map((m) => ({
        src: m.src,
        label: m.label && isNaN(Number(m.label)) ? `${project.title} — ${m.label}` : project.title
      }));

    let currentIdx = 0;
    const triggerCurrentLightbox = () => {
      const cur = mediaItems[currentIdx];
      if (!cur || cur.type === "video" || cur.type === "youtube" || !imageSlides.length) return;
      const imgIdx = Math.max(0, imageSlides.findIndex((s) => s.src === cur.src));
      openLightbox(imageSlides, imgIdx);
    };
    modalImg.onclick = triggerCurrentLightbox;
    if (modalZoomBtn) modalZoomBtn.onclick = triggerCurrentLightbox;
    function selectSlide(idx) {
      if (!mediaItems.length) return;
      currentIdx = (idx + mediaItems.length) % mediaItems.length;
      showMediaItem(mediaItems[currentIdx]);
      galleryEl.querySelectorAll(".modal-gallery-thumb").forEach((b) => {
        b.classList.toggle("active", Number(b.dataset.galleryIdx) === currentIdx);
      });
      const activeThumb = galleryEl.querySelector(`.modal-gallery-thumb[data-gallery-idx="${currentIdx}"]`);
      if (activeThumb) {
        activeThumb.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
      }
    }

    state.selectModalSlide = selectSlide;
    state.getModalSlideIdx = () => currentIdx;

    showMediaItem(mediaItems[0] || null);

    if (mediaItems.length > 1) {
      if (modalPrevBtn) {
        modalPrevBtn.style.display = "grid";
        modalPrevBtn.onclick = () => selectSlide(currentIdx - 1);
      }
      if (modalNextBtn) {
        modalNextBtn.style.display = "grid";
        modalNextBtn.onclick = () => selectSlide(currentIdx + 1);
      }
      galleryEl.style.display = "flex";
      galleryEl.innerHTML = mediaItems
        .map((item, idx) => {
          const isPlayable = item.type === "video" || item.type === "youtube";
          const thumbSrc = isPlayable ? (item.poster || project.image) : item.src;
          const badge = isPlayable
            ? `<span class="thumb-badge">▶ ${item.label || "Video"}</span>`
            : (item.label && isNaN(Number(item.label)) ? `<span class="thumb-badge">${item.label}</span>` : "");
          return `
            <button type="button" class="modal-gallery-thumb ${idx === 0 ? "active" : ""}" data-gallery-idx="${idx}">
              <img src="${thumbSrc}" alt="${item.label || project.title}" referrerpolicy="no-referrer" />
              ${badge}
            </button>
          `;
        })
        .join("");
      galleryEl.querySelectorAll("[data-gallery-idx]").forEach((thumbBtn) => {
        thumbBtn.addEventListener("click", () => {
          selectSlide(Number(thumbBtn.dataset.galleryIdx));
        });
      });
    } else {
      if (modalPrevBtn) modalPrevBtn.style.display = "none";
      if (modalNextBtn) modalNextBtn.style.display = "none";
      galleryEl.style.display = "none";
      galleryEl.innerHTML = "";
    }

    document.getElementById("modal-cat").textContent = `${catLabel} · ${project.source}`;
    document.getElementById("modal-role").textContent = copy.role;
    document.getElementById("modal-title").textContent = project.title;

    const descEl = document.getElementById("modal-desc");
    if (Array.isArray(copy.description)) {
      descEl.innerHTML = copy.description.map((para) => `<p>${para}</p>`).join("");
    } else {
      descEl.innerHTML = `<p>${copy.description}</p>`;
    }

    const videosEl = document.getElementById("modal-videos");
    const videos = Array.isArray(project.videos) ? project.videos : [];
    if (videos.length) {
      videosEl.style.display = "flex";
      videosEl.innerHTML = videos
        .map(
          (v) =>
            `<a href="${v.url}" target="_blank" rel="noopener" class="video-link-btn">▶ ${v.label}</a>`
        )
        .join("");
    } else {
      videosEl.style.display = "none";
      videosEl.innerHTML = "";
    }

    const noteEl = document.getElementById("modal-note");
    noteEl.style.display = "none";

    document.getElementById("modal-tools").innerHTML = project.tools
      .map((tool) => `<span class="stack-tag">${tool}</span>`)
      .join("");

    const artBtn = document.getElementById("modal-artstation-btn");
    if (project.liveUrl) {
      artBtn.href = project.liveUrl;
      artBtn.textContent = t.modalLiveSite;
      artBtn.style.display = "inline-flex";
    } else {
      artBtn.style.display = "none";
    }

    const newTabBtn = document.getElementById("modal-newtab-btn");
    if (newTabBtn) {
      newTabBtn.href = `${window.location.origin}/proyecto/${encodeURIComponent(project.id)}/`;
      newTabBtn.textContent = t.modalOpenTab || "Abrir en pestaña ↗";
    }

    const quoteBtn = document.getElementById("modal-quote-btn");
    quoteBtn.textContent = t.modalContactSimilar;
    quoteBtn.onclick = () => {
      closeModal();
      preselectInquiry(project.category, project.title);
    };

    const projShareBtn = document.getElementById("project-share-btn");
    const projSharePopover = document.getElementById("project-share-popover");
    const projShareUrl = `${window.location.origin}/proyecto/${encodeURIComponent(project.id)}/`;
    const projShareText = `${project.title} — Studio Le Chevallier`;

    const pWa = document.getElementById("proj-share-whatsapp");
    const pIg = document.getElementById("proj-share-instagram");
    const pLi = document.getElementById("proj-share-linkedin");
    const pX = document.getElementById("proj-share-x");
    const pFb = document.getElementById("proj-share-facebook");
    const pMail = document.getElementById("proj-share-email");
    const pCopy = document.getElementById("proj-share-copy");

    if (pWa) pWa.href = `https://wa.me/?text=${encodeURIComponent(`${projShareText}\n${projShareUrl}`)}`;
    if (pIg) {
      pIg.textContent = "Instagram";
      pIg.onclick = async (e) => {
        e.stopPropagation();
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(projShareUrl);
          }
        } catch (_) {}

        const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || "");
        if (isMobile && typeof navigator.share === "function") {
          try {
            await navigator.share({ title: project.title, text: projShareText, url: projShareUrl });
            if (projSharePopover) projSharePopover.classList.remove("open");
            if (projShareBtn) projShareBtn.setAttribute("aria-expanded", "false");
            return;
          } catch (_) {}
        }

        pIg.textContent = t.shareInstagramCopied;
        window.open("https://www.instagram.com/", "_blank", "noopener");
        setTimeout(() => {
          pIg.textContent = "Instagram";
          if (projSharePopover) projSharePopover.classList.remove("open");
          if (projShareBtn) projShareBtn.setAttribute("aria-expanded", "false");
        }, 1800);
      };
    }
    if (pLi) pLi.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(projShareUrl)}`;
    if (pX) pX.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(projShareText)}&url=${encodeURIComponent(projShareUrl)}`;
    if (pFb) pFb.href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(projShareUrl)}`;
    if (pMail) {
      pMail.href = `mailto:?subject=${encodeURIComponent(projShareText)}&body=${encodeURIComponent(`${projShareText}\n\n${projShareUrl}`)}`;
      pMail.textContent = t.shareEmail;
    }

    if (projSharePopover) projSharePopover.classList.remove("open");
    if (projShareBtn) {
      projShareBtn.setAttribute("aria-expanded", "false");
      projShareBtn.onclick = (e) => {
        e.stopPropagation();
        if (!projSharePopover) return;
        const isOpen = projSharePopover.classList.toggle("open");
        projShareBtn.setAttribute("aria-expanded", String(isOpen));
      };
    }

    if (pCopy) {
      pCopy.textContent = t.readerCopy;
      pCopy.onclick = (e) => {
        e.stopPropagation();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(projShareUrl).then(() => {
            pCopy.textContent = t.readerCopied;
            setTimeout(() => {
              pCopy.textContent = t.readerCopy;
              if (projSharePopover) projSharePopover.classList.remove("open");
              if (projShareBtn) projShareBtn.setAttribute("aria-expanded", "false");
            }, 1400);
          }).catch(() => {});
        }
      };
    }

    if (!state.defaultDocTitle) {
      state.defaultDocTitle = document.title;
    }
    document.title = `${project.title} — Studio Le Chevallier`;

    document.getElementById("project-modal").classList.add("open");
    document.body.style.overflow = "hidden";

    try {
      if (window.location.protocol === "http:" || window.location.protocol === "https:") {
        window.history.replaceState({}, "", `/proyecto/${encodeURIComponent(project.id)}/`);
      }
    } catch (_) {}
  }

  function closeModal() {
    state.activeProjectId = null;
    state.selectModalSlide = null;
    const projSharePopover = document.getElementById("project-share-popover");
    const projShareBtn = document.getElementById("project-share-btn");
    if (projSharePopover) projSharePopover.classList.remove("open");
    if (projShareBtn) projShareBtn.setAttribute("aria-expanded", "false");
    if (state.defaultDocTitle) {
      document.title = state.defaultDocTitle;
    }
    const modalVideo = document.getElementById("modal-video");
    if (modalVideo) {
      modalVideo.pause();
      modalVideo.removeAttribute("src");
    }
    const modalYoutube = document.getElementById("modal-youtube");
    if (modalYoutube) {
      modalYoutube.src = "";
      modalYoutube.style.display = "none";
    }
    document.getElementById("project-modal").classList.remove("open");
    document.body.style.overflow = "";
    try {
      if (window.location.protocol === "http:" || window.location.protocol === "https:") {
        window.history.replaceState({}, "", "/");
      }
    } catch (_) {}
  }

  function preselectInquiry(category, refTitle) {
    const mapIdx = { rig: 0, "2d": 1, motion: 1, other: 1, web: 2, marketing: 3 };
    const sel = document.getElementById("q-service");
    if (sel && mapIdx[category] !== undefined) {
      sel.selectedIndex = mapIdx[category];
    }
    const msg = document.getElementById("q-message");
    if (msg && refTitle) {
      const prefix = state.lang === "es"
        ? `Hola Raoul, me gustó mucho tu proyecto "${refTitle}" y me gustaría contactarte para platicar sobre algo similar: `
        : `Hi Raoul, I really liked your project "${refTitle}" and would love to get in touch about something similar: `;
      msg.value = prefix;
    }
    document.getElementById("contacto").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => msg && msg.focus(), 450);
  }

  // ======================== Interactive Showreel & Full-Screen Lightbox ========================
  const SHOWREEL_CHAPTERS = [
    {
      projectId: "centinel-ball-robot",
      title: "Centinel Ball Robot",
      roleEs: "Rigging Mecánico & Transformación",
      roleEn: "Mechanical Transformation Rig",
      src: "https://cdn.artstation.com/p/video_sources/003/232/293/trans-rota-bola.mp4",
      poster: resolveAsset("assets/artstation/centinel-ball-robot.webp")
    },
    {
      projectId: "robomichael",
      title: "RoboMichael",
      roleEs: "Rigging de Personaje & Válvulas",
      roleEn: "Custom Robot & Secondary Motion",
      src: "https://cdn.artstation.com/p/video_sources/003/332/320/robotdani-final-0001.mp4",
      poster: resolveAsset("assets/artstation/robomichael.webp")
    },
    {
      projectId: "metal-sonic",
      title: "Metal Sonic",
      roleEs: "Rigging Bípedo & Controles",
      roleEn: "Biped & Stylized Rigging",
      src: "https://cdn.artstation.com/p/video_sources/003/324/579/metalsonic-rig-0001.mp4",
      poster: resolveAsset("assets/artstation/metal-sonic.webp")
    },
    {
      projectId: "louvet-motion-logos",
      title: "Louvet & Partners",
      roleEs: "Motion Logo 3D",
      roleEn: "3D Motion Logo Reveal",
      src: resolveAsset("assets/videos/louvet-3d-spin.mp4"),
      poster: resolveAsset("assets/louvet/louvet-motion-poster.webp")
    },
    {
      projectId: "chere-monterrey-motion",
      title: "Chère Monterrey",
      roleEs: "Motion Branding & Identidad",
      roleEn: "Motion Branding & Identity",
      src: resolveAsset("assets/videos/chere-logo2.mp4"),
      poster: resolveAsset("assets/louvet/chere-poster.webp")
    },
    {
      projectId: "pita-y-los-girasoles",
      title: "Pita y los Girasoles",
      roleEs: "Animación 2D & Narrativa",
      roleEn: "2D Animation & Storytelling",
      src: "https://cdn.artstation.com/p/video_sources/003/221/518/portafolio-oficial-4.mp4",
      poster: resolveAsset("assets/artstation/pita-1.webp")
    }
  ];

  let showreelState = { open: false, idx: 0 };
  let lightboxState = { open: false, slides: [], idx: 0 };

  function renderShowreelChapters() {
    const wrap = document.getElementById("showreel-chapters");
    if (!wrap) return;
    wrap.innerHTML = SHOWREEL_CHAPTERS.map((ch, i) => {
      const role = state.lang === "en" ? ch.roleEn : ch.roleEs;
      return `
        <button type="button" class="showreel-chapter-btn ${i === showreelState.idx ? "active" : ""}" data-reel-idx="${i}" role="tab" aria-selected="${i === showreelState.idx}">
          <span class="showreel-chap-num">0${i + 1}</span>
          <span class="showreel-chap-name">${ch.title}</span>
          <span class="showreel-chap-role">${role}</span>
        </button>
      `;
    }).join("");

    wrap.querySelectorAll("[data-reel-idx]").forEach((btn) => {
      btn.addEventListener("click", () => loadShowreelChapter(Number(btn.dataset.reelIdx)));
    });
  }

  function loadShowreelChapter(idx) {
    const total = SHOWREEL_CHAPTERS.length;
    showreelState.idx = (idx + total) % total;
    const ch = SHOWREEL_CHAPTERS[showreelState.idx];
    const vid = document.getElementById("showreel-video");
    const titleEl = document.getElementById("showreel-title");
    const subEl = document.getElementById("showreel-subtitle");
    const counterEl = document.getElementById("showreel-counter");
    const fillEl = document.getElementById("showreel-progress-fill");
    const playBtn = document.getElementById("showreel-play-btn");
    const inspectBtn = document.getElementById("showreel-inspect-btn");

    if (titleEl) titleEl.textContent = ch.title;
    if (subEl) subEl.textContent = state.lang === "en" ? ch.roleEn : ch.roleEs;
    if (counterEl) counterEl.textContent = `0${showreelState.idx + 1} / 0${total}`;
    if (fillEl) fillEl.style.width = "0%";
    if (playBtn) playBtn.textContent = "❚❚";
    if (inspectBtn) {
      inspectBtn.onclick = () => {
        closeShowreel();
        openModal(ch.projectId);
      };
    }

    renderShowreelChapters();

    if (vid) {
      vid.poster = ch.poster || "";
      vid.src = ch.src;
      vid.load();
      vid.play().catch(() => {
        if (playBtn) playBtn.textContent = "▶";
      });
    }
  }

  function openShowreel(startIdx = 0) {
    const modal = document.getElementById("showreel-modal");
    if (!modal) return;
    showreelState.open = true;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    loadShowreelChapter(startIdx);
  }

  function closeShowreel() {
    const modal = document.getElementById("showreel-modal");
    const vid = document.getElementById("showreel-video");
    showreelState.open = false;
    if (vid) {
      vid.pause();
      vid.removeAttribute("src");
    }
    if (modal) modal.classList.remove("open");
    if (!state.activeProjectId && !state.activeArticleId) {
      document.body.style.overflow = "";
    }
  }

  function showLightboxSlide(idx) {
    const slides = lightboxState.slides;
    if (!slides.length) return;
    lightboxState.idx = (idx + slides.length) % slides.length;
    const item = slides[lightboxState.idx];
    const imgEl = document.getElementById("lightbox-img");
    const titleEl = document.getElementById("lightbox-title");
    const counterEl = document.getElementById("lightbox-counter");
    const prevBtn = document.getElementById("lightbox-prev-btn");
    const nextBtn = document.getElementById("lightbox-next-btn");

    if (imgEl) {
      imgEl.src = item.src;
      imgEl.alt = item.label || "";
    }
    if (titleEl) titleEl.textContent = item.label || "";
    if (counterEl) counterEl.textContent = slides.length > 1 ? `${lightboxState.idx + 1} / ${slides.length}` : "";
    if (prevBtn) prevBtn.style.display = slides.length > 1 ? "grid" : "none";
    if (nextBtn) nextBtn.style.display = slides.length > 1 ? "grid" : "none";
  }

  function openLightbox(slides, startIdx = 0) {
    const modal = document.getElementById("lightbox-modal");
    if (!modal || !Array.isArray(slides) || !slides.length) return;
    lightboxState = { open: true, slides, idx: startIdx };
    showLightboxSlide(startIdx);
    modal.classList.add("open");
  }

  function closeLightbox() {
    const modal = document.getElementById("lightbox-modal");
    lightboxState.open = false;
    if (modal) modal.classList.remove("open");
  }

  function bindEvents() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        try { localStorage.setItem("slc_lang", state.lang); } catch (_) {}
        applyTranslations();
      });
    });

    const miniTrack = document.getElementById("articles-mini-carousel");
    const miniPrev = document.getElementById("articles-mini-prev");
    const miniNext = document.getElementById("articles-mini-next");
    if (miniTrack && miniPrev && miniNext) {
      const nudgeMini = (dir) => {
        const ctrl = miniTrack._glideCtrl;
        if (ctrl) ctrl.paused = true;
        miniTrack.scrollBy({ left: dir * Math.max(280, miniTrack.clientWidth * 0.7), behavior: "smooth" });
        if (ctrl) {
          setTimeout(() => {
            ctrl.pos = miniTrack.scrollLeft;
            ctrl.paused = false;
          }, 520);
        }
      };
      miniPrev.addEventListener("click", () => nudgeMini(-1));
      miniNext.addEventListener("click", () => nudgeMini(1));
    }

    const expandBtn = document.getElementById("portfolio-expand-btn");
    if (expandBtn) {
      expandBtn.addEventListener("click", () => {
        state.showAllProjects = !state.showAllProjects;
        renderPortfolioGallery();
      });
    }

    const searchInput = document.getElementById("portfolio-search");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.query = e.target.value;
        renderPortfolioFilters();
        renderPortfolioGallery();
      });
    }

    // Interactive Services Accordions
    document.querySelectorAll(".service-acc-head").forEach((head) => {
      head.addEventListener("click", () => {
        const item = head.closest(".service-acc-item");
        if (!item) return;
        const wasOpen = item.classList.contains("open");
        document.querySelectorAll(".service-acc-item.open").forEach((other) => {
          other.classList.remove("open");
          other.querySelector(".service-acc-head")?.setAttribute("aria-expanded", "false");
        });
        if (!wasOpen) {
          item.classList.add("open");
          head.setAttribute("aria-expanded", "true");
        }
      });
    });

    const heroInspectBtn = document.getElementById("hero-inspect-btn");
    if (heroInspectBtn) {
      heroInspectBtn.addEventListener("click", () => openModal("centinel-ball-robot"));
    }

    document.querySelectorAll("[data-service-quote]").forEach((btn) => {
      btn.addEventListener("click", () => {
        preselectInquiry(btn.dataset.serviceQuote, "");
      });
    });

    // Interactive In-Page Unfolding CV
    const cvSheet = document.getElementById("interactive-cv-sheet");
    const cvToggleBtn = document.getElementById("toggle-cv-btn");
    const cvToggleLabel = document.getElementById("toggle-cv-label");

    function setCvOpen(open, scrollToSection = false) {
      state.cvOpen = Boolean(open);
      if (cvSheet) {
        cvSheet.classList.toggle("open", state.cvOpen);
        cvSheet.setAttribute("aria-hidden", String(!state.cvOpen));
      }
      if (cvToggleBtn) {
        cvToggleBtn.classList.toggle("open", state.cvOpen);
        cvToggleBtn.setAttribute("aria-expanded", String(state.cvOpen));
      }
      if (cvToggleLabel) {
        const t = I18N[state.lang];
        cvToggleLabel.textContent = state.cvOpen ? (t.cvFoldBtn || "Plegar CV") : (t.cvUnfoldBtn || "Desplegar CV interactivo");
      }
      if (scrollToSection) {
        const cvSection = document.getElementById("cv");
        if (cvSection) cvSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    if (cvToggleBtn) {
      cvToggleBtn.addEventListener("click", () => setCvOpen(!state.cvOpen, false));
    }

    document.querySelectorAll("[data-open-cv]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        setCvOpen(true, true);
      });
    });

    document.querySelectorAll("[data-cv-tab]").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        const target = tabBtn.dataset.cvTab;
        document.querySelectorAll("[data-cv-tab]").forEach((b) => {
          const active = b.dataset.cvTab === target;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        document.querySelectorAll("[data-cv-panel]").forEach((panel) => {
          panel.classList.toggle("active", panel.dataset.cvPanel === target);
        });
      });
    });

    const artModalClose = document.getElementById("article-modal-close");
    const artModalEl = document.getElementById("article-modal");
    if (artModalClose) artModalClose.addEventListener("click", closeHomeArticleModal);
    if (artModalEl) {
      artModalEl.addEventListener("click", (e) => {
        if (e.target.id === "article-modal") closeHomeArticleModal();
      });
    }

    document.addEventListener("click", (e) => {
      if (e.target.closest(".share-menu-wrap")) return;
      [
        ["article-share-popover", "article-share-btn"],
        ["project-share-popover", "project-share-btn"]
      ].forEach(([popId, btnId]) => {
        const pop = document.getElementById(popId);
        const btn = document.getElementById(btnId);
        if (pop && pop.classList.contains("open")) {
          pop.classList.remove("open");
          if (btn) btn.setAttribute("aria-expanded", "false");
        }
      });
    });
    const openShowreelBtn = document.getElementById("open-showreel-btn");
    const showreelModal = document.getElementById("showreel-modal");
    const showreelCloseBtn = document.getElementById("showreel-close-btn");
    const showreelVid = document.getElementById("showreel-video");
    const showreelPlayBtn = document.getElementById("showreel-play-btn");
    const showreelMuteBtn = document.getElementById("showreel-mute-btn");
    const showreelPrevBtn = document.getElementById("showreel-prev-btn");
    const showreelNextBtn = document.getElementById("showreel-next-btn");

    if (openShowreelBtn) openShowreelBtn.addEventListener("click", () => openShowreel(0));
    if (showreelCloseBtn) showreelCloseBtn.addEventListener("click", closeShowreel);
    if (showreelModal) {
      showreelModal.addEventListener("click", (e) => {
        if (e.target.id === "showreel-modal") closeShowreel();
      });
    }
    if (showreelPrevBtn) showreelPrevBtn.addEventListener("click", () => loadShowreelChapter(showreelState.idx - 1));
    if (showreelNextBtn) showreelNextBtn.addEventListener("click", () => loadShowreelChapter(showreelState.idx + 1));
    if (showreelPlayBtn && showreelVid) {
      showreelPlayBtn.addEventListener("click", () => {
        if (showreelVid.paused) {
          showreelVid.play().catch(() => {});
          showreelPlayBtn.textContent = "❚❚";
        } else {
          showreelVid.pause();
          showreelPlayBtn.textContent = "▶";
        }
      });
    }
    if (showreelMuteBtn && showreelVid) {
      showreelMuteBtn.addEventListener("click", () => {
        showreelVid.muted = !showreelVid.muted;
        showreelMuteBtn.textContent = showreelVid.muted ? "🔇" : "🔊";
      });
    }
    if (showreelVid) {
      showreelVid.addEventListener("timeupdate", () => {
        const fill = document.getElementById("showreel-progress-fill");
        if (!fill || !showreelVid.duration) return;
        fill.style.width = `${Math.min(100, (showreelVid.currentTime / showreelVid.duration) * 100)}%`;
      });
      showreelVid.addEventListener("ended", () => {
        if (showreelState.open) loadShowreelChapter(showreelState.idx + 1);
      });
    }

    const lightboxModal = document.getElementById("lightbox-modal");
    const lightboxCloseBtn = document.getElementById("lightbox-close-btn");
    const lightboxPrevBtn = document.getElementById("lightbox-prev-btn");
    const lightboxNextBtn = document.getElementById("lightbox-next-btn");
    if (lightboxCloseBtn) lightboxCloseBtn.addEventListener("click", closeLightbox);
    if (lightboxPrevBtn) lightboxPrevBtn.addEventListener("click", () => showLightboxSlide(lightboxState.idx - 1));
    if (lightboxNextBtn) lightboxNextBtn.addEventListener("click", () => showLightboxSlide(lightboxState.idx + 1));
    if (lightboxModal) {
      lightboxModal.addEventListener("click", (e) => {
        if (e.target.id === "lightbox-modal") closeLightbox();
      });
    }

    document.getElementById("modal-close-btn").addEventListener("click", closeModal);
    document.getElementById("project-modal").addEventListener("click", (e) => {
      if (e.target.id === "project-modal") closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (lightboxState.open) { closeLightbox(); return; }
        if (showreelState.open) { closeShowreel(); return; }
        if (state.activeProjectId) closeModal();
        if (state.activeArticleId) closeHomeArticleModal();
        const drawer = document.getElementById("mobile-drawer");
        if (drawer && drawer.classList.contains("open")) drawer.classList.remove("open");
      } else if (lightboxState.open) {
        if (e.key === "ArrowRight") showLightboxSlide(lightboxState.idx + 1);
        if (e.key === "ArrowLeft") showLightboxSlide(lightboxState.idx - 1);
      } else if (showreelState.open) {
        if (e.key === "ArrowRight") loadShowreelChapter(showreelState.idx + 1);
        if (e.key === "ArrowLeft") loadShowreelChapter(showreelState.idx - 1);
      } else if (state.activeProjectId && typeof state.selectModalSlide === "function") {
        if (e.key === "ArrowRight") state.selectModalSlide(state.getModalSlideIdx() + 1);
        if (e.key === "ArrowLeft") state.selectModalSlide(state.getModalSlideIdx() - 1);
      }
    });

    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileDrawer = document.getElementById("mobile-drawer");
    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener("click", () => {
        mobileDrawer.classList.toggle("open");
      });
      mobileDrawer.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => mobileDrawer.classList.remove("open"));
      });
    }

    const form = document.getElementById("quote-form");
    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const t = I18N[state.lang];
        const name = document.getElementById("q-name").value.trim();
        const email = document.getElementById("q-email").value.trim();
        const website = (document.getElementById("q-website") || {}).value || "";
        const serviceSel = document.getElementById("q-service");
        const serviceText = serviceSel.options[serviceSel.selectedIndex].text;
        const message = document.getElementById("q-message").value.trim();

        const subject = encodeURIComponent(`[Studio Le Chevallier] ${serviceText} — ${name}`);
        const body = encodeURIComponent(
          `Nombre / Name: ${name}\nEmail: ${email}\nMotivo / Topic: ${serviceText}\n\nMensaje / Message:\n${message}`
        );
        const mailtoHref = `mailto:raoul@studiolechevallier.com?subject=${subject}&body=${body}`;

        const status = document.getElementById("form-status");
        status.textContent = t.formSending;
        status.classList.add("visible");

        // Try live endpoint (WordPress REST API or Hostinger contact.php); gracefully fall back to mailto
        try {
          if (window.location.protocol === "http:" || window.location.protocol === "https:") {
            const contactUrl = slcConfig.contactUrl || "contact.php";
            const resp = await fetch(contactUrl, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ name, email, topic: serviceText, message, website })
            });
            if (resp.ok) {
              const json = await resp.json().catch(() => ({}));
              if (json && json.ok) {
                status.textContent = t.formSentOk;
                form.reset();
                return;
              }
            }
          }
        } catch (_) {
          // Preview or offline mode: fall through to mailto link
        }

        status.innerHTML = `${t.formSuccess}<br><a href="${mailtoHref}" style="color: var(--accent); font-weight: 600; display: inline-block; margin-top: 0.4rem;">${t.formMailtoBtn}</a>`;
      });
    }
  }

  function initMotionPolish() {
    // 1. Hairline top scroll progress bar & Back-to-Top button
    const progressBar = document.getElementById("scroll-progress-bar");
    const backTopBtn = document.getElementById("back-to-top");
    if (progressBar || backTopBtn) {
      const updateScrollUi = () => {
        if (progressBar) {
          const docH = document.documentElement.scrollHeight - window.innerHeight;
          const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
          progressBar.style.width = `${pct}%`;
        }
        if (backTopBtn) {
          backTopBtn.classList.toggle("visible", window.scrollY > 420);
        }
      };
      window.addEventListener("scroll", updateScrollUi, { passive: true });
      updateScrollUi();
    }
    if (backTopBtn) {
      backTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // 2. Cursor-reactive spotlight coordinates on cards
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".service-acc-item, .cv-launcher-card, .bento-tile, .hero-showcase");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    }, { passive: true });

    // 3. Smooth scroll-reveal entrance choreography (static containers only, zero re-render flicker)
    const revealTargets = document.querySelectorAll(
      ".section-header, .service-acc-item, .cv-launcher-card, .quote-form"
    );
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
      );
      revealTargets.forEach((el, idx) => {
        el.classList.add("reveal-up");
        el.style.setProperty("--reveal-delay", `${(idx % 3) * 60}ms`);
        observer.observe(el);
      });
    }
  }

  bindEvents();
  applyTranslations();
  initMotionPolish();
  initStats();

  // Deep-link support: /proyecto/<id>/, /?proyecto=<id>, or #cv
  try {
    const pathMatch = window.location.pathname.match(/^\/proyecto\/([^/]+)\/?$/i);
    const params = new URLSearchParams(window.location.search);
    const initialProj = (pathMatch && decodeURIComponent(pathMatch[1])) || params.get("proyecto");
    if (initialProj) openModal(initialProj);
    if (window.location.hash === "#cv") {
      document.getElementById("toggle-cv-btn")?.click();
    }
  } catch (_) {}
})();
