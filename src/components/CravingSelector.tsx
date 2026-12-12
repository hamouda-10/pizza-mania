import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
import { FLAVOR_WORLDS, type FlavorWorld } from '../data/flavors';
import { NormalizedPizzaImage } from './NormalizedPizzaImage';

interface CravingSelectorProps {
  onJumpToHeroWorld: (index: number) => void;
  onAddFlavorToBox: (flavor: FlavorWorld) => void;
}

const MOOD_OPTIONS = [
  { id: 'classic', label: 'Pure Classic', desc: 'Sun-ripened tomato & sweet basil balance' },
  { id: 'spicy', label: 'Fiery & Bold', desc: 'Crispy cupped char with Calabrian heat' },
  { id: 'cheesy', label: 'Molten & Rich', desc: 'Four alpine cheeses & cracked pepper' },
  { id: 'fresh', label: 'Garden & Crisp', desc: 'Bright emerald pesto & charred greens' },
  { id: 'smoky', label: 'Deep & Smoky', desc: 'Hickory glaze, red onion & caramelized depth' },
  { id: 'luxury', label: 'Earthy & Opulent', desc: 'Black winter truffle & roasted porcini' },
];

const HEAT_OPTIONS = [
  { id: 'mild', label: 'Mild & Smooth' },
  { id: 'warm', label: 'Warm Kick' },
  { id: 'hot', label: 'Full Fire' },
];

const BASE_PREFS = [
  { id: 'any', label: 'Surprise Me' },
  { id: 'red', label: 'Red Sauce' },
  { id: 'artisan', label: 'White, Pesto or Glaze' },
];

/**
 * Interactive Craving Selector that matches the user's palate mood, heat, and base
 * to one of the six flavor worlds with a spinning reveal.
 */
export const CravingSelector: React.FC<CravingSelectorProps> = ({
  onJumpToHeroWorld,
  onAddFlavorToBox,
}) => {
  const [mood, setMood] = useState<string>('spicy');
  const [heat, setHeat] = useState<string>('hot');
  const [basePref, setBasePref] = useState<string>('any');
  const [added, setAdded] = useState(false);

  const revealPizzaRef = useRef<HTMLDivElement | null>(null);

  const matchedFlavor = useMemo<FlavorWorld>(() => {
    let best = FLAVOR_WORLDS[0];
    let bestScore = -1;

    for (const flavor of FLAVOR_WORLDS) {
      let score = 0;
      if (flavor.cravingTags.includes(mood)) score += 6;

      // Heat match
      if (heat === 'hot' && flavor.heatLevel >= 4) score += 3;
      if (heat === 'warm' && flavor.heatLevel >= 1 && flavor.heatLevel <= 3) score += 2.5;
      if (heat === 'mild' && flavor.heatLevel <= 1) score += 2.5;

      // Base match
      const isRed = flavor.id === 'margherita' || flavor.id === 'pepperoni-inferno';
      if (basePref === 'red' && isRed) score += 2.5;
      if (basePref === 'artisan' && !isRed) score += 2.5;

      if (score > bestScore) {
        bestScore = score;
        best = flavor;
      }
    }

    return best;
  }, [mood, heat, basePref]);

  // Spin-reveal animation whenever the matched flavor changes
  useEffect(() => {
    const el = revealPizzaRef.current;
    if (!el) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    gsap.fromTo(
      el,
      { rotation: -55, scale: 0.86, opacity: 0.45 },
      { rotation: 0, scale: 1, opacity: 1, duration: 0.7, ease: 'back.out(1.2)', overwrite: 'auto' }
    );
  }, [matchedFlavor.id]);

  const handleAdd = () => {
    onAddFlavorToBox(matchedFlavor);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <section id="craving" className="relative bg-[#0f0c0a] text-[#faf6f0] border-t border-white/8">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-20 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.22em] text-[#f5c451] uppercase">
            Palate Matcher
          </p>
          <h2 className="mt-2 font-display text-[clamp(2.5rem,5.6vw,4.6rem)] font-bold uppercase leading-[0.94] text-[#faf6f0]">
            What Are You Craving Tonight?
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Palate Controls */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div>
              <h3 className="text-xs font-semibold tracking-[0.16em] text-[#faf6f0]/60 uppercase">
                1. Flavor Mood
              </h3>
              <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {MOOD_OPTIONS.map((opt) => {
                  const active = mood === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMood(opt.id)}
                      className={`rounded-xl border px-4 py-3.5 text-left transition-all duration-200 cursor-pointer ${
                        active
                          ? 'border-[#faf6f0] bg-white/10'
                          : 'border-white/12 bg-white/[0.02] hover:border-white/30'
                      }`}
                    >
                      <span className="block text-sm font-semibold text-[#faf6f0]">{opt.label}</span>
                      <span className="mt-0.5 block text-xs text-[#faf6f0]/60">{opt.desc}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xs font-semibold tracking-[0.16em] text-[#faf6f0]/60 uppercase">
                  2. Heat Level
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {HEAT_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setHeat(opt.id)}
                      className={`h-10 rounded-full px-4 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        heat === opt.id
                          ? 'bg-[#faf6f0] text-[#120d0a]'
                          : 'border border-white/18 text-[#faf6f0]/75 hover:border-white/45'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-[0.16em] text-[#faf6f0]/60 uppercase">
                  3. Base Preference
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {BASE_PREFS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setBasePref(opt.id)}
                      className={`h-10 rounded-full px-4 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        basePref === opt.id
                          ? 'bg-[#faf6f0] text-[#120d0a]'
                          : 'border border-white/18 text-[#faf6f0]/75 hover:border-white/45'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Matched Flavor World Reveal */}
          <div className="lg:col-span-5">
            <div
              className="flex h-full flex-col justify-between rounded-2xl border border-white/12 p-7 sm:p-9 transition-colors duration-500"
              style={{
                background: `radial-gradient(circle at 50% 32%, ${matchedFlavor.palette.bgFrom}88 0%, #15110e 76%)`,
              }}
            >
              <div className="flex items-center justify-between text-xs text-[#faf6f0]/72">
                <span>Your Matched World</span>
                <span className="font-mono tabular-nums">${matchedFlavor.price}.00</span>
              </div>

              <div
                ref={revealPizzaRef}
                className="mx-auto my-6 aspect-square w-full max-w-[270px]"
              >
                <NormalizedPizzaImage
                  src={matchedFlavor.imageSrc}
                  alt={matchedFlavor.name}
                  className="h-full w-full pizza-studio-shadow"
                />
              </div>

              <div>
                <p
                  className="text-xs font-medium tracking-[0.16em] uppercase"
                  style={{ color: matchedFlavor.palette.accentSoft }}
                >
                  {matchedFlavor.worldTitle}
                </p>
                <h3 className="mt-1 font-display text-4xl font-bold uppercase text-[#faf6f0]">
                  {matchedFlavor.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#faf6f0]/78">
                  {matchedFlavor.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleAdd}
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#faf6f0] px-5 text-xs sm:text-sm font-semibold text-[#120d0a] transition-transform hover:scale-[1.02] cursor-pointer whitespace-nowrap"
                  >
                    {added ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Added to Box</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        <span>Add to Box</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => onJumpToHeroWorld(matchedFlavor.index)}
                    className="inline-flex h-11 items-center gap-1.5 rounded-full border border-white/25 px-4 text-xs font-medium text-[#faf6f0] transition-colors hover:border-white/60 hover:bg-white/10 cursor-pointer whitespace-nowrap"
                  >
                    <span>Spin in Hero</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
