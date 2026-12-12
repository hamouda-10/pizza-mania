import React, { useEffect } from 'react';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { NormalizedPizzaImage } from './NormalizedPizzaImage';

export interface TastingBoxItem {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  quantity: number;
  imageSrc?: string;
}

interface TastingBoxDrawerProps {
  open: boolean;
  items: TastingBoxItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  onJumpToMenu: () => void;
}

/**
 * Interactive Tasting Box drawer (pure frontend showcase—no real checkout backend).
 */
export const TastingBoxDrawer: React.FC<TastingBoxDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
  onJumpToMenu,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Your Tasting Box"
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close tasting box"
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-xs cursor-pointer"
      />

      {/* Slide-over panel */}
      <div className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/12 bg-[#110d0b] text-[#faf6f0] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div>
            <h2 className="font-display text-2xl font-bold uppercase tracking-wide">
              Your Tasting Box
            </h2>
            <p className="text-xs text-[#faf6f0]/55">Frontend menu selection preview</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#faf6f0] transition-colors hover:bg-white/10 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <p className="font-display text-2xl uppercase text-[#faf6f0]/85">
                Your Box Is Empty
              </p>
              <p className="mt-2 max-w-xs text-sm text-[#faf6f0]/60">
                Spin through the six flavor worlds or browse the editorial menu to assemble your feast.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onJumpToMenu();
                }}
                className="mt-6 inline-flex h-10 items-center rounded-full bg-[#faf6f0] px-5 text-xs font-semibold text-[#120d0a] cursor-pointer"
              >
                Browse Flavor Atlas
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-white/10">
              {items.map((item) => (
                <li key={item.id} className="flex items-center gap-4 py-4">
                  {item.imageSrc ? (
                    <div className="h-14 w-14 shrink-0">
                      <NormalizedPizzaImage
                        src={item.imageSrc}
                        alt={item.name}
                        className="h-full w-full"
                      />
                    </div>
                  ) : (
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#261810] font-display text-xs uppercase text-[#f5c451]">
                      Custom
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-[#faf6f0] truncate">{item.name}</h3>
                    <p className="mt-0.5 text-xs text-[#faf6f0]/58 line-clamp-1">{item.subtitle}</p>
                    <div className="mt-2 flex items-center gap-3">
                      <div className="inline-flex items-center rounded-full border border-white/15">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center text-[#faf6f0]/80 hover:text-white cursor-pointer"
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="w-6 text-center font-mono text-xs tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center text-[#faf6f0]/80 hover:text-white cursor-pointer"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#faf6f0]/45 hover:text-[#ff5c3a] transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <span className="font-mono text-sm font-medium tabular-nums text-[#faf6f0] shrink-0">
                    ${item.price * item.quantity}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-white/10 px-6 py-5 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#faf6f0]/70">Estimated Feast Subtotal</span>
              <span className="font-mono text-lg font-semibold tabular-nums text-[#faf6f0]">
                ${subtotal}.00
              </span>
            </div>
            <p className="text-[11px] leading-relaxed text-[#faf6f0]/50">
              Interactive frontend preview only—no payment or external order is processed.
            </p>
            <button
              type="button"
              onClick={onClear}
              className="w-full h-11 rounded-full border border-white/20 text-xs font-semibold text-[#faf6f0] transition-colors hover:bg-white/10 cursor-pointer"
            >
              Clear Tasting Box
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
