import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * SmoothScroll component using Lenis synchronized with GSAP ticker & ScrollTrigger.
 * Conforms strictly to Lenis and GSAP animation guidelines.
 */
const SmoothScroll = ({ children }) => {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.1,
      duration: 1.2,
      smoothWheel: true,
      anchors: true,
      allowNestedScroll: true,
      respectReducedMotion: true,
    });
    lenisRef.current = lenis;
    window.__lenis = lenis;

    // Sync Lenis scroll events with GSAP ScrollTrigger
    const handleScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on('scroll', handleScroll);

    // Sync Lenis RAF with GSAP ticker (GSAP provides seconds; Lenis requires milliseconds)
    const tickerCallback = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.off('scroll', handleScroll);
      lenis.destroy();
      lenisRef.current = null;
      if (window.__lenis === lenis) {
        window.__lenis = null;
      }
    };
  }, []);

  return <>{children}</>;
};

export default SmoothScroll;
