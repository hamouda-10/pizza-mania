import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { FLAVOR_WORLDS, type FlavorWorld } from './data/flavors';
import { preloadAllNormalizedPizzas } from './lib/pizzaNormalizer';
import { Navbar } from './components/Navbar';
import { CinematicIntro } from './components/CinematicIntro';
import { HeroWheel } from './components/HeroWheel';
import { EditorialMenu } from './components/EditorialMenu';
import { CraftAndCheesePull } from './components/CraftAndCheesePull';
import { CravingSelector } from './components/CravingSelector';
import { FeastFinale } from './components/FeastFinale';
import { TastingBoxDrawer, type TastingBoxItem } from './components/TastingBoxDrawer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    try {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return false;
      return sessionStorage.getItem('pizza_mania_intro_seen') !== '1';
    } catch {
      return true;
    }
  });

  const [activeWorldIndex, setActiveWorldIndex] = useState(0);
  const [boxOpen, setBoxOpen] = useState(false);
  const [boxItems, setBoxItems] = useState<TastingBoxItem[]>([]);

  const lenisRef = useRef<Lenis | null>(null);

  // Preload & alpha-normalize all 6 circular overhead pizza images upfront
  useEffect(() => {
    preloadAllNormalizedPizzas(FLAVOR_WORLDS.map((f) => f.imageSrc));
  }, []);

  // Initialize Lenis smooth scroll synced cleanly with GSAP ScrollTrigger
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Lock page scroll during the 5-second intro so handoff lands at exact top of Hero
  useEffect(() => {
    if (showIntro) {
      lenisRef.current?.stop();
      window.scrollTo(0, 0);
    } else {
      lenisRef.current?.start();
      ScrollTrigger.refresh();
    }
  }, [showIntro]);

  const scrollToSection = useCallback((targetId: string) => {
    const el = document.getElementById(targetId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: targetId === 'hero' ? 0 : -48 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleJumpToHeroWorld = useCallback(
    (index: number) => {
      setActiveWorldIndex(index);
      scrollToSection('hero');
    },
    [scrollToSection]
  );

  const handleAddFlavorToBox = useCallback((flavor: FlavorWorld) => {
    setBoxItems((prev) => {
      const existing = prev.find((item) => item.id === flavor.id);
      if (existing) {
        return prev.map((item) =>
          item.id === flavor.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: flavor.id,
          name: flavor.name,
          subtitle: flavor.subtitle,
          price: flavor.price,
          quantity: 1,
          imageSrc: flavor.imageSrc,
        },
      ];
    });
  }, []);

  const handleUpdateQty = useCallback((id: string, delta: number) => {
    setBoxItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((id: string) => {
    setBoxItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleReplayIntro = useCallback(() => {
    try {
      sessionStorage.removeItem('pizza_mania_intro_seen');
    } catch {
      // Ignore storage errors
    }
    setActiveWorldIndex(0);
    window.scrollTo(0, 0);
    setShowIntro(true);
  }, []);

  const totalBoxCount = boxItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#0a0807] text-[#faf6f0]">
      {showIntro && <CinematicIntro onComplete={() => setShowIntro(false)} />}

      <Navbar
        visible={!showIntro}
        boxCount={totalBoxCount}
        onOpenBox={() => setBoxOpen(true)}
        onNavigate={scrollToSection}
      />

      <main>
        <HeroWheel
          activeIndex={activeWorldIndex}
          onSelectIndex={setActiveWorldIndex}
          introDone={!showIntro}
          onAddFlavorToBox={handleAddFlavorToBox}
          onExploreMenu={() => scrollToSection('menu')}
        />

        <EditorialMenu
          activeHeroIndex={activeWorldIndex}
          onJumpToHeroWorld={handleJumpToHeroWorld}
          onAddFlavorToBox={handleAddFlavorToBox}
        />

        <CraftAndCheesePull />

        <CravingSelector
          onJumpToHeroWorld={handleJumpToHeroWorld}
          onAddFlavorToBox={handleAddFlavorToBox}
        />

        <FeastFinale
          onSelectWorld={handleJumpToHeroWorld}
          onNavigate={scrollToSection}
          onReplayIntro={handleReplayIntro}
        />
      </main>

      <TastingBoxDrawer
        open={boxOpen}
        items={boxItems}
        onClose={() => setBoxOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClear={() => setBoxItems([])}
        onJumpToMenu={() => scrollToSection('menu')}
      />
    </div>
  );
}
