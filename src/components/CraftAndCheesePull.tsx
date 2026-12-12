import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CHEESE_PULL_STAGES = [
  {
    id: 'stage-1',
    label: 'Initial Lift',
    heightLabel: '2.5 in',
    src: '/src/assets/images/cheese_pull_stage_1_1797099539356.jpg',
    alt: 'Real wood-fired Neapolitan pizza slice lifting 2.5 inches with thick molten fior di latte mozzarella',
  },
  {
    id: 'stage-2',
    label: 'Mid Stretch',
    heightLabel: '6.5 in',
    src: '/src/assets/images/cheese_pull_stage_2_1797099539582.jpg',
    alt: 'Real wood-fired Neapolitan pizza slice lifted 6.5 inches pulling lush cascading mozzarella ribbons',
  },
  {
    id: 'stage-3',
    label: 'Peak Pull',
    heightLabel: '11.0 in',
    src: '/src/assets/images/cheese_pull_stage_3_1797099540829.jpg',
    alt: 'Real wood-fired Neapolitan pizza slice lifted 11 inches with long glowing melted mozzarella strands and steam',
  },
];

/**
 * The 180°F Fior di Latte Pull — powered by real high-resolution food photography
 * across three aligned progressive stretch stages, driven smoothly by both vertical
 * scroll and the interactive lift slider.
 */
export const CraftAndCheesePull: React.FC = () => {
  const pullSectionRef = useRef<HTMLDivElement | null>(null);
  const manualOverrideRef = useRef(false);
  const [pullPercent, setPullPercent] = useState(35);

  useEffect(() => {
    const el = pullSectionRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setPullPercent(55);
      return;
    }

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 72%',
      end: 'bottom 32%',
      scrub: true,
      onUpdate: (self) => {
        if (manualOverrideRef.current) return;
        const p = Math.round(Math.max(0, Math.min(1, self.progress)) * 100);
        setPullPercent(p);
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  const handleSliderChange = (val: number) => {
    manualOverrideRef.current = true;
    setPullPercent(val);
  };

  const jumpToStage = (percent: number) => {
    manualOverrideRef.current = true;
    setPullPercent(percent);
  };

  // Compute smooth photographic blend weights across the 3 real cheese-pull frames
  // Stage 1: 0–50%, Stage 2: peaks at 50%, Stage 3: 50–100%
  const progress = pullPercent / 100; // 0..1
  const stage2Opacity = Math.max(0, Math.min(1, progress * 2));
  const stage3Opacity = Math.max(0, Math.min(1, (progress - 0.5) * 2));

  const activeStageIndex = pullPercent < 34 ? 0 : pullPercent < 70 ? 1 : 2;
  const inches = (2 + progress * 9).toFixed(1);

  return (
    <section
      id="craft"
      ref={pullSectionRef}
      className="relative bg-[#090706] text-[#faf6f0] border-t border-white/8"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Narrative & Interactive Lift Control */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.22em] text-[#e8a948] uppercase">
              Real Wood-Fired Pull · Fior di Latte
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.6rem,5.8vw,4.8rem)] font-bold uppercase leading-[0.93] text-[#faf6f0]">
              The 180°F Fior di Latte Pull
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#faf6f0]/75">
              Low-moisture aged cheese burns; overly wet mozzarella puddles. We drain fresh fior di latte for 14 hours before service so every lifted slice holds radiant, silk-elastic ribbons straight from the oak stone.
            </p>

            {/* Quick clickable stretch stage buttons */}
            <div className="mt-7 grid grid-cols-3 gap-2.5">
              {[
                { label: 'Initial Lift', pct: 0, height: '2.5 in' },
                { label: 'Mid Stretch', pct: 50, height: '6.5 in' },
                { label: 'Peak Pull', pct: 100, height: '11.0 in' },
              ].map((st, idx) => {
                const active = idx === activeStageIndex;
                return (
                  <button
                    key={st.label}
                    type="button"
                    onClick={() => jumpToStage(st.pct)}
                    className={`rounded-xl border px-3 py-2.5 text-left transition-colors duration-200 cursor-pointer ${
                      active
                        ? 'border-[#f5c451] bg-[#f5c451]/12 text-[#faf6f0]'
                        : 'border-white/12 bg-white/[0.02] text-[#faf6f0]/68 hover:border-white/35'
                    }`}
                  >
                    <span className="block text-xs font-semibold whitespace-nowrap">{st.label}</span>
                    <span className="mt-0.5 block font-mono text-[11px] tabular-nums text-[#f5c451]">
                      {st.height}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Interactive lift scrubber synced with scroll */}
            <div className="mt-7 border-t border-white/10 pt-6">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="cheese-pull-slider" className="font-medium text-[#faf6f0]/80">
                  Lift Slice Height
                </label>
                <span className="font-mono tabular-nums text-[#f5c451]">
                  {inches} in · {pullPercent}%
                </span>
              </div>
              <input
                id="cheese-pull-slider"
                type="range"
                min={0}
                max={100}
                value={pullPercent}
                onChange={(e) => handleSliderChange(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-[#f5c451]"
              />
              <div className="mt-3 flex items-center justify-between text-[11px] text-[#faf6f0]/48">
                <span>Fresh Cut</span>
                <button
                  type="button"
                  onClick={() => {
                    manualOverrideRef.current = false;
                  }}
                  className="underline underline-offset-4 hover:text-[#faf6f0] cursor-pointer"
                >
                  Sync with Scroll
                </button>
                <span>Peak Molten Pull</span>
              </div>
            </div>
          </div>

          {/* Right Real High-Resolution Aligned Photographic Cheese-Pull Sequence */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#110d0b]">
              {/* Stage 1 Base Photograph */}
              <img
                src={CHEESE_PULL_STAGES[0].src}
                alt={CHEESE_PULL_STAGES[0].alt}
                referrerPolicy="no-referrer"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover will-change-transform"
                style={{
                  transform: `scale(${1 + progress * 0.03})`,
                }}
              />

              {/* Stage 2 Mid-Stretch Photograph */}
              <img
                src={CHEESE_PULL_STAGES[1].src}
                alt={CHEESE_PULL_STAGES[1].alt}
                referrerPolicy="no-referrer"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover will-change-[opacity,transform]"
                style={{
                  opacity: stage2Opacity,
                  transform: `scale(${1.015 + (progress - 0.5) * 0.025})`,
                }}
              />

              {/* Stage 3 Peak-Pull Photograph */}
              <img
                src={CHEESE_PULL_STAGES[2].src}
                alt={CHEESE_PULL_STAGES[2].alt}
                referrerPolicy="no-referrer"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover will-change-[opacity,transform]"
                style={{
                  opacity: stage3Opacity,
                  transform: `scale(${1 + progress * 0.035})`,
                }}
              />

              {/* Subtle bottom contrast scrim for clean caption legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
              />

              <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-[#faf6f0]/82">
                <span>{CHEESE_PULL_STAGES[activeStageIndex].label} · 180°F Fior di Latte</span>
                <span className="font-mono tabular-nums text-[#f5c451]">
                  {inches} in
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
