import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Music, Pause, Play, Sparkles, RotateCcw } from 'lucide-react';
import vrindavanGarden from '../assets/vrindavan-garden.jpg';
import { GARDEN_ROSES } from '../data/content';
import { ButterflySvg, LotusDivider, PeacockFeatherIcon } from './KrishnaMotifs';

const ROSE_PALETTES = {
  blush: { outer: '#f7b7c8', mid: '#e888a4', inner: '#ffdbe5', core: '#ffe8ae', glow: 'rgba(247, 183, 200, 0.55)' },
  rose: { outer: '#d9466e', mid: '#f06c92', inner: '#ffb3c7', core: '#ffe8ae', glow: 'rgba(224, 83, 124, 0.62)' },
  gold: { outer: '#d49d46', mid: '#f4cf7b', inner: '#ffefc2', core: '#fff9e6', glow: 'rgba(244, 207, 123, 0.62)' },
  lavender: { outer: '#9b72cf', mid: '#c9b3f5', inner: '#ede4ff', core: '#ffe8ae', glow: 'rgba(201, 179, 245, 0.6)' },
};

function BloomingRoseSvg({ colorKey, bloomed }) {
  const c = ROSE_PALETTES[colorKey] || ROSE_PALETTES.blush;
  return (
    <svg
      viewBox="0 0 110 120"
      width="92"
      height="100"
      style={{
        overflow: 'visible',
        filter: bloomed ? `drop-shadow(0 0 18px ${c.glow})` : 'drop-shadow(0 4px 10px rgba(0,0,0,0.45))',
        transition: 'filter 0.6s ease',
      }}
    >
      {/* Stem */}
      <path d="M55 62 C55 82, 53 102, 55 118" stroke="#2d7a68" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      {/* Leaves */}
      <path
        d="M54 88 C38 82, 30 92, 38 99 C45 101, 51 95, 54 88 Z"
        fill="#266d63"
        stroke="#4ab8a8"
        strokeWidth="0.9"
      />
      <path
        d="M55 80 C70 72, 79 82, 71 90 C64 92, 58 87, 55 80 Z"
        fill="#205e56"
        stroke="#4ab8a8"
        strokeWidth="0.9"
      />

      {/* Outer calyx cradling the bud */}
      <path d="M55 64 C42 64, 38 56, 44 48 C48 54, 52 57, 55 60 Z" fill="#2d8374" />
      <path d="M55 64 C68 64, 72 56, 66 48 C62 54, 58 57, 55 60 Z" fill="#2d8374" />

      {/* Outer petals unfurl dramatically on bloom */}
      {[0, 60, 120, 180, 240, 300].map((angle, idx) => (
        <motion.path
          key={`outer-${angle}`}
          d="M55 44 C38 28, 36 10, 55 6 C74 10, 72 28, 55 44 Z"
          fill={c.outer}
          fillOpacity={0.9}
          stroke="rgba(255,249,245,0.28)"
          strokeWidth="0.8"
          style={{ transformOrigin: '55px 44px' }}
          initial={false}
          animate={{
            rotate: bloomed ? angle : (idx - 2.5) * 7,
            scale: bloomed ? 1 : 0.42,
            y: bloomed ? 0 : 8,
            opacity: bloomed ? 0.96 : 0.72,
          }}
          transition={{ duration: 0.9, delay: bloomed ? idx * 0.045 : 0, type: 'spring', stiffness: 110, damping: 14 }}
        />
      ))}

      {/* Mid spiral petals */}
      {[30, 102, 174, 246, 318].map((angle, idx) => (
        <motion.path
          key={`mid-${angle}`}
          d="M55 44 C43 32, 42 18, 55 15 C68 18, 67 32, 55 44 Z"
          fill={c.mid}
          stroke="rgba(255,249,245,0.35)"
          strokeWidth="0.7"
          style={{ transformOrigin: '55px 44px' }}
          initial={false}
          animate={{
            rotate: bloomed ? angle : (idx - 2) * 10,
            scale: bloomed ? 0.96 : 0.46,
            y: bloomed ? 0 : 5,
          }}
          transition={{ duration: 0.85, delay: bloomed ? 0.14 + idx * 0.04 : 0, type: 'spring', stiffness: 120 }}
        />
      ))}

      {/* Inner silky whorl */}
      {[0, 120, 240].map((angle, idx) => (
        <motion.path
          key={`in-${angle}`}
          d="M55 44 C48 36, 48 26, 55 24 C62 26, 62 36, 55 44 Z"
          fill={c.inner}
          style={{ transformOrigin: '55px 44px' }}
          initial={false}
          animate={{
            rotate: bloomed ? angle + 22 : (idx - 1) * 12,
            scale: bloomed ? 0.9 : 0.56,
          }}
          transition={{ duration: 0.75, delay: bloomed ? 0.22 : 0 }}
        />
      ))}

      {/* Golden glowing center */}
      <motion.circle
        cx="55"
        cy="42"
        r="6"
        fill={c.core}
        initial={false}
        animate={{ scale: bloomed ? 1.15 : 0.2, opacity: bloomed ? 1 : 0 }}
        transition={{ duration: 0.65, delay: bloomed ? 0.25 : 0 }}
      />
    </svg>
  );
}

export default function LoveGardenSection({ isMusicPlaying, onToggleMusic, trackMode = 'song' }) {
  const [bloomedIds, setBloomedIds] = useState([]);
  const [selectedRose, setSelectedRose] = useState(null);
  const [lotusRevealed, setLotusRevealed] = useState(false);

  const fireflies = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        left: `${6 + ((i * 8.3) % 88)}%`,
        top: `${10 + ((i * 13.7) % 80)}%`,
        size: 3 + (i % 3) * 2,
        dur: `${4.5 + (i % 5) * 1.4}s`,
        delay: `${(i * 0.55) % 4}s`,
      })),
    [],
  );

  const allBloomed = bloomedIds.length === GARDEN_ROSES.length;

  const handleRoseClick = (rose) => {
    setSelectedRose(rose);
    setLotusRevealed(false);
    setBloomedIds((prev) => (prev.includes(rose.id) ? prev : [...prev, rose.id]));
  };

  const handleBloomAll = () => {
    setBloomedIds(GARDEN_ROSES.map((r) => r.id));
    setSelectedRose(null);
    setLotusRevealed(true);
  };

  const handleResetGarden = () => {
    setBloomedIds([]);
    setSelectedRose(null);
    setLotusRevealed(false);
  };

  return (
    <section
      id="garden"
      className="section-shell"
      style={{
        background: '#090514',
      }}
    >
      {/* Enchanted Vrindavan twilight rose garden artwork */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
        }}
      >
        <img
          src={vrindavanGarden}
          alt=""
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.76) saturate(1.1)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse at center, rgba(16, 9, 36, 0.42) 0%, rgba(7, 3, 16, 0.78) 85%)',
          }}
        />
      </div>

      {/* Glowing fireflies drifting through the garden */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 2 }}>
        {fireflies.map((f) => (
          <span
            key={f.id}
            style={{
              position: 'absolute',
              left: f.left,
              top: f.top,
              width: `${f.size}px`,
              height: `${f.size}px`,
              borderRadius: '50%',
              background: f.id % 4 === 0 ? '#6fffe9' : '#ffe8ae',
              boxShadow:
                f.id % 4 === 0 ? '0 0 14px #2ec4b6, 0 0 24px #6fffe9' : '0 0 14px #f4cf7b, 0 0 22px #ffe8ae',
              animation: `fireflyGlow ${f.dur} ease-in-out ${f.delay} infinite`,
            }}
          />
        ))}
      </div>

      {/* Animated butterflies floating across the blossoms */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '22%',
          left: '12%',
          zIndex: 5,
          pointerEvents: 'none',
          animation: 'butterflyPath1 19s ease-in-out infinite',
        }}
      >
        <ButterflySvg color="lavender" size={44} />
      </div>
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '56%',
          right: '14%',
          zIndex: 5,
          pointerEvents: 'none',
          animation: 'butterflyPath2 22s ease-in-out 2s infinite',
        }}
      >
        <ButterflySvg color="gold" size={38} />
      </div>
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '36%',
          right: '26%',
          zIndex: 5,
          pointerEvents: 'none',
          animation: 'butterflyPath2 25s ease-in-out 6s infinite',
        }}
      >
        <ButterflySvg color="teal" size={34} />
      </div>

      <div className="section-fade-top" />
      <div className="section-fade-bottom" />

      <style>{`
        .garden-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: clamp(0.9rem, 2.2vw, 1.65rem);
          max-width: 960px;
          margin: 0 auto;
          padding: 1.2rem 0.25rem;
        }
        @media (max-width: 760px) {
          .garden-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.9rem;
          }
        }
      `}</style>
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9 }}
          className="section-header-center"
        >
          <span className="section-eyebrow">
            <Sparkles size={14} />
            <span>Vrindavan Rose Sanctuary</span>
          </span>
          <h2 className="section-title">
            Our Interactive <em>Love Garden</em> 🌹
          </h2>
          <LotusDivider />
          <p className="section-subtitle">
            Tap any rosebud to watch it bloom and whisper something my heart holds just for you, Shouri.
            When every rose opens, a special blessing from Lord Krishna awaits.
          </p>

          {/* Controls row with visible Bansuri music toggle */}
          <div
            style={{
              marginTop: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              flexWrap: 'wrap',
            }}
          >
            <button
              type="button"
              className={`btn-glass ${isMusicPlaying ? 'active' : ''}`}
              onClick={onToggleMusic}
            >
              <Music size={15} />
              <span>
                {isMusicPlaying
                  ? `Pause ${trackMode === 'song' ? 'Our Song' : 'Bansuri'}`
                  : `Play ${trackMode === 'song' ? 'Our Song' : 'Garden Bansuri'}`}
              </span>
              {isMusicPlaying ? <Pause size={13} /> : <Play size={13} />}
            </button>

            <span
              style={{
                padding: '0.62rem 1.1rem',
                borderRadius: '999px',
                background: 'rgba(18, 10, 38, 0.65)',
                border: '1px solid rgba(244, 207, 123, 0.24)',
                fontSize: '0.82rem',
                color: 'var(--gold-bright)',
                letterSpacing: '0.06em',
              }}
            >
              {bloomedIds.length} / {GARDEN_ROSES.length} Roses Bloomed
            </span>

            {!allBloomed ? (
              <button type="button" className="btn-glass" onClick={handleBloomAll}>
                <Sparkles size={14} />
                <span>Bloom All</span>
              </button>
            ) : (
              <button type="button" className="btn-glass" onClick={handleResetGarden}>
                <RotateCcw size={14} />
                <span>Close &amp; Replay</span>
              </button>
            )}
          </div>
        </motion.div>

        {/* Responsive Balanced 4x2 Interactive Garden Grid */}
        <div className="garden-grid">
          {GARDEN_ROSES.map((rose, i) => {
            const isBloomed = bloomedIds.includes(rose.id);
            const isSelected = selectedRose?.id === rose.id;
            return (
              <motion.button
                key={rose.id}
                type="button"
                onClick={() => handleRoseClick(rose)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: i * 0.06 }}
                whileHover={{ y: -8, scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                aria-label={`${isBloomed ? 'Re-read' : 'Bloom'} rose: ${rose.title}`}
                style={{
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: '1.25rem 0.85rem 1.05rem',
                  borderRadius: '24px',
                  background: isSelected
                    ? 'rgba(32, 16, 56, 0.78)'
                    : isBloomed
                      ? 'rgba(22, 12, 42, 0.62)'
                      : 'rgba(14, 8, 28, 0.46)',
                  border: isSelected
                    ? '1px solid rgba(255, 232, 174, 0.72)'
                    : isBloomed
                      ? '1px solid rgba(247, 183, 200, 0.42)'
                      : '1px solid rgba(201, 179, 245, 0.2)',
                  backdropFilter: 'blur(12px)',
                  boxShadow: isSelected
                    ? '0 14px 40px rgba(247, 183, 200, 0.25), 0 0 24px rgba(244, 207, 123, 0.22)'
                    : '0 10px 28px rgba(4, 1, 14, 0.36)',
                  transition: 'background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease',
                }}
              >
                <div style={{ animation: `floatSlow ${4.8 + (i % 3) * 0.9}s ease-in-out ${i * 0.3}s infinite` }}>
                  <BloomingRoseSvg colorKey={rose.color} bloomed={isBloomed} />
                </div>
                <span
                  style={{
                    marginTop: '0.5rem',
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.08rem',
                    fontWeight: 600,
                    color: isBloomed ? 'var(--gold-bright)' : 'rgba(255, 249, 245, 0.85)',
                    textAlign: 'center',
                    lineHeight: 1.25,
                  }}
                >
                  {isBloomed ? rose.title : 'Tap to Bloom'}
                </span>
                <span
                  style={{
                    marginTop: '0.25rem',
                    fontSize: '0.67rem',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: isBloomed ? 'var(--blush)' : 'rgba(201, 179, 245, 0.62)',
                  }}
                >
                  {isBloomed ? `Bloom ${i + 1}` : 'Secret Note'}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Special Message Reveal Sanctuary below garden */}
        <div style={{ maxWidth: '720px', margin: '2rem auto 0', minHeight: '150px' }}>
          <AnimatePresence mode="wait">
            {lotusRevealed ? (
              <motion.div
                key="lotus-blessing"
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -12 }}
                transition={{ duration: 0.55 }}
                className="glass-panel"
                style={{
                  padding: '2rem clamp(1.5rem, 4vw, 2.6rem)',
                  textAlign: 'center',
                  borderColor: 'rgba(53, 198, 184, 0.55)',
                  background:
                    'linear-gradient(135deg, rgba(16, 26, 48, 0.82) 0%, rgba(36, 14, 52, 0.84) 100%)',
                  boxShadow:
                    '0 22px 60px rgba(4, 1, 14, 0.62), 0 0 42px rgba(46, 196, 182, 0.2), 0 0 28px rgba(244, 207, 123, 0.2)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.7rem' }}>
                  <PeacockFeatherIcon size={40} />
                </div>
                <span className="section-eyebrow" style={{ color: '#8df5eb', marginBottom: '0.45rem' }}>
                  Every Rose Is Open · Secret Blessing Unlocked
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-script)',
                    fontSize: 'clamp(2rem, 4vw, 2.8rem)',
                    color: 'var(--gold-bright)',
                    fontWeight: 400,
                  }}
                >
                  Shouri &amp; Ganesh
                </h3>
                <p
                  style={{
                    marginTop: '0.65rem',
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.2rem, 2.2vw, 1.5rem)',
                    fontStyle: 'italic',
                    color: 'var(--pearl)',
                    lineHeight: 1.55,
                  }}
                >
                  “Just as every flower in Vrindavan blooms in Lord Krishna&apos;s gentle presence, my heart
                  keeps blooming brighter every single day you are in my life.”
                </p>
              </motion.div>
            ) : selectedRose ? (
              <motion.div
                key={selectedRose.id}
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.97 }}
                transition={{ duration: 0.45 }}
                className="glass-panel"
                style={{
                  padding: '1.85rem clamp(1.4rem, 4vw, 2.5rem)',
                  textAlign: 'center',
                  borderColor: 'rgba(247, 183, 200, 0.46)',
                  background: 'rgba(18, 9, 36, 0.78)',
                }}
              >
                <span className="section-eyebrow" style={{ marginBottom: '0.4rem' }}>
                  {selectedRose.blessing}
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.6rem, 3vw, 2.1rem)',
                    color: 'var(--gold-bright)',
                    fontWeight: 500,
                  }}
                >
                  {selectedRose.title}
                </h3>
                <p
                  style={{
                    marginTop: '0.7rem',
                    fontSize: 'clamp(0.98rem, 1.6vw, 1.12rem)',
                    color: 'rgba(255, 249, 245, 0.92)',
                    lineHeight: 1.75,
                  }}
                >
                  {selectedRose.message}
                </p>
                {allBloomed && (
                  <button
                    type="button"
                    className="btn-glass active"
                    style={{ marginTop: '1.15rem' }}
                    onClick={() => {
                      setSelectedRose(null);
                      setLotusRevealed(true);
                    }}
                  >
                    <PeacockFeatherIcon size={16} />
                    <span>Open Krishna&apos;s Garden Blessing</span>
                  </button>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                  textAlign: 'center',
                  padding: '2rem 1.5rem',
                  borderRadius: '22px',
                  border: '1px dashed rgba(244, 207, 123, 0.28)',
                  background: 'rgba(12, 6, 26, 0.36)',
                  color: 'var(--muted-lilac)',
                  fontStyle: 'italic',
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.22rem',
                }}
              >
                Choose any rosebud above to watch it bloom for you, Shouri…
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
