import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

/**
 * SplitText component inspired by React Bits.
 * Splits text into animated words with staggered entrance.
 * Uses @gsap/react useGSAP for strict lifecycle cleanup and WCAG accessibility.
 */
const SplitText = ({
  text = '',
  className = '',
  tag = 'h1',
  delay = 0.1,
  stagger = 0.04,
  duration = 0.8,
  ease = 'power3.out',
}) => {
  const containerRef = useRef(null);
  const Tag = tag;

  useGSAP(
    () => {
      if (typeof window === 'undefined' || !containerRef.current) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.split-word',
          {
            y: 28,
            opacity: 0,
            rotateX: -20,
          },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration,
            stagger,
            delay,
            ease,
            overwrite: 'auto',
          }
        );
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [text, delay, stagger, duration, ease] }
  );

  const words = text.split(' ');

  return (
    <Tag
      ref={containerRef}
      className={`inline-block ${className}`}
      aria-label={text}
      style={{ perspective: '1000px' }}
    >
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="split-word inline-block mr-[0.28em] will-change-transform"
          aria-hidden="true"
        >
          {word}
        </span>
      ))}
    </Tag>
  );
};

export default SplitText;
