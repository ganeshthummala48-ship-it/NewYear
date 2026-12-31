import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, MailOpen, Sparkles, X } from 'lucide-react';
import { LETTER_CONTENT } from '../data/content';
import morPankhEmblem from '../assets/mor-pankh-emblem.jpg';
import { LotusDivider, PeacockFeatherIcon } from './KrishnaMotifs';

export default function HeartLetterSection({ onTriggerFinale }) {
  const [isOpen, setIsOpen] = useState(false);
  const letterRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const t = window.setTimeout(() => {
      letterRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 180);
    return () => window.clearTimeout(t);
  }, [isOpen]);

  return (
    <section
      id="letter"
      className="section-shell"
      style={{
        minHeight: '100svh',
        background:
          'radial-gradient(ellipse at 50% 42%, rgba(56, 20, 62, 0.72) 0%, rgba(12, 6, 27, 0.96) 62%, #060210 100%)',
        paddingBottom: '6.5rem',
      }}
    >
      {/* Subtle blended peacock feather emblem behind the envelope */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'min(580px, 95vw)',
          aspectRatio: '1',
          opacity: isOpen ? 0.14 : 0.28,
          mixBlendMode: 'screen',
          maskImage: 'radial-gradient(circle at center, black 30%, transparent 72%)',
          WebkitMaskImage: 'radial-gradient(circle at center, black 30%, transparent 72%)',
          filter: isOpen ? 'blur(8px)' : 'blur(0px)',
          transition: 'all 0.8s ease',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      >
        <img src={morPankhEmblem} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>

      {/* Soft dream blur backdrop when letter opens */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 45,
          backdropFilter: isOpen ? 'blur(9px)' : 'blur(0px)',
          WebkitBackdropFilter: isOpen ? 'blur(9px)' : 'blur(0px)',
          background: isOpen ? 'rgba(6, 2, 16, 0.62)' : 'transparent',
          opacity: isOpen ? 1 : 0,
          transition: 'opacity 0.6s ease, backdrop-filter 0.6s ease',
        }}
      />

      <div className="section-fade-top" />

      <div className="section-inner" style={{ maxWidth: '780px', textAlign: 'center', position: 'relative', zIndex: isOpen ? 60 : 4 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85 }}
          style={{ marginBottom: '2.6rem', opacity: isOpen ? 0.55 : 1, transition: 'opacity 0.5s ease' }}
        >
          <span className="section-eyebrow">
            <MailOpen size={14} />
            <span>The Final Surprise</span>
          </span>
          <h2 className="section-title">
            A Letter From <em>My Heart</em> 💌
          </h2>
          <LotusDivider />
          <p className="section-subtitle" style={{ marginInline: 'auto' }}>
            {isOpen
              ? 'Read every word slowly — it comes straight from my heart, for you, Shouri.'
              : 'Tap the golden peacock seal below to open my New Year letter to you.'}
          </p>
        </motion.div>

        {/* Animated 3D Envelope */}
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="envelope-closed"
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: 24 }}
              transition={{ duration: 0.5 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="envelope-button"
                aria-label="Open love letter envelope from Ganesh to Shouri"
              >
                <div className="envelope-body">
                  {/* Decorative gold border frame */}
                  <div className="envelope-inner-border" />

                  {/* Lower side folds */}
                  <div className="envelope-fold-left" />
                  <div className="envelope-fold-right" />
                  <div className="envelope-fold-bottom" />

                  {/* Top triangular flap */}
                  <div className="envelope-flap" />

                  {/* Address calligraphy */}
                  <div className="envelope-label">
                    <span className="envelope-to">For My Dearest</span>
                    <span className="envelope-name">Shouri</span>
                  </div>

                  {/* Wax Seal with Mor Pankh & Heart */}
                  <div className="envelope-seal">
                    <PeacockFeatherIcon size={26} />
                  </div>
                </div>
              </button>

              <p
                style={{
                  marginTop: '1.6rem',
                  fontSize: '0.8rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--gold-bright)',
                  animation: 'auraPulse 2.8s ease-in-out infinite',
                }}
              >
                ✦ Tap the envelope to open ✦
              </p>
            </motion.div>
          ) : (
            <motion.div
              ref={letterRef}
              key="letter-opened"
              initial={{ opacity: 0, y: 70, scale: 0.92, rotateX: 12 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="letter-parchment"
            >
              <button
                type="button"
                className="letter-close-btn"
                onClick={() => setIsOpen(false)}
                aria-label="Fold letter back into envelope"
                title="Close letter"
              >
                <X size={16} />
              </button>

              {/* Header Seal */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem', marginBottom: '0.8rem' }}>
                <span style={{ width: '48px', height: '1px', background: 'rgba(184, 50, 90, 0.35)' }} />
                <PeacockFeatherIcon size={28} />
                <span style={{ width: '48px', height: '1px', background: 'rgba(184, 50, 90, 0.35)' }} />
              </div>

              <p
                style={{
                  fontSize: '0.7rem',
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: '#8f4f64',
                  marginBottom: '1.2rem',
                }}
              >
                New Year&apos;s Eve · Welcoming 2027
              </p>

              <h3
                style={{
                  fontFamily: 'var(--font-script)',
                  fontSize: 'clamp(2.2rem, 4.8vw, 3.1rem)',
                  fontWeight: 400,
                  color: '#6b1d3d',
                  textAlign: 'left',
                  marginBottom: '1rem',
                }}
              >
                {LETTER_CONTENT.salutation}
              </h3>

              <div className="letter-body">
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.25 }}
                >
                  {LETTER_CONTENT.opening}
                </motion.p>

                {LETTER_CONTENT.paragraphs.map((para, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.5 + idx * 0.26 }}
                  >
                    {para}
                  </motion.p>
                ))}

                <motion.p
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.75, delay: 1.9 }}
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.5rem, 2.8vw, 1.95rem)',
                    fontWeight: 700,
                    color: '#a32453',
                    textAlign: 'center',
                    marginTop: '1.6rem',
                  }}
                >
                  {LETTER_CONTENT.closingHighlight}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 2.25 }}
                  style={{ marginTop: '1.4rem', textAlign: 'right' }}
                >
                  <p style={{ fontFamily: 'var(--font-hand)', fontSize: '1.45rem', color: '#4c263a' }}>
                    {LETTER_CONTENT.signOff}
                  </p>
                  <p
                    style={{
                      fontFamily: 'var(--font-script)',
                      fontSize: 'clamp(2.4rem, 4.6vw, 3.1rem)',
                      color: '#6b1d3d',
                      lineHeight: 1.1,
                      marginTop: '0.15rem',
                    }}
                  >
                    {LETTER_CONTENT.signature}
                  </p>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 2.6 }}
                  style={{
                    marginTop: '1.5rem',
                    paddingTop: '1rem',
                    borderTop: '1px dashed rgba(184, 50, 90, 0.28)',
                    fontSize: '0.88rem',
                    fontFamily: 'var(--font-display)',
                    fontStyle: 'italic',
                    color: '#1f5b63',
                    textAlign: 'center',
                  }}
                >
                  P.S. {LETTER_CONTENT.postscript}
                </motion.p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Final Grand Surprise Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, delay: 0.2 }}
          style={{
            marginTop: '2.8rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          <button
            type="button"
            className="btn-luminous"
            onClick={onTriggerFinale}
            style={{ fontSize: '1.02rem', padding: '1.05rem 2.4rem' }}
          >
            <Heart size={18} fill="currentColor" />
            <span>One More Surprise ❤️</span>
            <Sparkles size={17} />
          </button>

          <p
            style={{
              marginTop: '1.5rem',
              fontSize: '0.78rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'rgba(235, 224, 255, 0.5)',
            }}
          >
            Made with endless love by Ganesh for Shouri · 2027 · Radhe Radhe
          </p>
        </motion.div>
      </div>

      <style>{`
        .envelope-button {
          perspective: 1200px;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .envelope-button:hover,
        .envelope-button:active {
          transform: translateY(-8px) scale(1.03);
        }
        .envelope-button:hover .envelope-flap,
        .envelope-button:active .envelope-flap,
        .envelope-button:focus-visible .envelope-flap {
          transform: rotateX(-24deg);
        }
        .envelope-body {
          position: relative;
          width: min(410px, 88vw);
          aspect-ratio: 1.55 / 1;
          border-radius: 14px;
          background: linear-gradient(155deg, #2e1538 0%, #1c0c2e 55%, #3d183b 100%);
          border: 1px solid rgba(244, 207, 123, 0.52);
          box-shadow:
            0 30px 70px rgba(4, 1, 14, 0.72),
            0 0 42px rgba(247, 183, 200, 0.2),
            inset 0 1px 0 rgba(255, 249, 245, 0.16);
          overflow: visible;
        }
        .envelope-fold-left,
        .envelope-fold-right,
        .envelope-fold-bottom {
          border-radius: 14px;
        }
        .envelope-inner-border {
          position: absolute;
          inset: 10px;
          border-radius: 9px;
          border: 1px solid rgba(244, 207, 123, 0.24);
          pointer-events: none;
          z-index: 4;
        }
        .envelope-fold-left {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(247, 183, 200, 0.08), transparent 55%);
          clip-path: polygon(0 0, 52% 52%, 0 100%);
        }
        .envelope-fold-right {
          position: absolute;
          inset: 0;
          background: linear-gradient(225deg, rgba(201, 179, 245, 0.1), transparent 55%);
          clip-path: polygon(100% 0, 48% 52%, 100% 100%);
        }
        .envelope-fold-bottom {
          position: absolute;
          inset: 0;
          background: linear-gradient(0deg, rgba(48, 20, 58, 0.92), rgba(32, 13, 44, 0.58));
          clip-path: polygon(0 100%, 50% 48%, 100% 100%);
          border-top: 1px solid rgba(244, 207, 123, 0.2);
          z-index: 2;
        }
        .envelope-flap {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 58%;
          background: linear-gradient(180deg, #4b1d45 0%, #2b1235 100%);
          clip-path: polygon(0 0, 100% 0, 50% 100%);
          transform-origin: top center;
          transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
          box-shadow: 0 10px 26px rgba(0, 0, 0, 0.45);
          z-index: 3;
        }
        .envelope-label {
          position: absolute;
          bottom: 18px;
          left: 0;
          right: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          z-index: 5;
        }
        .envelope-to {
          font-size: 0.65rem;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          color: rgba(244, 207, 123, 0.78);
        }
        .envelope-name {
          font-family: var(--font-script);
          font-size: 2.05rem;
          color: var(--blush-soft);
          line-height: 1.15;
          text-shadow: 0 2px 14px rgba(247, 183, 200, 0.45);
        }
        .envelope-seal {
          position: absolute;
          top: 49%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: radial-gradient(circle at 35% 30%, #f4cf7b 0%, #c93b6b 58%, #7b183d 100%);
          border: 2px solid rgba(255, 232, 174, 0.85);
          animation: sealGlow 3.2s ease-in-out infinite;
          z-index: 6;
        }
        .letter-parchment {
          position: relative;
          width: 100%;
          max-width: 680px;
          margin: 0 auto;
          padding: clamp(2rem, 5vw, 3.4rem) clamp(1.4rem, 4.5vw, 3.2rem);
          border-radius: 20px;
          background:
            radial-gradient(circle at 12% 8%, rgba(247, 183, 200, 0.24), transparent 36%),
            radial-gradient(circle at 88% 92%, rgba(46, 196, 182, 0.14), transparent 38%),
            linear-gradient(170deg, #fffaf2 0%, #fdf2ea 55%, #f9e8ee 100%);
          color: #3a1f31;
          border: 2px solid rgba(212, 166, 74, 0.62);
          box-shadow:
            0 36px 96px rgba(4, 1, 14, 0.78),
            0 0 60px rgba(247, 183, 200, 0.24),
            inset 0 0 40px rgba(212, 166, 74, 0.12);
        }
        .letter-close-btn {
          position: absolute;
          top: 1rem;
          right: 1rem;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: rgba(107, 29, 61, 0.08);
          border: 1px solid rgba(107, 29, 61, 0.2);
          color: #6b1d3d;
          transition: background 0.2s ease;
        }
        .letter-close-btn:hover {
          background: rgba(107, 29, 61, 0.18);
        }
        .letter-body {
          display: flex;
          flex-direction: column;
          gap: 1.05rem;
          text-align: left;
          font-family: var(--font-hand);
          font-size: clamp(1.22rem, 2.15vw, 1.44rem);
          line-height: 1.65;
          color: #3b1d30;
        }
      `}</style>
    </section>
  );
}
