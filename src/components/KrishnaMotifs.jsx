import React from 'react';

export function PeacockFeatherIcon({ size = 20, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="pk-stem" x1="10" y1="44" x2="36" y2="6" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f4cf7b" />
          <stop offset="60%" stopColor="#35c6b8" />
          <stop offset="100%" stopColor="#c9b3f5" />
        </linearGradient>
        <radialGradient id="pk-eye" cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#1b1464" />
          <stop offset="48%" stopColor="#1a759f" />
          <stop offset="76%" stopColor="#35c6b8" />
          <stop offset="100%" stopColor="#f4cf7b" />
        </radialGradient>
      </defs>
      <path
        d="M11 43C18 33 25 22 33 8"
        stroke="url(#pk-stem)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M20 26C19 16 26 7 35 6C40 14 37 25 28 29C24 30 21 29 20 26Z"
        fill="rgba(46, 196, 182, 0.24)"
        stroke="#f4cf7b"
        strokeWidth="1.2"
      />
      <ellipse cx="30.5" cy="17" rx="5.2" ry="7.2" transform="rotate(24 30.5 17)" fill="url(#pk-eye)" />
      <ellipse cx="30.8" cy="17.6" rx="2.3" ry="3.2" transform="rotate(24 30.8 17.6)" fill="#0f072b" />
      <circle cx="31.5" cy="15.8" r="0.9" fill="#ffe8ae" />
      <path d="M16 36C12 34 10 30 11 26" stroke="#f4cf7b" strokeWidth="1" strokeLinecap="round" opacity="0.65" />
      <path d="M20 34C24 35 28 33 30 30" stroke="#35c6b8" strokeWidth="1" strokeLinecap="round" opacity="0.65" />
    </svg>
  );
}

export function SacredHaloSvg({ className = '' }) {
  const rays = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <svg viewBox="0 0 400 400" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="halo-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(255, 232, 174, 0.48)" />
          <stop offset="45%" stopColor="rgba(244, 207, 123, 0.16)" />
          <stop offset="75%" stopColor="rgba(46, 196, 182, 0.08)" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="185" fill="url(#halo-core)" />
      <circle
        cx="200"
        cy="200"
        r="152"
        stroke="rgba(255, 232, 174, 0.34)"
        strokeWidth="1"
        strokeDasharray="4 8"
      />
      <circle cx="200" cy="200" r="126" stroke="rgba(247, 183, 200, 0.28)" strokeWidth="1" />
      <g>
        {rays.map((deg) => (
          <path
            key={deg}
            d="M200 28 C206 58, 206 72, 200 84 C194 72, 194 58, 200 28 Z"
            fill={deg % 30 === 0 ? 'rgba(255, 232, 174, 0.28)' : 'rgba(53, 198, 184, 0.18)'}
            transform={`rotate(${deg} 200 200)`}
          />
        ))}
      </g>
    </svg>
  );
}

export function LotusDivider({ className = '' }) {
  return (
    <div
      className={className}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.85rem',
        width: '100%',
        maxWidth: '300px',
        margin: '0.7rem auto 0',
      }}
      aria-hidden="true"
    >
      <span
        style={{
          flex: 1,
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(244, 207, 123, 0.55))',
        }}
      />
      <svg width="34" height="22" viewBox="0 0 34 22" fill="none">
        <path
          d="M17 2C20 7 21 12 17 19C13 12 14 7 17 2Z"
          fill="rgba(247, 183, 200, 0.8)"
          stroke="#ffe8ae"
          strokeWidth="0.8"
        />
        <path
          d="M17 19C10 17 6 12 6 6C11 8 15 12 17 19Z"
          fill="rgba(201, 179, 245, 0.55)"
          stroke="#f4cf7b"
          strokeWidth="0.7"
        />
        <path
          d="M17 19C24 17 28 12 28 6C23 8 19 12 17 19Z"
          fill="rgba(201, 179, 245, 0.55)"
          stroke="#f4cf7b"
          strokeWidth="0.7"
        />
        <path
          d="M17 19C8 20 3 17 1 13C6 12 12 14 17 19Z"
          fill="rgba(46, 196, 182, 0.36)"
          stroke="rgba(244, 207, 123, 0.5)"
          strokeWidth="0.6"
        />
        <path
          d="M17 19C26 20 31 17 33 13C28 12 22 14 17 19Z"
          fill="rgba(46, 196, 182, 0.36)"
          stroke="rgba(244, 207, 123, 0.5)"
          strokeWidth="0.6"
        />
      </svg>
      <span
        style={{
          flex: 1,
          height: '1px',
          background: 'linear-gradient(90deg, rgba(244, 207, 123, 0.55), transparent)',
        }}
      />
    </div>
  );
}

export function ButterflySvg({ color = 'lavender', size = 40 }) {
  const palette =
    color === 'gold'
      ? { a: '#ffe8ae', b: '#f7b7c8', stroke: '#d4a64a' }
      : color === 'teal'
        ? { a: '#6fffe9', b: '#c9b3f5', stroke: '#2ec4b6' }
        : { a: '#f7b7c8', b: '#c9b3f5', stroke: '#f4cf7b' };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      style={{ overflow: 'visible', filter: 'drop-shadow(0 0 10px rgba(247, 183, 200, 0.55))' }}
      aria-hidden="true"
    >
      <g
        style={{
          transformOrigin: '30px 30px',
          animation: 'wingFlapLeft 0.36s ease-in-out infinite',
        }}
      >
        <path
          d="M29 29C19 10 4 12 8 27C10 34 21 34 29 31Z"
          fill={palette.a}
          fillOpacity="0.82"
          stroke={palette.stroke}
          strokeWidth="0.9"
        />
        <path
          d="M29 31C19 32 10 40 15 48C21 52 27 42 29 33Z"
          fill={palette.b}
          fillOpacity="0.72"
          stroke={palette.stroke}
          strokeWidth="0.8"
        />
      </g>
      <g
        style={{
          transformOrigin: '31px 30px',
          animation: 'wingFlapRight 0.36s ease-in-out infinite',
        }}
      >
        <path
          d="M31 29C41 10 56 12 52 27C50 34 39 34 31 31Z"
          fill={palette.a}
          fillOpacity="0.82"
          stroke={palette.stroke}
          strokeWidth="0.9"
        />
        <path
          d="M31 31C41 32 50 40 45 48C39 52 33 42 31 33Z"
          fill={palette.b}
          fillOpacity="0.72"
          stroke={palette.stroke}
          strokeWidth="0.8"
        />
      </g>
      <ellipse cx="30" cy="31" rx="1.6" ry="7" fill="#fff9f5" />
    </svg>
  );
}

export function BansuriFluteDivider({ className = '' }) {
  return (
    <svg
      viewBox="0 0 280 28"
      fill="none"
      className={className}
      style={{ width: 'min(260px, 72vw)', height: '28px', margin: '0 auto' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="flute-gold" x1="0" y1="14" x2="280" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="rgba(244,207,123,0)" />
          <stop offset="22%" stopColor="#f4cf7b" />
          <stop offset="50%" stopColor="#ffe8ae" />
          <stop offset="78%" stopColor="#f4cf7b" />
          <stop offset="100%" stopColor="rgba(244,207,123,0)" />
        </linearGradient>
      </defs>
      <rect x="28" y="12.5" width="224" height="3.2" rx="1.6" fill="url(#flute-gold)" />
      {[84, 108, 132, 156, 180, 200].map((cx) => (
        <circle key={cx} cx={cx} cy="14.1" r="1.4" fill="#180a2f" />
      ))}
      <circle cx="52" cy="14.1" r="1.9" fill="#35c6b8" />
      <path d="M52 16C50 21 47 23 43 24" stroke="#f7b7c8" strokeWidth="1" strokeLinecap="round" opacity="0.8" />
      <path d="M226 12C229 6 235 4 241 6C236 10 231 12 226 12Z" fill="#35c6b8" opacity="0.7" />
      <circle cx="235" cy="7.5" r="1.6" fill="#1a1145" />
    </svg>
  );
}
