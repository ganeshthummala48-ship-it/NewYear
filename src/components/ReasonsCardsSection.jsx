import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Coffee,
  Flower2,
  HeartHandshake,
  Moon,
  Music,
  RotateCcw,
  Sparkles,
  Sun,
} from 'lucide-react';
import { REASONS_CARDS } from '../data/content';
import { LotusDivider, PeacockFeatherIcon } from './KrishnaMotifs';

const ACCENT_MAP = {
  gold: { glow: 'rgba(244, 207, 123, 0.35)', border: 'rgba(244, 207, 123, 0.44)', icon: '#ffe8ae' },
  blush: { glow: 'rgba(247, 183, 200, 0.35)', border: 'rgba(247, 183, 200, 0.44)', icon: '#f7b7c8' },
  lavender: { glow: 'rgba(201, 179, 245, 0.35)', border: 'rgba(201, 179, 245, 0.44)', icon: '#d8c7ff' },
  rose: { glow: 'rgba(224, 83, 124, 0.35)', border: 'rgba(224, 83, 124, 0.46)', icon: '#ff8fab' },
  teal: { glow: 'rgba(46, 196, 182, 0.35)', border: 'rgba(46, 196, 182, 0.46)', icon: '#7bf2e7' },
};

function renderCardIcon(name) {
  switch (name) {
    case 'sun':
      return <Sun size={24} />;
    case 'heart-handshake':
      return <HeartHandshake size={24} />;
    case 'music':
      return <Music size={24} />;
    case 'coffee':
      return <Coffee size={24} />;
    case 'flower':
      return <Flower2 size={24} />;
    case 'moon':
      return <Moon size={24} />;
    case 'feather':
      return <PeacockFeatherIcon size={28} />;
    default:
      return <Sparkles size={24} />;
  }
}

export default function ReasonsCardsSection() {
  const [flipped, setFlipped] = useState([]);

  const toggleCard = (id) => {
    setFlipped((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const allFlipped = flipped.length === REASONS_CARDS.length;

  return (
    <section
      id="reasons"
      className="section-shell"
      style={{
        background:
          'linear-gradient(180deg, #060210 0%, #150b2d 35%, #1d0e38 68%, #090514 100%)',
      }}
    >
      {/* Subtle romantic nebula washes */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '18%',
          right: '-8%',
          width: '480px',
          height: '480px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201, 179, 245, 0.14), transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '12%',
          left: '-6%',
          width: '440px',
          height: '440px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(247, 183, 200, 0.14), transparent 70%)',
          filter: 'blur(60px)',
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
            <Sparkles size={14} />
            <span>Little Truths About My Favourite Soul</span>
          </span>
          <h2 className="section-title">
            Reasons Why You Are <em>Special</em>
          </h2>
          <LotusDivider />
          <p className="section-subtitle">
            Tap each card to turn it over and read a small piece of why my heart chose you, Shouri.
          </p>

          <div style={{ marginTop: '1.4rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <span
              style={{
                padding: '0.58rem 1.05rem',
                borderRadius: '999px',
                background: 'rgba(18, 10, 38, 0.6)',
                border: '1px solid rgba(244, 207, 123, 0.25)',
                fontSize: '0.82rem',
                color: 'var(--gold-bright)',
              }}
            >
              {flipped.length} / {REASONS_CARDS.length} Discovered
            </span>
            {!allFlipped ? (
              <button
                type="button"
                className="btn-glass"
                onClick={() => setFlipped(REASONS_CARDS.map((c) => c.id))}
              >
                <Sparkles size={14} />
                <span>Reveal All</span>
              </button>
            ) : (
              <button type="button" className="btn-glass" onClick={() => setFlipped([])}>
                <RotateCcw size={14} />
                <span>Flip Back</span>
              </button>
            )}
          </div>
        </motion.div>

        <div className="reasons-grid">
          {REASONS_CARDS.map((card, i) => {
            const isFlipped = flipped.includes(card.id);
            const acc = ACCENT_MAP[card.accent] || ACCENT_MAP.gold;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: i * 0.055 }}
                className="reason-perspective"
              >
                <button
                  type="button"
                  onClick={() => toggleCard(card.id)}
                  className={`reason-flipper ${isFlipped ? 'is-flipped' : ''}`}
                  aria-label={`${isFlipped ? 'Hide' : 'Reveal'} reason: ${card.title}`}
                  style={{ '--card-glow': acc.glow, '--card-border': acc.border }}
                >
                  {/* Front */}
                  <div className="reason-face reason-front">
                    <span
                      style={{
                        fontSize: '0.68rem',
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase',
                        color: 'rgba(235, 224, 255, 0.56)',
                      }}
                    >
                      {card.frontTag}
                    </span>

                    <div
                      style={{
                        width: '62px',
                        height: '62px',
                        borderRadius: '50%',
                        display: 'grid',
                        placeItems: 'center',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: `1px solid ${acc.border}`,
                        color: acc.icon,
                        boxShadow: `0 0 24px ${acc.glow}`,
                        margin: '1.1rem 0 1.2rem',
                      }}
                    >
                      {renderCardIcon(card.icon)}
                    </div>

                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.48rem',
                        fontWeight: 600,
                        color: 'var(--pearl)',
                        lineHeight: 1.24,
                      }}
                    >
                      {card.title}
                    </h3>

                    <span
                      style={{
                        marginTop: '1rem',
                        fontSize: '0.73rem',
                        letterSpacing: '0.16em',
                        textTransform: 'uppercase',
                        color: acc.icon,
                      }}
                    >
                      Tap to reveal ✦
                    </span>
                  </div>

                  {/* Back */}
                  <div className="reason-face reason-back">
                    <span
                      style={{
                        fontFamily: 'var(--font-script)',
                        fontSize: '1.45rem',
                        color: acc.icon,
                        marginBottom: '0.45rem',
                      }}
                    >
                      {card.title}
                    </span>
                    <p
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.16rem',
                        fontStyle: 'italic',
                        color: 'var(--pearl)',
                        lineHeight: 1.55,
                      }}
                    >
                      “{card.message}”
                    </p>
                    <span
                      style={{
                        marginTop: '1rem',
                        fontSize: '0.68rem',
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        color: 'rgba(235, 224, 255, 0.5)',
                      }}
                    >
                      Tap to flip back
                    </span>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      <style>{`
        .reasons-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(242px, 1fr));
          gap: clamp(1rem, 2.2vw, 1.55rem);
        }
        .reason-perspective {
          perspective: 1200px;
          height: 270px;
        }
        .reason-flipper {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          transition: transform 0.78s cubic-bezier(0.22, 1, 0.36, 1);
          border-radius: 24px;
        }
        .reason-flipper:hover .reason-face,
        .reason-flipper:active .reason-face,
        .reason-flipper:focus-visible .reason-face {
          box-shadow: 0 22px 50px rgba(4, 1, 14, 0.65), 0 0 28px var(--card-glow);
          border-color: var(--gold-bright);
        }
        .reason-flipper.is-flipped {
          transform: rotateY(180deg);
        }
        .reason-face {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          border-radius: 24px;
          padding: 1.5rem 1.35rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          border: 1px solid var(--card-border);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          transition: box-shadow 0.35s ease, border-color 0.35s ease;
        }
        .reason-front {
          background: linear-gradient(155deg, rgba(26, 14, 52, 0.78) 0%, rgba(12, 6, 26, 0.88) 100%);
          box-shadow: 0 18px 42px rgba(4, 1, 14, 0.52);
        }
        .reason-back {
          transform: rotateY(180deg);
          background: linear-gradient(155deg, rgba(42, 18, 56, 0.88) 0%, rgba(15, 22, 44, 0.92) 100%);
          box-shadow: 0 18px 46px rgba(4, 1, 14, 0.6), inset 0 0 26px var(--card-glow);
        }
      `}</style>
    </section>
  );
}
