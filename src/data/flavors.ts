export type IngredientKind =
  | 'basil'
  | 'tomato'
  | 'mozzarella'
  | 'pepperoni'
  | 'chili'
  | 'ember'
  | 'parmesan'
  | 'cheeseRibbon'
  | 'peppercorn'
  | 'zucchini'
  | 'olive'
  | 'pineNut'
  | 'redOnion'
  | 'chicken'
  | 'cilantro'
  | 'mushroom'
  | 'truffle'
  | 'thyme';

export interface FloatingIngredientSpec {
  id: string;
  kind: IngredientKind;
  layer: 'bg' | 'mid' | 'fg';
  /** Horizontal position in % of viewport width */
  x: number;
  /** Vertical position in % of viewport height */
  y: number;
  /** Base size in px on desktop */
  size: number;
  /** Initial rotation in deg */
  rotate: number;
  /** Parallax multiplier */
  parallax: number;
  /** Show on mobile? Fewer particles on mobile for clarity */
  mobileVisible: boolean;
}

export interface IngredientCallout {
  label: string;
  detail: string;
  side: 'left' | 'right';
  topPct: number;
}

export interface FlavorWorld {
  id: string;
  index: number;
  name: string;
  shortName: string;
  headlineTop: string;
  headlineBottom: string;
  worldTitle: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  price: number;
  calories: number;
  bakeTempF: number;
  bakeSec: number;
  fermentHours: number;
  heatLevel: number; // 0-5
  richnessLevel: number; // 1-5
  smokeLevel: number; // 0-5
  herbLevel: number; // 0-5
  pairing: string;
  originNote: string;
  /** Palette & Atmosphere */
  palette: {
    bgFrom: string;
    bgVia: string;
    bgTo: string;
    accent: string;
    accentSoft: string;
    spotlight: string;
    rimGlow: string;
    sweepColor: string;
    textTint: string;
  };
  transitionMotif:
    | 'sauce-wave'
    | 'ember-surge'
    | 'cheese-ribbon'
    | 'pesto-sweep'
    | 'smoke-curtain'
    | 'champagne-arc';
  particleTheme: 'flour' | 'embers' | 'gold-flakes' | 'botanical' | 'smoke' | 'champagne';
  callouts: IngredientCallout[];
  ingredients: FloatingIngredientSpec[];
  cravingTags: string[];
}

export const FLAVOR_WORLDS: FlavorWorld[] = [
  {
    id: 'margherita',
    index: 0,
    name: 'Margherita',
    shortName: 'Margherita',
    headlineTop: 'CLASSIC',
    headlineBottom: 'MARGHERITA',
    worldTitle: 'World 01 · The Neapolitan Sun',
    subtitle: 'Crushed San Marzano · Fior di Latte · Sweet Basil',
    description:
      'Hand-crushed volcanic San Marzano tomatoes meet bubbling pools of fior di latte mozzarella and fragrant torn basil over a 72-hour blistered sourdough cornicione.',
    imageSrc: '/src/assets/images/pizza_margherita_1797098565377.jpg',
    price: 18,
    calories: 780,
    bakeTempF: 905,
    bakeSec: 85,
    fermentHours: 72,
    heatLevel: 1,
    richnessLevel: 3,
    smokeLevel: 2,
    herbLevel: 5,
    pairing: 'Chilled Sicilian Blood Orange Soda or Chianti Classico',
    originNote: 'San Marzano DOP · Naples Method',
    palette: {
      bgFrom: '#941519',
      bgVia: '#5A0B0E',
      bgTo: '#170405',
      accent: '#FF4B3E',
      accentSoft: '#FFA499',
      spotlight: 'rgba(255, 198, 152, 0.34)',
      rimGlow: 'rgba(235, 58, 42, 0.42)',
      sweepColor: '#B81B1E',
      textTint: '#FFF4ED',
    },
    transitionMotif: 'sauce-wave',
    particleTheme: 'flour',
    callouts: [
      {
        label: 'San Marzano DOP',
        detail: 'Hand-crushed whole volcanic plum tomatoes',
        side: 'left',
        topPct: 44,
      },
      {
        label: 'Fior di Latte',
        detail: 'Fresh hand-pulled cow milk mozzarella',
        side: 'right',
        topPct: 40,
      },
      {
        label: 'Sweet Genovese Basil',
        detail: 'Finished with cold-pressed olive oil',
        side: 'right',
        topPct: 58,
      },
    ],
    ingredients: [
      { id: 'm-1', kind: 'basil', layer: 'fg', x: 11, y: 28, size: 96, rotate: -26, parallax: 1.45, mobileVisible: true },
      { id: 'm-2', kind: 'tomato', layer: 'mid', x: 18, y: 63, size: 78, rotate: 18, parallax: 0.9, mobileVisible: true },
      { id: 'm-3', kind: 'mozzarella', layer: 'bg', x: 26, y: 22, size: 64, rotate: -12, parallax: 0.45, mobileVisible: false },
      { id: 'm-4', kind: 'basil', layer: 'mid', x: 82, y: 30, size: 84, rotate: 34, parallax: 1.0, mobileVisible: true },
      { id: 'm-5', kind: 'tomato', layer: 'fg', x: 88, y: 61, size: 92, rotate: -22, parallax: 1.5, mobileVisible: true },
      { id: 'm-6', kind: 'mozzarella', layer: 'mid', x: 75, y: 19, size: 68, rotate: 15, parallax: 0.8, mobileVisible: false },
      { id: 'm-7', kind: 'basil', layer: 'bg', x: 14, y: 78, size: 66, rotate: 48, parallax: 0.4, mobileVisible: false },
    ],
    cravingTags: ['classic', 'fresh', 'balanced', 'tomato'],
  },
  {
    id: 'pepperoni-inferno',
    index: 1,
    name: 'Pepperoni Inferno',
    shortName: 'Inferno',
    headlineTop: 'PEPPERONI',
    headlineBottom: 'INFERNO',
    worldTitle: 'World 02 · Hearth & Ember',
    subtitle: 'Cupped Crispy Pepperoni · Calabrian Chili · Hot Honey',
    description:
      'Natural-casing pepperoni curls into smoky crisped cups at 900°F, electrified by ruby Calabrian chili rings and a warm wildflower hot honey finish.',
    imageSrc: '/src/assets/images/pizza_pepperoni_inferno_1797098568061.jpg',
    price: 22,
    calories: 920,
    bakeTempF: 915,
    bakeSec: 90,
    fermentHours: 72,
    heatLevel: 5,
    richnessLevel: 4,
    smokeLevel: 4,
    herbLevel: 1,
    pairing: 'Crisp West Coast IPA or Spiced Ginger Beer',
    originNote: 'Calabrian Chili · Wildflower Hot Honey',
    palette: {
      bgFrom: '#7D2006',
      bgVia: '#2C0D06',
      bgTo: '#0D0706',
      accent: '#FF6A1A',
      accentSoft: '#FFC08A',
      spotlight: 'rgba(255, 134, 58, 0.36)',
      rimGlow: 'rgba(255, 92, 22, 0.48)',
      sweepColor: '#B8340B',
      textTint: '#FFF2E8',
    },
    transitionMotif: 'ember-surge',
    particleTheme: 'embers',
    callouts: [
      {
        label: 'Cup & Char Pepperoni',
        detail: 'Crisp-edged natural casing slices',
        side: 'left',
        topPct: 42,
      },
      {
        label: 'Calabrian Chili Rings',
        detail: 'Bright fruity fire from southern Italy',
        side: 'right',
        topPct: 40,
      },
      {
        label: 'Hot Honey Drizzle',
        detail: 'Chili-infused wildflower honey gloss',
        side: 'right',
        topPct: 58,
      },
    ],
    ingredients: [
      { id: 'p-1', kind: 'pepperoni', layer: 'fg', x: 12, y: 31, size: 96, rotate: -18, parallax: 1.45, mobileVisible: true },
      { id: 'p-2', kind: 'chili', layer: 'mid', x: 20, y: 62, size: 74, rotate: 42, parallax: 0.95, mobileVisible: true },
      { id: 'p-3', kind: 'ember', layer: 'bg', x: 27, y: 20, size: 54, rotate: 12, parallax: 0.45, mobileVisible: false },
      { id: 'p-4', kind: 'chili', layer: 'fg', x: 86, y: 32, size: 84, rotate: -38, parallax: 1.4, mobileVisible: true },
      { id: 'p-5', kind: 'pepperoni', layer: 'mid', x: 84, y: 64, size: 88, rotate: 24, parallax: 0.9, mobileVisible: true },
      { id: 'p-6', kind: 'ember', layer: 'mid', x: 74, y: 21, size: 52, rotate: -20, parallax: 0.75, mobileVisible: false },
      { id: 'p-7', kind: 'chili', layer: 'bg', x: 13, y: 79, size: 62, rotate: 16, parallax: 0.4, mobileVisible: false },
    ],
    cravingTags: ['spicy', 'bold', 'meaty', 'savory'],
  },
  {
    id: 'four-cheese',
    index: 2,
    name: 'Four Cheese Fantasy',
    shortName: 'Four Cheese',
    headlineTop: 'FOUR CHEESE',
    headlineBottom: 'FANTASY',
    worldTitle: 'World 03 · Golden Creamery',
    subtitle: 'Fior di Latte · Aged Parmigiano · Fontina · Gorgonzola',
    description:
      'A molten alpine symphony of velvety fontina, creamy fior di latte, caramelized gorgonzola pockets, and 24-month Parmigiano-Reggiano curls dusted in cracked Tellicherry pepper.',
    imageSrc: '/src/assets/images/pizza_four_cheese_1797098570274.jpg',
    price: 21,
    calories: 960,
    bakeTempF: 880,
    bakeSec: 95,
    fermentHours: 72,
    heatLevel: 1,
    richnessLevel: 5,
    smokeLevel: 1,
    herbLevel: 2,
    pairing: 'Crisp Prosecco Superiore or Sparkling Pear Cider',
    originNote: '24-Month Parmigiano · Alpine Fontina',
    palette: {
      bgFrom: '#8C621C',
      bgVia: '#47300D',
      bgTo: '#160F06',
      accent: '#F5C451',
      accentSoft: '#FFE8AD',
      spotlight: 'rgba(255, 226, 152, 0.36)',
      rimGlow: 'rgba(245, 196, 81, 0.42)',
      sweepColor: '#B88424',
      textTint: '#FFF9EC',
    },
    transitionMotif: 'cheese-ribbon',
    particleTheme: 'gold-flakes',
    callouts: [
      {
        label: '24-Mo Parmigiano',
        detail: 'Hand-shaved crystalline umami curls',
        side: 'left',
        topPct: 43,
      },
      {
        label: 'Alpine Fontina & Dolce',
        detail: 'Silky molten stretch with nutty depth',
        side: 'right',
        topPct: 40,
      },
      {
        label: 'Tellicherry Pepper',
        detail: 'Freshly cracked aromatic warmth',
        side: 'right',
        topPct: 58,
      },
    ],
    ingredients: [
      { id: 'c-1', kind: 'parmesan', layer: 'fg', x: 11, y: 29, size: 96, rotate: -22, parallax: 1.45, mobileVisible: true },
      { id: 'c-2', kind: 'cheeseRibbon', layer: 'mid', x: 19, y: 63, size: 88, rotate: 14, parallax: 0.9, mobileVisible: true },
      { id: 'c-3', kind: 'peppercorn', layer: 'bg', x: 26, y: 20, size: 46, rotate: 30, parallax: 0.45, mobileVisible: false },
      { id: 'c-4', kind: 'cheeseRibbon', layer: 'fg', x: 86, y: 31, size: 92, rotate: -16, parallax: 1.4, mobileVisible: true },
      { id: 'c-5', kind: 'parmesan', layer: 'mid', x: 83, y: 63, size: 84, rotate: 28, parallax: 0.95, mobileVisible: true },
      { id: 'c-6', kind: 'peppercorn', layer: 'mid', x: 74, y: 20, size: 44, rotate: -18, parallax: 0.75, mobileVisible: false },
      { id: 'c-7', kind: 'parmesan', layer: 'bg', x: 14, y: 78, size: 68, rotate: 40, parallax: 0.4, mobileVisible: false },
    ],
    cravingTags: ['cheesy', 'rich', 'comfort', 'white'],
  },
  {
    id: 'garden-pesto',
    index: 3,
    name: 'Garden Pesto',
    shortName: 'Garden Pesto',
    headlineTop: 'GARDEN',
    headlineBottom: 'PESTO',
    worldTitle: 'World 04 · Ligurian Botanical',
    subtitle: 'Emerald Basil Pesto · Charred Zucchini · Kalamata Olives',
    description:
      'Stone-ground Genovese basil pesto forms a fragrant emerald canvas crowned with blistered zucchini ribbons, briny Kalamata olives, creamy burrata clouds, and toasted pine nuts.',
    imageSrc: '/src/assets/images/pizza_garden_pesto_1797098568636.jpg',
    price: 20,
    calories: 810,
    bakeTempF: 890,
    bakeSec: 88,
    fermentHours: 72,
    heatLevel: 0,
    richnessLevel: 3,
    smokeLevel: 2,
    herbLevel: 5,
    pairing: 'Crisp Vermentino or Cucumber Mint Tonic',
    originNote: 'Stone-Ground Ligurian Pesto · Burrata',
    palette: {
      bgFrom: '#175E34',
      bgVia: '#0C331C',
      bgTo: '#06130B',
      accent: '#54D17A',
      accentSoft: '#B5F0C5',
      spotlight: 'rgba(170, 240, 185, 0.28)',
      rimGlow: 'rgba(84, 209, 122, 0.36)',
      sweepColor: '#1E7A43',
      textTint: '#F2FFF6',
    },
    transitionMotif: 'pesto-sweep',
    particleTheme: 'botanical',
    callouts: [
      {
        label: 'Charred Zucchini',
        detail: 'Paper-thin flame-kissed green ribbons',
        side: 'left',
        topPct: 43,
      },
      {
        label: 'Kalamata Olives',
        detail: 'Sun-ripened briny Mediterranean depth',
        side: 'right',
        topPct: 40,
      },
      {
        label: 'Toasted Pine Nuts',
        detail: 'Warm crunch over fresh burrata clouds',
        side: 'right',
        topPct: 58,
      },
    ],
    ingredients: [
      { id: 'g-1', kind: 'zucchini', layer: 'fg', x: 11, y: 30, size: 98, rotate: -24, parallax: 1.45, mobileVisible: true },
      { id: 'g-2', kind: 'olive', layer: 'mid', x: 19, y: 63, size: 70, rotate: 28, parallax: 0.9, mobileVisible: true },
      { id: 'g-3', kind: 'pineNut', layer: 'bg', x: 26, y: 21, size: 58, rotate: -14, parallax: 0.45, mobileVisible: false },
      { id: 'g-4', kind: 'olive', layer: 'fg', x: 86, y: 31, size: 76, rotate: -32, parallax: 1.4, mobileVisible: true },
      { id: 'g-5', kind: 'zucchini', layer: 'mid', x: 83, y: 63, size: 90, rotate: 22, parallax: 0.95, mobileVisible: true },
      { id: 'g-6', kind: 'basil', layer: 'mid', x: 74, y: 20, size: 68, rotate: 18, parallax: 0.8, mobileVisible: false },
      { id: 'g-7', kind: 'pineNut', layer: 'bg', x: 14, y: 78, size: 58, rotate: 40, parallax: 0.4, mobileVisible: false },
    ],
    cravingTags: ['fresh', 'veggie', 'herbaceous', 'light'],
  },
  {
    id: 'smoky-bbq',
    index: 4,
    name: 'Smoky BBQ Chicken',
    shortName: 'Smoky BBQ',
    headlineTop: 'SMOKY BBQ',
    headlineBottom: 'CHICKEN',
    worldTitle: 'World 05 · Hickory & Copper',
    subtitle: 'Oak-Smoked Chicken · Red Onion Rings · Smoked Scamorza',
    description:
      'Slow-smoked pulled chicken glazed in espresso-molasses copper barbecue sauce, layered with melted smoked scamorza, blistered purple onion rings, and bright fresh cilantro.',
    imageSrc: '/src/assets/images/pizza_smoky_bbq_1797098570660.jpg',
    price: 23,
    calories: 940,
    bakeTempF: 895,
    bakeSec: 92,
    fermentHours: 72,
    heatLevel: 3,
    richnessLevel: 4,
    smokeLevel: 5,
    herbLevel: 3,
    pairing: 'Toasted Amber Ale or Cold-Brew Cola',
    originNote: 'Hickory Smoke · Molasses Copper Glaze',
    palette: {
      bgFrom: '#7A3516',
      bgVia: '#38170A',
      bgTo: '#110805',
      accent: '#E8834A',
      accentSoft: '#F9C4A4',
      spotlight: 'rgba(240, 155, 98, 0.34)',
      rimGlow: 'rgba(232, 131, 74, 0.42)',
      sweepColor: '#9E431B',
      textTint: '#FFF4EC',
    },
    transitionMotif: 'smoke-curtain',
    particleTheme: 'smoke',
    callouts: [
      {
        label: 'Hickory Smoked Chicken',
        detail: 'Char-kissed & tossed in copper glaze',
        side: 'left',
        topPct: 43,
      },
      {
        label: 'Caramelized Red Onion',
        detail: 'Sweet blistered crimson rings',
        side: 'right',
        topPct: 40,
      },
      {
        label: 'Fresh Cilantro & Scamorza',
        detail: 'Bright herbal lift over smoky melt',
        side: 'right',
        topPct: 58,
      },
    ],
    ingredients: [
      { id: 'b-1', kind: 'redOnion', layer: 'fg', x: 11, y: 29, size: 96, rotate: -16, parallax: 1.45, mobileVisible: true },
      { id: 'b-2', kind: 'chicken', layer: 'mid', x: 19, y: 63, size: 84, rotate: 24, parallax: 0.9, mobileVisible: true },
      { id: 'b-3', kind: 'cilantro', layer: 'bg', x: 27, y: 21, size: 64, rotate: -26, parallax: 0.45, mobileVisible: false },
      { id: 'b-4', kind: 'cilantro', layer: 'fg', x: 86, y: 31, size: 86, rotate: 28, parallax: 1.4, mobileVisible: true },
      { id: 'b-5', kind: 'redOnion', layer: 'mid', x: 83, y: 64, size: 88, rotate: -22, parallax: 0.95, mobileVisible: true },
      { id: 'b-6', kind: 'chicken', layer: 'mid', x: 74, y: 20, size: 72, rotate: 12, parallax: 0.75, mobileVisible: false },
      { id: 'b-7', kind: 'cilantro', layer: 'bg', x: 14, y: 78, size: 64, rotate: 46, parallax: 0.4, mobileVisible: false },
    ],
    cravingTags: ['smoky', 'sweet-savory', 'meaty', 'bold'],
  },
  {
    id: 'truffle-royale',
    index: 5,
    name: 'Truffle Royale',
    shortName: 'Truffle Royale',
    headlineTop: 'TRUFFLE',
    headlineBottom: 'ROYALE',
    worldTitle: 'World 06 · Midnight Gold',
    subtitle: 'Shaved Black Truffle · Wild Porcini · Garlic Ricotta Crema',
    description:
      'Velvet roasted-garlic ricotta crema crowned with wood-roasted wild porcini mushrooms, paper-thin Umbrian black winter truffle medallions, aged pecorino, and champagne-gold truffle oil.',
    imageSrc: '/src/assets/images/pizza_truffle_royale_1797098570802.jpg',
    price: 28,
    calories: 890,
    bakeTempF: 885,
    bakeSec: 88,
    fermentHours: 72,
    heatLevel: 0,
    richnessLevel: 5,
    smokeLevel: 2,
    herbLevel: 3,
    pairing: 'Vintage Brut Champagne or Barolo',
    originNote: 'Umbrian Black Truffle · Wild Porcini',
    palette: {
      bgFrom: '#3B301D',
      bgVia: '#1A1610',
      bgTo: '#090807',
      accent: '#DFC07A',
      accentSoft: '#F7E7C0',
      spotlight: 'rgba(235, 206, 140, 0.3)',
      rimGlow: 'rgba(223, 192, 122, 0.4)',
      sweepColor: '#69542E',
      textTint: '#FAF4E6',
    },
    transitionMotif: 'champagne-arc',
    particleTheme: 'champagne',
    callouts: [
      {
        label: 'Black Winter Truffle',
        detail: 'Paper-thin shaved Umbrian medallions',
        side: 'left',
        topPct: 43,
      },
      {
        label: 'Wild Porcini & Cremini',
        detail: 'Wood-roasted with garlic & butter',
        side: 'right',
        topPct: 40,
      },
      {
        label: 'Lemon Thyme & Pecorino',
        detail: 'Aromatic lift over velvet ricotta crema',
        side: 'right',
        topPct: 58,
      },
    ],
    ingredients: [
      { id: 't-1', kind: 'truffle', layer: 'fg', x: 11, y: 30, size: 92, rotate: -20, parallax: 1.45, mobileVisible: true },
      { id: 't-2', kind: 'mushroom', layer: 'mid', x: 19, y: 63, size: 84, rotate: 22, parallax: 0.9, mobileVisible: true },
      { id: 't-3', kind: 'thyme', layer: 'bg', x: 26, y: 20, size: 68, rotate: -34, parallax: 0.45, mobileVisible: false },
      { id: 't-4', kind: 'mushroom', layer: 'fg', x: 86, y: 31, size: 88, rotate: -26, parallax: 1.4, mobileVisible: true },
      { id: 't-5', kind: 'truffle', layer: 'mid', x: 83, y: 63, size: 84, rotate: 30, parallax: 0.95, mobileVisible: true },
      { id: 't-6', kind: 'thyme', layer: 'mid', x: 74, y: 20, size: 70, rotate: 18, parallax: 0.75, mobileVisible: false },
      { id: 't-7', kind: 'mushroom', layer: 'bg', x: 14, y: 78, size: 68, rotate: 42, parallax: 0.4, mobileVisible: false },
    ],
    cravingTags: ['luxury', 'earthy', 'rich', 'white'],
  },
];
