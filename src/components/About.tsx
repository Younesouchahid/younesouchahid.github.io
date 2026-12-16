import React, { useState } from 'react';
import { CheckCircle2, Film } from 'lucide-react';
import { DISCIPLINES, Lang, UI_COPY } from '../data/content';
import { ScrollReveal } from './ScrollReveal';

interface AboutProps {
  lang: Lang;
}

export const About: React.FC<AboutProps> = ({ lang }) => {
  const [activeId, setActiveId] = useState(DISCIPLINES[0].id);
  const activeDiscipline = DISCIPLINES.find((d) => d.id === activeId) ?? DISCIPLINES[0];

  return (
    <section
      id="about"
      style={{
        padding: 'clamp(3.25rem, 6vw, 5.25rem) 0',
        position: 'relative',
      }}
    >
      <div className="container">
        <ScrollReveal>
        <div
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-light)',
            borderRadius: '36px',
            padding: 'clamp(1.75rem, 4.5vw, 3.5rem)',
            boxShadow: '0 20px 50px -24px rgba(223, 41, 41, 0.14)',
          }}
        >
          <div style={{ marginBottom: '2.25rem' }}>
            <span className="pill-eyebrow">{UI_COPY.about.eyebrow[lang]}</span>
            <h2
              style={{
                marginTop: '1rem',
                fontSize: 'clamp(2rem, 4vw, 3.1rem)',
                fontWeight: 700,
                lineHeight: 1.15,
                letterSpacing: '-0.03em',
                color: 'var(--text-ink)',
              }}
            >
              {UI_COPY.about.headingA[lang]}{' '}
              <span className="text-accent">{UI_COPY.about.headingB[lang]}</span>
            </h2>
          </div>

          <div className="about-grid">
            {/* LEFT: Bigger & Centered Keyed On-Set Headset Portrait */}
            <div
              className="midnight-card"
              style={{
                position: 'relative',
                overflow: 'hidden',
                paddingTop: '1.25rem',
                minHeight: '460px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-end',
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '1rem',
                  left: '1.35rem',
                  fontSize: '2.5rem',
                  fontWeight: 800,
                  color: 'rgba(255,255,255,0.06)',
                  pointerEvents: 'none',
                }}
              >
                ON SET
              </div>

              <img
                src="./images/about-portrait.png"
                alt="Younes Ouchahid with production intercom headset"
                style={{
                  position: 'relative',
                  zIndex: 2,
                  width: '88%',
                  maxWidth: '340px',
                  maxHeight: '455px',
                  objectFit: 'contain',
                  objectPosition: 'bottom center',
                  margin: '0 auto',
                  display: 'block',
                }}
              />

              <div
                className="font-mono"
                style={{
                  position: 'absolute',
                  bottom: '1.1rem',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  zIndex: 3,
                  background: 'var(--grad-brand)',
                  color: '#fff',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  padding: '0.4rem 0.95rem',
                  borderRadius: '999px',
                  whiteSpace: 'nowrap',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
                }}
              >
                LIVE BROADCAST · DIRECTOR
              </div>
            </div>

            {/* RIGHT: Narrative + Interactive 6-Discipline Matrix */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem', minWidth: 0 }}>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.7, color: 'var(--text-ink)', fontWeight: 500 }}>
                {UI_COPY.about.bio1[lang]}
              </p>
              <p style={{ fontSize: '0.96rem', lineHeight: 1.7, color: 'var(--text-muted)' }}>
                {UI_COPY.about.bio2[lang]}
              </p>

              <div>
                <div
                  className="font-mono"
                  style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginBottom: '0.75rem', fontWeight: 700 }}
                >
                  {UI_COPY.about.matrixLabel[lang]}
                </div>

                <div className="discipline-pills">
                  {DISCIPLINES.map((item) => {
                    const active = item.id === activeId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveId(item.id)}
                        onMouseEnter={() => setActiveId(item.id)}
                        style={{
                          textAlign: 'left',
                          padding: '0.78rem 0.95rem',
                          borderRadius: '18px',
                          border: active ? '1.5px solid var(--accent)' : '1px solid var(--border-light)',
                          background: active ? '#110D0E' : 'var(--bg-surface-alt)',
                          color: active ? '#FFFFFF' : 'var(--text-ink)',
                          transition: 'background 0.2s ease, border-color 0.2s ease, color 0.2s ease',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.2rem',
                        }}
                      >
                        <span
                          className="font-mono"
                          style={{
                            fontSize: '0.62rem',
                            color: active ? '#FCA5A5' : 'var(--accent)',
                            fontWeight: 700,
                          }}
                        >
                          {item.code}
                        </span>
                        <span style={{ fontSize: '0.84rem', fontWeight: 700, lineHeight: 1.25 }}>
                          {item.title[lang]}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div
                  className="midnight-card"
                  style={{
                    marginTop: '1rem',
                    padding: '1.35rem 1.5rem',
                    borderRadius: '22px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.45rem',
                    }}
                  >
                    <span style={{ fontSize: '1.08rem', fontWeight: 700 }}>{activeDiscipline.title[lang]}</span>
                    <Film size={17} style={{ color: '#FCA5A5' }} />
                  </div>

                  <p style={{ fontSize: '0.9rem', color: '#E2D4D6', lineHeight: 1.6 }}>
                    {activeDiscipline.summary[lang]}
                  </p>

                  <div
                    style={{
                      marginTop: '0.9rem',
                      paddingTop: '0.85rem',
                      borderTop: '1px solid rgba(255,255,255,0.12)',
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                    }}
                  >
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {activeDiscipline.deliverables[lang].map((del) => (
                        <span
                          key={del}
                          className="font-mono"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            fontSize: '0.68rem',
                            background: 'rgba(255,255,255,0.08)',
                            padding: '0.28rem 0.6rem',
                            borderRadius: '999px',
                          }}
                        >
                          <CheckCircle2 size={11} style={{ color: '#FCA5A5' }} />
                          {del}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono" style={{ fontSize: '0.68rem', color: '#FCA5A5' }}>
                      {activeDiscipline.tools}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </ScrollReveal>
      </div>

      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: minmax(260px, 380px) minmax(0, 1fr);
          gap: clamp(1.75rem, 4vw, 3.5rem);
          align-items: start;
        }
        .discipline-pills {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.65rem;
        }
        @media (max-width: 960px) {
          .about-grid { grid-template-columns: minmax(0, 1fr); }
        }
        @media (max-width: 640px) {
          .discipline-pills { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </section>
  );
};
