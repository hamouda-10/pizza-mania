import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight, Plus, Check } from 'lucide-react';
import { FLAVOR_WORLDS, type FlavorWorld } from '../data/flavors';
import { NormalizedPizzaImage } from './NormalizedPizzaImage';
import { IngredientArt } from './IngredientArt';
import { FlavorAtmosphereCanvas } from './FlavorAtmosphereCanvas';

interface HeroWheelProps {
  activeIndex: number;
  onSelectIndex: (nextIndex: number) => void;
  introDone: boolean;
  onAddFlavorToBox: (flavor: FlavorWorld) => void;
  onExploreMenu: () => void;
}

/**
 * Full-viewport Giant Pizza Wheel Hero with synchronized 1.5s blockbuster transitions:
 * - Vertical mouse-wheel / trackpad scroll flips smoothly through all 6 pizzas (up & down)
 * - Releases naturally into the Editorial Menu after scrolling past World 06
 * - Drag, swipe, arrows, keyboard arrows, curved SVG arc & circular thumbnails
 * - Clean non-overlapping spacing across desktop, laptop, and mobile viewports
 */
export const HeroWheel: React.FC<HeroWheelProps> = ({
  activeIndex,
  onSelectIndex,
  introDone,
  onAddFlavorToBox,
  onExploreMenu,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const wheelAssemblyRef = useRef<HTMLDivElement | null>(null);
  const incomingPizzaMaskRef = useRef<HTMLDivElement | null>(null);
  const incomingBgRef = useRef<HTMLDivElement | null>(null);
  const motifSweepRef = useRef<HTMLDivElement | null>(null);
  const headlineOutRef = useRef<HTMLDivElement | null>(null);
  const headlineInRef = useRef<HTMLDivElement | null>(null);
  const outIngContainerRef = useRef<HTMLDivElement | null>(null);
  const inIngContainerRef = useRef<HTMLDivElement | null>(null);
  const parallaxStageRef = useRef<HTMLDivElement | null>(null);

  const [baseIndex, setBaseIndex] = useState(activeIndex);
  const [incomingIndex, setIncomingIndex] = useState<number | null>(null);
  const [transitionDir, setTransitionDir] = useState<1 | -1>(1);
  const [justAdded, setJustAdded] = useState(false);

  const baseIndexRef = useRef(activeIndex);
  baseIndexRef.current = baseIndex;
  const isTransitioningRef = useRef(false);
  const activeTlRef = useRef<gsap.core.Timeline | null>(null);
  const wheelAngleRef = useRef(0);
  const pendingTargetRef = useRef<number | null>(null);
  const wheelDeltaAccRef = useRef(0);
  const lastWheelStepAtRef = useRef(0);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    deltaX: number;
    baseAngle: number;
  }>({ active: false, startX: 0, startY: 0, deltaX: 0, baseAngle: 0 });

  const currentFlavor = FLAVOR_WORLDS[baseIndex];
  const targetFlavor = incomingIndex !== null ? FLAVOR_WORLDS[incomingIndex] : null;
  const displayFlavor = targetFlavor ?? currentFlavor;

  const computeDirection = useCallback((from: number, to: number, explicitDir?: 1 | -1): 1 | -1 => {
    if (explicitDir) return explicitDir;
    const total = FLAVOR_WORLDS.length;
    const forward = (to - from + total) % total;
    const backward = (from - to + total) % total;
    return forward <= backward ? 1 : -1;
  }, []);

  const triggerWorldSwitch = useCallback(
    (nextIdx: number, explicitDir?: 1 | -1) => {
      const normalizedNext =
        ((nextIdx % FLAVOR_WORLDS.length) + FLAVOR_WORLDS.length) % FLAVOR_WORLDS.length;
      const currentCommitted = baseIndexRef.current;

      if (normalizedNext === currentCommitted && !isTransitioningRef.current) return;

      if (isTransitioningRef.current && activeTlRef.current) {
        pendingTargetRef.current = normalizedNext;
        activeTlRef.current.progress(1);
        return;
      }

      const dir = computeDirection(currentCommitted, normalizedNext, explicitDir);
      onSelectIndex(normalizedNext);

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) {
        baseIndexRef.current = normalizedNext;
        setBaseIndex(normalizedNext);
        setIncomingIndex(null);
        return;
      }

      isTransitioningRef.current = true;
      setTransitionDir(dir);
      setIncomingIndex(normalizedNext);
    },
    [computeDirection, onSelectIndex]
  );

  // Sync external activeIndex changes (from Menu / Craving Selector / Feast)
  useEffect(() => {
    if (activeIndex !== baseIndex && activeIndex !== incomingIndex) {
      triggerWorldSwitch(activeIndex);
    }
  }, [activeIndex, baseIndex, incomingIndex, triggerWorldSwitch]);

  // Mouse wheel & trackpad scroll-up / scroll-down pizza switching while Hero is at top of viewport
  useEffect(() => {
    if (!introDone) return;

    const handleWheel = (e: WheelEvent) => {
      // Allow normal scrolling inside open dialogs/drawers
      if ((e.target as HTMLElement | null)?.closest('[role="dialog"]')) return;

      // Only intercept wheel when Hero is pinned at the top of the viewport
      if (window.scrollY > 18) {
        wheelDeltaAccRef.current = 0;
        return;
      }

      const dy = e.deltaY;
      if (Math.abs(dy) < 2) return;

      const cur = baseIndexRef.current;
      const lastIdx = FLAVOR_WORLDS.length - 1;
      const scrollingDown = dy > 0;
      const scrollingUp = dy < 0;

      // If at the last pizza and scrolling down (and settled), release smoothly to the rest of the page
      if (scrollingDown && cur >= lastIdx && !isTransitioningRef.current) {
        wheelDeltaAccRef.current = 0;
        return;
      }

      // If at the first pizza and scrolling up (and settled), nothing further up to switch
      if (scrollingUp && cur <= 0 && !isTransitioningRef.current) {
        wheelDeltaAccRef.current = 0;
        return;
      }

      // Intercept page scroll to step cleanly between pizza worlds
      e.preventDefault();
      e.stopImmediatePropagation();

      const now = performance.now();
      // Cooldown prevents trackpad inertial momentum from skipping multiple pizzas on one flick
      if (now - lastWheelStepAtRef.current < 720 || isTransitioningRef.current) {
        wheelDeltaAccRef.current = 0;
        return;
      }

      wheelDeltaAccRef.current += dy;
      if (Math.abs(wheelDeltaAccRef.current) >= 36) {
        const stepDir: 1 | -1 = wheelDeltaAccRef.current > 0 ? 1 : -1;
        wheelDeltaAccRef.current = 0;
        lastWheelStepAtRef.current = now;
        const target = Math.max(0, Math.min(lastIdx, cur + stepDir));
        if (target !== cur) {
          triggerWorldSwitch(target, stepDir);
        }
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false, capture: true });
    return () => {
      window.removeEventListener('wheel', handleWheel, true);
    };
  }, [introDone, triggerWorldSwitch]);

  // Execute the single synchronized GSAP timeline (~1.45s) whenever incomingIndex mounts
  useEffect(() => {
    if (incomingIndex === null) return;

    const dir = transitionDir;
    const startAngle = wheelAngleRef.current;
    const targetAngle = startAngle + 108 * dir;
    const wipeProxy = { deg: -18 };

    const maskEl = incomingPizzaMaskRef.current;
    const bgEl = incomingBgRef.current;
    const motifEl = motifSweepRef.current;
    const wheelEl = wheelAssemblyRef.current;
    const headOut = headlineOutRef.current;
    const headIn = headlineInRef.current;
    const outIngs = outIngContainerRef.current?.querySelectorAll<HTMLElement>('.hero-ing-item') ?? [];
    const inIngs = inIngContainerRef.current?.querySelectorAll<HTMLElement>('.hero-ing-item') ?? [];

    if (maskEl) {
      maskEl.style.setProperty('--wipe-start', dir > 0 ? '-105deg' : '105deg');
      maskEl.style.setProperty('--wipe-deg', '-18deg');
    }

    const tl = gsap.timeline({
      onComplete: () => {
        wheelAngleRef.current = targetAngle % 360;
        if (wheelEl) {
          gsap.set(wheelEl, { rotation: wheelAngleRef.current, scale: 1 });
        }
        if (headOut) {
          gsap.set(headOut, { x: 0, y: 0, opacity: 1, rotate: 0, scale: 1 });
        }
        if (outIngs.length) {
          gsap.set(outIngs, { clearProps: 'transform,opacity' });
        }

        const committed = incomingIndex;
        baseIndexRef.current = committed;
        setBaseIndex(committed);
        setIncomingIndex(null);
        isTransitioningRef.current = false;
        activeTlRef.current = null;

        if (pendingTargetRef.current !== null && pendingTargetRef.current !== committed) {
          const queued = pendingTargetRef.current;
          pendingTargetRef.current = null;
          requestAnimationFrame(() => triggerWorldSwitch(queued));
        } else {
          pendingTargetRef.current = null;
        }
      },
    });
    activeTlRef.current = tl;

    if (bgEl) {
      gsap.set(bgEl, { clipPath: 'circle(0% at 50% 100%)', opacity: 1 });
    }
    if (motifEl) {
      gsap.set(motifEl, { scale: 0.3, opacity: 0, rotation: -35 * dir });
    }
    if (headIn) {
      gsap.set(headIn, { x: 88 * dir, y: 18, opacity: 0, rotate: 2.5 * dir, scale: 0.96 });
    }
    if (inIngs.length) {
      gsap.set(inIngs, {
        x: 150 * dir,
        y: 80,
        scale: 0.35,
        rotation: -55 * dir,
        opacity: 0,
      });
    }

    // 1. Anticipation (0.00s – 0.16s)
    if (wheelEl) {
      tl.to(
        wheelEl,
        {
          rotation: startAngle - 9 * dir,
          scale: 0.985,
          duration: 0.16,
          ease: 'power2.out',
        },
        0
      );
    }
    if (outIngs.length) {
      tl.to(
        outIngs,
        {
          x: -18 * dir,
          scale: 0.95,
          duration: 0.16,
          ease: 'power2.out',
        },
        0
      );
    }

    // 2. Main Blockbuster Spin + Curved Background Reveal + Angular Conic Pizza Wipe (0.16s – 1.28s)
    if (wheelEl) {
      tl.to(
        wheelEl,
        {
          rotation: targetAngle,
          scale: 1.012,
          duration: 1.12,
          ease: 'power3.inOut',
        },
        0.16
      );
    }

    tl.to(
      wipeProxy,
      {
        deg: 378,
        duration: 1.04,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (maskEl) {
            maskEl.style.setProperty('--wipe-deg', `${wipeProxy.deg.toFixed(1)}deg`);
          }
        },
      },
      0.2
    );

    if (bgEl) {
      tl.to(
        bgEl,
        {
          clipPath: 'circle(160% at 50% 100%)',
          duration: 1.06,
          ease: 'power3.inOut',
        },
        0.16
      );
    }

    if (motifEl) {
      tl.to(
        motifEl,
        {
          scale: 2.35,
          opacity: 0.52,
          rotation: 55 * dir,
          duration: 0.7,
          ease: 'power2.out',
        },
        0.16
      ).to(
        motifEl,
        {
          scale: 3.1,
          opacity: 0,
          duration: 0.5,
          ease: 'power2.in',
        },
        0.7
      );
    }

    if (outIngs.length) {
      tl.to(
        outIngs,
        {
          x: -185 * dir,
          y: -65,
          rotation: `+=${70 * dir}`,
          scale: 0.55,
          opacity: 0,
          duration: 0.58,
          stagger: 0.028,
          ease: 'power2.in',
        },
        0.14
      );
    }

    if (inIngs.length) {
      tl.to(
        inIngs,
        {
          x: 0,
          y: 0,
          scale: 1,
          rotation: 0,
          opacity: (_, target) => Number((target as HTMLElement).dataset.restOpacity || '1'),
          duration: 0.88,
          stagger: 0.042,
          ease: 'back.out(1.2)',
        },
        0.46
      );
    }

    if (headOut) {
      tl.to(
        headOut,
        {
          x: -92 * dir,
          y: -14,
          rotate: -2.5 * dir,
          opacity: 0,
          duration: 0.5,
          ease: 'power2.in',
        },
        0.14
      );
    }
    if (headIn) {
      tl.to(
        headIn,
        {
          x: 0,
          y: 0,
          rotate: 0,
          scale: 1,
          opacity: 1,
          duration: 0.82,
          ease: 'power3.out',
        },
        0.44
      );
    }

    // 3. Final Settle (1.28s – 1.46s)
    if (wheelEl) {
      tl.to(
        wheelEl,
        {
          scale: 1,
          duration: 0.18,
          ease: 'power2.out',
        },
        1.28
      );
    }

    return () => {
      tl.kill();
    };
  }, [incomingIndex, transitionDir, triggerWorldSwitch]);

  // Restrained depth-layered mouse parallax with realistic inertia (desktop only)
  useEffect(() => {
    const section = sectionRef.current;
    const stage = parallaxStageRef.current;
    if (!section || !stage) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (reducedMotion || coarsePointer) return;

    const onMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      const fgNodes = stage.querySelectorAll<HTMLElement>('[data-parallax-layer="fg"]');
      const midNodes = stage.querySelectorAll<HTMLElement>('[data-parallax-layer="mid"]');
      const bgNodes = stage.querySelectorAll<HTMLElement>('[data-parallax-layer="bg"]');

      gsap.to(fgNodes, { x: nx * -26, y: ny * -18, duration: 0.85, ease: 'power3.out', overwrite: 'auto' });
      gsap.to(midNodes, { x: nx * -14, y: ny * -10, duration: 0.95, ease: 'power3.out', overwrite: 'auto' });
      gsap.to(bgNodes, { x: nx * -6, y: ny * -4, duration: 1.05, ease: 'power3.out', overwrite: 'auto' });
    };

    const onMouseLeave = () => {
      const all = stage.querySelectorAll<HTMLElement>('[data-parallax-layer]');
      gsap.to(all, { x: 0, y: 0, duration: 0.9, ease: 'power3.out', overwrite: 'auto' });
    };

    section.addEventListener('mousemove', onMouseMove, { passive: true });
    section.addEventListener('mouseleave', onMouseLeave);
    return () => {
      section.removeEventListener('mousemove', onMouseMove);
      section.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  // Keyboard ArrowLeft / ArrowRight / ArrowUp / ArrowDown support when Hero is in view
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!introDone) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect || rect.bottom < 120 || rect.top > window.innerHeight * 0.65) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        triggerWorldSwitch(baseIndexRef.current + 1, 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        triggerWorldSwitch(baseIndexRef.current - 1, -1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [introDone, triggerWorldSwitch]);

  // Tactile Drag & Swipe Gesture Handlers on Hero Stage
  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    if (isTransitioningRef.current) return;

    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      deltaX: 0,
      baseAngle: wheelAngleRef.current,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const d = dragStateRef.current;
    if (!d.active || isTransitioningRef.current) return;

    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (Math.abs(dy) > Math.abs(dx) * 1.35 && Math.abs(dx) < 18) {
      d.active = false;
      if (wheelAssemblyRef.current) {
        gsap.to(wheelAssemblyRef.current, { rotation: d.baseAngle, duration: 0.3, ease: 'power2.out' });
      }
      return;
    }

    d.deltaX = dx;
    const clampedDeg = Math.max(-18, Math.min(18, dx * 0.14));
    if (wheelAssemblyRef.current) {
      gsap.set(wheelAssemblyRef.current, { rotation: d.baseAngle + clampedDeg });
    }
  };

  const handlePointerEnd = () => {
    const d = dragStateRef.current;
    if (!d.active) return;
    d.active = false;

    const threshold = 52;
    if (d.deltaX <= -threshold) {
      triggerWorldSwitch(baseIndexRef.current + 1, 1);
    } else if (d.deltaX >= threshold) {
      triggerWorldSwitch(baseIndexRef.current - 1, -1);
    } else if (wheelAssemblyRef.current) {
      gsap.to(wheelAssemblyRef.current, {
        rotation: d.baseAngle,
        duration: 0.35,
        ease: 'power2.out',
      });
    }
  };

  const handleAddClick = () => {
    onAddFlavorToBox(displayFlavor);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  // Semicircular curved arc progress nodes hugging just above the giant pizza rim
  const arcNodes = FLAVOR_WORLDS.map((flavor, idx) => {
    const t = idx / (FLAVOR_WORLDS.length - 1);
    const angleDeg = 205 + t * 130;
    const rad = (angleDeg * Math.PI) / 180;
    const cx = 500 + Math.cos(rad) * 430;
    const cy = 500 + Math.sin(rad) * 430;
    return { flavor, idx, cx, cy };
  });

  const activeNode = arcNodes[displayFlavor.index];

  // Clean non-overlapping vertical offsets for side editorial callouts (well clear of lower arrows)
  const calloutTopSlots = [28, 28, 43];

  const renderBackgroundLayer = (flavor: FlavorWorld) => (
    <div
      className="h-full w-full"
      style={{
        background: `radial-gradient(ellipse 88% 76% at 50% 96%, ${flavor.palette.bgFrom} 0%, ${flavor.palette.bgVia} 54%, ${flavor.palette.bgTo} 100%)`,
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 84%, ${flavor.palette.spotlight} 0%, transparent 56%)`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/35" />
      <div className="film-grain absolute inset-0 opacity-60" />
    </div>
  );

  const renderIngredientsLayer = (flavor: FlavorWorld, prefix: string) =>
    flavor.ingredients.map((ing) => {
      const restOpacity = ing.layer === 'bg' ? 0.5 : ing.layer === 'mid' ? 0.9 : 0.98;
      const blurFilter =
        ing.layer === 'bg'
          ? 'blur(3.5px) drop-shadow(0 12px 18px rgba(0,0,0,0.45))'
          : ing.layer === 'fg'
            ? 'drop-shadow(0 26px 30px rgba(0,0,0,0.62))'
            : 'drop-shadow(0 16px 22px rgba(0,0,0,0.5))';

      return (
        <div
          key={`${prefix}-${ing.id}`}
          data-parallax-layer={ing.layer}
          className={`pointer-events-none absolute ${!ing.mobileVisible ? 'hidden md:block' : ''}`}
          style={{
            left: `${ing.x}%`,
            top: `${ing.y}%`,
            width: `clamp(${Math.round(ing.size * 0.56)}px, ${Math.round(ing.size * 0.075)}vw, ${Math.round(ing.size * 0.9)}px)`,
            height: `clamp(${Math.round(ing.size * 0.56)}px, ${Math.round(ing.size * 0.075)}vw, ${Math.round(ing.size * 0.9)}px)`,
            transform: 'translate(-50%, -50%)',
            zIndex: ing.layer === 'fg' ? 18 : ing.layer === 'mid' ? 14 : 8,
          }}
        >
          <div
            className="hero-ing-item h-full w-full"
            data-rest-opacity={restOpacity}
            style={{
              opacity: restOpacity,
              transform: `rotate(${ing.rotate}deg)`,
              filter: blurFilter,
            }}
          >
            <IngredientArt kind={ing.kind} />
          </div>
        </div>
      );
    });

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      aria-label="Interactive six flavor worlds pizza wheel"
      className="relative h-[100svh] min-h-[700px] max-h-[1080px] w-full overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing"
    >
      {/* 1. Committed Base Flavor World Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        {renderBackgroundLayer(currentFlavor)}
      </div>

      {/* 2. Incoming Flavor World Background (curved radial reveal from pizza center) */}
      {targetFlavor && (
        <div ref={incomingBgRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
          {renderBackgroundLayer(targetFlavor)}
        </div>
      )}

      {/* Signature Flavor Transition Sweep Ring */}
      {targetFlavor && (
        <div
          ref={motifSweepRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/2 z-[2] -translate-x-1/2 translate-y-1/2 aspect-square w-[min(70vw,740px)] rounded-full opacity-0"
          style={{
            border: `26px solid ${targetFlavor.palette.sweepColor}`,
            boxShadow: `0 0 90px 28px ${targetFlavor.palette.rimGlow}, inset 0 0 70px 16px ${targetFlavor.palette.rimGlow}`,
          }}
        />
      )}

      {/* 3. Ambient Atmospheric Particles */}
      <FlavorAtmosphereCanvas theme={displayFlavor.particleTheme} active={introDone} className="z-[3]" />

      {/* 4. Giant Condensed Flavor Typography + Metadata + Action Buttons (positioned cleanly above crust & arc) */}
      <div className="pointer-events-none absolute inset-x-0 top-[8%] sm:top-[8.5%] z-30 flex flex-col items-center px-4 text-center">
        <p className="mb-1 text-[11px] sm:text-xs font-medium tracking-[0.22em] text-[#faf6f0]/78 uppercase">
          Different Slices. Different Worlds.
        </p>

        <div className="relative flex w-full items-center justify-center min-h-[clamp(4.2rem,11vw,9.2rem)]">
          <div ref={headlineOutRef} className="flex flex-col items-center">
            <span
              className="font-display text-xs sm:text-base font-semibold tracking-[0.26em] uppercase"
              style={{ color: currentFlavor.palette.accentSoft }}
            >
              {currentFlavor.headlineTop}
            </span>
            <h1 className="font-display text-[clamp(3.6rem,11vw,8.8rem)] font-bold uppercase leading-[0.88] tracking-[-0.02em] text-[#faf6f0] drop-shadow-[0_14px_38px_rgba(0,0,0,0.48)]">
              {currentFlavor.headlineBottom}
            </h1>
          </div>

          {targetFlavor && (
            <div ref={headlineInRef} className="absolute inset-0 flex flex-col items-center justify-center">
              <span
                className="font-display text-xs sm:text-base font-semibold tracking-[0.26em] uppercase"
                style={{ color: targetFlavor.palette.accentSoft }}
              >
                {targetFlavor.headlineTop}
              </span>
              <span className="font-display text-[clamp(3.6rem,11vw,8.8rem)] font-bold uppercase leading-[0.88] tracking-[-0.02em] text-[#faf6f0] drop-shadow-[0_14px_38px_rgba(0,0,0,0.48)]">
                {targetFlavor.headlineBottom}
              </span>
            </div>
          )}
        </div>

        <div className="pointer-events-auto mt-2.5 sm:mt-3 flex flex-col items-center gap-3">
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] text-[#faf6f0]/86">
            <span>{displayFlavor.worldTitle}</span>
            <span aria-hidden="true" className="opacity-45">·</span>
            <span className="hidden sm:inline">{displayFlavor.subtitle}</span>
            <span aria-hidden="true" className="hidden sm:inline opacity-45">·</span>
            <span className="font-mono tabular-nums font-medium text-[#faf6f0]">
              ${displayFlavor.price}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleAddClick}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#faf6f0] px-5 text-xs sm:text-[13px] font-semibold text-[#120d0a] transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {justAdded ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Added to Box</span>
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add Slice World</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onExploreMenu}
              className="inline-flex h-10 items-center rounded-full border border-white/30 bg-black/32 px-5 text-xs sm:text-[13px] font-medium text-[#faf6f0] backdrop-blur-sm transition-colors duration-200 hover:border-white/65 hover:bg-black/52 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore Menu
            </button>
          </div>
        </div>
      </div>

      {/* 5. 3-Depth Layered Floating Ingredients */}
      <div ref={parallaxStageRef} className="pointer-events-none absolute inset-0 overflow-hidden">
        <div ref={outIngContainerRef} className="absolute inset-0">
          {renderIngredientsLayer(currentFlavor, `out-${currentFlavor.id}`)}
        </div>
        {targetFlavor && (
          <div ref={inIngContainerRef} className="absolute inset-0">
            {renderIngredientsLayer(targetFlavor, `in-${targetFlavor.id}`)}
          </div>
        )}
      </div>

      {/* 6. Editorial Ingredient Callouts placed cleanly above arrows on wide desktop */}
      <div className="pointer-events-none absolute inset-0 z-25 hidden xl:block">
        {displayFlavor.callouts.map((callout, i) => (
          <div
            key={`${displayFlavor.id}-callout-${i}`}
            className={`absolute max-w-[205px] transition-opacity duration-300 ${
              callout.side === 'left' ? 'left-9 text-left' : 'right-9 text-right'
            }`}
            style={{ top: `${calloutTopSlots[i] ?? callout.topPct}%` }}
          >
            <div
              className={`flex items-center gap-2.5 ${
                callout.side === 'right' ? 'flex-row-reverse' : ''
              }`}
            >
              <span
                aria-hidden="true"
                className="h-[1px] w-7 shrink-0"
                style={{ backgroundColor: displayFlavor.palette.accentSoft }}
              />
              <span className="text-[12px] font-semibold tracking-[0.06em] text-[#faf6f0] uppercase">
                {callout.label}
              </span>
            </div>
            <p className="mt-1 text-[12px] leading-relaxed text-[#faf6f0]/72">
              {callout.detail}
            </p>
          </div>
        ))}
      </div>

      {/* 7. Curved Arc Progress Track hugging the upper rim of the Giant Pizza Wheel */}
      <div
        aria-hidden="false"
        className="pointer-events-none absolute bottom-0 left-1/2 z-25 -translate-x-1/2 translate-y-1/2 aspect-square w-[min(98vw,530px)] sm:w-[min(74vw,800px)] lg:w-[min(64vw,880px)]"
      >
        <svg viewBox="0 0 1000 1000" className="h-full w-full overflow-visible">
          <path
            d="M 110.3 318.3 A 430 430 0 0 1 889.7 318.3"
            fill="none"
            stroke="rgba(255, 248, 238, 0.2)"
            strokeWidth="1.5"
          />
          {arcNodes.map(({ flavor, idx, cx, cy }) => {
            const isActive = idx === displayFlavor.index;
            return (
              <g
                key={flavor.id}
                onClick={() => triggerWorldSwitch(idx)}
                className="pointer-events-auto cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Switch to ${flavor.name}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    triggerWorldSwitch(idx);
                  }
                }}
              >
                <circle cx={cx} cy={cy} r={22} fill="transparent" />
                <circle
                  cx={cx}
                  cy={cy}
                  r={isActive ? 7.5 : 4}
                  fill={isActive ? displayFlavor.palette.accent : 'rgba(255, 248, 238, 0.58)'}
                  stroke={isActive ? '#faf6f0' : 'none'}
                  strokeWidth={isActive ? 2 : 0}
                  className="transition-all duration-300"
                />
              </g>
            );
          })}
          {activeNode && (
            <circle
              cx={activeNode.cx}
              cy={activeNode.cy}
              r={15}
              fill="none"
              stroke={displayFlavor.palette.accentSoft}
              strokeWidth="1.2"
              opacity="0.65"
            />
          )}
        </svg>
      </div>

      {/* 8. Giant Half-Visible Rotating Pizza Wheel anchored cleanly at bottom center */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 z-20 -translate-x-1/2 translate-y-1/2 aspect-square w-[min(86vw,460px)] sm:w-[min(64vw,700px)] lg:w-[min(56vw,780px)]">
        <div
          aria-hidden="true"
          className="absolute -inset-6 rounded-full opacity-75 transition-colors duration-700"
          style={{
            background: `radial-gradient(circle, ${displayFlavor.palette.rimGlow} 0%, transparent 68%)`,
          }}
        />

        <div
          ref={wheelAssemblyRef}
          className="relative h-full w-full will-change-transform"
          style={{ transformOrigin: '50% 50%' }}
        >
          <div className="absolute inset-0">
            <NormalizedPizzaImage
              src={currentFlavor.imageSrc}
              alt={`${currentFlavor.name} artisanal wood-fired pizza`}
              priority
              className="h-full w-full pizza-studio-shadow"
            />
          </div>

          {targetFlavor && (
            <div
              ref={incomingPizzaMaskRef}
              className={`absolute inset-0 ${
                transitionDir > 0 ? 'pizza-angular-mask' : 'pizza-angular-mask-ccw'
              }`}
            >
              <NormalizedPizzaImage
                src={targetFlavor.imageSrc}
                alt={`${targetFlavor.name} artisanal wood-fired pizza`}
                priority
                className="h-full w-full pizza-studio-shadow"
              />
            </div>
          )}
        </div>
      </div>

      {/* 9. Left & Right Navigation Arrows positioned cleanly below side callouts */}
      <button
        type="button"
        onClick={() => triggerWorldSwitch(baseIndexRef.current - 1, -1)}
        aria-label="Previous flavor world"
        className="absolute left-4 sm:left-8 bottom-[20%] sm:bottom-[24%] z-30 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/25 bg-black/42 text-[#faf6f0] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-white/65 hover:bg-black/65 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <ArrowLeft className="h-5 w-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={() => triggerWorldSwitch(baseIndexRef.current + 1, 1)}
        aria-label="Next flavor world"
        className="absolute right-4 sm:right-8 bottom-[20%] sm:bottom-[24%] z-30 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/25 bg-black/42 text-[#faf6f0] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-white/65 hover:bg-black/65 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <ArrowRight className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* 10. Bottom Flavor Thumbnail Switcher & Scroll Hint */}
      <div className="absolute bottom-4 sm:bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 sm:gap-2.5 rounded-full border border-white/15 bg-black/58 px-2.5 py-1.5 backdrop-blur-md">
        {FLAVOR_WORLDS.map((flavor, idx) => {
          const isCurrent = idx === displayFlavor.index;
          return (
            <button
              key={flavor.id}
              type="button"
              onClick={() => triggerWorldSwitch(idx)}
              aria-label={`Select ${flavor.name}`}
              aria-pressed={isCurrent}
              title={flavor.name}
              className={`group relative flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                isCurrent
                  ? 'scale-110 ring-2 ring-[#faf6f0]'
                  : 'opacity-72 hover:opacity-100 hover:scale-105'
              }`}
            >
              <NormalizedPizzaImage
                src={flavor.imageSrc}
                alt={flavor.shortName}
                className="h-9 w-9 sm:h-10 sm:w-10"
              />
            </button>
          );
        })}
        <span className="hidden md:inline-block pl-2 pr-2.5 font-mono text-[11px] tabular-nums text-[#faf6f0]/75 whitespace-nowrap">
          0{displayFlavor.index + 1} / 06
        </span>
      </div>
    </section>
  );
};
