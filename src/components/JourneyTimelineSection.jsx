import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  Camera,
  Download,
  Heart,
  MessageCircleHeart,
  Pencil,
  RotateCcw,
  Smile,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { DEFAULT_TIMELINE_MEMORIES } from '../data/content';
import { LotusDivider, PeacockFeatherIcon } from './KrishnaMotifs';

const STORAGE_KEY = 'shouri_ganesh_memories_2027_v4';

const ACCENTS = {
  gold: { glow: 'rgba(244, 207, 123, 0.42)', border: 'rgba(244, 207, 123, 0.4)', grad: 'linear-gradient(135deg, rgba(46, 30, 16, 0.8), rgba(22, 12, 42, 0.9))' },
  lavender: { glow: 'rgba(201, 179, 245, 0.42)', border: 'rgba(201, 179, 245, 0.38)', grad: 'linear-gradient(135deg, rgba(36, 22, 62, 0.85), rgba(16, 9, 32, 0.92))' },
  blush: { glow: 'rgba(247, 183, 200, 0.42)', border: 'rgba(247, 183, 200, 0.38)', grad: 'linear-gradient(135deg, rgba(52, 20, 42, 0.82), rgba(18, 9, 32, 0.92))' },
  rose: { glow: 'rgba(224, 83, 124, 0.42)', border: 'rgba(224, 83, 124, 0.42)', grad: 'linear-gradient(135deg, rgba(54, 16, 36, 0.84), rgba(18, 9, 32, 0.92))' },
  teal: { glow: 'rgba(46, 196, 182, 0.42)', border: 'rgba(46, 196, 182, 0.42)', grad: 'linear-gradient(135deg, rgba(12, 42, 54, 0.86), rgba(16, 10, 34, 0.92))' },
};

function renderIcon(name, size = 18) {
  switch (name) {
    case 'message':
      return <MessageCircleHeart size={size} />;
    case 'camera':
      return <Camera size={size} />;
    case 'smile':
      return <Smile size={size} />;
    case 'heart':
      return <Heart size={size} />;
    case 'feather':
      return <PeacockFeatherIcon size={size + 3} />;
    default:
      return <Sparkles size={size} />;
  }
}

export default function JourneyTimelineSection() {
  const sectionRef = useRef(null);
  const fileInputRef = useRef(null);

  const [memories, setMemories] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Seamlessly populate any newly added default artwork/memory and refresh bundled asset paths
          return parsed.map((item) => {
            const def = DEFAULT_TIMELINE_MEMORIES.find((d) => d.id === item.id);
            if (!def) return item;
            const isStaleBundledPath =
              typeof item.photo === 'string' &&
              (item.photo.startsWith('/src/assets/') || item.photo.startsWith('/assets/'));
            if ((!item.photo || isStaleBundledPath) && def.photo) {
              return isStaleBundledPath
                ? {
                    ...item,
                    photo: def.photo,
                    photoFit: item.photoFit || def.photoFit,
                    photoPosition:
                      typeof item.photoPosition === 'number'
                        ? item.photoPosition
                        : def.photoPosition,
                  }
                : { ...def };
            }
            return item;
          });
        }
      }
    } catch {
      // Fallback to defaults if storage is unavailable
    }
    return DEFAULT_TIMELINE_MEMORIES;
  });

  const [editing, setEditing] = useState(null);
  const [draft, setDraft] = useState(null);
  const [saveNotice, setSaveNotice] = useState('');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 72%', 'end 75%'],
  });
  const spineScaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memories));
    } catch {
      // Storage quota exceeded on very large photo uploads
    }
  }, [memories]);

  const openEditor = (memory) => {
    setEditing(memory);
    setDraft({
      photoFit: memory.photoFit || 'contain',
      photoPosition: typeof memory.photoPosition === 'number' ? memory.photoPosition : 50,
      ...memory,
    });
  };

  const closeEditor = () => {
    setEditing(null);
    setDraft(null);
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      setSaveNotice('Please choose an image smaller than 4 MB so it saves smoothly.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      // Automatically default uploaded photos to 'contain' (full uncropped) so faces are never cut off
      setDraft((prev) =>
        prev
          ? {
              ...prev,
              photo: reader.result,
              photoFit: 'contain',
              photoPosition: 50,
            }
          : prev,
      );
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!draft) return;
    setMemories((prev) => prev.map((item) => (item.id === draft.id ? draft : item)));
    closeEditor();
    setSaveNotice('Memory saved beautifully in this browser ✨');
    window.setTimeout(() => setSaveNotice(''), 3200);
  };

  const handleReset = () => {
    setMemories(DEFAULT_TIMELINE_MEMORIES);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setSaveNotice('Restored default keepsake chapters.');
    window.setTimeout(() => setSaveNotice(''), 2800);
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(memories, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'shouri-ganesh-memories.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="section-shell"
      style={{
        background:
          'linear-gradient(180deg, #090514 0%, #120926 32%, #190c33 68%, #090514 100%)',
      }}
    >
      {/* Subtle atmospheric orbs */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '14%',
          left: '-10%',
          width: '460px',
          height: '460px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(224, 83, 124, 0.14), transparent 70%)',
          filter: 'blur(50px)',
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '16%',
          right: '-8%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(46, 196, 182, 0.13), transparent 70%)',
          filter: 'blur(55px)',
          pointerEvents: 'none',
        }}
      />

      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85 }}
          className="section-header-center"
        >
          <span className="section-eyebrow">
            <Heart size={14} />
            <span>Every Step Blessed &amp; Remembered</span>
          </span>
          <h2 className="section-title">
            Our Beautiful <em>Journey</em>
          </h2>
          <LotusDivider />
          <p className="section-subtitle">
            From strangers in the study hall to walking together under Lord Krishna&apos;s grace — every
            moment here belongs to <strong style={{ color: 'var(--gold-bright)', fontWeight: 500 }}>Shouri &amp; Ganesh</strong>.
            Tap any card anytime to edit dates, stories, or swap photographs.
          </p>

          <div style={{ marginTop: '1.35rem', display: 'flex', gap: '0.7rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button type="button" className="btn-glass" onClick={handleExport}>
              <Download size={14} />
              <span>Export Memories</span>
            </button>
            <button type="button" className="btn-glass" onClick={handleReset}>
              <RotateCcw size={14} />
              <span>Reset Defaults</span>
            </button>
          </div>

          {saveNotice && (
            <p
              style={{
                marginTop: '0.9rem',
                fontSize: '0.84rem',
                color: '#8df5eb',
                background: 'rgba(46, 196, 182, 0.12)',
                border: '1px solid rgba(46, 196, 182, 0.35)',
                padding: '0.42rem 1rem',
                borderRadius: '999px',
              }}
            >
              {saveNotice}
            </p>
          )}
        </motion.div>

        {/* Timeline Spine + Alternating Cards */}
        <div className="timeline-container">
          {/* Static dim track */}
          <div className="timeline-track" aria-hidden="true" />
          {/* Self-drawing golden spine linked to scroll */}
          <motion.div
            className="timeline-progress"
            style={{ scaleY: spineScaleY, transformOrigin: 'top center' }}
            aria-hidden="true"
          />

          {memories.map((mem, idx) => {
            const isLeft = idx % 2 === 0;
            const theme = ACCENTS[mem.accent] || ACCENTS.gold;
            return (
              <motion.article
                key={mem.id}
                className={`timeline-row ${isLeft ? 'left' : 'right'}`}
                initial={{ opacity: 0, x: isLeft ? -34 : 34, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Glowing node on the golden spine */}
                <div
                  className="timeline-node"
                  style={{
                    boxShadow: `0 0 0 6px rgba(18, 9, 38, 0.9), 0 0 22px ${theme.glow}`,
                    borderColor: theme.border,
                  }}
                  aria-hidden="true"
                >
                  {renderIcon(mem.icon, 16)}
                </div>

                {/* Card */}
                <div
                  className="glass-panel timeline-card"
                  style={{
                    borderColor: theme.border,
                    background: 'rgba(18, 10, 38, 0.7)',
                  }}
                >
                  {/* Photo Frame / Editable Placeholder */}
                  <div
                    className={`timeline-photo ${mem.photo ? 'has-photo' : ''} ${
                      mem.photoFit === 'cover' ? 'fit-cover' : 'fit-contain'
                    }`}
                    style={{
                      background: mem.photo ? '#0c061b' : theme.grad,
                      borderBottom: `1px solid ${theme.border}`,
                      aspectRatio: mem.aspectRatio || (mem.photoFit === 'cover' ? '16 / 10' : '4 / 3'),
                      maxHeight: mem.maxHeight ? `${mem.maxHeight}px` : undefined,
                    }}
                    onClick={() => openEditor(mem)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') openEditor(mem);
                    }}
                    aria-label={`Upload or replace photo for ${mem.title}`}
                  >
                    {mem.photo ? (
                      <>
                        {/* Soft blurred ambient backdrop so portrait/square photos never leave harsh bars */}
                        {(mem.photoFit || 'contain') === 'contain' && (
                          <img
                            src={mem.photo}
                            alt=""
                            aria-hidden="true"
                            className="timeline-photo-backdrop"
                          />
                        )}
                        <img
                          src={mem.photo}
                          alt={mem.title}
                          className="timeline-photo-img"
                          style={{
                            objectFit: mem.photoFit || 'contain',
                            objectPosition: `center ${
                              typeof mem.photoPosition === 'number' ? mem.photoPosition : 50
                            }%`,
                          }}
                        />
                      </>
                    ) : (
                      <div className="timeline-photo-placeholder">
                        <div
                          style={{
                            width: '54px',
                            height: '54px',
                            borderRadius: '50%',
                            display: 'grid',
                            placeItems: 'center',
                            background: 'rgba(255, 255, 255, 0.06)',
                            border: `1px dashed ${theme.border}`,
                            color: 'var(--gold-bright)',
                            marginBottom: '0.6rem',
                          }}
                        >
                          <Camera size={22} />
                        </div>
                        <span
                          style={{
                            fontFamily: 'var(--font-hand)',
                            fontSize: '1.22rem',
                            color: 'var(--gold-bright)',
                          }}
                        >
                          {mem.caption}
                        </span>
                        <span
                          style={{
                            marginTop: '0.28rem',
                            fontSize: '0.72rem',
                            letterSpacing: '0.14em',
                            textTransform: 'uppercase',
                            color: 'rgba(235, 224, 255, 0.6)',
                          }}
                        >
                          Tap to add our photo
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Text */}
                  <div style={{ padding: '1.45rem 1.55rem 1.55rem' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.6rem',
                        flexWrap: 'wrap',
                        marginBottom: '0.55rem',
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: 600,
                          letterSpacing: '0.2em',
                          textTransform: 'uppercase',
                          color: 'var(--gold)',
                        }}
                      >
                        {mem.chapter}
                      </span>
                      <span
                        style={{
                          fontSize: '0.76rem',
                          color: 'var(--blush)',
                          background: 'rgba(247, 183, 200, 0.1)',
                          padding: '0.2rem 0.65rem',
                          borderRadius: '999px',
                          border: '1px solid rgba(247, 183, 200, 0.2)',
                        }}
                      >
                        {mem.date}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(1.45rem, 2.3vw, 1.85rem)',
                        fontWeight: 600,
                        color: 'var(--pearl)',
                        lineHeight: 1.2,
                      }}
                    >
                      {mem.title}
                    </h3>

                    <p
                      style={{
                        marginTop: '0.6rem',
                        fontSize: '0.94rem',
                        color: 'var(--muted-lilac)',
                        lineHeight: 1.72,
                      }}
                    >
                      {mem.description}
                    </p>

                    <button
                      type="button"
                      onClick={() => openEditor(mem)}
                      className="btn-glass"
                      style={{
                        marginTop: '1.1rem',
                        padding: '0.46rem 0.95rem',
                        fontSize: '0.76rem',
                      }}
                    >
                      <Pencil size={12} />
                      <span>Personalize / Add Photo</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Inline responsive timeline CSS */}
      <style>{`
        .timeline-container {
          position: relative;
          max-width: 1020px;
          margin: 0 auto;
          padding: 1rem 0 2rem;
        }
        .timeline-track,
        .timeline-progress {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 2.5px;
          border-radius: 99px;
        }
        .timeline-track {
          background: rgba(244, 207, 123, 0.14);
        }
        .timeline-progress {
          background: linear-gradient(180deg, #ffe8ae 0%, #f7b7c8 45%, #35c6b8 80%, #ffe8ae 100%);
          box-shadow: 0 0 16px rgba(244, 207, 123, 0.55);
        }
        .timeline-row {
          position: relative;
          display: flex;
          width: 100%;
          margin-bottom: clamp(2.2rem, 5vw, 3.6rem);
        }
        .timeline-row.left {
          justify-content: flex-start;
          padding-right: calc(50% + 2.4rem);
        }
        .timeline-row.right {
          justify-content: flex-end;
          padding-left: calc(50% + 2.4rem);
        }
        .timeline-node {
          position: absolute;
          left: 50%;
          top: 2.2rem;
          transform: translateX(-50%);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #140a2c;
          border: 1.5px solid var(--gold);
          color: var(--gold-bright);
          display: grid;
          place-items: center;
          z-index: 3;
        }
        .timeline-card {
          width: 100%;
          overflow: hidden;
          transition: transform 0.35s ease, box-shadow 0.35s ease;
        }
        .timeline-card:hover {
          transform: translateY(-5px);
        }
        .timeline-photo {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 3;
          overflow: hidden;
          cursor: pointer;
          display: grid;
          place-items: center;
        }
        .timeline-photo.fit-cover {
          aspect-ratio: 16 / 10;
        }
        .timeline-photo.fit-contain.has-photo {
          aspect-ratio: 4 / 3;
          max-height: 460px;
        }
        .timeline-photo-backdrop {
          position: absolute;
          inset: -12%;
          width: 124%;
          height: 124%;
          object-fit: cover;
          filter: blur(22px) brightness(0.46) saturate(1.15);
          transform: scale(1.06);
          pointer-events: none;
          z-index: 0;
        }
        .timeline-photo-img {
          position: relative;
          z-index: 1;
          width: 100%;
          height: 100%;
          transition: transform 0.6s ease;
        }
        .timeline-card:hover .timeline-photo-img {
          transform: scale(1.025);
        }
        .timeline-photo-placeholder {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 1.4rem;
        }
        @media (max-width: 820px) {
          .timeline-track,
          .timeline-progress {
            left: 16px;
            transform: none;
          }
          .timeline-node {
            left: 16px;
            transform: translateX(-50%);
            width: 32px;
            height: 32px;
            top: 1.5rem;
          }
          .timeline-row.left,
          .timeline-row.right {
            justify-content: flex-start;
            padding-right: 0;
            padding-left: 2.75rem;
          }
        }
        @media (max-width: 480px) {
          .timeline-track,
          .timeline-progress {
            left: 13px;
          }
          .timeline-node {
            left: 13px;
            width: 28px;
            height: 28px;
          }
          .timeline-row.left,
          .timeline-row.right {
            padding-left: 2.25rem;
          }
        }
      `}</style>

      {/* Edit Memory / Upload Photo Modal */}
      <AnimatePresence>
        {editing && draft && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeEditor}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 200,
              background: 'rgba(6, 2, 16, 0.78)',
              backdropFilter: 'blur(14px)',
              display: 'grid',
              placeItems: 'center',
              padding: '1.2rem',
            }}
          >
            <motion.form
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleSave}
              className="glass-panel"
              style={{
                width: '100%',
                maxWidth: '520px',
                maxHeight: '90vh',
                overflowY: 'auto',
                padding: '1.6rem',
                background: 'rgba(18, 10, 38, 0.94)',
                borderColor: 'rgba(244, 207, 123, 0.42)',
                scrollbarWidth: 'thin',
                WebkitOverflowScrolling: 'touch',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
                <div>
                  <span style={{ fontSize: '0.7rem', letterSpacing: '0.18em', color: 'var(--gold)', textTransform: 'uppercase' }}>
                    {draft.chapter}
                  </span>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', color: 'var(--pearl)' }}>
                    Personalize Memory
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeEditor}
                  aria-label="Close memory editor"
                  className="btn-glass"
                  style={{ width: '36px', height: '36px', padding: 0 }}
                >
                  <X size={16} />
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
                {/* Photo Upload Preview */}
                <div>
                  <label style={{ fontSize: '0.76rem', color: 'var(--gold-bright)', display: 'block', marginBottom: '0.4rem' }}>
                    Photograph
                  </label>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.9rem',
                      flexWrap: 'wrap',
                    }}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      style={{ display: 'none' }}
                    />
                    <button
                      type="button"
                      className="btn-glass active"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Upload size={14} />
                      <span>{draft.photo ? 'Replace Photo' : 'Choose Photo'}</span>
                    </button>
                    {draft.photo && (
                      <button
                        type="button"
                        className="btn-glass"
                        onClick={() => setDraft((prev) => ({ ...prev, photo: '' }))}
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  {draft.photo && (
                    <div style={{ marginTop: '0.85rem' }}>
                      {/* Live Framing Preview (matches exact card appearance) */}
                      <div
                        style={{
                          position: 'relative',
                          width: '100%',
                          height: '260px',
                          borderRadius: '14px',
                          overflow: 'hidden',
                          border: '1px solid rgba(244, 207, 123, 0.32)',
                          background: '#0c061b',
                          display: 'grid',
                          placeItems: 'center',
                        }}
                      >
                        {(draft.photoFit || 'contain') === 'contain' && (
                          <img
                            src={draft.photo}
                            alt=""
                            aria-hidden="true"
                            style={{
                              position: 'absolute',
                              inset: '-14%',
                              width: '128%',
                              height: '128%',
                              objectFit: 'cover',
                              filter: 'blur(20px) brightness(0.45) saturate(1.15)',
                              pointerEvents: 'none',
                            }}
                          />
                        )}
                        <img
                          src={draft.photo}
                          alt="Preview"
                          style={{
                            position: 'relative',
                            zIndex: 1,
                            width: '100%',
                            height: '100%',
                            objectFit: draft.photoFit || 'contain',
                            objectPosition: `center ${
                              typeof draft.photoPosition === 'number' ? draft.photoPosition : 50
                            }%`,
                          }}
                        />
                      </div>

                      {/* Fit Mode Toggle */}
                      <div
                        style={{
                          marginTop: '0.7rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          flexWrap: 'wrap',
                        }}
                      >
                        <button
                          type="button"
                          className={`btn-glass ${(draft.photoFit || 'contain') === 'contain' ? 'active' : ''}`}
                          style={{ padding: '0.4rem 0.85rem', fontSize: '0.75rem' }}
                          onClick={() => setDraft((prev) => ({ ...prev, photoFit: 'contain' }))}
                        >
                          Fit Whole Photo
                        </button>
                        <button
                          type="button"
                          className={`btn-glass ${draft.photoFit === 'cover' ? 'active' : ''}`}
                          style={{ padding: '0.4rem 0.85rem', fontSize: '0.75rem' }}
                          onClick={() => setDraft((prev) => ({ ...prev, photoFit: 'cover' }))}
                        >
                          Fill Card (Crop)
                        </button>
                      </div>

                      {/* Vertical Framing Slider when using Fill Card */}
                      {draft.photoFit === 'cover' && (
                        <div style={{ marginTop: '0.65rem' }}>
                          <label
                            style={{
                              fontSize: '0.72rem',
                              color: 'var(--muted-lilac)',
                              display: 'flex',
                              justifyContent: 'space-between',
                              marginBottom: '0.25rem',
                            }}
                          >
                            <span>Vertical Frame Position (Top ↔ Bottom)</span>
                            <span style={{ color: 'var(--gold-bright)' }}>
                              {typeof draft.photoPosition === 'number' ? draft.photoPosition : 50}%
                            </span>
                          </label>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={typeof draft.photoPosition === 'number' ? draft.photoPosition : 50}
                            onChange={(e) =>
                              setDraft((prev) => ({ ...prev, photoPosition: Number(e.target.value) }))
                            }
                            style={{ width: '100%', accentColor: 'var(--gold)', cursor: 'pointer' }}
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div>
                  <label style={{ fontSize: '0.76rem', color: 'var(--gold-bright)', display: 'block', marginBottom: '0.3rem' }}>
                    Date Label
                  </label>
                  <input
                    type="text"
                    value={draft.date}
                    onChange={(e) => setDraft((prev) => ({ ...prev, date: e.target.value }))}
                    style={{
                      width: '100%',
                      padding: '0.68rem 0.9rem',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.06)',
                      border: '1px solid rgba(244, 207, 123, 0.25)',
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.76rem', color: 'var(--gold-bright)', display: 'block', marginBottom: '0.3rem' }}>
                    Title
                  </label>
                  <input
                    type="text"
                    value={draft.title}
                    onChange={(e) => setDraft((prev) => ({ ...prev, title: e.target.value }))}
                    style={{
                      width: '100%',
                      padding: '0.68rem 0.9rem',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.06)',
                      border: '1px solid rgba(244, 207, 123, 0.25)',
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.76rem', color: 'var(--gold-bright)', display: 'block', marginBottom: '0.3rem' }}>
                    Your Memory
                  </label>
                  <textarea
                    rows={3}
                    value={draft.description}
                    onChange={(e) => setDraft((prev) => ({ ...prev, description: e.target.value }))}
                    style={{
                      width: '100%',
                      padding: '0.68rem 0.9rem',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.06)',
                      border: '1px solid rgba(244, 207, 123, 0.25)',
                      resize: 'vertical',
                    }}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.65rem', marginTop: '0.5rem' }}>
                  <button type="button" className="btn-glass" onClick={closeEditor}>
                    Cancel
                  </button>
                  <button type="submit" className="btn-luminous" style={{ padding: '0.68rem 1.5rem', fontSize: '0.88rem' }}>
                    Save Memory
                  </button>
                </div>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
