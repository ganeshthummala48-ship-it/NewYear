import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, PartyPopper, Sparkles } from 'lucide-react';
import { COUPLE } from '../data/content';
import FireworksCanvas from './FireworksCanvas';
import { LotusDivider, PeacockFeatherIcon } from './KrishnaMotifs';

function getRemaining(targetMs) {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { done: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { done: false, days, hours, minutes, seconds };
}

function pad(n) {
  return String(n).padStart(2, '0');
}

export default function CountdownSection() {
  const targetMs = useMemo(() => new Date(COUPLE.targetDateISO).getTime(), []);
  const [timeLeft, setTimeLeft] = useState(() => getRemaining(targetMs));
  const [previewCelebration, setPreviewCelebration] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(getRemaining(targetMs));
    }, 1000);
    return () => window.clearInterval(id);
  }, [targetMs]);

  const isCelebrating = timeLeft.done || previewCelebration;

  const risingGold = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${(i * 4.3 + 2) % 96}%`,
        bottom: `${(i * 7) % 30}%`,
        size: 3 + (i % 3) * 2,
        dur: `${5.5 + (i % 5) * 1.4}s`,
        delay: `${(i * 0.4) % 5}s`,
        drift: `${(i % 2 === 0 ? 1 : -1) * (16 + (i % 4) * 10)}px`,
      })),
    [],
  );

  const units = [
    { label: 'Days', value: pad(timeLeft.days) },
    { label: 'Hours', value: pad(timeLeft.hours) },
    { label: 'Minutes', value: pad(timeLeft.minutes) },
    { label: 'Seconds', value: pad(timeLeft.seconds) },
  ];

  return (
    <section
      id="countdown"
      className="section-shell"
      style={{
        minHeight: '96svh',
        background:
          'radial-gradient(ellipse at 50% 45%, rgba(44, 18, 78, 0.72) 0%, rgba(12, 6, 26, 0.96) 58%, #060210 100%)',
      }}
    >
      {/* Subtle golden stardust always drifting upward */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 }}>
        {risingGold.map((p) => (
          <span
            key={p.id}
            style={{
              position: 'absolute',
              left: p.left,
              bottom: p.bottom,
              width: `${p.size}px`,
              height: `${p.size}px`,
              borderRadius: '50%',
              background: p.id % 5 === 0 ? '#6fffe9' : '#ffe8ae',
              boxShadow: '0 0 12px currentColor',
              animation: `riseStardust ${p.dur} ease-in-out ${p.delay} infinite`,
              '--drift-x': p.drift,
            }}
          />
        ))}
      </div>

      {/* Live Canvas Fireworks — full intensity at midnight / preview, subtle celebratory bursts always */}
      <FireworksCanvas
        active
        intensity={isCelebrating ? 1.45 : 0.45}
        style={{ zIndex: 2, opacity: isCelebrating ? 0.98 : 0.45 }}
      />

      <div className="section-fade-top" />
      <div className="section-fade-bottom" />

      <div className="section-inner" style={{ textAlign: 'center', maxWidth: '940px' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85 }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <span className="section-eyebrow">
            {isCelebrating ? <PartyPopper size={14} /> : <Clock size={14} />}
            <span>{isCelebrating ? 'Welcome To Our New Chapter' : 'Counting Every Heartbeat To 2027'}</span>
          </span>
          <h2 className="section-title">
            {isCelebrating ? (
              <>
                Happy New Year <em>2027</em> 🎆
              </>
            ) : (
              <>
                The <em>2027</em> Countdown
              </>
            )}
          </h2>
          <LotusDivider />
        </motion.div>

        <AnimatePresence mode="wait">
          {!isCelebrating ? (
            <motion.div
              key="countdown-clock"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -12 }}
              transition={{ duration: 0.55 }}
              style={{ marginTop: '2.6rem' }}
            >
              <div
                className="countdown-grid"
              >
                {units.map((u) => (
                  <div
                    key={u.label}
                    className="glass-panel"
                    style={{
                      padding: 'clamp(1.2rem, 3.2vw, 2.1rem) clamp(0.6rem, 2vw, 1.2rem)',
                      borderRadius: '24px',
                      borderColor: 'rgba(244, 207, 123, 0.35)',
                      background:
                        'linear-gradient(160deg, rgba(28, 15, 56, 0.78) 0%, rgba(12, 6, 26, 0.85) 100%)',
                      boxShadow:
                        '0 20px 46px rgba(4, 1, 14, 0.55), 0 0 24px rgba(244, 207, 123, 0.14)',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(1.9rem, 6.2vw, 4.4rem)',
                        fontWeight: 600,
                        lineHeight: 1,
                        background: 'linear-gradient(180deg, #fff8e2 0%, #f4cf7b 58%, #f7b7c8 100%)',
                        WebkitBackgroundClip: 'text',
                        backgroundClip: 'text',
                        color: 'transparent',
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {u.value}
                    </div>
                    <div
                      style={{
                        marginTop: '0.55rem',
                        fontSize: 'clamp(0.66rem, 1.2vw, 0.78rem)',
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase',
                        color: 'rgba(235, 224, 255, 0.75)',
                      }}
                    >
                      {u.label}
                    </div>
                  </div>
                ))}
              </div>

              <p
                style={{
                  marginTop: '2rem',
                  fontSize: 'clamp(0.95rem, 1.6vw, 1.1rem)',
                  color: 'var(--muted-lilac)',
                  maxWidth: '580px',
                  marginInline: 'auto',
                }}
              >
                Counting down to <strong style={{ color: 'var(--gold-bright)' }}>January 1, 2027</strong> — when the
                sky blooms with golden heart fireworks for you, Shouri.
              </p>

              <button
                type="button"
                className="btn-luminous"
                style={{ marginTop: '1.8rem' }}
                onClick={() => setPreviewCelebration(true)}
              >
                <Sparkles size={17} />
                <span>Preview the Midnight Fireworks ✨</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="celebration-reveal"
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel"
              style={{
                marginTop: '2.5rem',
                padding: 'clamp(2.2rem, 5vw, 3.6rem) clamp(1.5rem, 4vw, 3.2rem)',
                background: 'rgba(15, 8, 32, 0.68)',
                borderColor: 'rgba(255, 232, 174, 0.48)',
                boxShadow:
                  '0 28px 80px rgba(4, 1, 14, 0.68), 0 0 60px rgba(247, 183, 200, 0.2), 0 0 36px rgba(46, 196, 182, 0.16)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.8rem' }}>
                <PeacockFeatherIcon size={38} />
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2rem, 4.4vw, 3.2rem)',
                  fontWeight: 600,
                  color: 'var(--gold-bright)',
                  lineHeight: 1.18,
                  textShadow: '0 0 28px rgba(244, 207, 123, 0.4)',
                }}
              >
                Happy New Year, My Beautiful Girl! ❤️
              </h3>

              <p
                style={{
                  marginTop: '0.55rem',
                  fontFamily: 'var(--font-script)',
                  fontSize: 'clamp(1.8rem, 3.6vw, 2.5rem)',
                  color: 'var(--blush)',
                }}
              >
                My Dearest Shouri
              </p>

              <p
                style={{
                  marginTop: '1.2rem',
                  maxWidth: '640px',
                  marginInline: 'auto',
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.22rem, 2.2vw, 1.58rem)',
                  fontStyle: 'italic',
                  color: 'var(--pearl)',
                  lineHeight: 1.58,
                }}
              >
                “New year, new dreams, new adventures... and one wish that never changes: I want to keep
                choosing you, every single day.”
              </p>

              <p
                style={{
                  marginTop: '1.2rem',
                  fontSize: '0.9rem',
                  color: 'rgba(141, 245, 235, 0.9)',
                  letterSpacing: '0.06em',
                }}
              >
                May Lord Krishna bless your 2027 with endless peace, laughter &amp; golden light. — Forever yours, Ganesh
              </p>

              {!timeLeft.done && (
                <button
                  type="button"
                  className="btn-glass"
                  style={{ marginTop: '1.7rem' }}
                  onClick={() => setPreviewCelebration(false)}
                >
                  <Clock size={14} />
                  <span>Return to Live Countdown</span>
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <style>{`
        .countdown-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(60px, 1fr));
          gap: clamp(0.55rem, 2.4vw, 1.5rem);
          max-width: 760px;
          margin: 0 auto;
        }
      `}</style>
    </section>
  );
}
