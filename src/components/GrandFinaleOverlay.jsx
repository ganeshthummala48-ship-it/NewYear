import React, { useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, X } from 'lucide-react';
import FireworksCanvas from './FireworksCanvas';
import { PeacockFeatherIcon } from './KrishnaMotifs';

export default function GrandFinaleOverlay({ open, onClose }) {
  const hearts = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: `${3 + ((i * 3.3) % 94)}%`,
        delay: `${((i * 0.18) % 3.6).toFixed(2)}s`,
        dur: `${3.8 + (i % 5) * 0.75}s`,
        hx: `${(i % 2 === 0 ? 1 : -1) * (20 + (i % 5) * 18)}px`,
        rot: `${(i % 2 === 0 ? -1 : 1) * (8 + (i % 4) * 6)}deg`,
        size: 16 + (i % 4) * 11,
        color:
          i % 4 === 0 ? '#ffe8ae' : i % 4 === 1 ? '#f7b7c8' : i % 4 === 2 ? '#e0537c' : '#6fffe9',
      })),
    [],
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 240,
            background:
              'radial-gradient(ellipse at 50% 42%, rgba(44, 15, 68, 0.94) 0%, rgba(9, 4, 22, 0.97) 68%, #04010c 100%)',
            display: 'grid',
            placeItems: 'center',
            padding: '1.5rem',
            overflow: 'hidden',
          }}
          role="dialog"
          aria-modal="true"
          aria-label="New Year 2027 Grand Surprise Celebration"
        >
          {/* Full-screen multi-wave heart & Krishna mandala fireworks */}
          <FireworksCanvas active={open} intensity={1.9} style={{ zIndex: 1 }} />

          {/* Floating glowing hearts */}
          <div aria-hidden="true" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 2 }}>
            {hearts.map((h) => (
              <span
                key={h.id}
                style={{
                  position: 'fixed',
                  bottom: '-40px',
                  left: h.left,
                  fontSize: `${h.size}px`,
                  color: h.color,
                  textShadow: `0 0 18px ${h.color}`,
                  animation: `heartFloatUp ${h.dur} ease-out ${h.delay} infinite`,
                  '--hx': h.hx,
                  '--rot': h.rot,
                }}
              >
                ♥
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close celebration overlay"
            className="btn-glass"
            style={{
              position: 'fixed',
              top: '1.4rem',
              right: '1.4rem',
              zIndex: 6,
              width: '42px',
              height: '42px',
              padding: 0,
            }}
          >
            <X size={18} />
          </button>

          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel"
            style={{
              position: 'relative',
              zIndex: 4,
              maxWidth: '640px',
              width: '100%',
              padding: 'clamp(2.2rem, 5vw, 3.6rem) clamp(1.5rem, 4vw, 3rem)',
              textAlign: 'center',
              background: 'rgba(15, 7, 32, 0.62)',
              borderColor: 'rgba(255, 232, 174, 0.5)',
              boxShadow:
                '0 32px 90px rgba(0, 0, 0, 0.72), 0 0 65px rgba(247, 183, 200, 0.28), 0 0 40px rgba(46, 196, 182, 0.2)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.85rem' }}>
              <PeacockFeatherIcon size={46} />
            </div>

            <span className="section-eyebrow" style={{ color: '#8df5eb' }}>
              Happy New Year 2027 · Radhe Radhe
            </span>

            <h2
              style={{
                fontFamily: 'var(--font-script)',
                fontSize: 'clamp(2.8rem, 6.4vw, 4.3rem)',
                fontWeight: 400,
                background: 'linear-gradient(120deg, #ffe8ae 0%, #f7b7c8 50%, #c9b3f5 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                lineHeight: 1.15,
              }}
            >
              Shouri &amp; Ganesh
            </h2>

            <p
              style={{
                marginTop: '1rem',
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.3rem, 2.5vw, 1.72rem)',
                fontStyle: 'italic',
                color: 'var(--pearl)',
                lineHeight: 1.5,
              }}
            >
              “Here&apos;s to every sunrise, every prayer, every laugh, and every forever we get to share
              under Lord Krishna&apos;s loving grace.”
            </p>

            <p style={{ marginTop: '1.1rem', color: 'var(--gold-bright)', fontSize: '0.96rem', letterSpacing: '0.06em' }}>
              You mean the entire universe to me. ❤️
            </p>

            <button
              type="button"
              className="btn-luminous"
              style={{ marginTop: '2rem' }}
              onClick={onClose}
            >
              <Heart size={16} fill="currentColor" />
              <span>Keep This Moment</span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
