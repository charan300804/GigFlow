import React, { useRef } from 'react';

/**
 * SpotlightCard component inspired by React Bits.
 * Projects an interactive radial spotlight and dynamic border following the user's cursor
 * using direct CSS custom properties to prevent cascading React re-renders.
 * Seamlessly adapts to Light and Dark themes.
 */
const SpotlightCard = ({
  children,
  className = '',
  spotlightColor = 'rgba(255, 90, 31, 0.08)',
  borderColor = 'rgba(255, 90, 31, 0.25)',
  ...props
}) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--spotlight-x', `${x}px`);
    cardRef.current.style.setProperty('--spotlight-y', `${y}px`);
  };

  const handleMouseEnter = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty('--spotlight-opacity', '1');
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty('--spotlight-opacity', '0');
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        '--spotlight-x': '0px',
        '--spotlight-y': '0px',
        '--spotlight-opacity': '0',
      }}
      className={`relative overflow-hidden rounded-2xl bg-white/95 dark:bg-[#15161E]/90 border border-[#EAE2D5] dark:border-[#232634] backdrop-blur-xl transition-all duration-300 hover:border-[#FF5A1F]/40 dark:hover:border-[#FF5A1F]/40 shadow-[0_4px_20px_-4px_rgba(20,20,22,0.03)] hover:shadow-[0_12px_28px_-6px_rgba(255,90,31,0.08)] ${className}`}
      {...props}
    >
      {/* Dynamic spotlight layer */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: 'var(--spotlight-opacity)',
          background: `radial-gradient(600px circle at var(--spotlight-x) var(--spotlight-y), ${spotlightColor}, transparent 40%)`,
        }}
        aria-hidden="true"
      />

      {/* Dynamic border illumination */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity: 'var(--spotlight-opacity)',
          background: `radial-gradient(400px circle at var(--spotlight-x) var(--spotlight-y), ${borderColor}, transparent 35%)`,
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
          padding: '1px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default SpotlightCard;
