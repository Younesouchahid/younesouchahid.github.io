export type Lang = 'en' | 'fr';

export interface DisciplineItem {
  id: string;
  code: string;
  title: { en: string; fr: string };
  summary: { en: string; fr: string };
  deliverables: { en: string[]; fr: string[] };
  tools: string;
}

export interface ServiceItem {
  index: string;
  title: { en: string; fr: string };
  subtitle: { en: string; fr: string };
  description: { en: string; fr: string };
  tags: { en: string[]; fr: string[] };
  visualMode: 'timeline' | 'cinema' | 'motion' | 'vertical' | 'commercial' | 'direction';
  accentGradient: string;
}

export interface ExperienceItem {
  dates: string;
  company: string;
  role: { en: string; fr: string };
  description: { en: string; fr: string };
  badge?: string;
  featured?: boolean;
  link?: string;
}

export interface TechSkillItem {
  id: 'premiere' | 'aftereffects' | 'photoshop' | 'obs' | 'vmix' | 'camera';
  name: string;
  level: number;
  category: { en: string; fr: string };
}

export const SITE_META = {
  brandName: 'Single Visual',
  personName: 'Younes Ouchahid',
  location: { en: 'Casablanca, Morocco', fr: 'Casablanca, Maroc' },
  email: 'Ouchahidyounsse5@gmail.com',
  phone: '+212 628 893 253',
  whatsappUrl: 'https://wa.me/212628893253',
  instagramUrl: 'https://www.instagram.com/single.edt/?hl=en',
  instagramHandle: '@single.edt',
  youtubeUrl: 'https://www.youtube.com/@singleevisual',
  youtubeHandle: '@singleevisual',
  linkedinName: 'Younes Ouchahid',
  linkedinSearchUrl: 'https://www.linkedin.com/search/results/all/?keywords=Younes%20Ouchahid',
  cvPdfPath: './Younes_Ouchahid_CV.pdf',
};

export const UI_COPY = {
  nav: {
    about: { en: 'About', fr: 'À propos' },
    services: { en: 'Services', fr: 'Services' },
    work: { en: 'Our Work', fr: 'Projets' },
    cv: { en: 'CV', fr: 'CV' },
    contact: { en: 'Start a Project', fr: 'Démarrer un projet' },
  },
  hero: {
    status: {
      en: 'AVAILABLE FOR PRODUCTION · CASABLANCA',
      fr: 'DISPONIBLE POUR PRODUCTION · CASABLANCA',
    },
    roleLine: {
      en: 'Filmmaker, Video Editor & Creative Director',
      fr: 'Réalisateur, Monteur Vidéo & Directeur Artistique',
    },
    headlineBefore: {
      en: 'Visual storytelling & ',
      fr: 'Narration visuelle & ',
    },
    headlineHighlight: {
      en: 'cinema-grade editing',
      fr: 'montage cinématographique',
    },
    headlineAfter: {
      en: ' by Younes Ouchahid.',
      fr: ' par Younes Ouchahid.',
    },
    intro: {
      en: 'I craft brand films, high-retention 9:16 social reels, and live event broadcasts—turning raw footage into sharp, memorable visual identity.',
      fr: 'Je réalise des films de marque, des reels 9:16 à forte rétention et des captations live — transformant chaque image brute en identité visuelle marquante.',
    },
    ctaPrimary: { en: 'Explore Selected Work', fr: 'Découvrir les Projets' },
    ctaSecondary: { en: 'Download CV (PDF)', fr: 'Télécharger CV (PDF)' },
    kpis: [
      { value: '6+ Yrs', label: { en: 'Filmmaking & Editing', fr: 'Réalisation & Montage' } },
      { value: '120+', label: { en: 'Delivered Videos', fr: 'Vidéos Livrées' } },
      { value: '14+', label: { en: 'Brand & Event Credits', fr: 'Projets Marques & Events' } },
      { value: '9:16 & 16:9', label: { en: 'Multi-Format Mastery', fr: 'Maîtrise Multi-Format' } },
    ],
  },
  about: {
    eyebrow: { en: '02 · ABOUT & CRAFT', fr: '02 · À PROPOS & SAVOIR-FAIRE' },
    headingA: { en: 'Every frame carries', fr: 'Chaque plan porte' },
    headingB: { en: 'real intention.', fr: 'une vraie intention.' },
    bio1: {
      en: 'I am Younes Ouchahid—a Casablanca-based filmmaker, video editor, and founder of Single Visual. With 6+ years behind the camera and on the timeline, I combine third-year Audiovisual training at IHB Art Media with broadcast experience at Radio 2M.',
      fr: 'Je suis Younes Ouchahid — réalisateur, monteur vidéo à Casablanca et fondateur de Single Visual. Avec plus de 6 ans d’expérience derrière la caméra et sur la timeline, j’allie ma formation en 3e année Audiovisuel à IHB Art Media à une expérience broadcast chez Radio 2M.',
    },
    bio2: {
      en: 'From live multi-cam broadcasts with OBS & vMix for Banque Populaire to hospitality films for DoubleTree by Hilton and international trade recaps like CEMS Textile Series, my focus stays clear: sharp framing, clean audio, and purposeful rhythm.',
      fr: 'Des régies live OBS & vMix pour Banque Populaire aux films hôteliers pour DoubleTree by Hilton et salons internationaux comme CEMS Textile Series, ma ligne reste claire : cadrage précis, son propre et rythme maîtrisé.',
    },
    matrixLabel: { en: 'DISCIPLINES — HOVER OR TAP TO INSPECT', fr: 'DISCIPLINES — SÉLECTIONNER POUR DÉTAILS' },
  },
  services: {
    eyebrow: { en: '03 · WHAT I DO', fr: '03 · SERVICES' },
    headingA: { en: 'Creative production,', fr: 'Production créative,' },
    headingB: { en: 'built to convert.', fr: 'pensée pour performer.' },
    subtitle: {
      en: 'From creative direction and filming to motion graphics, live broadcast, and final cut.',
      fr: 'De la direction artistique et captation jusqu’au motion design, live broadcast et montage final.',
    },
  },
  work: {
    eyebrow: { en: '04 · SELECTED WORK', fr: '04 · PROJETS SÉLECTIONNÉS' },
    headingA: { en: 'See what we create', fr: 'Découvrez nos créations' },
    headingB: { en: 'in motion.', fr: 'en mouvement.' },
    sliderATitle: { en: 'Slider A — Reels & Social Media', fr: 'Slider A — Reels & Réseaux Sociaux' },
    sliderASub: {
      en: 'Auto-rotating vertical 9:16 reels built for retention. Hover to pause or click any card to watch.',
      fr: 'Carrousel vertical 9:16 à défilement automatique. Survolez pour mettre en pause ou cliquez pour lire.',
    },
    sliderBTitle: { en: 'Slider B — Commercial & Cinematic', fr: 'Slider B — Commercial & Cinéma' },
    sliderBSub: {
      en: 'Auto-advancing widescreen 16:9 showcase for brand films, hospitality, esports, and narrative shorts.',
      fr: 'Vitrine panoramique 16:9 à rotation automatique pour films de marque, hôtellerie, esport et fictions.',
    },
    autoPlayOn: { en: 'AUTO-PLAY ON', fr: 'ROTATION AUTO' },
    paused: { en: 'PAUSED', fr: 'EN PAUSE' },
    watchBtn: { en: 'Watch Fullscreen', fr: 'Voir en Plein Écran' },
  },
  cv: {
    eyebrow: { en: '05 · CURRICULUM VITAE', fr: '05 · PARCOURS & CV' },
    headingA: { en: 'Experience,', fr: 'Expérience,' },
    headingB: { en: 'education & tools.', fr: 'formation & outils.' },
    downloadBtn: { en: 'Download CV (PDF)', fr: 'Télécharger CV (PDF)' },
    tabs: {
      experience: { en: 'Experience (14)', fr: 'Expériences (14)' },
      education: { en: 'Education & Certs', fr: 'Éducation & Certifs' },
      skills: { en: 'Skills & Software', fr: 'Outils & Compétences' },
      projects: { en: 'Key Credits', fr: 'Projets Clés' },
    },
    viewPost: { en: 'View Official Post', fr: 'Voir la Publication' },
  },
  contact: {
    eyebrow: { en: '06 · LET’S WORK TOGETHER', fr: '06 · COLLABORONS' },
    headingA: { en: 'Ready to elevate', fr: 'Prêt à élever' },
    headingB: { en: 'your next visual project?', fr: 'votre prochain projet ?' },
    subtitle: {
      en: 'Available for commercial shoots, agency retainers, live event broadcasts, and high-impact video editing.',
      fr: 'Disponible pour tournages commerciaux, collaborations agences, régie live et montage vidéo avancé.',
    },
    copyEmail: { en: 'Copy Email', fr: 'Copier Email' },
    copied: { en: 'Copied!', fr: 'Copié !' },
    formTitle: { en: 'Send a Project Brief', fr: 'Envoyer un Brief Projet' },
    namePh: { en: 'Your Name / Brand', fr: 'Votre Nom / Marque' },
    emailPh: { en: 'Email Address', fr: 'Adresse Email' },
    typePh: { en: 'Project Type (Reels, Commercial, Live Broadcast...)', fr: 'Type de projet (Reels, Pub, Live Broadcast...)' },
    msgPh: { en: 'Share your timeline, goals, and deliverables...', fr: 'Précisez vos délais, objectifs et livrables...' },
    sendBtn: { en: 'Send Inquiry', fr: 'Envoyer la Demande' },
    sentMsg: {
      en: 'Opening your email app with your brief—or message me on WhatsApp for fastest response.',
      fr: 'Votre messagerie s’ouvre avec le brief — ou contactez-moi sur WhatsApp pour une réponse rapide.',
    },
  },
};

export const DISCIPLINES: DisciplineItem[] = [
  {
    id: 'editing',
    code: '01 / POST',
    title: { en: 'Video Editing & Post-Production', fr: 'Montage Vidéo & Post-Production' },
    summary: {
      en: 'Narrative pacing, crisp audio mixing, color grading, and multi-format mastering shaped over 6+ years of editing.',
      fr: 'Rythme narratif, mixage audio propre, étalonnage et exports multi-formats forgés sur plus de 6 ans de pratique.',
    },
    deliverables: {
      en: ['Brand & Event Cuts', 'Color Grading', 'Audio Cleanup'],
      fr: ['Montages Marque & Events', 'Étalonnage', 'Mixage Audio'],
    },
    tools: 'Premiere Pro · After Effects',
  },
  {
    id: 'filmmaking',
    code: '02 / CAMERA',
    title: { en: 'Filmmaking & Cinematography', fr: 'Réalisation & Cinématographie' },
    summary: {
      en: 'Intentional framing, controlled lighting, stabilized gimbal movement, and on-set camera & sound discipline.',
      fr: 'Cadrage intentionnel, maîtrise de la lumière, mouvements stabilisés et rigueur plateau image & son.',
    },
    deliverables: {
      en: ['4K Cinema Capture', 'Lighting Setup', 'On-Set Audio'],
      fr: ['Captation 4K', 'Lumière Plateau', 'Prise de Son'],
    },
    tools: 'Cinema Cameras · Gimbal · Boom & Lav',
  },
  {
    id: 'motion',
    code: '03 / MOTION',
    title: { en: 'Motion Graphics & Visual Storytelling', fr: 'Motion Graphics & Narration Visuelle' },
    summary: {
      en: 'Kinetic typography, clean brand lower-thirds, logo reveals, and seamless compositing.',
      fr: 'Typographie cinétique, habillages graphiques, animations de logos et compositing élégant.',
    },
    deliverables: {
      en: ['Kinetic Supers', 'Brand Transitions', 'Title Sequences'],
      fr: ['Typo Cinétique', 'Transitions', 'Génériques'],
    },
    tools: 'After Effects · Photoshop',
  },
  {
    id: 'social',
    code: '04 / 9:16',
    title: { en: 'Social Media Content Creation', fr: 'Création de Contenu Social Media' },
    summary: {
      en: 'Scroll-stopping vertical hooks and platform-native edits engineered for Instagram Reels, TikTok, and Shorts.',
      fr: 'Accroches visuelles percutantes et formats verticaux natifs pensés pour Reels, TikTok et Shorts.',
    },
    deliverables: {
      en: ['Reels & Shorts Series', 'Talking Heads', 'Ad Creatives'],
      fr: ['Séries Reels & Shorts', 'Face-Caméra', 'Créas Pub'],
    },
    tools: 'Premiere Pro · After Effects',
  },
  {
    id: 'commercial',
    code: '05 / 16:9',
    title: { en: 'Commercial & Promotional Videos', fr: 'Vidéos Commerciales & Promotionnelles' },
    summary: {
      en: 'High-trust brand showcases, hospitality films, trade-show Best Ofs, and promotional campaigns.',
      fr: 'Films de marque, vidéos hôtellerie, Best Of de salons et campagnes promotionnelles.',
    },
    deliverables: {
      en: ['Brand Films', 'Trade Show Recaps', 'Campaign Spots'],
      fr: ['Films de Marque', 'Aftermovies Salons', 'Spots Campagne'],
    },
    tools: 'Scripting · 4K Production · Grading',
  },
  {
    id: 'direction',
    code: '06 / LIVE',
    title: { en: 'Creative Direction & Live Broadcast', fr: 'Direction Artistique & Live Broadcast' },
    summary: {
      en: 'End-to-end supervision from script treatment to multi-cam live broadcast switching with OBS and vMix.',
      fr: 'Pilotage créatif intégral, du scénario à la régie multi-caméras en direct sous OBS et vMix.',
    },
    deliverables: {
      en: ['Creative Treatments', 'Live Switching (OBS/vMix)', 'Crew Direction'],
      fr: ['Direction Artistique', 'Régie Live (OBS/vMix)', 'Coordination'],
    },
    tools: 'OBS Studio · vMix · Scriptwriting',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    visualMode: 'commercial',
    accentGradient: 'linear-gradient(135deg, #874AF8 0%, #6366F1 100%)',
    title: { en: 'Commercial & Brand Films', fr: 'Films Commerciaux & de Marque' },
    subtitle: { en: '16:9 CINEMA PRODUCTION', fr: 'PRODUCTION CINÉMA 16:9' },
    description: {
      en: 'Cinematic brand stories, hospitality spotlights, and trade-show recaps crafted to position your company at the highest visual tier.',
      fr: 'Films institutionnels, hôtellerie et récaps salons réalisés pour positionner votre image au plus haut niveau.',
    },
    tags: { en: ['Scripting', '4K Shooting', 'Color Grading'], fr: ['Scénario', 'Tournage 4K', 'Étalonnage'] },
  },
  {
    index: '02',
    visualMode: 'vertical',
    accentGradient: 'linear-gradient(135deg, #941C66 0%, #CD2236 55%, #F17422 100%)',
    title: { en: 'Reels & Social Media Campaigns', fr: 'Reels & Campagnes Social Media' },
    subtitle: { en: '9:16 RETENTION ENGINE', fr: 'MOTEUR DE RÉTENTION 9:16' },
    description: {
      en: 'Scroll-stopping vertical videos tailored for brands and agencies—combining sharp hooks, sound design, and crisp subtitles.',
      fr: 'Vidéos verticales percutantes pour marques et agences : accroches fortes, sound design et sous-titrage.',
    },
    tags: { en: ['Instagram Reels', 'Ad Creatives', 'Subtitles'], fr: ['Instagram Reels', 'Créas Pub', 'Sous-titrage'] },
  },
  {
    index: '03',
    visualMode: 'cinema',
    accentGradient: 'linear-gradient(135deg, #874AF8 0%, #AA32FF 100%)',
    title: { en: 'Event Aftermovies & Live Broadcast', fr: 'Aftermovies & Live Broadcast' },
    subtitle: { en: 'OBS / VMIX & MULTI-CAM', fr: 'OBS / VMIX & MULTI-CAM' },
    description: {
      en: 'Full coverage of expos, tournaments, and corporate summits—from live OBS/vMix broadcast switching to official Best Of recaps.',
      fr: 'Couverture de salons, tournois et événements : régie live OBS/vMix et films Best Of officiels.',
    },
    tags: { en: ['OBS & vMix', 'Live Broadcast', 'Best Of Film'], fr: ['OBS & vMix', 'Live Broadcast', 'Film Best Of'] },
  },
  {
    index: '04',
    visualMode: 'timeline',
    accentGradient: 'linear-gradient(135deg, #4E2A8C 0%, #874AF8 100%)',
    title: { en: 'Post-Production & Lead Editing', fr: 'Post-Production & Montage Avancé' },
    subtitle: { en: 'PREMIERE PRO & FINISHING', fr: 'MONTAGE & FINITIONS PRO' },
    description: {
      en: 'Reliable editing for agencies and media houses needing narrative clarity, tight pacing, and broadcast-ready delivery.',
      fr: 'Montage dédié pour agences et médias recherchant rapidité, justesse narrative et finitions broadcast.',
    },
    tags: { en: ['Premiere Pro', 'Broadcast Cuts', 'Sound Mix'], fr: ['Premiere Pro', 'Montage TV/Web', 'Mixage Son'] },
  },
  {
    index: '05',
    visualMode: 'motion',
    accentGradient: 'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)',
    title: { en: 'Motion Graphics & Key Visuals', fr: 'Motion Design & Visuels Clés' },
    subtitle: { en: 'AFTER EFFECTS & PHOTOSHOP', fr: 'AFTER EFFECTS & PHOTOSHOP' },
    description: {
      en: 'Kinetic typography, animated lower-thirds, thumbnails, and visual overlays aligned seamlessly with your brand identity.',
      fr: 'Typographie cinétique, habillages vidéo, miniatures et transitions sur mesure alignées à votre charte.',
    },
    tags: { en: ['After Effects', 'Photoshop', 'Thumbnails'], fr: ['After Effects', 'Photoshop', 'Miniatures'] },
  },
  {
    index: '06',
    visualMode: 'direction',
    accentGradient: 'linear-gradient(135deg, #CD2236 0%, #F17422 100%)',
    title: { en: 'Creative Direction & Scriptwriting', fr: 'Direction Artistique & Scénario' },
    subtitle: { en: 'CONCEPT TO SCREEN', fr: 'DU CONCEPT À L’ÉCRAN' },
    description: {
      en: 'Certified storytelling structure, shot-listing, visual references, and creative supervision so every shoot runs with purpose.',
      fr: 'Écriture de scripts certifiée, découpage technique et supervision créative pour des tournages maîtrisés.',
    },
    tags: { en: ['Storytelling', 'Shot List', 'Art Direction'], fr: ['Storytelling', 'Découpage', 'Direction Artistique'] },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    dates: '2019 — PRESENT',
    company: 'Single Visual / Freelance',
    role: { en: 'Filmmaker & Video Editor', fr: 'Filmmaker & Monteur Vidéo' },
    description: {
      en: '6+ years producing engaging social content, commercials, and visual stories for brands and creators.',
      fr: 'Plus de 6 ans d’expérience en création de contenu vidéo engageant, publicités et récits visuels.',
    },
    badge: '6+ YRS',
    featured: true,
  },
  {
    dates: '2026',
    company: 'CEMS Textile Series — Casablanca',
    role: { en: 'Official Best Of — Videographer & Editor', fr: 'Official Best Of — Vidéaste & Monteur' },
    description: {
      en: 'Filmed and edited the Official Best Of film for the CEMS Textile Series international exhibition in Casablanca.',
      fr: 'Captation et montage du film Official Best Of de l’événement international CEMS Textile Series à Casablanca.',
    },
    badge: 'OFFICIAL BEST OF',
    featured: true,
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7527820804613402624/',
  },
  {
    dates: '2026',
    company: 'Banque Populaire — Double Down',
    role: { en: 'Director / Videographer / Live Broadcast', fr: 'Réalisateur / Vidéaste / Live Broadcast' },
    description: {
      en: 'Audiovisual direction, Best Of film production, and live broadcast management (OBS / vMix) for the Double Down tournament.',
      fr: 'Direction audiovisuelle, réalisation du Best Of et prise en charge du live broadcast (OBS / vMix) de l’événement.',
    },
    badge: 'LIVE BROADCAST',
    featured: true,
  },
  {
    dates: '2026',
    company: 'DoubleTree by Hilton Hotel',
    role: { en: 'Videographer & Video Editor', fr: 'Vidéaste & Monteur Vidéo' },
    description: {
      en: 'On-location video capture and editorial film production for Happy Housekeeping Week.',
      fr: 'Captation vidéo et montage d’un film événementiel réalisé à l’occasion de la Happy Housekeeping Week.',
    },
  },
  {
    dates: '2026',
    company: 'Banque Populaire — MGEX Rabat',
    role: { en: 'Videographer & Video Editor', fr: 'Vidéaste & Monteur Vidéo' },
    description: {
      en: 'Event filming and full post-production deliverables during Morocco Gaming Expo in Rabat.',
      fr: 'Captation vidéo et post-production des contenus audiovisuels lors du salon MGEX à Rabat.',
    },
  },
  {
    dates: '2026',
    company: 'GeekMaroc — MGEX Documentary',
    role: { en: 'Director / Videographer / Editor', fr: 'Réalisateur / Vidéaste / Monteur' },
    description: {
      en: 'Directed and edited a behind-the-scenes documentary covering pre-production, live execution, and wrap of MGEX.',
      fr: 'Réalisation d’un documentaire complet couvrant la préparation, le déroulement et l’après-événement MGEX.',
    },
  },
  {
    dates: '2026',
    company: 'SalesCopy',
    role: { en: 'Videographer & Video Editor', fr: 'Vidéaste & Monteur Vidéo' },
    description: {
      en: 'Produced and edited marketing campaign videos and promotional social media assets.',
      fr: 'Réalisation et montage de contenus vidéo pour campagnes marketing et projets promotionnels.',
    },
  },
  {
    dates: '2024 — 2025',
    company: 'Radio 2M',
    role: { en: 'Video Editor (Broadcast & Digital)', fr: 'Monteur Vidéo (Diffusion & Digital)' },
    description: {
      en: 'Edited broadcast-grade and digital platform video content inside a national media environment.',
      fr: 'Montage de contenus vidéo destinés à la diffusion et aux plateformes numériques de la chaîne.',
    },
  },
  {
    dates: '2025',
    company: 'BrainBow Agency (LabelVie & Atacadao)',
    role: { en: 'Video Editor', fr: 'Monteur Vidéo' },
    description: {
      en: 'Edited corporate reportage for LabelVie and the Trading Academy video series for Atacadao.',
      fr: 'Montage d’un reportage pour LabelVie et du projet vidéo Trading Academy pour Atacadao.',
    },
  },
  {
    dates: '2025',
    company: 'Tournoi MPL',
    role: { en: 'Audience Coordinator', fr: 'Responsable Spectateurs' },
    description: {
      en: 'Managed audience logistics and live event floor coordination.',
      fr: 'Gestion de la logistique public et coordination sur site lors du tournoi.',
    },
  },
  {
    dates: '2025',
    company: 'Short Film Production',
    role: { en: 'Polyvalent Audiovisual Technician', fr: 'Technicien Audiovisuel Polyvalent' },
    description: {
      en: 'Worked on narrative set as clapper loader (clapman), boom operator (perchman), and sound engineer.',
      fr: 'Participation à un court-métrage en tant que clapman, perchman et ingénieur du son.',
    },
  },
  {
    dates: '2025',
    company: 'Film « تخون » (Short Film)',
    role: { en: 'Assistant Sound & Camera', fr: 'Assistant Son & Caméraman' },
    description: {
      en: 'Assisted camera department and on-set audio recording throughout production.',
      fr: 'Assistance à la captation vidéo et à l’enregistrement sonore sur le tournage du court-métrage.',
    },
  },
  {
    dates: '2024',
    company: 'AMC Association',
    role: { en: 'Videographer & Video Editor', fr: 'Vidéaste & Monteur Vidéo' },
    description: {
      en: 'Event filming and associative storytelling enhanced with visual effects and motion graphics.',
      fr: 'Captation et montage d’événements associatifs intégrant effets visuels et motion graphics.',
    },
  },
  {
    dates: '2024',
    company: 'Yousa Services',
    role: { en: 'Video Editor', fr: 'Monteur Vidéo' },
    description: {
      en: 'Created and edited marketing and internal corporate video communications.',
      fr: 'Création et montage de vidéos destinées au marketing et à la communication d’entreprise.',
    },
  },
];

export const EDUCATION_CERTS = [
  {
    year: 'CURRENT (3RD YEAR)',
    title: { en: 'IHB Art Media — Audiovisual Specialization', fr: 'IHB Art Media — Spécialité Audiovisuel' },
    detail: {
      en: 'Developing artistic, technical, and production mastery across cinematography, editing, and media arts.',
      fr: 'Développement des compétences créatives et techniques en art, médias et production audiovisuelle.',
    },
    kind: { en: 'EDUCATION', fr: 'FORMATION' },
  },
  {
    year: 'CERTIFIED',
    title: { en: 'Scriptwriting & Narrative Structure', fr: 'Formation en Écriture de Scénario' },
    detail: {
      en: 'Certified training in visual storytelling, dramatic structure, and audiovisual scriptwriting.',
      fr: 'Certification obtenue — bases du storytelling, structure narrative et rédaction de scripts audiovisuels.',
    },
    kind: { en: 'CERTIFICATION', fr: 'CERTIFICATION' },
  },
  {
    year: 'CERTIFIED ×2',
    title: { en: '2× Advanced Video Editing (Udemy)', fr: '2 Formations Montage Vidéo (Udemy)' },
    detail: {
      en: 'Dual certifications covering post-production software mastery, pacing, and finishing workflows.',
      fr: 'Certifications obtenues — maîtrise des logiciels de montage et perfectionnement des techniques post-prod.',
    },
    kind: { en: 'CERTIFICATION', fr: 'CERTIFICATION' },
  },
  {
    year: '2024',
    title: { en: 'Baccalauréat SVT', fr: 'Baccalauréat SVT' },
    detail: {
      en: 'Scientific Baccalaureate (Life & Earth Sciences).',
      fr: 'Baccalauréat Sciences de la Vie et de la Terre.',
    },
    kind: { en: 'DIPLOMA', fr: 'DIPLÔME' },
  },
];

export const TECHNICAL_STACK: TechSkillItem[] = [
  {
    id: 'premiere',
    name: 'Adobe Premiere Pro',
    level: 95,
    category: { en: 'Post-Production & Broadcast Cuts', fr: 'Post-Production & Montage Broadcast' },
  },
  {
    id: 'aftereffects',
    name: 'Adobe After Effects',
    level: 88,
    category: { en: 'Motion Graphics & VFX Compositing', fr: 'Motion Design & Compositing VFX' },
  },
  {
    id: 'photoshop',
    name: 'Adobe Photoshop',
    level: 86,
    category: { en: 'Key Art, Thumbnails & Retouching', fr: 'Key Art, Miniatures & Retouche' },
  },
  {
    id: 'obs',
    name: 'OBS Studio',
    level: 90,
    category: { en: 'Live Streaming, Scenes & Broadcast Routing', fr: 'Streaming Live, Scènes & Régie' },
  },
  {
    id: 'vmix',
    name: 'vMix',
    level: 88,
    category: { en: 'Multi-Cam Live Switching & Instant Replay', fr: 'Régie Multi-Caméras & Replay Live' },
  },
  {
    id: 'camera',
    name: 'Cinematography & Sound',
    level: 90,
    category: { en: '4K Framing, Gimbal, Lighting & Boom Audio', fr: 'Cadrage 4K, Stabilisateur, Lumière & Son' },
  },
];

export const KEY_PROJECTS_SUMMARY = [
  {
    tag: 'OFFICIAL BEST OF · 2026',
    title: 'CEMS Textile Series — Casablanca',
    impact: {
      en: 'Filmed and edited the Official Best Of highlight film capturing exhibitors, fashion/textile showcases, and international energy.',
      fr: 'Captation et montage du film Official Best Of retraçant les temps forts du salon international à Casablanca.',
    },
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7527820804613402624/',
  },
  {
    tag: 'LIVE BROADCAST & BEST OF',
    title: 'Double Down Tournament — Banque Populaire',
    impact: {
      en: 'Led audiovisual direction, real-time live broadcast, and post-event Best Of production.',
      fr: 'Direction audiovisuelle, régie live broadcast et réalisation du film Best Of.',
    },
  },
  {
    tag: 'DOCUMENTARY & EXPO',
    title: 'Morocco Gaming Expo (MGEX) — Banque Populaire & GeekMaroc',
    impact: {
      en: 'Delivered both fast-turnaround brand recaps in Rabat and a full behind-the-scenes documentary.',
      fr: 'Livraison de récapitulatifs événementiels à Rabat et d’un documentaire complet sur les coulisses du salon.',
    },
  },
  {
    tag: 'HOSPITALITY & BROADCAST',
    title: 'DoubleTree by Hilton, LabelVie, Atacadao & Radio 2M',
    impact: {
      en: 'Delivered international hospitality films, retail reportages, and national broadcast/digital edits.',
      fr: 'Films hôteliers internationaux, reportages retail et montages pour diffusion TV/digitale.',
    },
  },
];
