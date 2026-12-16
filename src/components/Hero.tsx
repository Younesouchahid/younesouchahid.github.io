import React from 'react';
import { motion } from 'framer-motion';
import { Download, Play } from 'lucide-react';
import { Lang, SITE_META, UI_COPY } from '../data/content';
import { SkillIconBadge } from './SkillIcons';
import { ScrollReveal } from './ScrollReveal';

interface HeroProps {
  lang: Lang;
}

export const Hero: React.FC<HeroProps> = ({ lang }) => {
  return (
    <section
      id="hero"
      style={{
        paddingTop: '112px',
        paddingBottom: '3.25rem',
        position: 'relative',
      }}
    >
      <div className="container">
        <div className="hero-grid">
          {/* LEFT: Clean Studio Portrait Card (right-facing) */}
          <motion.div
            initial={{ opacity: 0.92, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            style={{ position: 'relative', minWidth: 0, width: '100%' }}
          >
            <div
              className="hero-portrait-card"
              style={{
                position: 'relative',
                borderRadius: '32px',
                overflow: 'hidden',
                background: '#0E0A0B',
                border: '1px solid rgba(223, 41, 41, 0.25)',
                aspectRatio: '4 / 5',
                width: '100%',
                maxWidth: '430px',
                margin: '0 auto',
                boxShadow: '0 24px 60px -20px rgba(223, 41, 41, 0.24)',
              }}
            >
              <img
                src="./images/hero-portrait.webp"
                alt="Younes Ouchahid — Filmmaker, Video Editor & Creative Director"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center top',
                }}
              />

              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, rgba(14,10,11,0.06) 0%, rgba(14,10,11,0) 50%, rgba(14,10,11,0.86) 100%)',
                  pointerEvents: 'none',
                }}
              />

              {/* Floating software badges */}
              <div
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  display: 'flex',
                  gap: '0.45rem',
                  zIndex: 3,
                }}
              >
                <div style={{ transform: 'rotate(6deg)' }}>
                  <SkillIconBadge id="premiere" size={34} />
                </div>
                <div style={{ transform: 'rotate(-6deg)' }}>
                  <SkillIconBadge id="aftereffects" size={34} />
                </div>
              </div>

              {/* Bottom badge inside portrait */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '1.15rem',
                  left: '1.2rem',
                  right: '1.2rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  color: '#FFFFFF',
                }}
              >
                <div>
                  <div className="font-mono" style={{ fontSize: '0.66rem', color: '#FCA5A5', fontWeight: 700 }}>
                    SINGLE VISUAL
                  </div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 700 }}>Younes Ouchahid</div>
                </div>
                <span
                  className="font-mono"
                  style={{
                    background: 'var(--accent)',
                    color: '#FFFFFF',
                    fontSize: '0.66rem',
                    fontWeight: 700,
                    padding: '0.32rem 0.65rem',
                    borderRadius: '999px',
                  }}
                >
                  24FPS · 4K
                </span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Clean Geometric Typography */}
          <motion.div
            initial={{ opacity: 0.92, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem', minWidth: 0 }}
          >
            <div className="pill-eyebrow" style={{ width: 'fit-content', maxWidth: '100%' }}>
              <span className="live-dot" style={{ flexShrink: 0 }} />
              <span>{UI_COPY.hero.status[lang]}</span>
            </div>

            <div>
              <h1
                className="hero-title"
                style={{
                  fontSize: 'clamp(2.2rem, 4.5vw, 3.9rem)',
                  fontWeight: 700,
                  lineHeight: 1.15,
                  letterSpacing: '-0.035em',
                  color: 'var(--text-ink)',
                }}
              >
                {UI_COPY.hero.headlineBefore[lang]}
                <span
                  style={{
                    color: 'var(--accent)',
                    textDecoration: 'underline',
                    textDecorationThickness: '3px',
                    textUnderlineOffset: '7px',
                  }}
                >
                  {UI_COPY.hero.headlineHighlight[lang]}
                </span>
                {UI_COPY.hero.headlineAfter[lang]}
              </h1>

              <p
                style={{
                  marginTop: '0.9rem',
                  fontSize: '1rem',
                  fontWeight: 600,
                  color: 'var(--text-muted)',
                }}
              >
                {UI_COPY.hero.roleLine[lang]}
              </p>
            </div>

            <p
              style={{
                fontSize: 'clamp(1rem, 1.35vw, 1.15rem)',
                color: 'var(--text-muted)',
                maxWidth: '580px',
                lineHeight: 1.68,
              }}
            >
              {UI_COPY.hero.intro[lang]}
            </p>

            {/* Pill CTAs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', paddingTop: '0.25rem' }}>
              <a href="#work" className="btn-red-pill">
                <Play size={15} fill="currentColor" />
                <span>{UI_COPY.hero.ctaPrimary[lang]}</span>
              </a>
              <a
                href={SITE_META.cvPdfPath}
                target="_blank"
                rel="noreferrer"
                className="btn-soft-pill"
              >
                <Download size={15} />
                <span>{UI_COPY.hero.ctaSecondary[lang]}</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* 4-column KPI Bar with 1px dividers */}
        <ScrollReveal delay={0.08}>
        <div className="kpi-bar" style={{ marginTop: 'clamp(2.5rem, 5vw, 3.75rem)' }}>
          {UI_COPY.hero.kpis.map((kpi, idx) => (
            <div
              key={kpi.value}
              className="kpi-cell"
              style={{
                borderRight: idx < UI_COPY.hero.kpis.length - 1 ? '1px solid var(--border-light)' : 'none',
              }}
            >
              <div
                style={{
                  fontSize: 'clamp(1.65rem, 2.8vw, 2.25rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  color: 'var(--accent)',
                }}
              >
                {kpi.value}
              </div>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)', fontWeight: 500, marginTop: '0.15rem' }}>
                {kpi.label[lang]}
              </div>
            </div>
          ))}
        </div>
        </ScrollReveal>
      </div>

      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: minmax(280px, 420px) minmax(0, 1fr);
          align-items: center;
          gap: clamp(2rem, 5vw, 4.25rem);
        }
        .kpi-bar {
          background: var(--bg-surface);
          border: 1px solid var(--border-light);
          border-radius: 28px;
          padding: 1.5rem 1rem;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          box-shadow: 0 14px 36px -22px rgba(223, 41, 41, 0.18);
        }
        .kpi-cell {
          text-align: center;
          padding: 0.4rem 0.75rem;
        }
        @media (max-width: 920px) {
          .hero-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 2rem;
          }
          .kpi-bar {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
          }
          .kpi-cell {
            border-right: none !important;
          }
        }
      `}</style>
    </section>
  );
};
