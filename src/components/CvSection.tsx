import React, { useState } from 'react';
import { Award, Briefcase, Cpu, Download, ExternalLink, FolderGit2 } from 'lucide-react';
import {
  EDUCATION_CERTS,
  EXPERIENCES,
  KEY_PROJECTS_SUMMARY,
  Lang,
  SITE_META,
  TECHNICAL_STACK,
  UI_COPY,
} from '../data/content';
import { SkillIconBadge } from './SkillIcons';
import { ScrollReveal } from './ScrollReveal';

interface CvSectionProps {
  lang: Lang;
}

type CvTab = 'experience' | 'education' | 'skills' | 'projects';

export const CvSection: React.FC<CvSectionProps> = ({ lang }) => {
  const [tab, setTab] = useState<CvTab>('skills');
  const featuredPasses = EXPERIENCES.filter((e) => e.featured);

  const tabs: { key: CvTab; label: string; icon: React.ReactNode }[] = [
    { key: 'experience', label: UI_COPY.cv.tabs.experience[lang], icon: <Briefcase size={14} /> },
    { key: 'education', label: UI_COPY.cv.tabs.education[lang], icon: <Award size={14} /> },
    { key: 'skills', label: UI_COPY.cv.tabs.skills[lang], icon: <Cpu size={14} /> },
    { key: 'projects', label: UI_COPY.cv.tabs.projects[lang], icon: <FolderGit2 size={14} /> },
  ];

  return (
    <section
      id="cv"
      style={{
        padding: 'clamp(3.25rem, 6vw, 5.25rem) 0',
        position: 'relative',
      }}
    >
      <div className="container">
        <ScrollReveal>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1.5rem',
            marginBottom: '2.25rem',
          }}
        >
          <div>
            <span className="pill-eyebrow">{UI_COPY.cv.eyebrow[lang]}</span>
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
              {UI_COPY.cv.headingA[lang]}{' '}
              <span className="text-accent">{UI_COPY.cv.headingB[lang]}</span>
            </h2>
          </div>

          <a
            href={SITE_META.cvPdfPath}
            target="_blank"
            rel="noreferrer"
            download="Younes_Ouchahid_CV.pdf"
            className="btn-black-pill"
          >
            <Download size={15} />
            <span>{UI_COPY.cv.downloadBtn[lang]}</span>
          </a>
        </div>
        </ScrollReveal>

        {/* Highlighted Production Credits Cards */}
        <div className="passes-grid" style={{ marginBottom: '2rem' }}>
          {featuredPasses.map((pass, idx) => (
            <ScrollReveal key={pass.company} delay={idx * 0.07} style={{ display: 'flex' }}>
            <div
              className="midnight-card"
              style={{
                width: '100%',
                borderRadius: '26px',
                padding: '1.45rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '0.9rem',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="font-mono" style={{ fontSize: '0.64rem', color: '#FCA5A5', fontWeight: 700 }}>
                    {pass.badge}
                  </span>
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '0.62rem',
                      padding: '0.2rem 0.55rem',
                      border: '1px solid rgba(255,255,255,0.16)',
                      borderRadius: '999px',
                      color: 'rgba(255,255,255,0.8)',
                    }}
                  >
                    {pass.dates}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.12rem', fontWeight: 700, marginTop: '0.75rem' }}>{pass.company}</h3>
                <div className="font-mono" style={{ fontSize: '0.7rem', color: '#FCA5A5', marginTop: '0.2rem' }}>
                  {pass.role[lang]}
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted-dark)', marginTop: '0.55rem', lineHeight: 1.55 }}>
                  {pass.description[lang]}
                </p>
              </div>

              {pass.link && (
                <a
                  href={pass.link}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    color: '#FFFFFF',
                    background: 'rgba(223, 41, 41, 0.32)',
                    border: '1px solid rgba(223, 41, 41, 0.5)',
                    padding: '0.42rem 0.8rem',
                    borderRadius: '999px',
                    width: 'fit-content',
                  }}
                >
                  <span>{UI_COPY.cv.viewPost[lang]}</span>
                  <ExternalLink size={12} />
                </a>
              )}
            </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Interactive CV Dossier Container */}
        <ScrollReveal delay={0.05}>
        <div
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-light)',
            borderRadius: '30px',
            overflow: 'hidden',
            boxShadow: '0 20px 50px -24px rgba(223, 41, 41, 0.14)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.5rem',
              padding: '0.85rem',
              borderBottom: '1px solid var(--border-light)',
              background: 'var(--bg-surface-alt)',
            }}
          >
            {tabs.map((item) => {
              const active = tab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setTab(item.key)}
                  style={{
                    flex: '1 1 170px',
                    padding: '0.78rem 1rem',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    borderRadius: '999px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    background: active ? 'var(--pill-active-bg)' : 'var(--bg-surface)',
                    color: active ? 'var(--pill-active-text)' : 'var(--text-muted)',
                    border: active ? '1px solid var(--pill-active-bg)' : '1px solid var(--border-light)',
                    transition: 'background 0.2s ease, color 0.2s ease',
                  }}
                >
                  <span style={{ color: active ? '#FCA5A5' : 'var(--accent)' }}>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div style={{ padding: 'clamp(1.25rem, 3vw, 2.25rem)' }}>
            {tab === 'skills' && (
              <div className="cv-two-col">
                {TECHNICAL_STACK.map((tool) => (
                  <div
                    key={tool.id}
                    style={{
                      padding: '1.25rem',
                      background: 'var(--bg-surface-alt)',
                      border: '1px solid var(--border-light)',
                      borderRadius: '22px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                    }}
                  >
                    <SkillIconBadge id={tool.id} size={48} />

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.65rem' }}>
                        <span style={{ fontWeight: 700, fontSize: '0.98rem', color: 'var(--text-ink)' }}>
                          {tool.name}
                        </span>
                        <span className="font-mono text-accent" style={{ fontSize: '0.76rem', fontWeight: 700 }}>
                          {tool.level}%
                        </span>
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.12rem' }}>
                        {tool.category[lang]}
                      </div>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(10, 1fr)',
                          gap: '4px',
                          marginTop: '0.65rem',
                        }}
                      >
                        {Array.from({ length: 10 }).map((_, seg) => {
                          const filled = (seg + 1) * 10 <= tool.level + 4;
                          return (
                            <span
                              key={seg}
                              style={{
                                height: '5px',
                                borderRadius: '99px',
                                background: filled ? 'var(--accent)' : 'var(--seg-empty)',
                              }}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'experience' && (
              <div>
                {EXPERIENCES.map((exp, idx) => (
                  <div
                    key={exp.company + idx}
                    className="cv-exp-row"
                    style={{
                      padding: '1rem 0',
                      borderBottom: idx === EXPERIENCES.length - 1 ? 'none' : '1px solid var(--border-light)',
                    }}
                  >
                    <div className="font-mono text-accent" style={{ fontSize: '0.74rem', fontWeight: 700 }}>
                      {exp.dates}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.98rem', color: 'var(--text-ink)' }}>
                        {exp.company}
                      </div>
                      <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                        {exp.role[lang]}
                      </div>
                    </div>
                    <div>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                        {exp.description[lang]}
                      </p>
                      {exp.link && (
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-accent"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            fontSize: '0.7rem',
                            fontWeight: 700,
                            marginTop: '0.45rem',
                          }}
                        >
                          <span>{UI_COPY.cv.viewPost[lang]}</span>
                          <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'education' && (
              <div className="cv-two-col">
                {EDUCATION_CERTS.map((item) => (
                  <div
                    key={item.title.en}
                    style={{
                      padding: '1.35rem',
                      background: 'var(--bg-surface-alt)',
                      border: '1px solid var(--border-light)',
                      borderRadius: '22px',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <span className="font-mono text-accent" style={{ fontSize: '0.68rem', fontWeight: 700 }}>
                        {item.kind[lang]}
                      </span>
                      <span className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                        {item.year}
                      </span>
                    </div>
                    <h4 style={{ fontSize: '1.06rem', fontWeight: 700, color: 'var(--text-ink)' }}>
                      {item.title[lang]}
                    </h4>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>
                      {item.detail[lang]}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {tab === 'projects' && (
              <div className="cv-two-col">
                {KEY_PROJECTS_SUMMARY.map((proj) => (
                  <div
                    key={proj.title}
                    className="midnight-card"
                    style={{
                      padding: '1.35rem',
                      borderRadius: '22px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                    }}
                  >
                    <div>
                      <span className="font-mono" style={{ fontSize: '0.64rem', color: '#FCA5A5', fontWeight: 700 }}>
                        {proj.tag}
                      </span>
                      <h4 style={{ fontSize: '1.08rem', fontWeight: 700, marginTop: '0.35rem' }}>
                        {proj.title}
                      </h4>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-muted-dark)', marginTop: '0.45rem' }}>
                        {proj.impact[lang]}
                      </p>
                    </div>
                    {proj.link && (
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          fontSize: '0.68rem',
                          color: '#FCA5A5',
                        }}
                      >
                        <span>{UI_COPY.cv.viewPost[lang]}</span>
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        </ScrollReveal>
      </div>

      <style>{`
        .passes-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.25rem;
        }
        .cv-exp-row {
          display: grid;
          grid-template-columns: 140px 270px 1fr;
          gap: 1.25rem;
          align-items: start;
        }
        .cv-two-col {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }
        @media (max-width: 960px) {
          .passes-grid { grid-template-columns: 1fr; }
          .cv-exp-row { grid-template-columns: 1fr; gap: 0.4rem; }
          .cv-two-col { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
};
