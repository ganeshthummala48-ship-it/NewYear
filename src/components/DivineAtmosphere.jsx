import React, { useEffect, useMemo, useState } from 'react';

// Persistent ambient drifting rose petals, golden stardust, and gentle click sparkles
// Lightweight CSS-animated elements for smooth 60fps mobile & desktop performance
export default function DivineAtmosphere() {
  const [bursts, setBursts] = useState([]);

  const petals = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        left: `${(i * 6.5 + 3) % 97}%`,
        delay: `${(i * 1.15) % 14}s`,
        duration: `${13 + (i % 6) * 2.2}s`,
        sway: `${(i % 2 === 0 ? 1 : -1) * (28 + (i % 4) * 14)}px`,
        size: 9 + (i % 4) * 3.5,
        hue: i % 3 === 0 ? 'rgba(247, 183, 200, 0.72)' : i % 3 === 1 ? 'rgba(224, 83, 124, 0.56)' : 'rgba(255, 226, 233, 0.65)',
      })),
    [],
  );

  useEffect(() => {
    const handlePointerDown = (e) => {
      // Subtle golden + blush sparkle burst on clicks/taps (never interferes with events)
      const id = `${Date.now()}-${Math.random()}`;
      const dots = Array.from({ length: 7 }, (_, idx) => {
        const angle = (idx / 7) * Math.PI * 2 + Math.random() * 0.4;
        const dist = 24 + Math.random() * 28;
        return {
          bx: `${Math.cos(angle) * dist}px`,
          by: `${Math.sin(angle) * dist}px`,
          color: idx % 3 === 0 ? '#ffe8ae' : idx % 3 === 1 ? '#f7b7c8' : '#35c6b8',
          size: 3 + Math.random() * 3,
        };
      });
      setBursts((prev) => [...prev.slice(-6), { id, x: e.clientX, y: e.clientY, dots }]);
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 720);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 35,
        overflow: 'hidden',
      }}
      aria-hidden="true"
    >
      {/* Drifting soft rose & lotus petals */}
      {petals.map((p) => (
        <span
          key={p.id}
          style={{
            position: 'absolute',
            top: '-30px',
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size * 0.72}px`,
            borderRadius: '75% 15% 75% 15%',
            background: `radial-gradient(circle at 30% 30%, #fff9f5, ${p.hue})`,
            boxShadow: '0 0 8px rgba(247, 183, 200, 0.3)',
            animationName: 'petalFall',
            animationDuration: p.duration,
            animationDelay: p.delay,
            animationIterationCount: 'infinite',
            animationTimingFunction: 'linear',
            '--sway': p.sway,
          }}
        />
      ))}

      {/* Click / Tap divine stardust sparkles */}
      {bursts.map((burst) => (
        <div
          key={burst.id}
          style={{ position: 'fixed', left: burst.x, top: burst.y, pointerEvents: 'none' }}
        >
          {burst.dots.map((d, i) => (
            <span
              key={i}
              style={{
                position: 'absolute',
                width: `${d.size}px`,
                height: `${d.size}px`,
                borderRadius: '50%',
                background: d.color,
                boxShadow: `0 0 10px ${d.color}`,
                animation: 'sparkleBurst 0.65s ease-out forwards',
                '--bx': d.bx,
                '--by': d.by,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
