import React, { useEffect, useState } from 'react';
import { SECTION_NAV } from '../data/content';

export default function SectionNav({ visible }) {
  const [activeId, setActiveId] = useState('opening');

  useEffect(() => {
    const observers = [];
    SECTION_NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(id);
            }
          });
        },
        { threshold: 0.32 },
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [visible]);

  if (!visible) return null;

  const activeItem = SECTION_NAV.find((item) => item.id === activeId) || SECTION_NAV[0];

  const handleJump = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="section-nav" aria-label="Journey sections">
      {/* Compact active chapter label visible on phone bottom pill */}
      <span className="section-nav-mobile-label" aria-hidden="true">
        {activeItem.label}
      </span>

      <div className="section-nav-dots">
        {SECTION_NAV.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`section-nav-dot ${activeId === item.id ? 'active' : ''}`}
            data-label={item.label}
            aria-label={`Jump to ${item.label}`}
            aria-current={activeId === item.id ? 'true' : undefined}
            onClick={() => handleJump(item.id)}
          />
        ))}
      </div>
    </nav>
  );
}
