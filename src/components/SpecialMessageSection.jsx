import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play, Sparkles } from 'lucide-react';
import krishnaNight from '../assets/krishna-night.jpg';
import { SPECIAL_MESSAGES } from '../data/content';
import { BansuriFluteDivider, SacredHaloSvg } from './KrishnaMotifs';

export default function SpecialMessageSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  const [index, setIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [autoPlay, setAutoPlay] = useState(true);
  const [isDoneTyping, setIsDoneTyping] = useState(false);

  const current = SPECIAL_MESSAGES[index];

  // Smooth typewriter reveal
  useEffect(() => {
    setTypedText('');
    setIsDoneTyping(false);
    let charPos = 0;
    const full = current.text;
    const typeInterval = window.setInterval(() => {
      charPos += 1;
      setTypedText(full.slice(0, charPos));
      if (charPos >= full.length) {
        window.clearInterval(typeInterval);
        setIsDoneTyping(true);
      }
    }, 34);

    return () => window.clearInterval(typeInterval);
  }, [current.text, index]);

  // Gently advance to next message after reading pause
  useEffect(() => {
    if (!isDoneTyping || !autoPlay) return undefined;
    const timer = window.setTimeout(() => {
      setIndex((prev) => (prev + 1) % SPECIAL_MESSAGES.length);
    }, 4600);
    return () => window.clearTimeout(timer);
  }, [isDoneTyping, autoPlay]);

  return (
    <section
      id="message"
      ref={sectionRef}
      className="section-shell"
      style={{
        minHeight: '100svh',
        backgroundColor: '#070312',
      }}
    >
      {/* Parallaxing Lord Krishna Vrindavan moonlight painting */}
      <motion.div
        style={{
          position: 'absolute',
          inset: '-8%',
          y: bgY,
          zIndex: 0,
        }}
        aria-hidden="true"
      >
        <img
          src={krishnaNight}
          alt="Lord Krishna serenely playing the golden bansuri flute beneath the full moon in Vrindavan"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '28% 45%',
            filter: 'brightness(0.84) saturate(1.08)',
          }}
        />
      </motion.div>

      {/* Soft cinematic gradient veil ensuring both Lord Krishna & typography shine */}
      <div aria-hidden="true" className="message-veil" />
      <style>{`
        .message-veil {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            92deg,
            rgba(7, 3, 16, 0.14) 0%,
            rgba(10, 5, 24, 0.34) 44%,
            rgba(10, 5, 24, 0.78) 76%,
            rgba(7, 3, 16, 0.9) 100%
          );
          z-index: 1;
          pointer-events: none;
        }
        @media (max-width: 760px) {
          .message-veil {
            background: linear-gradient(
              180deg,
              rgba(7, 3, 16, 0.2) 0%,
              rgba(10, 5, 24, 0.45) 42%,
              rgba(7, 3, 16, 0.88) 100%
            );
          }
        }
      `}</style>

      {/* Slowly rotating subtle sacred golden mandala halo aligned softly with Krishna's moonlight */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 'clamp(4%, 14vw, 22%)',
          top: '16%',
          width: 'clamp(220px, 28vw, 390px)',
          aspectRatio: '1',
          opacity: 0.42,
          mixBlendMode: 'screen',
          animation: 'haloSpin 56s linear infinite',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      >
        <SacredHaloSvg />
      </div>

      {/* Subtle golden rising flute stardust motes */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 2 }}>
        {Array.from({ length: 18 }, (_, i) => (
          <span
            key={i}
            style={{
              position: 'absolute',
              left: `${18 + (i * 4.2) % 68}%`,
              bottom: `${8 + (i * 11) % 62}%`,
              width: `${3 + (i % 3) * 1.5}px`,
              height: `${3 + (i % 3) * 1.5}px`,
              borderRadius: '50%',
              background: i % 3 === 0 ? '#ffe8ae' : i % 3 === 1 ? '#6fffe9' : '#f7b7c8',
              boxShadow: '0 0 12px currentColor',
              animation: `riseStardust ${5 + (i % 4) * 1.8}s ease-in-out ${(i * 0.45) % 5}s infinite`,
              '--drift-x': `${(i % 2 === 0 ? 1 : -1) * 26}px`,
            }}
          />
        ))}
      </div>

      <div className="section-fade-top" />
      <div className="section-fade-bottom" />

      {/* Content gracefully anchored on the right on desktop so Krishna stays clear & honored */}
      <div
        className="section-inner"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          alignItems: 'center',
          gap: '2.5rem',
        }}
      >
        {/* Breathing space for Lord Krishna's serene artwork */}
        <div
          style={{
            minHeight: '220px',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'flex-start',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9 }}
            style={{
              padding: '0.75rem 1.15rem',
              borderRadius: '18px',
              background: 'rgba(11, 6, 26, 0.56)',
              border: '1px solid rgba(244, 207, 123, 0.28)',
              backdropFilter: 'blur(12px)',
              maxWidth: '300px',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-script)',
                fontSize: '1.65rem',
                color: 'var(--gold-bright)',
                lineHeight: 1.2,
              }}
            >
              Radhe Radhe
            </p>
            <p style={{ fontSize: '0.8rem', color: 'rgba(255, 249, 245, 0.78)', marginTop: '0.2rem' }}>
              Walking our entire journey under Lord Krishna&apos;s gentle, eternal grace.
            </p>
          </motion.div>
        </div>

        {/* Glassmorphic Typewriter Sanctuary */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel"
          style={{
            padding: 'clamp(1.8rem, 4vw, 3rem)',
            position: 'relative',
            background: 'rgba(13, 7, 30, 0.66)',
            borderColor: 'rgba(244, 207, 123, 0.3)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.6rem' }}>
            <span className="section-eyebrow" style={{ marginBottom: 0 }}>
              <Sparkles size={14} />
              <span>A Special Message · {current.tag}</span>
            </span>
            <span style={{ fontSize: '0.75rem', color: 'var(--muted-soft)', letterSpacing: '0.14em' }}>
              0{index + 1} / 0{SPECIAL_MESSAGES.length}
            </span>
          </div>

          <div style={{ margin: '1rem 0 1.35rem' }}>
            <BansuriFluteDivider />
          </div>

          {/* Fixed-min-height container avoids layout jumping as typing runs */}
          <div style={{ minHeight: 'clamp(165px, 24vw, 210px)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <blockquote
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.55rem, 2.9vw, 2.35rem)',
                fontWeight: 500,
                fontStyle: 'italic',
                lineHeight: 1.34,
                color: 'var(--pearl)',
                textShadow: '0 2px 24px rgba(244, 207, 123, 0.16)',
              }}
            >
              “{typedText}
              <span
                aria-hidden="true"
                style={{
                  display: 'inline-block',
                  width: '2px',
                  height: '0.95em',
                  marginLeft: '4px',
                  verticalAlign: 'middle',
                  background: 'var(--gold-bright)',
                  animation: 'cursorBlink 0.9s steps(2, start) infinite',
                }}
              />
              ”
            </blockquote>

            <motion.p
              key={current.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: isDoneTyping ? 1 : 0.25, y: 0 }}
              transition={{ duration: 0.6 }}
              style={{
                marginTop: '1.15rem',
                fontFamily: 'var(--font-hand)',
                fontSize: 'clamp(1.25rem, 2vw, 1.55rem)',
                color: 'var(--blush)',
                letterSpacing: '0.01em',
              }}
            >
              {current.sub}
            </motion.p>
          </div>

          {/* Interactive Quote Controls */}
          <div
            style={{
              marginTop: '1.8rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.8rem',
              flexWrap: 'wrap',
              paddingTop: '1.25rem',
              borderTop: '1px solid rgba(244, 207, 123, 0.16)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.48rem' }}>
              {SPECIAL_MESSAGES.map((m, i) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Read message ${i + 1}: ${m.tag}`}
                  style={{
                    width: i === index ? '28px' : '9px',
                    height: '9px',
                    borderRadius: '999px',
                    background:
                      i === index
                        ? 'linear-gradient(90deg, var(--gold-bright), var(--blush))'
                        : 'rgba(235, 224, 255, 0.28)',
                    transition: 'all 0.3s ease',
                  }}
                />
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button
                type="button"
                className="btn-glass"
                style={{ padding: '0.5rem', width: '36px', height: '36px' }}
                onClick={() => setIndex((prev) => (prev - 1 + SPECIAL_MESSAGES.length) % SPECIAL_MESSAGES.length)}
                aria-label="Previous message"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                className={`btn-glass ${autoPlay ? 'active' : ''}`}
                style={{ padding: '0.5rem 0.9rem', fontSize: '0.78rem' }}
                onClick={() => setAutoPlay((p) => !p)}
              >
                {autoPlay ? <Pause size={13} /> : <Play size={13} />}
                <span>{autoPlay ? 'Auto' : 'Paused'}</span>
              </button>
              <button
                type="button"
                className="btn-glass"
                style={{ padding: '0.5rem', width: '36px', height: '36px' }}
                onClick={() => setIndex((prev) => (prev + 1) % SPECIAL_MESSAGES.length)}
                aria-label="Next message"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
