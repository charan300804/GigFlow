import React, { useEffect, useRef } from 'react';

const darkColors = [
  'rgba(255, 90, 31, ',  // Warm Tangerine
  'rgba(245, 158, 11, ', // Amber
  'rgba(251, 146, 60, ', // Warm Coral
  'rgba(234, 88, 12, ',  // Deep Ember
];

const lightColors = [
  'rgba(255, 90, 31, ',  // Warm Tangerine
  'rgba(217, 119, 6, ',  // Amber Gold
  'rgba(249, 115, 22, ', // Tangerine
  'rgba(194, 65, 12, ',  // Rust Terracotta
];

class Particle {
  constructor(width, height) {
    this.reset(width, height);
  }

  reset(width, height) {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.z = Math.random() * 0.8 + 0.2; // Depth multiplier
    this.size = (Math.random() * 2 + 1) * this.z;
    this.speedX = (Math.random() * 0.6 - 0.3) * this.z;
    this.speedY = (Math.random() * 0.6 - 0.3) * this.z;
    this.colorIndex = Math.floor(Math.random() * 4);
    this.alpha = (Math.random() * 0.45 + 0.25) * this.z;
  }

  update(width, height, mouse, prefersReducedMotion) {
    if (!prefersReducedMotion) {
      this.x += this.speedX;
      this.y += this.speedY;

      // Screen wrap
      if (this.x < 0) this.x = width;
      if (this.x > width) this.x = 0;
      if (this.y < 0) this.y = height;
      if (this.y > height) this.y = 0;

      // Mouse proximity reaction
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          this.x -= Math.cos(angle) * force * 1.5;
          this.y -= Math.sin(angle) * force * 1.5;
        }
      }
    }
  }

  draw(ctx, isDark) {
    const colors = isDark ? darkColors : lightColors;
    const baseColor = colors[this.colorIndex % colors.length];

    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `${baseColor}${this.alpha})`;
    if (isDark) {
      ctx.shadowColor = `${baseColor}0.8)`;
      ctx.shadowBlur = this.size * 3;
    }
    ctx.fill();
    ctx.shadowBlur = 0;
  }
}

/**
 * InteractiveCanvasBackground
 * High-performance 2D/3D ambient canvas featuring interactive particle constellations,
 * depth layering, and glowing color orbs.
 * Automatically respects `prefers-reduced-motion`, adapts to Light and Dark themes,
 * and cancels RAF on unmount.
 */
const InteractiveCanvasBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Mouse coordinates
    const mouse = {
      x: null,
      y: null,
      radius: 140,
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave, { passive: true });

    // Handle Resize
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    };
    window.addEventListener('resize', handleResize, { passive: true });

    // Particle system
    const particleCount = Math.min(Math.floor((width * height) / 16000), 75);
    let particles = [];

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(width, height));
      }
    };
    initParticles();

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains('dark');

      // Draw subtle connective constellation threads
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 110) {
            const opacity = (1 - distance / 110) * (isDark ? 0.15 : 0.18);
            ctx.beginPath();
            ctx.strokeStyle = isDark
              ? `rgba(99, 102, 241, ${opacity})`
              : `rgba(79, 70, 229, ${opacity})`;
            ctx.lineWidth = 0.85;
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }

      // Connect to mouse if nearby
      if (mouse.x !== null && mouse.y !== null) {
        for (let i = 0; i < particles.length; i++) {
          const dx = mouse.x - particles[i].x;
          const dy = mouse.y - particles[i].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            const opacity = (1 - dist / mouse.radius) * (isDark ? 0.25 : 0.2);
            ctx.beginPath();
            ctx.strokeStyle = isDark
              ? `rgba(139, 92, 246, ${opacity})`
              : `rgba(124, 58, 237, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // Update and draw particles
      for (let i = 0; i < particles.length; i++) {
        particles[i].update(width, height, mouse, prefersReducedMotion);
        particles[i].draw(ctx, isDark);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Ambient gradient meshes */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-indigo-300/25 dark:bg-indigo-600/10 blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-violet-300/25 dark:bg-violet-600/10 blur-[130px] animate-pulse-glow" style={{ animationDelay: '2s' }} />
      <div className="absolute top-[35%] right-[15%] w-[35vw] h-[35vw] rounded-full bg-cyan-300/20 dark:bg-cyan-600/5 blur-[100px]" />
      
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 grid-pattern-bg opacity-30" />
      
      {/* Dynamic interactive Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};

export default InteractiveCanvasBackground;
