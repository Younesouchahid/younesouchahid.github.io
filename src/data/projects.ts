export interface VideoProject {
  id: string;
  youtubeId: string;
  title: string;
  client: string;
  year: string;
  duration: string;
  category: { en: string; fr: string };
  role: { en: string; fr: string };
  description: { en: string; fr: string };
  aspect: '9:16' | '16:9';
  highlightTag?: string;
}

/**
 * SLIDER A — REELS & SOCIAL MEDIA (9:16)
 * Sourced from https://www.youtube.com/@singleevisual/shorts
 * Swap youtubeId, title, client, or role anytime.
 */
export const REELS_PROJECTS: VideoProject[] = [
  {
    id: 'reel-almajd',
    youtubeId: 'zKPlaXT-flA',
    title: 'Al Majd — Framboise Cake',
    client: 'Pâtisserie Al Majd',
    year: '2025',
    duration: '00:28',
    category: { en: 'Commercial Reel', fr: 'Reel Commercial' },
    role: { en: 'Director, DOP & Editor', fr: 'Réalisation, Cadrage & Montage' },
    description: {
      en: 'Macro culinary textures, punchy sound design, and dynamic pacing crafted to maximize retention on Instagram Reels.',
      fr: 'Textures culinaires en macro, sound design percutant et montage dynamique pensé pour la rétention sur Reels.',
    },
    aspect: '9:16',
    highlightTag: '1.5K+ VIEWS',
  },
  {
    id: 'reel-anisse',
    youtubeId: 'NQI_6VY8dqg',
    title: 'Anisse International School',
    client: 'Anisse International School',
    year: '2025',
    duration: '00:35',
    category: { en: 'Institutional Brand', fr: 'Film Institutionnel' },
    role: { en: 'Videographer & Editor', fr: 'Vidéaste & Monteur' },
    description: {
      en: 'Smooth architectural campus movement and energetic vertical storytelling showcasing modern learning spaces.',
      fr: 'Mouvements fluides au sein du campus et narration verticale rythmée mettant en valeur l’établissement.',
    },
    aspect: '9:16',
  },
  {
    id: 'reel-softnovation',
    youtubeId: '6_WpAlpEXZo',
    title: 'Softnovation — Digital Vision',
    client: 'Softnovation',
    year: '2025',
    duration: '00:42',
    category: { en: 'Corporate Storytelling', fr: 'Storytelling Corporate' },
    role: { en: 'Director & Post-Production', fr: 'Réalisation & Post-Production' },
    description: {
      en: 'Founder-led vertical storytelling blending crisp interview audio, kinetic subtitles, and clean brand framing.',
      fr: 'Prise de parole dirigeant alliant son cristallin, sous-titrage cinétique et cadrage épuré.',
    },
    aspect: '9:16',
  },
  {
    id: 'reel-eclaire',
    youtubeId: 'HlaYQ4WBcg0',
    title: 'Éclaire Pâtisserie',
    client: 'Éclaire Pâtisserie',
    year: '2025',
    duration: '00:25',
    category: { en: 'Food & Hospitality', fr: 'Gastronomie & Marque' },
    role: { en: 'Filmmaker & Colorist', fr: 'Vidéaste & Étalonnage' },
    description: {
      en: 'Warm appetizing color grading and rhythmic speed-ramps elevating artisanal pastry craftsmanship.',
      fr: 'Étalonnage gourmand et speed-ramps rythmés sublimant le savoir-faire pâtissier.',
    },
    aspect: '9:16',
  },
  {
    id: 'reel-africamedical',
    youtubeId: 'wBDDkVVw1DA',
    title: 'Africamedical — Precision Care',
    client: 'Africamedical',
    year: '2025',
    duration: '00:32',
    category: { en: 'Medical & Tech', fr: 'Médical & Technologie' },
    role: { en: 'Videographer & Motion', fr: 'Vidéaste & Motion Design' },
    description: {
      en: 'Clean, authoritative healthcare visual narrative emphasizing clinical precision and brand trust.',
      fr: 'Narration visuelle médicale sobre et précise mettant en avant l’expertise clinique.',
    },
    aspect: '9:16',
  },
  {
    id: 'reel-aes',
    youtubeId: 'fQd_bLdPhjc',
    title: 'AES — Construction & Industry',
    client: 'AES',
    year: '2025',
    duration: '00:49',
    category: { en: 'Industrial & Corporate', fr: 'Industrie & Corporate' },
    role: { en: 'Videographer & Editor', fr: 'Vidéaste & Monteur' },
    description: {
      en: 'Field-ready industrial reel showcasing heavy-equipment scale, clear Arabic voiceover, and crisp pacing.',
      fr: 'Reel industriel terrain mettant en valeur l’envergure des chantiers, la voix off claire et un rythme soigné.',
    },
    aspect: '9:16',
  },
  {
    id: 'reel-doubledown',
    youtubeId: 'agSfb_CxIl0',
    title: 'Double Down — Official Best Of',
    client: 'Banque Populaire',
    year: '2026',
    duration: '01:09',
    category: { en: 'Tournament Recap', fr: 'Best Of Tournoi' },
    role: { en: 'Director, Videographer & Editor', fr: 'Réalisation, Captation & Montage' },
    description: {
      en: 'Vertical Best Of highlight reel from the Banque Populaire Double Down tournament blending crowd energy and stage action.',
      fr: 'Best Of vertical du tournoi Double Down de Banque Populaire mêlant ferveur du public et moments forts sur scène.',
    },
    aspect: '9:16',
    highlightTag: '2026',
  },
];

/**
 * SLIDER B — COMMERCIAL & CINEMATIC PROJECTS (16:9)
 * Sourced from https://www.youtube.com/@singleevisual/videos
 */
export const CINEMATIC_PROJECTS: VideoProject[] = [
  {
    id: 'cine-doubletree',
    youtubeId: 'pE9Uvs04HR0',
    title: 'DoubleTree by Hilton — Happy Housekeeping',
    client: 'DoubleTree by Hilton',
    year: '2026',
    duration: '03:41',
    category: { en: 'Hospitality & Event Film', fr: 'Film Hôtellerie & Événement' },
    role: { en: 'Videographer & Lead Editor', fr: 'Vidéaste & Monteur Principal' },
    description: {
      en: 'Human-centered corporate celebration film capturing the energy, teamwork, and hospitality standards behind DoubleTree’s Happy Housekeeping Week.',
      fr: 'Film corporate humain capturant l’énergie, l’esprit d’équipe et l’excellence hôtelière lors de la Happy Housekeeping Week chez DoubleTree.',
    },
    aspect: '16:9',
    highlightTag: 'FEATURED',
  },
  {
    id: 'cine-ebotola',
    youtubeId: 'UIrUj_5EO7Q',
    title: 'E-Botola — Official Best Of',
    client: 'FRMFJ / E-Botola',
    year: '2025',
    duration: '00:54',
    category: { en: 'Esports & Live Event', fr: 'Esport & Événementiel' },
    role: { en: 'Director, Camera & Editor', fr: 'Réalisation, Captation & Montage' },
    description: {
      en: 'High-adrenaline tournament aftermovie combining stage lighting, crowd emotion, and rapid-fire esports editorial pacing.',
      fr: 'Aftermovie de tournoi haute intensité mêlant lumières de scène, ferveur du public et montage esport nerveux.',
    },
    aspect: '16:9',
    highlightTag: 'ESPORTS',
  },
  {
    id: 'cine-redbull-winscup',
    youtubeId: 'OxMVRxGhO9U',
    title: 'Red Bull Wins Cup — Official Best Of',
    client: 'Red Bull / Wins Cup',
    year: '2025',
    duration: '00:31',
    category: { en: 'Sports & Event Aftermovie', fr: 'Sport & Aftermovie Événementiel' },
    role: { en: 'Videographer & Editor', fr: 'Vidéaste & Monteur' },
    description: {
      en: 'High-energy 31-second tournament aftermovie capturing crowd intensity, competitive moments, and fast-paced sports rhythm.',
      fr: 'Aftermovie de tournoi ultra-dynamique de 31 secondes capturant l’intensité de la compétition et l’énergie du public.',
    },
    aspect: '16:9',
    highlightTag: 'SPORTS',
  },
  {
    id: 'cine-mgex',
    youtubeId: 'jo190FW115k',
    title: 'Morocco Gaming Expo — Best Of 2025',
    client: 'Banque Populaire / MGEX Rabat',
    year: '2025',
    duration: '00:23',
    category: { en: 'Brand Activation Recap', fr: 'Activation de Marque' },
    role: { en: 'Videographer & Editor', fr: 'Vidéaste & Monteur' },
    description: {
      en: 'Punchy, fast-cut activation recap filmed on location in Rabat, distilling a multi-day gaming expo into 23 impactful seconds.',
      fr: 'Récapitulatif percutant filmé à Rabat, condensant toute l’énergie du salon Morocco Gaming Expo en 23 secondes intenses.',
    },
    aspect: '16:9',
  },
  {
    id: 'cine-nodt7arek',
    youtubeId: 'ZuC60wGnIpU',
    title: 'Nod T7arek — Short Film',
    client: 'Independent Production',
    year: '2025',
    duration: '00:38',
    category: { en: 'Narrative Short Film', fr: 'Court-Métrage Narratif' },
    role: { en: 'Director & Cinematographer', fr: 'Réalisation & Direction Photo' },
    description: {
      en: 'Atmospheric narrative short exploring visual tension, intentional framing, and dramatic pacing.',
      fr: 'Court-métrage narratif atmosphérique explorant la tension visuelle, le cadrage intentionnel et le rythme dramatique.',
    },
    aspect: '16:9',
    highlightTag: 'CINEMA',
  },
  {
    id: 'cine-b2r-doc',
    youtubeId: 'WEAKnrFY1dY',
    title: 'B2R — Full Documentary',
    client: 'B2R Production',
    year: '2026',
    duration: '11:38',
    category: { en: 'Documentary Film', fr: 'Film Documentaire' },
    role: { en: 'Director, Camera & Editor', fr: 'Réalisation, Captation & Montage' },
    description: {
      en: 'Full-length documentary capturing behind-the-scenes stories, human portraits, and cinematic storytelling.',
      fr: 'Documentaire complet mêlant portraits humains, coulisses de terrain et narration cinématographique.',
    },
    aspect: '16:9',
    highlightTag: 'DOCUMENTARY',
  },
  {
    id: 'cine-geekmaroc-mgex',
    youtubeId: 'vNHhbp4zjq0',
    title: 'Geek Maroc — MGEX Documentary (Pre-Event)',
    client: 'GeekMaroc / MGEX',
    year: '2026',
    duration: '07:20',
    category: { en: 'Event Documentary', fr: 'Documentaire Événementiel' },
    role: { en: 'Director, Videographer & Editor', fr: 'Réalisateur, Vidéaste & Monteur' },
    description: {
      en: 'Inside look at the preparation, build-up, and creative energy leading up to Morocco Gaming Expo.',
      fr: 'Immersion dans les préparatifs, les coulisses et l’énergie précédant le salon Morocco Gaming Expo.',
    },
    aspect: '16:9',
    highlightTag: 'DOCUMENTARY',
  },
  {
    id: 'cine-labelvie-capsule',
    youtubeId: '7NAIUhxdG-c',
    title: 'LabelVie — Corporate Interview Capsule',
    client: 'LabelVie Groupe (BrainBow Agency)',
    year: '2025',
    duration: '03:06',
    category: { en: 'Corporate Reportage', fr: 'Reportage Corporate' },
    role: { en: 'Video Editor', fr: 'Monteur Vidéo' },
    description: {
      en: 'Clean executive interview and corporate reportage edit balancing crisp voice clarity with visual brand polish.',
      fr: 'Montage de reportage et capsule interview corporate alliant clarté sonore et élégance visuelle.',
    },
    aspect: '16:9',
  },
  {
    id: 'cine-atacadao-academy',
    youtubeId: 'Parv2ExRXoQ',
    title: 'Atacadao — Trading Academy',
    client: 'Atacadao (BrainBow Agency)',
    year: '2025',
    duration: '03:44',
    category: { en: 'Brand & Training Film', fr: 'Film Marque & Formation' },
    role: { en: 'Video Editor', fr: 'Monteur Vidéo' },
    description: {
      en: 'Structured corporate training and brand presentation film crafted for Atacadao’s Trading Academy initiative.',
      fr: 'Film corporate et de formation structuré pour le programme Trading Academy d’Atacadao.',
    },
    aspect: '16:9',
  },
];

export function getYoutubeThumb(youtubeId: string, preferred: 'maxres' | 'hq' = 'maxres') {
  if (preferred === 'maxres') {
    return `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`;
  }
  return `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
}
