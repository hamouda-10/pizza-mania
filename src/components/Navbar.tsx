import React from 'react';
import { ShoppingBag } from 'lucide-react';

interface NavbarProps {
  visible: boolean;
  boxCount: number;
  onOpenBox: () => void;
  onNavigate: (targetId: string) => void;
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Worlds' },
  { id: 'menu', label: 'Menu' },
  { id: 'craft', label: 'Cheese Pull' },
  { id: 'craving', label: 'Craving' },
];

/**
 * Clean 3-zone top navigation bar (Wordmark — 5 Links — 1 Primary Action).
 * Compact 60px height satisfies the mobile sticky height cap cleanly.
 */
export const Navbar: React.FC<NavbarProps> = ({
  visible,
  boxCount,
  onOpenBox,
  onNavigate,
}) => {
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 h-15 sm:h-16 transition-all duration-500 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-8 px-5 sm:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/75 via-black/40 to-transparent backdrop-blur-[6px]"
        />

        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('hero');
          }}
          className="relative z-10 font-display text-2xl sm:text-[26px] font-bold tracking-[0.04em] text-[#faf6f0] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          PIZZA MANIA
        </a>

        {/* Zone 2: Clean single-line editorial nav links */}
        <nav
          aria-label="Primary navigation"
          className="relative z-10 hidden md:flex items-center gap-8 text-[14px] font-medium text-[#faf6f0]/82"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
              className="relative py-1 transition-colors duration-200 hover:text-white whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-white after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="relative z-10 flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenBox}
            className="inline-flex h-10 items-center gap-2.5 rounded-full bg-[#faf6f0] px-4 sm:px-5 text-[13px] font-semibold text-[#120d0a] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Tasting Box</span>
            {boxCount > 0 && (
              <span className="font-mono text-xs tabular-nums text-[#b52218]">({boxCount})</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
