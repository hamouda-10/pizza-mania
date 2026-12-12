import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { FLAVOR_WORLDS } from '../data/flavors';
import { NormalizedPizzaImage } from './NormalizedPizzaImage';

gsap.registerPlugin(ScrollTrigger);

interface FeastFinaleProps {
  onSelectWorld: (index: number) => void;
  onNavigate: (targetId: string) => void;
  onReplayIntro: () => void;
}

/**
 * Six-Pizza Feast finale with scroll-choreographed banquet ring,
 * headline "Life Is Better by the Slice," menu CTA, and compact footer.
 */
export const FeastFinale: React.FC<FeastFinaleProps> = ({
  onSelectWorld,
  onNavigate,
  onReplayIntro,
}) => {
  const feastRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = feastRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.feast-pie-item',
        { y: 54, scale: 0.86, rotation: -24, opacity: 0 },
        {
          y: 0,
          scale: 1,
          rotation: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section
        id="feast"
        ref={feastRef}
        className="relative overflow-hidden bg-[#080605] text-[#faf6f0] border-t border-white/8"
      >
        {/* Warm central banquet spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 74% 62% at 50% 42%, rgba(180, 62, 24, 0.24) 0%, rgba(12, 9, 8, 0.96) 70%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 py-24 lg:py-32">
          {/* Headline & Primary Menu CTA */}
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-xs font-medium tracking-[0.24em] text-[#e8834a] uppercase">
              The Six-Pizza Feast
            </p>
            <h2 className="mt-3 font-display text-[clamp(3.2rem,9vw,7.8rem)] font-bold uppercase leading-[0.88] tracking-[-0.02em] text-[#faf6f0]">
              Life Is Better by the Slice.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-[#faf6f0]/72">
              Six distinct culinary worlds, blistered to order over white oak flame. Pick a pie below to return straight to its interactive wheel.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#faf6f0] px-7 text-sm font-semibold text-[#120d0a] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer whitespace-nowrap"
              >
                <span>Explore Full Menu</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('craving')}
                className="inline-flex h-12 items-center rounded-full border border-white/24 px-7 text-sm font-medium text-[#faf6f0] transition-colors duration-200 hover:border-white/60 hover:bg-white/8 cursor-pointer whitespace-nowrap"
              >
                Match Your Craving
              </button>
            </div>
          </div>

          {/* Six-Pizza Overhead Feast Grid */}
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-7">
            {FLAVOR_WORLDS.map((flavor) => (
              <button
                key={flavor.id}
                type="button"
                onClick={() => onSelectWorld(flavor.index)}
                className="feast-pie-item group flex flex-col items-center text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <div className="relative aspect-square w-full max-w-[190px] transition-transform duration-500 ease-out group-hover:scale-105 group-hover:rotate-12">
                  <div
                    aria-hidden="true"
                    className="absolute inset-2 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-80"
                    style={{
                      background: `radial-gradient(circle, ${flavor.palette.rimGlow} 0%, transparent 72%)`,
                    }}
                  />
                  <NormalizedPizzaImage
                    src={flavor.imageSrc}
                    alt={flavor.name}
                    className="relative z-10 h-full w-full pizza-soft-shadow"
                  />
                </div>
                <span className="mt-4 font-display text-xl font-bold uppercase tracking-wide text-[#faf6f0] group-hover:text-white">
                  {flavor.shortName}
                </span>
                <span className="mt-0.5 font-mono text-xs tabular-nums text-[#faf6f0]/55">
                  0{flavor.index + 1} · ${flavor.price}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Compact Editorial Footer */}
      <footer className="border-t border-white/10 bg-[#070504] text-[#faf6f0]/68">
        <div className="mx-auto flex max-w-[1360px] flex-col sm:flex-row items-center justify-between gap-5 px-5 sm:px-8 py-7">
          <div className="flex items-center gap-4">
            <span className="font-display text-xl font-bold tracking-[0.06em] text-[#faf6f0] uppercase whitespace-nowrap">
              PIZZA MANIA
            </span>
            <span aria-hidden="true" className="text-white/20">·</span>
            <span className="text-xs text-[#faf6f0]/55">Different Slices. Different Worlds.</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs">
            <button
              type="button"
              onClick={() => onNavigate('hero')}
              className="hover:text-[#faf6f0] transition-colors cursor-pointer whitespace-nowrap"
            >
              Worlds
            </button>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="hover:text-[#faf6f0] transition-colors cursor-pointer whitespace-nowrap"
            >
              Menu
            </button>
            <button
              type="button"
              onClick={() => onNavigate('craft')}
              className="hover:text-[#faf6f0] transition-colors cursor-pointer whitespace-nowrap"
            >
              Cheese Pull
            </button>
            <button
              type="button"
              onClick={() => onNavigate('craving')}
              className="hover:text-[#faf6f0] transition-colors cursor-pointer whitespace-nowrap"
            >
              Craving
            </button>
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1.5 text-[#e8834a] hover:text-[#ffb487] transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Replay Intro</span>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
};
