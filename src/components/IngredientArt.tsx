import React from 'react';
import type { IngredientKind } from '../data/flavors';

interface IngredientArtProps {
  kind: IngredientKind;
  className?: string;
}

/**
 * Painterly multi-layered culinary SVG artwork for floating hero ingredients
 * and falling pizza-builder toppings. Crisp at every zoom level with true alpha
 * transparency and realistic specular depth.
 */
export const IngredientArt: React.FC<IngredientArtProps> = ({ kind, className = 'w-full h-full' }) => {
  switch (kind) {
    case 'basil':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="basilGrad" x1="15%" y1="10%" x2="88%" y2="90%">
              <stop offset="0%" stopColor="#65C947" />
              <stop offset="48%" stopColor="#2B8B30" />
              <stop offset="100%" stopColor="#134C1B" />
            </linearGradient>
            <linearGradient id="basilHi" x1="20%" y1="10%" x2="70%" y2="80%">
              <stop offset="0%" stopColor="#B8F58A" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#2B8B30" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M18 100 C22 52, 46 18, 102 16 C98 68, 72 98, 22 102 Z"
            fill="url(#basilGrad)"
          />
          <path
            d="M28 88 C34 52, 54 28, 94 24 C86 56, 64 78, 28 88 Z"
            fill="url(#basilHi)"
          />
          <path
            d="M14 106 C38 82, 66 52, 97 21"
            stroke="#92E66E"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.72"
          />
          <path
            d="M42 76 C38 60, 44 48, 55 40 M58 62 C55 48, 62 36, 72 30 M52 68 C66 70, 76 64, 84 54 M38 82 C52 84, 62 80, 70 72"
            stroke="#80D85E"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.45"
          />
        </svg>
      );

    case 'tomato':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="tomSkin" cx="42%" cy="38%" r="58%">
              <stop offset="0%" stopColor="#FF6B4A" />
              <stop offset="65%" stopColor="#D42219" />
              <stop offset="100%" stopColor="#7C0C08" />
            </radialGradient>
            <radialGradient id="tomCore" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF9B7D" />
              <stop offset="100%" stopColor="#C91D14" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="46" fill="url(#tomSkin)" />
          <circle cx="60" cy="60" r="39" fill="#B51711" />
          <path
            d="M60 25 C74 26, 86 35, 89 48 C78 52, 68 53, 60 56 C52 53, 42 52, 31 48 C34 35, 46 26, 60 25 Z"
            fill="#8D100C"
          />
          <path
            d="M60 95 C46 94, 34 85, 31 72 C42 68, 52 67, 60 64 C68 67, 78 68, 89 72 C86 85, 74 94, 60 95 Z"
            fill="#8D100C"
          />
          <ellipse cx="60" cy="60" rx="14" ry="12" fill="url(#tomCore)" opacity="0.9" />
          {[
            [45, 41], [53, 37], [68, 37], [76, 42],
            [44, 78], [53, 83], [67, 83], [76, 78],
          ].map(([cx, cy], i) => (
            <ellipse
              key={i}
              cx={cx}
              cy={cy}
              rx="3.2"
              ry="2"
              transform={`rotate(${i * 22} ${cx} ${cy})`}
              fill="#FFE29E"
              opacity="0.92"
            />
          ))}
          <path
            d="M32 34 C42 24, 58 21, 74 25"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.35"
          />
        </svg>
      );

    case 'mozzarella':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="mozzGrad" cx="35%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#FAF3E3" />
              <stop offset="100%" stopColor="#D6C7A9" />
            </radialGradient>
          </defs>
          <path
            d="M28 54 C24 32, 46 18, 70 22 C94 26, 102 48, 95 70 C88 94, 60 102, 38 92 C22 84, 30 68, 28 54 Z"
            fill="url(#mozzGrad)"
          />
          <ellipse cx="46" cy="40" rx="15" ry="9" transform="rotate(-24 46 40)" fill="#FFFFFF" opacity="0.72" />
        </svg>
      );

    case 'pepperoni':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="pepGrad" cx="45%" cy="42%" r="55%">
              <stop offset="0%" stopColor="#D93821" />
              <stop offset="68%" stopColor="#9E1A0E" />
              <stop offset="92%" stopColor="#4F0A06" />
              <stop offset="100%" stopColor="#260402" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="46" fill="url(#pepGrad)" />
          <circle cx="60" cy="60" r="42" stroke="#2D0704" strokeWidth="3.5" opacity="0.65" />
          {[
            [42, 46, 5], [72, 42, 4], [55, 62, 6], [76, 68, 4.5],
            [40, 74, 4.2], [62, 82, 3.8], [58, 36, 3.4], [34, 58, 3],
          ].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill="#F5BCA8" opacity="0.58" />
          ))}
          <path
            d="M34 38 C46 28, 66 26, 80 34"
            stroke="#FF9A7A"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.4"
          />
        </svg>
      );

    case 'chili':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="chiliGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF4B2B" />
              <stop offset="55%" stopColor="#CC1409" />
              <stop offset="100%" stopColor="#700704" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="40" stroke="url(#chiliGrad)" strokeWidth="14" />
          <circle cx="60" cy="60" r="30" stroke="#FF8266" strokeWidth="2.5" opacity="0.6" />
          <path d="M60 32 L60 60 M60 60 L38 74 M60 60 L82 74" stroke="#FFC4B0" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
          {[
            [50, 48], [69, 49], [60, 70], [49, 64], [71, 64],
          ].map(([cx, cy], i) => (
            <ellipse key={i} cx={cx} cy={cy} rx="4" ry="2.8" fill="#FFE6A3" />
          ))}
        </svg>
      );

    case 'ember':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="emberCore" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF5B8" />
              <stop offset="35%" stopColor="#FF881B" />
              <stop offset="72%" stopColor="#C92B08" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#C92B08" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="50" r="46" fill="url(#emberCore)" />
          <path d="M36 52 L50 32 L66 48 L54 68 Z" fill="#2A0904" opacity="0.55" />
          <circle cx="48" cy="48" r="8" fill="#FFF7C8" />
        </svg>
      );

    case 'parmesan':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="parmGrad" x1="10%" y1="10%" x2="90%" y2="90%">
              <stop offset="0%" stopColor="#FFF6D6" />
              <stop offset="52%" stopColor="#F0D18A" />
              <stop offset="100%" stopColor="#C29443" />
            </linearGradient>
          </defs>
          <path
            d="M16 74 C22 44, 48 22, 98 28 C106 46, 94 74, 72 88 C50 100, 26 94, 16 74 Z"
            fill="url(#parmGrad)"
          />
          <path
            d="M26 70 C36 48, 56 34, 88 38"
            stroke="#FFFDF2"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.7"
          />
          {[
            [42, 62], [60, 52], [74, 60], [56, 74], [38, 76],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.2" fill="#FFF8E0" opacity="0.7" />
          ))}
        </svg>
      );

    case 'cheeseRibbon':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="ribbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF7D4" />
              <stop offset="50%" stopColor="#F5CA62" />
              <stop offset="100%" stopColor="#C98A24" />
            </linearGradient>
          </defs>
          <path
            d="M14 84 C34 42, 48 92, 68 48 C82 18, 98 34, 108 24 C104 48, 86 68, 72 78 C54 92, 34 102, 14 84 Z"
            fill="url(#ribbonGrad)"
          />
          <path
            d="M24 78 C40 50, 52 80, 70 48 C80 30, 92 36, 100 30"
            stroke="#FFFDF0"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.65"
          />
        </svg>
      );

    case 'peppercorn':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="pepCorn" cx="35%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#695C52" />
              <stop offset="50%" stopColor="#2E2621" />
              <stop offset="100%" stopColor="#0F0C0A" />
            </radialGradient>
          </defs>
          <circle cx="38" cy="42" r="18" fill="url(#pepCorn)" />
          <circle cx="68" cy="58" r="14" fill="url(#pepCorn)" />
          <circle cx="48" cy="72" r="10" fill="url(#pepCorn)" />
          <circle cx="33" cy="36" r="4" fill="#A69788" opacity="0.55" />
          <circle cx="64" cy="53" r="3" fill="#A69788" opacity="0.5" />
        </svg>
      );

    case 'zucchini':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="zucSkin" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#46A844" />
              <stop offset="100%" stopColor="#1B5E22" />
            </linearGradient>
            <radialGradient id="zucFlesh" cx="46%" cy="44%" r="54%">
              <stop offset="0%" stopColor="#EFFAD2" />
              <stop offset="72%" stopColor="#CDE69E" />
              <stop offset="100%" stopColor="#84BA5E" />
            </radialGradient>
          </defs>
          <ellipse cx="60" cy="60" rx="48" ry="38" transform="rotate(-18 60 60)" fill="url(#zucSkin)" />
          <ellipse cx="60" cy="60" rx="41" ry="31" transform="rotate(-18 60 60)" fill="url(#zucFlesh)" />
          {/* Grill char stripes */}
          <path
            d="M32 48 L76 34 M28 66 L88 46 M40 82 L90 66"
            stroke="#2B2418"
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0.45"
          />
        </svg>
      );

    case 'olive':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="oliveGrad" cx="34%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#7A3D61" />
              <stop offset="48%" stopColor="#3B152C" />
              <stop offset="100%" stopColor="#170711" />
            </radialGradient>
          </defs>
          <ellipse cx="60" cy="60" rx="40" ry="28" transform="rotate(-28 60 60)" fill="url(#oliveGrad)" />
          <ellipse cx="47" cy="48" rx="14" ry="6" transform="rotate(-28 47 48)" fill="#C989AE" opacity="0.52" />
          <path d="M32 75 C48 64, 68 54, 88 45" stroke="#12050D" strokeWidth="3" opacity="0.55" />
        </svg>
      );

    case 'pineNut':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="nutGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FBF0CF" />
              <stop offset="65%" stopColor="#DFBA73" />
              <stop offset="100%" stopColor="#8F5E24" />
            </linearGradient>
          </defs>
          <path d="M26 52 C32 34, 52 28, 62 36 C68 44, 54 62, 34 62 C26 60, 24 56, 26 52 Z" fill="url(#nutGrad)" />
          <path d="M56 78 C64 60, 86 52, 96 62 C100 72, 84 88, 64 88 C56 86, 54 82, 56 78 Z" fill="url(#nutGrad)" />
          <path d="M62 28 C72 22, 92 26, 94 36 C92 46, 74 50, 64 42 C58 38, 58 30, 62 28 Z" fill="url(#nutGrad)" />
        </svg>
      );

    case 'redOnion':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="onionGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B84A80" />
              <stop offset="50%" stopColor="#6E1E4A" />
              <stop offset="100%" stopColor="#3B0D27" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="44" stroke="url(#onionGrad)" strokeWidth="9" />
          <circle cx="60" cy="60" r="39" stroke="#F4CFE3" strokeWidth="3.5" opacity="0.82" />
          <circle cx="60" cy="60" r="29" stroke="url(#onionGrad)" strokeWidth="6" opacity="0.85" />
          <circle cx="60" cy="60" r="25" stroke="#FCE6F2" strokeWidth="2.5" opacity="0.72" />
        </svg>
      );

    case 'chicken':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="bbqChick" x1="12%" y1="12%" x2="88%" y2="88%">
              <stop offset="0%" stopColor="#D6793E" />
              <stop offset="52%" stopColor="#8F3B15" />
              <stop offset="100%" stopColor="#3E1506" />
            </linearGradient>
          </defs>
          <path
            d="M20 68 C18 44, 42 24, 72 26 C96 28, 104 52, 92 74 C80 94, 44 96, 26 84 C20 80, 20 74, 20 68 Z"
            fill="url(#bbqChick)"
          />
          <path
            d="M34 52 C48 44, 66 42, 82 48 M30 68 C50 62, 68 62, 84 68"
            stroke="#2B0B03"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.48"
          />
          <path d="M40 38 C54 32, 68 32, 78 36" stroke="#FFB884" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
        </svg>
      );

    case 'cilantro':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="cilGrad" x1="15%" y1="10%" x2="85%" y2="90%">
              <stop offset="0%" stopColor="#72D957" />
              <stop offset="55%" stopColor="#2B8E38" />
              <stop offset="100%" stopColor="#145420" />
            </linearGradient>
          </defs>
          <path
            d="M60 104 L60 72 C46 74, 24 72, 22 56 C20 44, 34 40, 42 44 C34 32, 38 18, 52 22 C58 24, 58 32, 60 36 C62 32, 64 16, 78 20 C90 24, 88 38, 78 46 C90 42, 102 48, 98 60 C94 74, 74 74, 62 72 Z"
            fill="url(#cilGrad)"
          />
          <path d="M60 104 L60 40 M60 66 L36 56 M60 64 L84 56" stroke="#A6F288" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
        </svg>
      );

    case 'mushroom':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="mushCap" x1="15%" y1="10%" x2="85%" y2="90%">
              <stop offset="0%" stopColor="#C9A072" />
              <stop offset="55%" stopColor="#855C38" />
              <stop offset="100%" stopColor="#4A301A" />
            </linearGradient>
            <linearGradient id="mushStem" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5E8D3" />
              <stop offset="100%" stopColor="#C7B192" />
            </linearGradient>
          </defs>
          <path
            d="M20 56 C18 28, 42 16, 62 16 C84 16, 104 30, 100 56 C98 66, 86 68, 76 64 L72 98 C70 104, 50 104, 48 98 L44 64 C32 68, 22 66, 20 56 Z"
            fill="url(#mushStem)"
          />
          <path
            d="M18 54 C16 26, 40 14, 60 14 C82 14, 104 28, 102 54 C92 50, 78 48, 60 48 C42 48, 28 50, 18 54 Z"
            fill="url(#mushCap)"
          />
          <path d="M30 56 C38 60, 44 58, 46 54 M90 56 C82 60, 76 58, 74 54" stroke="#5E4028" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'truffle':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="trufGrad" cx="46%" cy="46%" r="54%">
              <stop offset="0%" stopColor="#473F38" />
              <stop offset="72%" stopColor="#241F1B" />
              <stop offset="100%" stopColor="#120F0D" />
            </radialGradient>
          </defs>
          <path
            d="M24 58 C22 36, 40 20, 64 22 C88 24, 100 42, 96 66 C92 88, 72 98, 48 94 C28 90, 26 74, 24 58 Z"
            fill="url(#trufGrad)"
            stroke="#0A0908"
            strokeWidth="3"
          />
          {/* Characteristic marbled ivory truffle veins */}
          <path
            d="M36 48 C48 40, 56 54, 68 46 C78 40, 84 48, 86 58 M34 68 C48 64, 54 78, 70 72 C78 68, 82 74, 84 78 M52 30 C56 46, 44 60, 52 84 M70 28 C66 44, 76 58, 66 86"
            stroke="#D9CBB6"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.58"
          />
        </svg>
      );

    case 'thyme':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <path d="M22 102 C44 78, 70 50, 98 18" stroke="#6F8C50" strokeWidth="3" strokeLinecap="round" />
          {[
            [36, 86, -40], [44, 88, 30], [48, 72, -35], [58, 74, 35],
            [62, 58, -40], [72, 60, 28], [76, 42, -35], [86, 44, 30],
            [88, 28, -25],
          ].map(([cx, cy, rot], i) => (
            <ellipse
              key={i}
              cx={cx}
              cy={cy}
              rx="9"
              ry="4.8"
              transform={`rotate(${rot} ${cx} ${cy})`}
              fill={i % 2 === 0 ? '#5E9B4B' : '#3E7333'}
            />
          ))}
        </svg>
      );
  }
};
