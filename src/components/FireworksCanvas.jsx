import React, { useEffect, useRef } from 'react';

const PALETTES = [
  ['#ffe8ae', '#f4cf7b', '#fff5d6'], // Sacred Gold
  ['#f7b7c8', '#e0537c', '#ffe2eb'], // Blush Rose
  ['#c9b3f5', '#9d7fe0', '#efe8ff'], // Soft Lavender
  ['#6fffe9', '#2ec4b6', '#ffe8ae'], // Krishna Peacock Teal + Gold
];

// High-DPI HTML5 Canvas fireworks engine featuring heart-shaped bursts,
// chrysanthemum shells, weeping golden willows, and Krishna peacock-teal sparkles.
export default function FireworksCanvas({ active = true, intensity = 1, className = '', style = {} }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active) return undefined;

    const ctx = canvas.getContext('2d');
    let rafId;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.parentElement?.clientHeight || window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const rockets = [];
    const particles = [];

    const spawnBurst = (cx, cy, forcedShape = null) => {
      const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];
      const roll = Math.random();
      const shape =
        forcedShape || (roll < 0.34 ? 'heart' : roll < 0.56 ? 'mandala' : 'sphere');

      if (shape === 'heart') {
        const count = 64;
        const scale = 3.2 + Math.random() * 1.4;
        for (let i = 0; i < count; i += 1) {
          const t = (i / count) * Math.PI * 2;
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          const speed = scale * (0.16 + Math.random() * 0.025);
          particles.push({
            x: cx,
            y: cy,
            vx: hx * speed,
            vy: hy * speed,
            life: 1,
            decay: 0.0085 + Math.random() * 0.004,
            color: i % 2 === 0 ? '#f7b7c8' : i % 5 === 0 ? '#ffe8ae' : '#e0537c',
            size: 2.3 + Math.random() * 1.4,
            gravity: 0.028,
            drag: 0.985,
            trail: [],
          });
        }
      } else if (shape === 'mandala') {
        // Peacock-teal outer ring + radiant gold inner ring inspired by Krishna's aura
        const outer = 44;
        for (let i = 0; i < outer; i += 1) {
          const a = (i / outer) * Math.PI * 2;
          const sp = 3.2 + 0.9 * Math.sin(a * 8);
          particles.push({
            x: cx,
            y: cy,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp,
            life: 1,
            decay: 0.01 + Math.random() * 0.004,
            color: i % 2 === 0 ? '#6fffe9' : '#ffe8ae',
            size: 2.1 + Math.random() * 1.2,
            gravity: 0.035,
            drag: 0.978,
            trail: [],
          });
        }
        const inner = 20;
        for (let i = 0; i < inner; i += 1) {
          const a = (i / inner) * Math.PI * 2;
          const sp = 1.65;
          particles.push({
            x: cx,
            y: cy,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp,
            life: 1,
            decay: 0.012,
            color: '#ffe8ae',
            size: 2.0,
            gravity: 0.022,
            drag: 0.98,
            trail: [],
          });
        }
      } else {
        const count = 58;
        for (let i = 0; i < count; i += 1) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 1.2 + Math.random() * 3.8;
          particles.push({
            x: cx,
            y: cy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 1,
            decay: 0.009 + Math.random() * 0.006,
            color: palette[Math.floor(Math.random() * palette.length)],
            size: 1.8 + Math.random() * 1.8,
            gravity: 0.045,
            drag: 0.978,
            trail: [],
          });
        }
      }
    };

    const launchRocket = () => {
      rockets.push({
        x: width * (0.14 + Math.random() * 0.72),
        y: height + 10,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -(7.2 + Math.random() * 2.8),
        targetY: height * (0.15 + Math.random() * 0.34),
        color: Math.random() < 0.5 ? '#ffe8ae' : '#f7b7c8',
      });
    };

    // Immediate opening trio for instant wonder
    spawnBurst(width * 0.28, height * 0.3, 'heart');
    spawnBurst(width * 0.72, height * 0.26, 'mandala');
    spawnBurst(width * 0.5, height * 0.22, 'heart');

    let timer = 0;
    const extraTimeouts = [];
    const spawnGap = Math.max(26, Math.round(52 / intensity));

    const loop = () => {
      ctx.clearRect(0, 0, width, height);

      timer += 1;
      if (timer >= spawnGap) {
        timer = 0;
        launchRocket();
        if (Math.random() < 0.45 * intensity) {
          const tid = window.setTimeout(() => launchRocket(), 180);
          extraTimeouts.push(tid);
        }
      }

      // Rockets ascending
      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.055;

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.shadowColor = r.color;
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.shadowBlur = 0;

        if (r.y <= r.targetY || r.vy >= -0.8) {
          spawnBurst(r.x, r.y);
          rockets.splice(i, 1);
        }
      }

      // Particles blooming and falling
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 5) p.trail.shift();

        p.vx *= p.drag;
        p.vy *= p.drag;
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        if (p.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let t = 1; t < p.trail.length; t += 1) {
            ctx.lineTo(p.trail[t].x, p.trail[t].y);
          }
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = p.life * 0.42;
          ctx.lineWidth = p.size * 0.65;
          ctx.stroke();
        }

        ctx.globalAlpha = p.life;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(rafId);
      extraTimeouts.forEach((tid) => window.clearTimeout(tid));
      window.removeEventListener('resize', resize);
    };
  }, [active, intensity]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        ...style,
      }}
      aria-hidden="true"
    />
  );
}
