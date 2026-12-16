import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { Lang, SITE_META, UI_COPY } from '../data/content';
import { BrandMark } from './BrandMark';
import { ScrollReveal } from './ScrollReveal';

interface ContactProps {
  lang: Lang;
}

export const Contact: React.FC<ContactProps> = ({ lang }) => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${SITE_META.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Single Visual Inquiry] ${projectType || 'New Project'} — ${name || 'Client'}`
    );
    const body = encodeURIComponent(
      `Name / Brand: ${name}\nEmail: ${email}\nProject Type: ${projectType}\n\nBrief:\n${message}`
    );
    window.location.href = `mailto:${SITE_META.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const directChannels = [
    {
      label: 'Gmail',
      handle: SITE_META.email,
      href: `mailto:${SITE_META.email}`,
      icon: <Mail size={18} />,
    },
    {
      label: 'WhatsApp',
      handle: SITE_META.phone,
      href: SITE_META.whatsappUrl,
      icon: <MessageCircle size={18} />,
    },
  ];

  return (
    <section
      id="contact"
      style={{ paddingTop: 'clamp(2.5rem, 5vw, 4rem)', paddingBottom: '2.5rem', position: 'relative' }}
    >
      <div className="container">
        {/* Lifted Red-Outlined CTA Card */}
        <ScrollReveal>
          <div className="final-card" style={{ padding: 'clamp(1.75rem, 4.5vw, 3.5rem)' }}>
            <div className="contact-grid">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
                <span className="pill-eyebrow" style={{ width: 'fit-content' }}>
                  {UI_COPY.contact.eyebrow[lang]}
                </span>

                <h2
                  style={{
                    fontSize: 'clamp(2.1rem, 4.2vw, 3.35rem)',
                    fontWeight: 700,
                    lineHeight: 1.12,
                    letterSpacing: '-0.03em',
                    color: 'var(--text-ink)',
                  }}
                >
                  {UI_COPY.contact.headingA[lang]} <br />
                  <span className="text-accent">{UI_COPY.contact.headingB[lang]}</span>
                </h2>

                <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', maxWidth: '460px', lineHeight: 1.65 }}>
                  {UI_COPY.contact.subtitle[lang]}
                </p>

                {/* Email Copy Card */}
                <div
                  style={{
                    background: 'var(--bg-surface-alt)',
                    border: '1px solid var(--border-light)',
                    borderRadius: '18px',
                    padding: '0.9rem 1.1rem',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <Mail size={18} className="text-accent" />
                    <a
                      href={`mailto:${SITE_META.email}`}
                      className="font-mono"
                      style={{ fontSize: '0.82rem', fontWeight: 600, wordBreak: 'break-all', color: 'var(--text-ink)' }}
                    >
                      {SITE_META.email}
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      padding: '0.45rem 0.9rem',
                      borderRadius: '999px',
                      background: copied ? '#14a86b' : '#110D0E',
                      color: '#fff',
                    }}
                  >
                    {copied ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copied ? UI_COPY.contact.copied[lang] : UI_COPY.contact.copyEmail[lang]}</span>
                  </button>
                </div>

                {/* Direct Channels: ONLY Gmail & WhatsApp */}
                <div className="social-grid">
                  {directChannels.map((ch) => (
                    <a
                      key={ch.label}
                      href={ch.href}
                      target={ch.label === 'WhatsApp' ? '_blank' : undefined}
                      rel={ch.label === 'WhatsApp' ? 'noreferrer' : undefined}
                      className="social-card-red"
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', minWidth: 0 }}>
                        <span className="text-accent" style={{ flexShrink: 0 }}>{ch.icon}</span>
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-ink)' }}>{ch.label}</div>
                          <div
                            className="font-mono"
                            style={{
                              fontSize: '0.68rem',
                              color: 'var(--text-muted)',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {ch.handle}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                    </a>
                  ))}
                </div>
              </div>

              {/* Right: Clean Inquiry Form */}
              <form
                onSubmit={handleSubmit}
                className="midnight-card"
                style={{
                  borderRadius: '26px',
                  padding: 'clamp(1.35rem, 3vw, 2rem)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.95rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 700 }}>{UI_COPY.contact.formTitle[lang]}</h3>
                  <span className="live-dot" />
                </div>

                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={UI_COPY.contact.namePh[lang]}
                  className="red-input"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={UI_COPY.contact.emailPh[lang]}
                  className="red-input"
                />
                <input
                  type="text"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  placeholder={UI_COPY.contact.typePh[lang]}
                  className="red-input"
                />
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={UI_COPY.contact.msgPh[lang]}
                  className="red-input"
                  style={{ resize: 'vertical' }}
                />

                <button type="submit" className="btn-red-pill" style={{ width: '100%' }}>
                  <Send size={15} />
                  <span>{UI_COPY.contact.sendBtn[lang]}</span>
                </button>

                {submitted && (
                  <p className="font-mono" style={{ fontSize: '0.72rem', color: '#4ade80', lineHeight: 1.5 }}>
                    {UI_COPY.contact.sentMsg[lang]}
                  </p>
                )}
              </form>
            </div>
          </div>
        </ScrollReveal>

        {/* Minimal Single-Row Footer */}
        <footer
          style={{
            marginTop: '3rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid var(--border-light)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <BrandMark size={24} />
            <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-ink)' }}>
              © {new Date().getFullYear()} {SITE_META.personName} · {SITE_META.brandName}
            </span>
          </div>

          <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            {SITE_META.location[lang]} · FILMMAKING & CREATIVE DIRECTION
          </div>
        </footer>
      </div>

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1.05fr 1fr;
          gap: clamp(1.75rem, 4.5vw, 3.5rem);
          align-items: start;
        }
        .social-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.75rem;
        }
        .social-card-red {
          background: var(--bg-surface-alt);
          border: 1px solid var(--border-light);
          border-radius: 16px;
          padding: 0.95rem 1.05rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          transition: border-color 0.22s ease, transform 0.22s ease;
        }
        .social-card-red:hover {
          border-color: var(--accent);
          transform: translateY(-2px);
        }
        .red-input {
          width: 100%;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 14px;
          padding: 0.88rem 1rem;
          color: #FFFFFF;
          font-family: var(--font-body);
          font-size: 0.92rem;
          outline: none;
          transition: border-color 0.2s ease;
        }
        .red-input:focus {
          border-color: var(--accent-bright);
        }
        .red-input::placeholder {
          color: rgba(179, 167, 170, 0.72);
        }
        @media (max-width: 920px) {
          .contact-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 540px) {
          .social-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
};
