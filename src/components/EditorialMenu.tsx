import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
import { FLAVOR_WORLDS, type FlavorWorld } from '../data/flavors';
import { NormalizedPizzaImage } from './NormalizedPizzaImage';

gsap.registerPlugin(ScrollTrigger);

interface EditorialMenuProps {
  activeHeroIndex: number;
  onJumpToHeroWorld: (index: number) => void;
  onAddFlavorToBox: (flavor: FlavorWorld) => void;
}

/**
 * Scroll-driven macro zoom into the blistered pizza crust that reveals
 * an editorial, magazine-grade menu of all six flavor worlds.
 */
export const EditorialMenu: React.FC<EditorialMenuProps> = ({
  activeHeroIndex,
  onJumpToHeroWorld,
  onAddFlavorToBox,
}) => {
  const zoomWrapRef = useRef<HTMLDivElement | null>(null);
  const zoomPizzaRef = useRef<HTMLDivElement | null>(null);
  const zoomCaptionRef = useRef<HTMLDivElement | null>(null);
  const menuBodyRef = useRef<HTMLDivElement | null>(null);
  const spotlightPizzaRef = useRef<HTMLDivElement | null>(null);

  const [selectedIdx, setSelectedIdx] = useState(activeHeroIndex);
  const [addedId, setAddedId] = useState<string | null>(null);

  const selectedFlavor = FLAVOR_WORLDS[selectedIdx];
  const heroFlavor = FLAVOR_WORLDS[activeHeroIndex];

  // Keep menu selection synced if user changes hero world
  useEffect(() => {
    setSelectedIdx(activeHeroIndex);
  }, [activeHeroIndex]);

  // Scroll-driven macro crust zoom revealing the editorial menu
  useEffect(() => {
    const wrap = zoomWrapRef.current;
    const pizza = zoomPizzaRef.current;
    const caption = zoomCaptionRef.current;
    if (!wrap || !pizza || !caption) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.7,
        },
      });

      tl.fromTo(
        pizza,
        { scale: 0.85, rotation: -18, y: 40 },
        { scale: 2.35, rotation: 46, y: -110, ease: 'none' },
        0
      );

      tl.fromTo(
        caption,
        { opacity: 0.25, y: 36 },
        { opacity: 1, y: -24, ease: 'none' },
        0.15
      );
    }, wrap);

    return () => ctx.revert();
  }, []);

  // Crisp subtle spin when selecting a different flavor in the editorial menu
  useEffect(() => {
    const el = spotlightPizzaRef.current;
    if (!el) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    gsap.fromTo(
      el,
      { rotation: -22, scale: 0.94, opacity: 0.65 },
      { rotation: 0, scale: 1, opacity: 1, duration: 0.55, ease: 'power3.out', overwrite: 'auto' }
    );
  }, [selectedIdx]);

  const handleAdd = (flavor: FlavorWorld) => {
    onAddFlavorToBox(flavor);
    setAddedId(flavor.id);
    window.setTimeout(() => setAddedId((cur) => (cur === flavor.id ? null : cur)), 1400);
  };

  return (
    <section id="menu" className="relative bg-[#0c0a09] text-[#faf6f0]">
      {/* Scroll-driven macro crust zoom bridge */}
      <div
        ref={zoomWrapRef}
        className="relative h-[56vh] min-h-[380px] max-h-[560px] w-full overflow-hidden border-y border-white/8"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at 50% 55%, ${heroFlavor.palette.bgFrom}55 0%, #0c0a09 72%)`,
          }}
        />

        {/* Zooming macro crust photography */}
        <div
          ref={zoomPizzaRef}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 aspect-square w-[min(78vw,620px)] will-change-transform opacity-65"
        >
          <NormalizedPizzaImage
            src={heroFlavor.imageSrc}
            alt="Blistered sourdough crust macro detail"
            className="h-full w-full"
          />
        </div>

        {/* Contrast scrim for legible editorial transition headline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0c0a09] via-black/45 to-[#0c0a09]"
        />

        <div
          ref={zoomCaptionRef}
          className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
        >
          <p className="text-xs font-medium tracking-[0.24em] text-[#faf6f0]/72 uppercase">
            Blistered Cornicione · 900°F Oak Hearth
          </p>
          <h2 className="mt-3 max-w-3xl font-display text-[clamp(2.8rem,7vw,6.2rem)] font-bold uppercase leading-[0.92] tracking-[-0.01em] text-[#faf6f0]">
            Six Worlds on One Stone Floor
          </h2>
        </div>
      </div>

      {/* Editorial Menu Showcase */}
      <div ref={menuBodyRef} className="mx-auto max-w-[1320px] px-5 sm:px-8 py-20 lg:py-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-12 border-b border-white/10">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-[#faf6f0]/60 uppercase">
              The Editorial Menu
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-bold uppercase leading-[0.95] text-[#faf6f0]">
              Curated Flavor Atlas
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#faf6f0]/70">
            Every pie begins with 72-hour cold-fermented Tipo 00 dough, stretched by hand and blistered in 90 seconds over live white oak embers.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Stage: Active Flavor Studio Spotlight */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div
              className="relative overflow-hidden rounded-2xl p-7 sm:p-9 transition-colors duration-500"
              style={{
                background: `radial-gradient(circle at 50% 34%, ${selectedFlavor.palette.bgFrom}66 0%, #151210 72%)`,
              }}
            >
              <div className="flex items-center justify-between text-xs text-[#faf6f0]/70">
                <span>{selectedFlavor.worldTitle}</span>
                <span className="font-mono tabular-nums">${selectedFlavor.price}.00</span>
              </div>

              {/* Focal circular pizza — sharpest & brightest focal point */}
              <div
                ref={spotlightPizzaRef}
                className="relative mx-auto my-6 aspect-square w-full max-w-[330px]"
              >
                <NormalizedPizzaImage
                  src={selectedFlavor.imageSrc}
                  alt={selectedFlavor.name}
                  className="h-full w-full pizza-studio-shadow"
                />
              </div>

              <h3 className="font-display text-4xl font-bold uppercase tracking-tight text-[#faf6f0]">
                {selectedFlavor.name}
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#faf6f0]/78">
                {selectedFlavor.description}
              </p>

              {/* Tabular baking specs */}
              <div className="mt-6 grid grid-cols-3 gap-4 border-y border-white/10 py-4">
                <div>
                  <span className="block text-[11px] tracking-[0.14em] text-[#faf6f0]/55 uppercase">
                    Hearth
                  </span>
                  <span className="mt-1 block font-mono text-sm tabular-nums text-[#faf6f0]">
                    {selectedFlavor.bakeTempF}°F
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] tracking-[0.14em] text-[#faf6f0]/55 uppercase">
                    Bake Time
                  </span>
                  <span className="mt-1 block font-mono text-sm tabular-nums text-[#faf6f0]">
                    {selectedFlavor.bakeSec}s
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] tracking-[0.14em] text-[#faf6f0]/55 uppercase">
                    Ferment
                  </span>
                  <span className="mt-1 block font-mono text-sm tabular-nums text-[#faf6f0]">
                    {selectedFlavor.fermentHours}h
                  </span>
                </div>
              </div>

              <p className="mt-4 text-xs text-[#faf6f0]/68">
                <span className="text-[#faf6f0]/45">Pairing · </span>
                {selectedFlavor.pairing}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleAdd(selectedFlavor)}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#faf6f0] px-5 text-sm font-semibold text-[#120d0a] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer whitespace-nowrap"
                >
                  {addedId === selectedFlavor.id ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Added to Box</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>Add to Tasting Box</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onJumpToHeroWorld(selectedFlavor.index)}
                  className="inline-flex h-11 items-center gap-1.5 rounded-full border border-white/22 px-4 text-xs font-medium text-[#faf6f0] transition-colors duration-200 hover:border-white/55 hover:bg-white/8 cursor-pointer whitespace-nowrap"
                >
                  <span>View World</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Six-Flavor Ledger */}
          <div className="lg:col-span-7 divide-y divide-white/10 border-t border-b border-white/10">
            {FLAVOR_WORLDS.map((flavor, idx) => {
              const isSelected = idx === selectedIdx;
              const isJustAdded = addedId === flavor.id;

              return (
                <div
                  key={flavor.id}
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={() => setSelectedIdx(idx)}
                  className={`group flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 px-3 sm:px-4 transition-colors duration-200 cursor-pointer ${
                    isSelected ? 'bg-white/[0.045]' : 'hover:bg-white/[0.025]'
                  }`}
                >
                  <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                    <span className="font-mono text-xs tabular-nums text-[#faf6f0]/45 shrink-0">
                      0{idx + 1}.
                    </span>
                    <div className="h-14 w-14 sm:h-16 sm:w-16 shrink-0 transition-transform duration-300 group-hover:rotate-12">
                      <NormalizedPizzaImage
                        src={flavor.imageSrc}
                        alt={flavor.name}
                        className="h-full w-full pizza-soft-shadow"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-3">
                        <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#faf6f0] truncate">
                          {flavor.name}
                        </h3>
                      </div>
                      <p className="mt-1 text-xs sm:text-[13px] text-[#faf6f0]/65 line-clamp-1">
                        {flavor.subtitle}
                      </p>
                      <div className="mt-1.5 flex items-center gap-2 text-[11px] text-[#faf6f0]/50">
                        <span>{flavor.originNote}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{flavor.calories} kcal</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 pl-9 sm:pl-0 shrink-0">
                    <span className="font-mono text-base font-medium tabular-nums text-[#faf6f0]">
                      ${flavor.price}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAdd(flavor);
                      }}
                      aria-label={`Add ${flavor.name} to Tasting Box`}
                      className={`inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                        isJustAdded
                          ? 'bg-[#54D17A] text-[#08190e]'
                          : 'border border-white/22 text-[#faf6f0] hover:bg-[#faf6f0] hover:text-[#120d0a]'
                      }`}
                    >
                      {isJustAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Add</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
