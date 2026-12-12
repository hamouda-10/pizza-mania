import React, { useEffect, useRef } from 'react';
import type { FlavorWorld } from '../data/flavors';

interface FlavorAtmosphereCanvasProps {
  theme: FlavorWorld['particleTheme'];
  active: boolean;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  wobble: number;
  wobbleSpeed: number;
}

/**
 * Subtle ambient atmospheric particle canvas tailored to each of the 6 flavor worlds.
 * Automatically reduces count on mobile, pauses when offscreen via IntersectionObserver,
 * and disables when prefers-reduced-motion is enabled.
 */
export const FlavorAtmosphereCanvas: React.FC<FlavorAtmosphereCanvasProps> = ({
  theme,
  active,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let isVisible = true;
    let rafId = 0;

    const isMobile = () => window.innerWidth < 768;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const makeParticle = (randomY: boolean): Particle => {
      const t = themeRef.current;
      const isSmoke = t === 'smoke';
      const isEmber = t === 'embers';
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + Math.random() * 40,
        vx: (Math.random() - 0.5) * (isSmoke ? 0.35 : 0.45),
        vy: isEmber
          ? -(0.6 + Math.random() * 1.15)
          : isSmoke
            ? -(0.28 + Math.random() * 0.45)
            : -(0.18 + Math.random() * 0.42),
        size: isSmoke
          ? 24 + Math.random() * 44
          : isEmber
            ? 1.8 + Math.random() * 3.4
            : 1.4 + Math.random() * 3.2,
        alpha: isSmoke ? 0.04 + Math.random() * 0.06 : 0.22 + Math.random() * 0.48,
        life: randomY ? Math.random() * 240 : 0,
        maxLife: 220 + Math.random() * 220,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.01 + Math.random() * 0.02,
      };
    };

    const count = isMobile() ? 22 : 48;
    const particles: Particle[] = Array.from({ length: count }, () => makeParticle(true));

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    window.addEventListener('resize', resize, { passive: true });

    const render = () => {
      rafId = requestAnimationFrame(render);
      if (!isVisible) return;

      ctx.clearRect(0, 0, width, height);
      const t = themeRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.life += 1;
        p.wobble += p.wobbleSpeed;
        p.x += p.vx + Math.sin(p.wobble) * (t === 'smoke' ? 0.25 : 0.35);
        p.y += p.vy;

        if (p.y < -60 || p.life > p.maxLife || p.x < -80 || p.x > width + 80) {
          particles[i] = makeParticle(false);
          continue;
        }

        const fadeIn = Math.min(1, p.life / 40);
        const fadeOut = Math.max(0, 1 - Math.max(0, p.life - (p.maxLife - 60)) / 60);
        const a = p.alpha * fadeIn * fadeOut;

        if (t === 'smoke') {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
          grad.addColorStop(0, `rgba(245, 200, 165, ${a})`);
          grad.addColorStop(1, 'rgba(245, 200, 165, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (t === 'embers') {
          ctx.fillStyle = `rgba(255, ${120 + Math.floor(Math.sin(p.wobble) * 55)}, 40, ${a})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (t === 'gold-flakes') {
          ctx.fillStyle = `rgba(255, 224, 138, ${a})`;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.wobble);
          ctx.fillRect(-p.size, -p.size * 0.55, p.size * 2, p.size * 1.1);
          ctx.restore();
        } else if (t === 'botanical') {
          ctx.fillStyle = `rgba(175, 242, 188, ${a * 0.85})`;
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, p.size * 1.3, p.size * 0.7, p.wobble, 0, Math.PI * 2);
          ctx.fill();
        } else if (t === 'champagne') {
          ctx.fillStyle = `rgba(242, 214, 148, ${a})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.85, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Flour dust
          ctx.fillStyle = `rgba(255, 246, 234, ${a * 0.85})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
};
