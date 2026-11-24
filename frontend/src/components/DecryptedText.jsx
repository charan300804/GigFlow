import React, { useState, useEffect, useRef } from 'react';

/**
 * DecryptedText component inspired by React Bits.
 * Iteratively reveals characters with a high-tech decryption effect.
 */
const DecryptedText = ({
  text = '',
  speed = 40,
  characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*',
  className = '',
  parentClassName = '',
}) => {
  const [displayText, setDisplayText] = useState(text);
  const isMounted = useRef(true);

  useEffect(() => {
    isMounted.current = true;
    if (typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    let iteration = 0;
    const interval = setInterval(() => {
      const next = text
        .split('')
        .map((letter, index) => {
          if (letter === ' ') return ' ';
          if (index < iteration) {
            return text[index];
          }
          return characters[Math.floor(Math.random() * characters.length)];
        })
        .join('');

      setDisplayText(next);

      iteration += 1 / 3;
      if (iteration >= text.length) {
        clearInterval(interval);
        if (isMounted.current) setDisplayText(text);
      }
    }, speed);

    return () => {
      isMounted.current = false;
      clearInterval(interval);
    };
  }, [text, speed, characters]);

  return (
    <span className={`inline-block ${parentClassName}`} aria-label={text}>
      <span className={className} aria-hidden="true">
        {displayText}
      </span>
    </span>
  );
};

export default DecryptedText;
