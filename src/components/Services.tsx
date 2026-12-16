import React from 'react';
import { ArrowUpRight, Check, Clapperboard, Radio, Scissors, Sparkles } from 'lucide-react';
import { Lang, UI_COPY } from '../data/content';
import { getYoutubeThumb } from '../data/projects';
import { ScrollReveal } from './ScrollReveal';

interface ServicesProps {
  lang: Lang;
}

export const Services: React.FC<ServicesProps> = ({ lang }) => {
  const flagshipCommercial = {
    tag: { en: '16:9 COMMERCIAL & BRAND PRODUCTION', fr: 'PRODUCTION COMMERCIALE 16:9' },
    title: { en: 'Brand Films, Hospitality & Event Recaps', fr: 'Films de Marque, Hôtellerie & Événements' },
    desc: {
      en: 'High-end widescreen productions crafted from script and shot-list to cinema color grading and sound mix—built for brands, hotels, and international expos.',
      fr: 'Productions panoramiques haut de gamme, du scénario et tournage 4K jusqu’à l’étalonnage et le mixage sonore pour marques, hôtels et salons.',
    },
    bullets: {
      en: [
        '4K Cinema Capture, Lighting & Gimbal',
        'Official Best Of & Multi-Day Event Coverage',
        'Color Grading, Sound Design & Final Mastering',
      ],
      fr: [
        'Captation 4K Cinéma, Lumière & Stabilisateur',
        'Films Official Best Of & Couverture Événementielle',
        'Étalonnage, Sound Design & Mastering Final',
      ],
    },
    cta: { en: 'Book a Commercial Shoot', fr: 'Réserver un Tournage' },
    logos: [
      { src: './images/logos/doubletree.png', alt: 'DoubleTree by Hilton' },
      { src: './images/logos/banque-populaire.png', alt: 'Banque Populaire' },
      { src: './images/logos/mge.png', alt: 'Morocco Gaming Expo 2026' },
      { src: './images/logos/radio-2m.png', alt: 'Radio 2M' },
      { src: './images/logos/geek-maroc.png', alt: 'Geek Maroc' },
      { src: './images/logos/mim-textile.png', alt: 'MIM International Textile Fair' },
      { src: './images/logos/true-gamers.png', alt: 'True Gamers' },
      { src: './images/logos/brand-arch.png', alt: 'Client Partner' },
    ],
  };

  const flagshipSocialLive = {
    tag: { en: '9:16 REELS ENGINE & OBS/VMIX LIVE', fr: 'REELS 9:16 & RÉGIE LIVE OBS/VMIX' },
    title: { en: 'High-Retention Reels & Live Broadcasts', fr: 'Reels à Forte Rétention & Live Broadcast' },
    desc: {
      en: 'Scroll-stopping vertical campaigns engineered for Instagram & TikTok growth—plus real-time multi-camera live switching using OBS Studio and vMix.',
      fr: 'Campagnes verticales percutantes conçues pour performer sur Instagram & TikTok — ainsi que régie multi-caméras en direct sous OBS Studio & vMix.',
    },
    bullets: {
      en: [
        'Hook-Driven 9:16 Editing & Kinetic Subtitles',
        'Monthly Agency & Creator Content Retainers',
        'OBS Studio & vMix Live Tournament Broadcasts',
      ],
      fr: [
        'Montage 9:16 Orienté Rétention & Sous-titrage Cinétique',
        'Accompagnement Mensuel Agences & Créateurs',
        'Régie Direct & Tournois sous OBS Studio & vMix',
      ],
    },
    cta: { en: 'Launch a Campaign / Live', fr: 'Lancer une Campagne / Live' },
    thumbs: ['zKPlaXT-flA', 'NQI_6VY8dqg', '6_WpAlpEXZo'],
  };

  const specialistPillars = [
    {
      index: '01',
      icon: <Scissors size={18} />,
      badge: 'PREMIERE PRO',
      title: { en: 'Post-Production & Lead Editing', fr: 'Post-Production & Montage Avancé' },
      desc: {
        en: 'Dedicated editing for agencies, TV/digital outlets, and brands needing clean pacing and fast delivery.',
        fr: 'Montage dédié pour agences, médias et marques exigeant rythme juste et livraison rapide.',
      },
      meta: { en: 'Broadcast & Digital Ready', fr: 'Format TV & Digital' },
    },
    {
      index: '02',
      icon: <Sparkles size={18} />,
      badge: 'AFTER EFFECTS · PS',
      title: { en: 'Motion Graphics & Key Visuals', fr: 'Motion Design & Visuels Clés' },
      desc: {
        en: 'Bespoke kinetic typography, animated lower-thirds, logo stingers, and high-CTR thumbnails.',
        fr: 'Typographie cinétique, habillages animés, intros logo et miniatures haute performance.',
      },
      meta: { en: 'Custom Brand Motion', fr: 'Habillage Sur Mesure' },
    },
    {
      index: '03',
      icon: <Radio size={18} />,
      badge: 'OBS · VMIX · SOUND',
      title: { en: 'Live Event Switching & Audio', fr: 'Régie Live & Prise de Son' },
      desc: {
        en: 'On-site broadcast switching, instant replay routing, boom/lav mic capture, and clean voice mastering.',
        fr: 'Commutation multi-caméras, replay instantané, prise de son plateau et mixage vocal clair.',
      },
      meta: { en: 'Zero-Drop Live Execution', fr: 'Exécution Live Fiable' },
    },
    {
      index: '04',
      icon: <Clapperboard size={18} />,
      badge: 'CERTIFIED STORY',
      title: { en: 'Creative Direction & Scriptwriting', fr: 'Direction Artistique & Scénario' },
      desc: {
        en: 'Certified script structure, visual treatments, and shot-listing so every shoot serves a clear message.',
        fr: 'Écriture de scripts certifiée, notes d’intention et découpage technique orientés résultat.',
      },
      meta: { en: 'Concept to Final Cut', fr: 'Du Concept au Cut Final' },
    },
  ];

  return (
    <section
      id="services"
      style={{ padding: 'clamp(3.25rem, 6vw, 5.25rem) 0', position: 'relative' }}
    >
      <div className="container">
        {/* Header */}
        <ScrollReveal>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1.5rem',
            marginBottom: 'clamp(2rem, 4vw, 2.75rem)',
          }}
        >
          <div>
            <span className="pill-eyebrow">{UI_COPY.services.eyebrow[lang]}</span>
            <h2
              style={{
                marginTop: '0.9rem',
                fontSize: 'clamp(2rem, 4vw, 3.1rem)',
                fontWeight: 700,
                lineHeight: 1.15,
                letterSpacing: '-0.03em',
                color: 'var(--text-ink)',
              }}
            >
              {UI_COPY.services.headingA[lang]}{' '}
              <span className="text-accent">{UI_COPY.services.headingB[lang]}</span>
            </h2>
          </div>

          <p style={{ maxWidth: '420px', color: 'var(--text-muted)', fontSize: '0.98rem' }}>
            {UI_COPY.services.subtitle[lang]}
          </p>
        </div>
        </ScrollReveal>

        {/* TIER 1: TWO FLAGSHIP VISUAL CARDS (Montti-inspired high-impact showcase) */}
        <ScrollReveal delay={0.05}>
        <div className="flagship-services-grid">
          {/* Flagship Left: Crimson Brand & Commercial Production */}
          <div
            style={{
              background: 'linear-gradient(145deg, #DF2929 0%, #991B1B 55%, #450A0A 100%)',
              color: '#FFFFFF',
              borderRadius: '34px',
              padding: 'clamp(1.6rem, 3.5vw, 2.4rem)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.5rem',
              boxShadow: '0 24px 55px -20px rgba(223, 41, 41, 0.38)',
            }}
          >
            <div>
              <span
                className="font-mono"
                style={{
                  display: 'inline-block',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  background: 'rgba(255,255,255,0.16)',
                  padding: '0.32rem 0.75rem',
                  borderRadius: '999px',
                }}
              >
                {flagshipCommercial.tag[lang]}
              </span>

              <h3 style={{ fontSize: 'clamp(1.45rem, 2.5vw, 1.95rem)', fontWeight: 700, lineHeight: 1.2, marginTop: '0.9rem' }}>
                {flagshipCommercial.title[lang]}
              </h3>

              <p style={{ fontSize: '0.94rem', color: 'rgba(255,255,255,0.86)', marginTop: '0.65rem', lineHeight: 1.6 }}>
                {flagshipCommercial.desc[lang]}
              </p>

              {/* Uniform 4×2 Client Logos Grid (all normalized to exact same size & alignment) */}
              <div className="services-logos-grid" style={{ marginTop: '1.25rem' }}>
                {flagshipCommercial.logos.map((logo) => (
                  <div
                    key={logo.src}
                    style={{
                      aspectRatio: '2 / 1',
                      borderRadius: '14px',
                      background: 'rgba(255, 255, 255, 0.96)',
                      border: '1px solid rgba(255, 255, 255, 0.4)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0.35rem 0.5rem',
                      overflow: 'hidden',
                      boxShadow: '0 8px 20px -10px rgba(0, 0, 0, 0.35)',
                    }}
                  >
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      loading="lazy"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        display: 'block',
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {flagshipCommercial.bullets[lang].map((b) => (
                  <li key={b} style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', fontSize: '0.88rem', fontWeight: 500 }}>
                    <Check size={15} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  background: '#FFFFFF',
                  color: '#110D0E',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  padding: '0.88rem 1.5rem',
                  borderRadius: '999px',
                  width: 'fit-content',
                }}
              >
                <span>{flagshipCommercial.cta[lang]}</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          {/* Flagship Right: Midnight Spotlight Social Reels & Live Broadcast */}
          <div
            className="midnight-card"
            style={{
              padding: 'clamp(1.6rem, 3.5vw, 2.4rem)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.5rem',
              boxShadow: '0 24px 55px -20px rgba(14, 10, 11, 0.45)',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    background: 'rgba(223, 41, 41, 0.22)',
                    color: '#FCA5A5',
                    padding: '0.32rem 0.75rem',
                    borderRadius: '999px',
                  }}
                >
                  {flagshipSocialLive.tag[lang]}
                </span>
                <span
                  className="font-mono"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontSize: '0.66rem',
                    color: '#FFFFFF',
                    background: 'rgba(255,255,255,0.08)',
                    padding: '0.28rem 0.65rem',
                    borderRadius: '999px',
                  }}
                >
                  <span className="live-dot" />
                  <span>OBS · vMix</span>
                </span>
              </div>

              <h3 style={{ fontSize: 'clamp(1.45rem, 2.5vw, 1.95rem)', fontWeight: 700, lineHeight: 1.2, marginTop: '0.9rem' }}>
                {flagshipSocialLive.title[lang]}
              </h3>

              <p style={{ fontSize: '0.94rem', color: 'var(--text-muted-dark)', marginTop: '0.65rem', lineHeight: 1.6 }}>
                {flagshipSocialLive.desc[lang]}
              </p>

              {/* 3-Up 9:16 Vertical Reels Strip */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '0.65rem',
                  marginTop: '1.25rem',
                }}
              >
                {flagshipSocialLive.thumbs.map((id, idx) => (
                  <div
                    key={id}
                    style={{
                      aspectRatio: '9 / 12',
                      borderRadius: '14px',
                      overflow: 'hidden',
                      border: idx === 1 ? '1.5px solid #DF2929' : '1px solid rgba(255,255,255,0.16)',
                      background: '#080607',
                    }}
                  >
                    <img
                      src={getYoutubeThumb(id, 'hq')}
                      alt="Vertical reel showcase"
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {flagshipSocialLive.bullets[lang].map((b) => (
                  <li key={b} style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', fontSize: '0.88rem', fontWeight: 500, color: '#F3ECEE' }}>
                    <Check size={15} className="text-accent" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <a href="#contact" className="btn-red-pill" style={{ width: 'fit-content' }}>
                <span>{flagshipSocialLive.cta[lang]}</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
        </ScrollReveal>

        {/* TIER 2: 4 SPECIALIST CAPABILITIES */}
        <div className="specialist-grid" style={{ marginTop: '1.25rem' }}>
          {specialistPillars.map((item, idx) => (
            <ScrollReveal key={item.index} delay={idx * 0.06} style={{ display: 'flex' }}>
            <article className="specialist-card" style={{ width: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '14px',
                    background: 'var(--accent-soft)',
                    color: 'var(--accent)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {item.icon}
                </div>
                <span className="font-mono" style={{ fontSize: '0.66rem', fontWeight: 700, color: 'var(--accent)' }}>
                  {item.badge}
                </span>
              </div>

              <div>
                <h4 style={{ fontSize: '1.08rem', fontWeight: 700, color: 'var(--text-ink)', marginBottom: '0.35rem' }}>
                  {item.title[lang]}
                </h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                  {item.desc[lang]}
                </p>
              </div>

              <div
                style={{
                  marginTop: 'auto',
                  paddingTop: '0.75rem',
                  borderTop: '1px solid var(--border-light)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span className="font-mono" style={{ fontSize: '0.66rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  {item.meta[lang]}
                </span>
                <a href="#contact" aria-label={item.title[lang]} style={{ color: 'var(--accent)' }}>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </article>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <style>{`
        .flagship-services-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.25rem;
        }
        .services-logos-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0.65rem;
        }
        .specialist-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1.1rem;
        }
        .specialist-card {
          background: var(--bg-surface);
          border: 1px solid var(--border-light);
          border-radius: 26px;
          padding: 1.3rem;
          display: flex;
          flex-direction: column;
          gap: 0.9rem;
          transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
        }
        .specialist-card:hover {
          transform: translateY(-3px);
          border-color: rgba(223, 41, 41, 0.45);
          box-shadow: 0 18px 36px -20px rgba(223, 41, 41, 0.22);
        }
        @media (max-width: 1024px) {
          .specialist-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 860px) {
          .flagship-services-grid { grid-template-columns: minmax(0, 1fr); }
        }
        @media (max-width: 580px) {
          .specialist-grid { grid-template-columns: minmax(0, 1fr); }
          .services-logos-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
      `}</style>
    </section>
  );
};
