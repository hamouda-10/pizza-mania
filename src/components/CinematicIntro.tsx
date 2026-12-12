import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { FLAVOR_WORLDS } from '../data/flavors';
import { NormalizedPizzaImage } from './NormalizedPizzaImage';
import { IngredientArt } from './IngredientArt';

interface CinematicIntroProps {
  onComplete: () => void;
}

/**
 * 5-second cinematic frontend entrance:
 * 0.0–0.8s: Fine artisanal flour particles emerge from darkness.
 * 0.8–1.8s: Giant Margherita rises and rotates into exact bottom-center hero geometry.
 * 1.8–2.8s: Basil, tomatoes, and mozzarella burst outward into layered positions.
 * 2.8–3.8s: Curved tomato sauce sweep reveals the deep red world & giant typography.
 * 3.8–5.0s: Seamless dissolve into live interactive HeroWheel with Skip Intro always available.
 */
export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pizzaRef = useRef<HTMLDivElement | null>(null);
  const sauceSweepRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLDivElement | null>(null);
  const taglineRef = useRef<HTMLDivElement | null>(null);
  const burstRefs = useRef<(HTMLDivElement | null)[]>([]);
  const completedRef = useRef(false);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const margherita = FLAVOR_WORLDS[0];

  const finishIntro = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    tlRef.current?.kill();
    try {
      sessionStorage.setItem('pizza_mania_intro_seen', '1');
    } catch {
      // Ignore storage failures in private browsing
    }
    onComplete();
  };

  // Escape key shortcut to skip intro
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishIntro();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Flour dust emergence canvas (0-5s)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize, { passive: true });

    const count = w < 768 ? 42 : 95;
    const grains = Array.from({ length: count }, () => ({
      x: w * 0.5 + (Math.random() - 0.5) * w * 0.65,
      y: h * 0.85 + Math.random() * h * 0.25,
      vx: (Math.random() - 0.5) * 1.1,
      vy: -(0.7 + Math.random() * 1.9),
      r: 1.1 + Math.random() * 2.8,
      alpha: 0.15 + Math.random() * 0.65,
      drift: Math.random() * Math.PI * 2,
    }));

    const start = performance.now();
    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const elapsed = (now - start) / 1000;
      const globalFade = elapsed < 0.7 ? elapsed / 0.7 : elapsed > 3.8 ? Math.max(0, 1 - (elapsed - 3.8) / 1.1) : 1;

      ctx.clearRect(0, 0, w, h);
      for (const g of grains) {
        g.drift += 0.025;
        g.x += g.vx + Math.sin(g.drift) * 0.45;
        g.y += g.vy;
        if (g.y < -20) {
          g.y = h + 12;
          g.x = w * 0.5 + (Math.random() - 0.5) * w * 0.7;
        }
        ctx.fillStyle = `rgba(255, 244, 228, ${g.alpha * globalFade})`;
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Exact 5.0-second GSAP entrance timeline
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      finishIntro();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => finishIntro(),
      });
      tlRef.current = tl;

      // Initial hidden states
      gsap.set(pizzaRef.current, {
        yPercent: 95,
        rotation: -68,
        scale: 0.84,
        opacity: 0,
      });
      gsap.set(sauceSweepRef.current, {
        clipPath: 'circle(0% at 50% 100%)',
      });
      gsap.set(headlineRef.current, {
        y: 64,
        opacity: 0,
        scale: 0.94,
      });
      gsap.set(taglineRef.current, {
        y: 18,
        opacity: 0,
      });

      const burstEls = burstRefs.current.filter(Boolean) as HTMLDivElement[];
      burstEls.forEach((el) => {
        gsap.set(el, {
          left: '50%',
          top: '96%',
          xPercent: -50,
          yPercent: -50,
          scale: 0.2,
          opacity: 0,
        });
      });

      // 0.0s – 0.8s: Flour mist emerges from darkness (wordmark whisper)
      tl.fromTo(
        '.intro-wordmark',
        { opacity: 0, y: 12, letterSpacing: '0.28em' },
        { opacity: 0.92, y: 0, letterSpacing: '0.16em', duration: 0.75, ease: 'power2.out' },
        0.05
      );

      // 0.8s – 1.8s: Giant Margherita rises and rotates into exact bottom-center hero anchor
      tl.to(
        '.intro-wordmark',
        { opacity: 0, y: -18, duration: 0.4, ease: 'power2.in' },
        0.8
      );
      tl.to(
        pizzaRef.current,
        {
          yPercent: 50,
          rotation: 0,
          scale: 1,
          opacity: 1,
          duration: 1.05,
          ease: 'power3.out',
        },
        0.8
      );

      // 1.8s – 2.8s: Basil, tomatoes & mozzarella burst outward from the spinning pie
      margherita.ingredients.forEach((ing, i) => {
        const el = burstRefs.current[i];
        if (!el) return;
        tl.to(
          el,
          {
            left: `${ing.x}%`,
            top: `${ing.y}%`,
            scale: 1,
            rotation: ing.rotate,
            opacity: ing.layer === 'bg' ? 0.52 : ing.layer === 'mid' ? 0.92 : 1,
            duration: 0.95,
            ease: 'back.out(1.25)',
          },
          1.8 + i * 0.055
        );
      });

      // 2.8s – 3.8s: Curved tomato sauce sweep reveals the deep red world & giant typography
      tl.to(
        sauceSweepRef.current,
        {
          clipPath: 'circle(160% at 50% 100%)',
          duration: 1.0,
          ease: 'power3.inOut',
        },
        2.8
      );
      tl.to(
        headlineRef.current,
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.85,
          ease: 'power3.out',
        },
        2.95
      );
      tl.to(
        taglineRef.current,
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: 'power2.out',
        },
        3.25
      );

      // 3.8s – 5.0s: Seamless cross-dissolve into live HeroWheel (identical framing!)
      tl.to(
        rootRef.current,
        {
          opacity: 0,
          duration: 0.72,
          ease: 'power2.inOut',
        },
        4.28
      );
    }, rootRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-label="Pizza Mania cinematic entrance"
      className="fixed inset-0 z-50 overflow-hidden bg-[#080605]"
    >
      {/* Flour dust particle canvas */}
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />

      {/* Opening darkness whisper */}
      <div className="intro-wordmark pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center opacity-0">
        <p className="font-display text-4xl sm:text-6xl font-bold tracking-[0.16em] text-[#faf6f0] uppercase">
          PIZZA MANIA
        </p>
        <p className="mt-3 text-sm tracking-[0.2em] text-[#faf6f0]/65 uppercase">
          Different Slices. Different Worlds.
        </p>
      </div>

      {/* Tomato sauce radial world reveal */}
      <div
        ref={sauceSweepRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 86% 74% at 50% 95%, ${margherita.palette.bgFrom} 0%, ${margherita.palette.bgVia} 54%, ${margherita.palette.bgTo} 100%)`,
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at 50% 82%, ${margherita.palette.spotlight} 0%, transparent 56%)`,
          }}
        />
      </div>

      {/* Oversized typography revealed behind the pizza */}
      <div
        ref={headlineRef}
        className="pointer-events-none absolute inset-x-0 top-[8%] sm:top-[8.5%] z-10 flex flex-col items-center px-4 text-center"
      >
        <p
          ref={taglineRef}
          className="mb-1 text-[11px] sm:text-xs font-medium tracking-[0.22em] text-[#faf6f0]/78 uppercase"
        >
          Different Slices. Different Worlds.
        </p>
        <span
          className="font-display text-xs sm:text-base font-semibold tracking-[0.26em] uppercase"
          style={{ color: margherita.palette.accentSoft }}
        >
          {margherita.headlineTop}
        </span>
        <h2 className="font-display text-[clamp(3.6rem,11vw,8.8rem)] font-bold uppercase leading-[0.88] tracking-[-0.02em] text-[#faf6f0] drop-shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
          {margherita.headlineBottom}
        </h2>
      </div>

      {/* Bursting Margherita ingredients */}
      <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
        {margherita.ingredients.map((ing, idx) => (
          <div
            key={ing.id}
            ref={(el) => {
              burstRefs.current[idx] = el;
            }}
            className={`absolute ${!ing.mobileVisible ? 'hidden md:block' : ''}`}
            style={{
              width: `${ing.size}px`,
              height: `${ing.size}px`,
              filter:
                ing.layer === 'bg'
                  ? 'blur(3px) drop-shadow(0 12px 18px rgba(0,0,0,0.45))'
                  : ing.layer === 'fg'
                    ? 'drop-shadow(0 24px 28px rgba(0,0,0,0.58))'
                    : 'drop-shadow(0 16px 22px rgba(0,0,0,0.5))',
            }}
          >
            <IngredientArt kind={ing.kind} />
          </div>
        ))}
      </div>

      {/* Rising & rotating giant Margherita matching HeroWheel's exact bottom-center placement */}
      <div
        ref={pizzaRef}
        className="pointer-events-none absolute bottom-0 left-1/2 z-30 -translate-x-1/2 aspect-square w-[min(86vw,460px)] sm:w-[min(64vw,700px)] lg:w-[min(56vw,780px)]"
      >
        <NormalizedPizzaImage
          src={margherita.imageSrc}
          alt={margherita.name}
          priority
          className="h-full w-full pizza-studio-shadow"
        />
      </div>

      {/* Skip Intro control — immediately accessible from t=0 */}
      <button
        type="button"
        onClick={finishIntro}
        className="fixed top-5 right-5 sm:top-6 sm:right-8 z-50 inline-flex h-11 items-center rounded-full border border-white/25 bg-black/55 px-5 text-xs font-semibold tracking-[0.14em] text-[#faf6f0] uppercase backdrop-blur-md transition-colors duration-200 hover:bg-white hover:text-[#120d0a] cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Skip Intro
      </button>
    </div>
  );
};
