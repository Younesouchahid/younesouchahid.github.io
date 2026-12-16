import React, { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Lang, SITE_META, UI_COPY } from '../data/content';
import { BrandMark } from './BrandMark';
import type { ThemeMode } from '../App';

interface NavbarProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, setLang, theme, toggleTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const links = [
    { href: '#about', label: UI_COPY.nav.about[lang] },
    { href: '#services', label: UI_COPY.nav.services[lang] },
    { href: '#work', label: UI_COPY.nav.work[lang] },
    { href: '#cv', label: UI_COPY.nav.cv[lang] },
  ];

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          height: '74px',
          display: 'flex',
          alignItems: 'center',
          background: 'var(--bg-nav)',
          borderBottom: '1px solid var(--border-light)',
          transition: 'background 0.25s ease, border-color 0.25s ease',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.85rem',
          }}
        >
          {/* Left: Brand Lockup */}
          <a href="#hero" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.7rem' }}>
            <BrandMark size={30} />
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.05 }}>
              <span style={{ fontSize: '0.96rem', fontWeight: 700, letterSpacing: '-0.01em', color: 'var(--text-ink)' }}>
                {SITE_META.personName}
              </span>
              <span className="font-mono" style={{ fontSize: '0.62rem', color: 'var(--accent)', fontWeight: 700 }}>
                SINGLE VISUAL
              </span>
            </div>
          </a>

          {/* Center: Pill Navigation */}
          <nav
            className="desktop-nav"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-light)',
              borderRadius: '999px',
              padding: '0.32rem 0.45rem',
              boxShadow: '0 8px 20px -12px rgba(223, 41, 41, 0.16)',
            }}
          >
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-pill-link"
                style={{
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  color: 'var(--text-ink)',
                  padding: '0.42rem 0.95rem',
                  borderRadius: '999px',
                  transition: 'background 0.2s ease, color 0.2s ease',
                }}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              style={{
                fontSize: '0.88rem',
                fontWeight: 700,
                color: 'var(--accent)',
                padding: '0.42rem 0.95rem',
                borderRadius: '999px',
              }}
            >
              {UI_COPY.nav.contact[lang]}
            </a>
          </nav>

          {/* Right: Dark Mode Icon + Language Switcher + Mobile Menu */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
              className="theme-toggle-btn"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '999px',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-light)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: theme === 'dark' ? '#FBBF24' : 'var(--text-ink)',
                transition: 'border-color 0.2s ease, background 0.2s ease, transform 0.2s ease',
              }}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <div
              role="group"
              aria-label="Language switcher"
              style={{
                display: 'inline-flex',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-light)',
                borderRadius: '999px',
                padding: '0.24rem',
              }}
            >
              {(['fr', 'en'] as Lang[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  style={{
                    padding: '0.32rem 0.68rem',
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    borderRadius: '999px',
                    background: lang === code ? 'var(--pill-active-bg)' : 'transparent',
                    color: lang === code ? 'var(--pill-active-text)' : 'var(--text-muted)',
                    transition: 'background 0.2s ease, color 0.2s ease',
                  }}
                >
                  {code}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="mobile-menu-btn"
              aria-label="Toggle menu"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '999px',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-light)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-ink)',
              }}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {/* Smooth GPU Scroll Progress Line */}
        <motion.div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '2.5px',
            background: 'var(--grad-red-warm)',
            transformOrigin: 'left',
            scaleX,
            pointerEvents: 'none',
          }}
        />
      </header>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            top: '74px',
            zIndex: 49,
            background: 'var(--bg-page)',
            padding: '2rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}
        >
          {links.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontSize: '1.5rem',
                fontWeight: 700,
                paddingBottom: '0.9rem',
                borderBottom: '1px solid var(--border-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                color: 'var(--text-ink)',
              }}
            >
              <span>{item.label}</span>
              <span className="font-mono text-accent" style={{ fontSize: '0.8rem' }}>
                0{idx + 2}
              </span>
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="btn-red-pill"
            style={{ marginTop: '0.75rem', width: '100%' }}
          >
            {UI_COPY.nav.contact[lang]}
          </a>
        </div>
      )}

      <style>{`
        .nav-pill-link:hover {
          background: var(--accent-soft);
          color: var(--accent) !important;
        }
        .theme-toggle-btn:hover {
          border-color: var(--accent) !important;
          transform: translateY(-1px);
        }
        .mobile-menu-btn { display: none !important; }
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: inline-flex !important; }
        }
      `}</style>
    </>
  );
};
