import React, { useState, useEffect } from 'react';
import gsap from 'gsap';

/**
 * CountUp component inspired by React Bits.
 * Smoothly interpolates numeric values using GSAP with formatted separators.
 */
const CountUp = ({
  to = 0,
  from = 0,
  duration = 1.6,
  prefix = '',
  suffix = '',
  separator = ',',
  className = '',
}) => {
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      const id = requestAnimationFrame(() => setCount(to));
      return () => cancelAnimationFrame(id);
    }

    const obj = { val: from };
    const tween = gsap.to(obj, {
      val: to,
      duration,
      ease: 'power2.out',
      onUpdate: () => {
        setCount(Math.round(obj.val));
      },
      onComplete: () => {
        setCount(to);
      },
    });

    return () => {
      tween.kill();
    };
  }, [to, from, duration]);

  const formatted = count.toString().replace(/\B(?=(\d{3})+(?!\d))/g, separator);

  return (
    <span className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

export default CountUp;
