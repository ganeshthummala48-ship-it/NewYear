import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { Sparkles, ChevronDown } from 'lucide-react';
import morPankhEmblem from '../assets/mor-pankh-emblem.jpg';
import { PeacockFeatherIcon } from './KrishnaMotifs';

export default function OpeningExperience({ opened, onOpen, onStartSong }) {
  const canvasRef = useRef(null);
  const veilRef = useRef(null);
  const contentRef = useRef(null);
  const [bursting, setBursting] = useState(false);

  const floatingHearts = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${6 + ((i * 4.1) % 88)}%`,
        delay: `${(i * 0.06).toFixed(2)}s`,
        duration: `${2.1 + (i % 5) * 0.32}s`,
        hx: `${(i % 2 === 0 ? 1 : -1) * (25 + (i % 6) * 20)}px`,
        rot: `${(i % 2 === 0 ? -1 : 1) * (8 + (i % 4) * 5)}deg`,
        size: 16 + (i % 4) * 9,
        color:
          i % 4 === 0
            ? '#ffe8ae'
            : i % 4 === 1
              ? '#f7b7c8'
              : i % 4 === 2
                ? '#e0537c'
                : '#c9b3f5',
      })),
    [],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let rafId;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.parentElement.clientWidth;
      height = canvas.parentElement.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const starCount = Math.min(180, Math.floor((width * height) / 7200) + 60);
    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.65 + 0.35,
      vy: -(0.06 + Math.random() * 0.14),
      vx: (Math.random() - 0.5) * 0.08,
      twinkle: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.012 + Math.random() * 0.025,
      tint:
        Math.random() < 0.25
          ? '255, 232, 174'
          : Math.random() < 0.45
            ? '201, 179, 245'
            : Math.random() < 0.62
              ? '102, 232, 218'
              : '255, 249, 245',
    }));

    const shootingStars = [];
    let shootTimer = 180;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        s.x += s.vx;
        s.y += s.vy;
        s.twinkle += s.twinkleSpeed;

        if (s.y < -4) {
          s.y = height + 4;
          s.x = Math.random() * width;
        }
        if (s.x < -4) s.x = width + 4;
        if (s.x > width + 4) s.x = -4;

        const alpha = 0.28 + 0.72 * (0.5 + 0.5 * Math.sin(s.twinkle));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.tint}, ${alpha.toFixed(3)})`;
        ctx.fill();

        if (s.r > 1.35) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${s.tint}, ${(alpha * 0.14).toFixed(3)})`;
          ctx.fill();
        }
      }

      // Occasional delicate shooting star across the Vrindavan night
      shootTimer -= 1;
      if (shootTimer <= 0) {
        shootTimer = 260 + Math.random() * 240;
        shootingStars.push({
          x: Math.random() * width * 0.75,
          y: Math.random() * height * 0.35,
          vx: 6 + Math.random() * 3,
          vy: 2.2 + Math.random() * 1.5,
          life: 1,
        });
      }
      for (let j = shootingStars.length - 1; j >= 0; j -= 1) {
        const st = shootingStars[j];
        st.x += st.vx;
        st.y += st.vy;
        st.life -= 0.018;
        if (st.life <= 0) {
          shootingStars.splice(j, 1);
          continue;
        }
        const grad = ctx.createLinearGradient(st.x, st.y, st.x - st.vx * 14, st.y - st.vy * 14);
        grad.addColorStop(0, `rgba(255, 232, 174, ${st.life})`);
        grad.addColorStop(1, 'rgba(255, 232, 174, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(st.x - st.vx * 14, st.y - st.vy * 14);
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handleOpenClick = () => {
    // Start the song SYNCHRONOUSLY inside the user click/tap gesture so mobile Safari,
    // Android Chrome, and strict desktop browsers never block autoplay — loops until she pauses it.
    if (onStartSong) {
      onStartSong();
    }

    if (bursting) return;
    setBursting(true);

    const tl = gsap.timeline({
      onComplete: () => {
        onOpen();
        window.setTimeout(() => {
          const msg = document.getElementById('message');
          if (msg) {
            msg.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
          setBursting(false);
        }, 280);
      },
    });

    if (veilRef.current) {
      tl.to(veilRef.current, {
        opacity: 0.92,
        scale: 1.35,
        duration: 0.72,
        ease: 'power2.inOut',
      }).to(veilRef.current, {
        opacity: 0,
        scale: 1.65,
        duration: 0.65,
        ease: 'power2.out',
      });
    } else {
      tl.to({}, { duration: 0.85 });
    }

    if (contentRef.current) {
      tl.fromTo(
        contentRef.current,
        { scale: 1 },
        { scale: 1.03, duration: 0.45, yoyo: true, repeat: 1, ease: 'sine.inOut' },
        0,
      );
    }
  };

  return (
    <section
      id="opening"
      className="section-shell"
      style={{
        minHeight: '100svh',
        background:
          'radial-gradient(ellipse at 50% 18%, rgba(42, 22, 82, 0.85) 0%, rgba(12, 6, 27, 0.98) 54%, #05020d 100%)',
        paddingTop: '5rem',
        paddingBottom: '4rem',
      }}
    >
      {/* Slowly moving starry night sky */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 1,
        }}
        aria-hidden="true"
      />

      {/* Subtle peacock-teal & blush nebula glows */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          width: 'min(760px, 95vw)',
          height: 'min(760px, 95vw)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -52%)',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(46, 196, 182, 0.12) 0%, rgba(201, 179, 245, 0.1) 36%, rgba(224, 83, 124, 0.08) 60%, transparent 74%)',
          filter: 'blur(42px)',
          animation: 'auraPulse 7s ease-in-out infinite',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* Blended luminous Peacock Feather & Bansuri emblem */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -56%)',
          width: 'min(520px, 90vw)',
          aspectRatio: '1',
          zIndex: 2,
          pointerEvents: 'none',
          opacity: 0.42,
          mixBlendMode: 'screen',
          maskImage: 'radial-gradient(circle at center, black 34%, transparent 72%)',
          WebkitMaskImage: 'radial-gradient(circle at center, black 34%, transparent 72%)',
          animation: 'floatFeather 9s ease-in-out infinite',
        }}
      >
        <img
          src={morPankhEmblem}
          alt=""
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Cinematic reveal flash veil when "Open Your Surprise" is clicked */}
      <div
        ref={veilRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 120,
          opacity: 0,
          background:
            'radial-gradient(circle at center, rgba(255, 241, 204, 0.92) 0%, rgba(247, 183, 200, 0.55) 38%, rgba(46, 196, 182, 0.25) 68%, transparent 100%)',
        }}
      />

      {/* Burst of floating hearts during reveal transition */}
      {bursting && (
        <div
          aria-hidden="true"
          style={{ position: 'fixed', inset: 0, zIndex: 125, pointerEvents: 'none', overflow: 'hidden' }}
        >
          {floatingHearts.map((h) => (
            <span
              key={h.id}
              style={{
                position: 'fixed',
                bottom: '-40px',
                left: h.left,
                fontSize: `${h.size}px`,
                color: h.color,
                textShadow: `0 0 16px ${h.color}`,
                animation: `heartFloatUp ${h.duration} ease-out ${h.delay} forwards`,
                '--hx': h.hx,
                '--rot': h.rot,
              }}
            >
              ♥
            </span>
          ))}
        </div>
      )}

      {/* Main Opening Message */}
      <div
        ref={contentRef}
        className="section-inner"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          maxWidth: '780px',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="section-eyebrow"
          style={{
            padding: '0.42rem 1.15rem',
            borderRadius: '999px',
            background: 'rgba(18, 10, 38, 0.58)',
            border: '1px solid rgba(244, 207, 123, 0.28)',
            backdropFilter: 'blur(12px)',
            marginBottom: '1.6rem',
          }}
        >
          <PeacockFeatherIcon size={17} />
          <span>Blessed by Lord Krishna · Welcoming 2027</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.15, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(3rem, 7.6vw, 5.7rem)',
            fontWeight: 500,
            lineHeight: 1.05,
            color: 'var(--pearl)',
            textShadow: '0 6px 42px rgba(247, 183, 200, 0.32), 0 0 24px rgba(244, 207, 123, 0.22)',
          }}
        >
          Hey Beautiful...{' '}
          <span
            style={{
              display: 'inline-block',
              color: '#f26a8d',
              filter: 'drop-shadow(0 0 18px rgba(242, 106, 141, 0.6))',
              animation: 'auraPulse 2.8s ease-in-out infinite',
            }}
          >
            ❤️
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.8 }}
          style={{
            fontFamily: 'var(--font-script)',
            fontSize: 'clamp(2.1rem, 4.5vw, 3.3rem)',
            marginTop: '0.55rem',
            background: 'linear-gradient(120deg, #ffe8ae 0%, #f7b7c8 55%, #c9b3f5 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            lineHeight: 1.25,
          }}
        >
          My Dearest Shouri
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1.15 }}
          style={{
            marginTop: '1.15rem',
            maxWidth: '580px',
            fontSize: 'clamp(1.04rem, 1.9vw, 1.24rem)',
            fontWeight: 300,
            color: 'rgba(255, 246, 242, 0.88)',
            lineHeight: 1.8,
            textShadow: '0 2px 16px rgba(7, 3, 16, 0.85)',
          }}
        >
          I have created a little universe for someone who means the entire world to me.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.45 }}
          style={{
            marginTop: '0.55rem',
            fontSize: '0.84rem',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: 'rgba(244, 207, 123, 0.78)',
          }}
        >
          Crafted with love by Ganesh · Radhe Radhe
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 1.75 }}
          style={{ marginTop: '2.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.15rem' }}
        >
          <button type="button" className="btn-luminous" onClick={handleOpenClick}>
            <Sparkles size={18} />
            <span>{opened ? 'Begin Our Journey Again ✨' : 'Open Your Surprise ✨'}</span>
          </button>

          {opened && (
            <button
              type="button"
              onClick={() => {
                document.getElementById('message')?.scrollIntoView({ behavior: 'smooth' });
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.8rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'rgba(244, 207, 123, 0.78)',
                animation: 'floatSlow 3.2s ease-in-out infinite',
              }}
            >
              <span>Scroll down</span>
              <ChevronDown size={15} />
            </button>
          )}
        </motion.div>
      </div>

      <div className="section-fade-bottom" />
    </section>
  );
}
