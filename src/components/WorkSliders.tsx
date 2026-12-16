import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, Pause, Play, X } from 'lucide-react';
import { Lang, UI_COPY } from '../data/content';
import {
  CINEMATIC_PROJECTS,
  REELS_PROJECTS,
  VideoProject,
  getYoutubeThumb,
} from '../data/projects';
import { ScrollReveal } from './ScrollReveal';

interface WorkSlidersProps {
  lang: Lang;
}

const SmartThumb: React.FC<{
  youtubeId: string;
  alt: string;
  preferred?: 'maxres' | 'hq';
  style?: React.CSSProperties;
}> = ({ youtubeId, alt, preferred = 'maxres', style }) => {
  const [src, setSrc] = useState(getYoutubeThumb(youtubeId, preferred));

  useEffect(() => {
    setSrc(getYoutubeThumb(youtubeId, preferred));
  }, [youtubeId, preferred]);

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => {
        const fallback = getYoutubeThumb(youtubeId, 'hq');
        if (src !== fallback) setSrc(fallback);
      }}
      style={style}
    />
  );
};

export const WorkSliders: React.FC<WorkSlidersProps> = ({ lang }) => {
  // Slider A (9:16) auto-rotating marquee state
  const [reelsAuto, setReelsAuto] = useState(true);
  const [reelsHover, setReelsHover] = useState(false);

  // Slider B (16:9) auto-advancing showcase state
  const [cineIndex, setCineIndex] = useState(0);
  const [cineAuto, setCineAuto] = useState(true);
  const [cineHover, setCineHover] = useState(false);
  const [inlinePlayingId, setInlinePlayingId] = useState<string | null>(null);
  const cineStripRef = useRef<HTMLDivElement>(null);

  // Shared Cinema Lightbox Modal
  const [modalVideo, setModalVideo] = useState<VideoProject | null>(null);

  const activeCine = CINEMATIC_PROJECTS[cineIndex];
  const isCinePaused = !cineAuto || cineHover || Boolean(inlinePlayingId) || Boolean(modalVideo);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalVideo(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Auto-rotate Slider B every 4.8s when not paused or playing
  useEffect(() => {
    if (isCinePaused) return;
    const timer = window.setInterval(() => {
      setCineIndex((prev) => (prev + 1) % CINEMATIC_PROJECTS.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [isCinePaused]);

  const selectCineSlide = (idx: number) => {
    const wrapped = (idx + CINEMATIC_PROJECTS.length) % CINEMATIC_PROJECTS.length;
    setCineIndex(wrapped);
    setInlinePlayingId(null);
    const strip = cineStripRef.current;
    const thumb = strip?.children[wrapped] as HTMLElement | undefined;
    if (strip && thumb) {
      strip.scrollTo({
        left: thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2,
        behavior: 'smooth',
      });
    }
  };

  const loopReels = [...REELS_PROJECTS, ...REELS_PROJECTS];

  return (
    <section
      id="work"
      style={{
        padding: 'clamp(3.25rem, 6vw, 5.25rem) 0',
        position: 'relative',
      }}
    >
      <div className="container">
        {/* Section Heading */}
        <ScrollReveal>
        <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto clamp(2.25rem, 4.5vw, 3.5rem)' }}>
          <span className="pill-eyebrow">{UI_COPY.work.eyebrow[lang]}</span>
          <h2
            style={{
              marginTop: '0.9rem',
              fontSize: 'clamp(2.1rem, 4.4vw, 3.35rem)',
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
              color: 'var(--text-ink)',
            }}
          >
            {UI_COPY.work.headingA[lang]}{' '}
            <span className="text-accent">{UI_COPY.work.headingB[lang]}</span>
          </h2>
        </div>
        </ScrollReveal>

        {/* ============================================================
            SLIDER A — AUTO-ROTATING 9:16 REELS CAROUSEL
           ============================================================ */}
        <ScrollReveal delay={0.05}>
        <div
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-light)',
            borderRadius: '34px',
            padding: 'clamp(1.5rem, 3.5vw, 2.5rem)',
            marginBottom: 'clamp(2rem, 4vw, 3rem)',
            boxShadow: '0 20px 50px -24px rgba(223, 41, 41, 0.14)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              marginBottom: '1.5rem',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem' }}>
                <span
                  className="font-mono"
                  style={{
                    background: 'var(--accent-soft)',
                    color: '#DF2929',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    padding: '0.26rem 0.65rem',
                    borderRadius: '999px',
                  }}
                >
                  9:16 REELS
                </span>
                <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  {REELS_PROJECTS.length} PROJECTS
                </span>
              </div>
              <h3 style={{ fontSize: 'clamp(1.35rem, 2.4vw, 1.85rem)', fontWeight: 700, color: 'var(--text-ink)' }}>
                {UI_COPY.work.sliderATitle[lang]}
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginTop: '0.2rem' }}>
                {UI_COPY.work.sliderASub[lang]}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setReelsAuto((v) => !v)}
              className="font-mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.5rem 0.9rem',
                borderRadius: '999px',
                fontSize: '0.7rem',
                fontWeight: 700,
                background: reelsAuto ? 'var(--pill-active-bg)' : 'var(--accent-soft)',
                color: reelsAuto ? 'var(--pill-active-text)' : 'var(--accent)',
              }}
            >
              {reelsAuto ? <Pause size={13} /> : <Play size={13} />}
              <span>{reelsAuto ? UI_COPY.work.autoPlayOn[lang] : UI_COPY.work.paused[lang]}</span>
            </button>
          </div>

          {/* Smooth GPU Infinite Auto-Rotating 9:16 Track */}
          <div
            className="marquee-wrapper"
            onMouseEnter={() => setReelsHover(true)}
            onMouseLeave={() => setReelsHover(false)}
          >
            <div className={`reels-marquee-track ${!reelsAuto || reelsHover || modalVideo ? 'paused' : ''}`}>
              {loopReels.map((project, idx) => (
                <div
                  key={`${project.id}-${idx}`}
                  className="reel-card-red"
                  onClick={() => setModalVideo(project)}
                >
                  <div
                    style={{
                      position: 'relative',
                      width: '100%',
                      aspectRatio: '9 / 16',
                      overflow: 'hidden',
                      borderRadius: '20px',
                      background: '#0E0A0B',
                    }}
                  >
                    <SmartThumb
                      youtubeId={project.youtubeId}
                      alt={project.title}
                      preferred="hq"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.45s ease',
                      }}
                    />

                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        pointerEvents: 'none',
                        background:
                          'linear-gradient(180deg, rgba(14,10,11,0.4) 0%, rgba(14,10,11,0.05) 45%, rgba(14,10,11,0.92) 100%)',
                      }}
                    />

                    <div
                      style={{
                        position: 'absolute',
                        top: '0.85rem',
                        left: '0.85rem',
                        right: '0.85rem',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        pointerEvents: 'none',
                      }}
                    >
                      <span
                        className="font-mono"
                        style={{
                          fontSize: '0.62rem',
                          color: '#fff',
                          background: 'rgba(14,10,11,0.72)',
                          padding: '0.25rem 0.55rem',
                          borderRadius: '999px',
                        }}
                      >
                        9:16
                      </span>
                      <span
                        className="font-mono"
                        style={{
                          fontSize: '0.62rem',
                          color: '#fff',
                          background: project.highlightTag ? 'var(--accent)' : 'rgba(14,10,11,0.72)',
                          padding: '0.25rem 0.55rem',
                          borderRadius: '999px',
                        }}
                      >
                        {project.highlightTag ?? project.duration}
                      </span>
                    </div>

                    <div
                      className="reel-play-orb"
                      style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '52px',
                        height: '52px',
                        borderRadius: '999px',
                        background: 'rgba(223, 41, 41, 0.92)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 10px 28px rgba(223, 41, 41, 0.5)',
                        pointerEvents: 'none',
                      }}
                    >
                      <Play size={20} fill="#ffffff" color="#ffffff" style={{ marginLeft: '2px' }} />
                    </div>

                    <div style={{ position: 'absolute', bottom: '0.95rem', left: '0.95rem', right: '0.95rem', color: '#fff', pointerEvents: 'none' }}>
                      <div className="font-mono" style={{ fontSize: '0.62rem', color: '#FCA5A5', fontWeight: 700 }}>
                        {project.category[lang]}
                      </div>
                      <h4 style={{ fontSize: '1.02rem', fontWeight: 700, lineHeight: 1.2, marginTop: '0.2rem' }}>
                        {project.title}
                      </h4>
                      <div className="font-mono" style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.74)', marginTop: '0.35rem' }}>
                        {project.role[lang]}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        </ScrollReveal>

        {/* ============================================================
            SLIDER B — AUTO-ADVANCING 16:9 COMMERCIAL & CINEMATIC STAGE
           ============================================================ */}
        <ScrollReveal delay={0.05}>
        <div
          className="midnight-card"
          style={{ padding: 'clamp(1.5rem, 3.5vw, 2.5rem)' }}
          onMouseEnter={() => setCineHover(true)}
          onMouseLeave={() => setCineHover(false)}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              marginBottom: '1.5rem',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem' }}>
                <span
                  className="font-mono"
                  style={{
                    background: '#FEF2F2',
                    color: '#DF2929',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    padding: '0.26rem 0.65rem',
                    borderRadius: '999px',
                  }}
                >
                  16:9 CINEMA
                </span>
                <span className="font-mono" style={{ fontSize: '0.72rem', color: '#FCA5A5', fontWeight: 700 }}>
                  0{cineIndex + 1} / 0{CINEMATIC_PROJECTS.length}
                </span>
              </div>
              <h3 style={{ fontSize: 'clamp(1.35rem, 2.4vw, 1.85rem)', fontWeight: 700 }}>
                {UI_COPY.work.sliderBTitle[lang]}
              </h3>
              <p style={{ color: 'var(--text-muted-dark)', fontSize: '0.92rem', marginTop: '0.2rem' }}>
                {UI_COPY.work.sliderBSub[lang]}
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <button
                type="button"
                onClick={() => setCineAuto((v) => !v)}
                className="font-mono"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.48rem 0.85rem',
                  borderRadius: '999px',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  background: cineAuto ? 'rgba(223, 41, 41, 0.25)' : 'rgba(255,255,255,0.08)',
                  color: '#FFFFFF',
                  border: '1px solid rgba(255,255,255,0.16)',
                }}
              >
                {cineAuto ? <Pause size={12} /> : <Play size={12} />}
                <span>{cineAuto ? UI_COPY.work.autoPlayOn[lang] : UI_COPY.work.paused[lang]}</span>
              </button>
              <button
                type="button"
                aria-label="Previous cinematic project"
                onClick={() => selectCineSlide(cineIndex - 1)}
                className="slider-circle-btn"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                aria-label="Next cinematic project"
                onClick={() => selectCineSlide(cineIndex + 1)}
                className="slider-circle-btn"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Theatrical Main Stage */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCine.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="cine-stage-grid"
            >
              <div
                style={{
                  position: 'relative',
                  aspectRatio: '16 / 9',
                  width: '100%',
                  borderRadius: '22px',
                  overflow: 'hidden',
                  background: '#060405',
                  border: '1px solid rgba(255,255,255,0.14)',
                }}
              >
                {inlinePlayingId === activeCine.id ? (
                  <iframe
                    title={activeCine.title}
                    src={`https://www.youtube-nocookie.com/embed/${activeCine.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{ width: '100%', height: '100%', border: 'none' }}
                  />
                ) : (
                  <div
                    onClick={() => setInlinePlayingId(activeCine.id)}
                    style={{ position: 'relative', width: '100%', height: '100%', cursor: 'pointer' }}
                  >
                    <SmartThumb
                      youtubeId={activeCine.youtubeId}
                      alt={activeCine.title}
                      preferred="maxres"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        pointerEvents: 'none',
                        background:
                          'linear-gradient(180deg, rgba(14,10,11,0.2) 0%, rgba(14,10,11,0.12) 50%, rgba(14,10,11,0.75) 100%)',
                      }}
                    />

                    <div
                      className="font-mono"
                      style={{
                        position: 'absolute',
                        top: '0.9rem',
                        left: '0.9rem',
                        pointerEvents: 'none',
                        background: 'rgba(14,10,11,0.78)',
                        border: '1px solid rgba(255,255,255,0.16)',
                        padding: '0.32rem 0.7rem',
                        borderRadius: '999px',
                        fontSize: '0.68rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                      }}
                    >
                      <span className="live-dot" />
                      <span>{activeCine.duration}</span>
                    </div>

                    <div
                      style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        pointerEvents: 'none',
                        width: '70px',
                        height: '70px',
                        borderRadius: '999px',
                        background: 'var(--grad-brand)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 0 0 12px rgba(223, 41, 41, 0.22), 0 18px 40px rgba(0,0,0,0.5)',
                      }}
                    >
                      <Play size={26} fill="#fff" color="#fff" style={{ marginLeft: '3px' }} />
                    </div>
                  </div>
                )}
              </div>

              {/* Director Slate Info */}
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.15rem' }}>
                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.75rem' }}>
                    <span
                      className="font-mono"
                      style={{
                        fontSize: '0.66rem',
                        color: '#FCA5A5',
                        background: 'rgba(223, 41, 41, 0.22)',
                        padding: '0.26rem 0.65rem',
                        borderRadius: '999px',
                      }}
                    >
                      {activeCine.category[lang]}
                    </span>
                    <span
                      className="font-mono"
                      style={{
                        fontSize: '0.66rem',
                        color: 'var(--text-muted-dark)',
                        border: '1px solid rgba(255,255,255,0.14)',
                        padding: '0.26rem 0.65rem',
                        borderRadius: '999px',
                      }}
                    >
                      {activeCine.year}
                    </span>
                  </div>

                  <h4 style={{ fontSize: 'clamp(1.4rem, 2.3vw, 1.9rem)', fontWeight: 700, lineHeight: 1.18 }}>
                    {activeCine.title}
                  </h4>

                  <p style={{ marginTop: '0.75rem', fontSize: '0.94rem', color: 'var(--text-muted-dark)', lineHeight: 1.65 }}>
                    {activeCine.description[lang]}
                  </p>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '0.85rem',
                    padding: '0.95rem 0',
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                    borderBottom: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  <div>
                    <div className="font-mono" style={{ fontSize: '0.62rem', color: 'var(--text-muted-dark)' }}>
                      CLIENT
                    </div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600, marginTop: '0.15rem' }}>
                      {activeCine.client}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono" style={{ fontSize: '0.62rem', color: 'var(--text-muted-dark)' }}>
                      ROLE
                    </div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600, marginTop: '0.15rem' }}>
                      {activeCine.role[lang]}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                  <button
                    type="button"
                    onClick={() => setModalVideo(activeCine)}
                    className="btn-red-pill"
                    style={{ flex: 1 }}
                  >
                    <Play size={14} fill="currentColor" />
                    <span>{UI_COPY.work.watchBtn[lang]}</span>
                  </button>
                  <a
                    href={`https://www.youtube.com/watch?v=${activeCine.youtubeId}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Open on YouTube"
                    className="slider-circle-btn"
                    style={{ width: '46px', height: '46px' }}
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Auto-rotate progress line */}
          <div
            style={{
              height: '2px',
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '99px',
              marginTop: '1.25rem',
              overflow: 'hidden',
            }}
          >
            {!isCinePaused && (
              <motion.div
                key={cineIndex}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 4.8, ease: 'linear' }}
                style={{ height: '100%', transformOrigin: 'left', background: 'var(--grad-red-warm)' }}
              />
            )}
          </div>

          {/* Horizontal 16:9 Filmstrip */}
          <div ref={cineStripRef} className="no-scrollbar cine-filmstrip" style={{ marginTop: '1rem' }}>
            {CINEMATIC_PROJECTS.map((item, idx) => {
              const active = idx === cineIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectCineSlide(idx)}
                  style={{
                    flex: '0 0 clamp(205px, 21vw, 250px)',
                    textAlign: 'left',
                    background: active ? 'rgba(223, 41, 41, 0.16)' : 'rgba(255,255,255,0.04)',
                    border: active ? '1.5px solid var(--accent)' : '1px solid rgba(255,255,255,0.09)',
                    borderRadius: '18px',
                    padding: '0.5rem',
                    transition: 'background 0.2s ease, border-color 0.2s ease, opacity 0.2s ease',
                    opacity: active ? 1 : 0.68,
                  }}
                >
                  <div
                    style={{
                      aspectRatio: '16 / 9',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      position: 'relative',
                      background: '#080506',
                    }}
                  >
                    <SmartThumb
                      youtubeId={item.youtubeId}
                      alt={item.title}
                      preferred="hq"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <span
                      className="font-mono"
                      style={{
                        position: 'absolute',
                        bottom: '5px',
                        right: '5px',
                        fontSize: '0.6rem',
                        background: 'rgba(14,10,11,0.82)',
                        padding: '0.15rem 0.4rem',
                        borderRadius: '999px',
                      }}
                    >
                      {item.duration}
                    </span>
                  </div>
                  <div style={{ padding: '0.5rem 0.25rem 0.15rem' }}>
                    <div className="font-mono" style={{ fontSize: '0.6rem', color: active ? '#FCA5A5' : 'var(--text-muted-dark)' }}>
                      0{idx + 1} · {item.client}
                    </div>
                    <div
                      style={{
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        marginTop: '0.12rem',
                      }}
                    >
                      {item.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        </ScrollReveal>
      </div>

      {/* ============================================================
          CINEMA LIGHTBOX MODAL (9:16 OR 16:9)
         ============================================================ */}
      <AnimatePresence>
        {modalVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalVideo(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 100,
              background: 'rgba(14, 10, 11, 0.9)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.25rem',
            }}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: modalVideo.aspect === '9:16' ? '400px' : '960px',
                background: '#0E0A0B',
                color: '#FFFFFF',
                border: '1px solid rgba(223, 41, 41, 0.45)',
                borderRadius: '26px',
                overflow: 'hidden',
                boxShadow: '0 30px 90px rgba(0,0,0,0.8)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.9rem 1.2rem',
                  borderBottom: '1px solid rgba(255,255,255,0.1)',
                }}
              >
                <div>
                  <div className="font-mono" style={{ fontSize: '0.64rem', color: '#FCA5A5' }}>
                    {modalVideo.aspect} · {modalVideo.client}
                  </div>
                  <div style={{ fontSize: '1rem', fontWeight: 700 }}>{modalVideo.title}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setModalVideo(null)}
                  aria-label="Close video player"
                  className="slider-circle-btn"
                  style={{ width: '36px', height: '36px' }}
                >
                  <X size={18} />
                </button>
              </div>

              <div
                style={{
                  width: '100%',
                  aspectRatio: modalVideo.aspect === '9:16' ? '9 / 16' : '16 / 9',
                  maxHeight: '72vh',
                  background: '#000',
                }}
              >
                <iframe
                  title={modalVideo.title}
                  src={`https://www.youtube-nocookie.com/embed/${modalVideo.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ width: '100%', height: '100%', border: 'none' }}
                />
              </div>

              <div
                style={{
                  padding: '0.85rem 1.2rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderTop: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <span className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted-dark)' }}>
                  {modalVideo.role[lang]}
                </span>
                <a
                  href={`https://www.youtube.com/watch?v=${modalVideo.youtubeId}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono"
                  style={{ fontSize: '0.7rem', color: '#FCA5A5', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                >
                  <span>YouTube</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .reel-card-red {
          flex: 0 0 clamp(220px, 21vw, 265px);
          border-radius: 22px;
          padding: 4px;
          border: 1px solid var(--border-light);
          background: var(--bg-surface);
          cursor: pointer;
          box-shadow: 0 10px 26px -14px rgba(17, 13, 14, 0.16);
          transition: transform 0.25s ease, border-color 0.25s ease;
        }
        .reel-card-red:hover {
          transform: translateY(-5px);
          border-color: var(--accent);
        }
        .reel-card-red:hover img {
          transform: scale(1.05);
        }
        .slider-circle-btn {
          width: 40px;
          height: 40px;
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.18);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          transition: background 0.2s ease, border-color 0.2s ease;
        }
        .slider-circle-btn:hover {
          background: var(--accent);
          border-color: var(--accent);
        }
        .cine-stage-grid {
          display: grid;
          grid-template-columns: 1.55fr 1fr;
          gap: clamp(1.25rem, 3vw, 2.25rem);
          align-items: stretch;
        }
        .cine-filmstrip {
          display: flex;
          gap: 0.85rem;
          overflow-x: auto;
          padding-bottom: 0.25rem;
        }
        @media (max-width: 960px) {
          .cine-stage-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};
