import React, { useMemo, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Moon, Sparkles } from 'lucide-react';
import moonlitFuture from '../assets/moonlit-future.jpg';
import { FUTURE_DREAMS } from '../data/content';
import { BansuriFluteDivider, LotusDivider } from './KrishnaMotifs';

export default function FutureDreamSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  const diyas = useMemo(
    () => [
      { id: 1, left: '16%', bottom: '9%', dur: '6.5s', delay: '0s', scale: 1 },
      { id: 2, left: '30%', bottom: '12%', dur: '7.4s', delay: '1.2s', scale: 0.78 },
      { id: 3, left: '68%', bottom: '11%', dur: '6.8s', delay: '0.6s', scale: 0.85 },
      { id: 4, left: '82%', bottom: '8%', dur: '7.9s', delay: '1.8s', scale: 1.05 },
    ],
    [],
  );

  const stars = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${(i * 7.8 + 4) % 94}%`,
        top: `${(i * 9.3 + 4) % 52}%`,
        size: 2 + (i % 3) * 1.4,
        dur: `${2.8 + (i % 4) * 0.9}s`,
        delay: `${(i * 0.35) % 3.5}s`,
      })),
    [],
  );

  return (
    <section
      id="future"
      ref={ref}
      className="section-shell"
      style={{
        minHeight: '100svh',
        backgroundColor: '#070312',
      }}
    >
      {/* Dreamy moonlit Vrindavan Yamuna sky artwork */}
      <motion.div style={{ position: 'absolute', inset: '-6%', y: parallaxY, zIndex: 0 }} aria-hidden="true">
        <img
          src={moonlitFuture}
          alt="Full moon illuminating a peaceful Vrindavan night sky and Yamuna river with floating diyas"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center center',
            filter: 'brightness(0.8) saturate(1.06)',
          }}
        />
      </motion.div>

      {/* Atmospheric vignette */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 50% 42%, rgba(12, 6, 28, 0.3) 0%, rgba(7, 3, 16, 0.72) 86%)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* Twinkling stars */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 2 }}>
        {stars.map((s) => (
          <span
            key={s.id}
            style={{
              position: 'absolute',
              left: s.left,
              top: s.top,
              width: `${s.size}px`,
              height: `${s.size}px`,
              borderRadius: '50%',
              background: s.id % 4 === 0 ? '#ffe8ae' : '#fff9f5',
              boxShadow: '0 0 8px rgba(255, 232, 174, 0.85)',
              animation: `twinkleStar ${s.dur} ease-in-out ${s.delay} infinite`,
            }}
          />
        ))}
      </div>

      {/* Subtle moon aura pulse near upper center */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '6%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'clamp(220px, 30vw, 400px)',
          height: 'clamp(220px, 30vw, 400px)',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 244, 214, 0.2), transparent 68%)',
          filter: 'blur(26px)',
          animation: 'auraPulse 6s ease-in-out infinite',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />

      {/* Soft floating glowing diya accents over the lower Yamuna water */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: 3, pointerEvents: 'none' }}>
        {diyas.map((d) => (
          <div
            key={d.id}
            style={{
              position: 'absolute',
              left: d.left,
              bottom: d.bottom,
              transform: `scale(${d.scale})`,
              animation: `diyaDrift ${d.dur} ease-in-out ${d.delay} infinite`,
            }}
          >
            <div
              style={{
                width: '12px',
                height: '18px',
                margin: '0 auto -2px',
                borderRadius: '50% 50% 50% 50% / 70% 70% 30% 30%',
                background: 'radial-gradient(circle at 50% 72%, #fff8dc 0%, #f4cf7b 55%, rgba(224,83,124,0.3) 100%)',
                boxShadow: '0 0 18px #ffe8ae, 0 0 34px rgba(244, 207, 123, 0.72)',
                transformOrigin: 'bottom center',
                animation: `diyaFlicker 1.9s ease-in-out ${d.delay} infinite`,
              }}
            />
            <div
              style={{
                width: '28px',
                height: '8px',
                borderRadius: '0 0 14px 14px',
                background: 'linear-gradient(180deg, #b87b3b, #5e3819)',
                boxShadow: '0 2px 12px rgba(244, 207, 123, 0.35)',
              }}
            />
          </div>
        ))}
      </div>

      <div className="section-fade-top" />
      <div className="section-fade-bottom" />

      <div className="section-inner" style={{ maxWidth: '880px', textAlign: 'center', marginTop: '4rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1 }}
        >
          <span className="section-eyebrow">
            <Moon size={14} />
            <span>Under The Moonlit Sky</span>
          </span>
          <h2 className="section-title">
            The Future I <em>Dream About</em>
          </h2>
          <LotusDivider />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.05, delay: 0.25 }}
          className="glass-panel"
          style={{
            marginTop: '2.2rem',
            padding: 'clamp(2rem, 4.5vw, 3.3rem) clamp(1.5rem, 4vw, 3rem)',
            background: 'rgba(13, 7, 30, 0.58)',
            borderColor: 'rgba(244, 207, 123, 0.3)',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.6rem, 3.2vw, 2.55rem)',
              fontWeight: 500,
              fontStyle: 'italic',
              color: 'var(--gold-bright)',
              lineHeight: 1.32,
              textShadow: '0 2px 26px rgba(244, 207, 123, 0.28)',
            }}
          >
            “I don&apos;t know exactly what the future holds, but I know who I hope to share it with.”
          </p>

          <div style={{ margin: '1.35rem 0' }}>
            <BansuriFluteDivider />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.15, delay: 0.55 }}
            style={{
              fontSize: 'clamp(1.04rem, 1.8vw, 1.24rem)',
              fontWeight: 300,
              color: 'rgba(255, 249, 245, 0.92)',
              lineHeight: 1.85,
              maxWidth: '670px',
              marginInline: 'auto',
            }}
          >
            I want to celebrate your victories, support you through difficult days, laugh with you over
            silly things, and build beautiful memories together.
          </motion.p>

          {/* Four Dream Promises */}
          <div
            style={{
              marginTop: '2.1rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '0.95rem',
            }}
          >
            {FUTURE_DREAMS.map((dream, idx) => (
              <motion.div
                key={dream.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: 0.25 + idx * 0.12 }}
                style={{
                  padding: '1.05rem 1rem',
                  borderRadius: '18px',
                  background: 'rgba(255, 255, 255, 0.045)',
                  border: '1px solid rgba(201, 179, 245, 0.22)',
                  textAlign: 'center',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.4rem', color: 'var(--gold)' }}>
                  <Sparkles size={14} />
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.16rem',
                    fontWeight: 600,
                    color: 'var(--blush-soft)',
                  }}
                >
                  {dream.label}
                </h3>
                <p style={{ marginTop: '0.35rem', fontSize: '0.82rem', color: 'var(--muted-lilac)', lineHeight: 1.55 }}>
                  {dream.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
