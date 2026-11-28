/**
 * FIRESTRAW product catalogue.
 * ------------------------------------------------------------------
 * This is the single source of truth for every drink on the site:
 * names, copy, prices (LKR), themes, hero ingredient layouts and
 * collection categories. Edit here — every section updates.
 *
 * Images live in /public/images/{drinks,ingredients,lifestyle}.
 * To replace a cup render, keep the same 560×1000 transparent canvas
 * with the cup base sitting ~10px above the bottom edge.
 */

export type CategoryId = "coffee" | "matcha" | "smoothies" | "special";

export const CATEGORIES: { id: "all" | CategoryId; label: string }[] = [
  { id: "all", label: "All Drinks" },
  { id: "coffee", label: "Coffee" },
  { id: "matcha", label: "Matcha" },
  { id: "smoothies", label: "Smoothies" },
  { id: "special", label: "Special Editions" },
];

export type SizeId = "regular" | "large";

export const SIZES: { id: SizeId; label: string; volume: string; extra: number }[] = [
  { id: "regular", label: "Regular", volume: "16 oz", extra: 0 },
  { id: "large", label: "Large", volume: "22 oz", extra: 200 },
];

export type FloatingIngredient = {
  src: string;
  alt: string;
  /** centre position, % of the stage box */
  x: number;
  y: number;
  /** width, % of the stage width */
  w: number;
  /** resting rotation in degrees */
  rot: number;
  /** 0 = far behind the cup (blurred, slow), 1 = right in front (sharp, fast) */
  depth: number;
  flip?: boolean;
};

export type Theme = {
  /** main flavour background */
  bg: string;
  /** darker shade for discs, watermark text and gradients */
  deep: string;
  /** soft highlight behind the cup */
  glow: string;
  /** text colour on top of bg */
  ink: string;
  /** buttons and highlights */
  accent: string;
  /** text colour on top of accent */
  onAccent: string;
  dark?: boolean;
};

export type Product = {
  id: string;
  number: string;
  name: string;
  /** big hero watermark word */
  word: string;
  kicker: string;
  tagline: string;
  description: string;
  longDescription: string;
  notes: string[];
  price: number;
  primaryCategory: CategoryId;
  categories: CategoryId[];
  image: string;
  /** vertical centre of the FIRESTRAW cup label, % of the cup image height */
  labelTop: number;
  theme: Theme;
  ingredients: FloatingIngredient[];
  details: { label: string; value: string }[];
};

const I = "/images/ingredients";

export const PRODUCTS: Product[] = [
  {
    id: "matcha-ember",
    number: "01",
    name: "Matcha Ember",
    word: "MATCHA",
    kicker: "Ceremonial Matcha · Iced",
    tagline: "Calm energy, poured over ice.",
    description:
      "Stone-ground ceremonial matcha whisked smooth and layered over cold creamy milk. Grassy, gently sweet and quietly energising.",
    longDescription:
      "Our Matcha Ember starts with vivid ceremonial-grade matcha, whisked to a silky froth and poured over cold creamy milk and plenty of ice. The result is bright, grassy and naturally mellow — the kind of focus that does not shout.",
    notes: ["Grassy", "Creamy", "Lightly sweet"],
    price: 1250,
    primaryCategory: "matcha",
    categories: ["matcha"],
    image: "/images/drinks/matcha.webp",
    labelTop: 73,
    theme: {
      bg: "#A6C77A",
      deep: "#4C7633",
      glow: "#E9F4CF",
      ink: "#18260F",
      accent: "#203D12",
      onAccent: "#F3F8E6",
    },
    ingredients: [
      { src: `${I}/matcha-leaf-1.webp`, alt: "Fresh green tea leaf", x: 14, y: 22, w: 24, rot: -18, depth: 0.85 },
      { src: `${I}/matcha-leaf-2.webp`, alt: "Pair of tea leaves", x: 86, y: 27, w: 24, rot: -28, depth: 0.45, flip: true },
      { src: `${I}/matcha-leaf-2.webp`, alt: "Pair of tea leaves", x: 86, y: 74, w: 22, rot: 22, depth: 0.95 },
      { src: `${I}/ice-cube-2.webp`, alt: "Ice cubes", x: 16, y: 76, w: 22, rot: -8, depth: 0.7 },
      { src: `${I}/matcha-leaf-1.webp`, alt: "Tea leaf", x: 72, y: 8, w: 13, rot: 140, depth: 0.15, flip: true },
      { src: `${I}/ice-cube-2.webp`, alt: "Ice cube", x: 30, y: 6, w: 11, rot: 24, depth: 0.2, flip: true },
    ],
    details: [
      { label: "Served", value: "Iced" },
      { label: "Base", value: "Ceremonial matcha, milk" },
      { label: "Caffeine", value: "Medium" },
    ],
  },
  {
    id: "caramel-flare",
    number: "02",
    name: "Caramel Flare",
    word: "CARAMEL",
    kicker: "Iced Caramel Latte",
    tagline: "Golden, slow and seriously smooth.",
    description:
      "Double espresso, cold milk and house-made caramel drizzled down the cup. Rich, buttery and finished with a soft salted edge.",
    longDescription:
      "Caramel Flare pairs a bold double espresso with cold milk and our slow-cooked caramel, drizzled down the inside of the cup so every sip pulls a little more gold through the straw. Buttery, rounded and finished with a soft salted edge.",
    notes: ["Buttery", "Toasted", "Salted"],
    price: 1350,
    primaryCategory: "coffee",
    categories: ["coffee"],
    image: "/images/drinks/caramel.webp",
    labelTop: 74,
    theme: {
      bg: "#E2A76B",
      deep: "#94521F",
      glow: "#FCE6C8",
      ink: "#2A1406",
      accent: "#4A230A",
      onAccent: "#FFF1E2",
    },
    ingredients: [
      { src: `${I}/caramel-chunk.webp`, alt: "Caramel chunk", x: 14, y: 24, w: 22, rot: -14, depth: 0.9 },
      { src: `${I}/coffee-beans-1.webp`, alt: "Roasted coffee beans", x: 85, y: 28, w: 22, rot: 18, depth: 0.35 },
      { src: `${I}/caramel-chunk.webp`, alt: "Caramel piece", x: 86, y: 76, w: 18, rot: 32, depth: 0.95, flip: true },
      { src: `${I}/coffee-beans-2.webp`, alt: "Scattered coffee beans", x: 15, y: 77, w: 24, rot: -6, depth: 0.6 },
      { src: `${I}/ice-cube-2.webp`, alt: "Ice cubes", x: 70, y: 7, w: 13, rot: 16, depth: 0.15 },
      { src: `${I}/coffee-beans-1.webp`, alt: "Coffee beans", x: 28, y: 5, w: 11, rot: -40, depth: 0.2 },
    ],
    details: [
      { label: "Served", value: "Iced" },
      { label: "Base", value: "Double espresso, milk" },
      { label: "Caffeine", value: "High" },
    ],
  },
  {
    id: "strawberry-blaze",
    number: "03",
    name: "Strawberry Blaze",
    word: "BERRY",
    kicker: "Strawberry Milk Smoothie",
    tagline: "Pink, playful and properly fruity.",
    description:
      "Crushed ripe strawberries swirled through cold creamy milk with a handful of berries. Bright, jammy and impossible to sip slowly.",
    longDescription:
      "Strawberry Blaze is pure summer in a cup — ripe strawberries crushed into a jammy compote, swirled through cold creamy milk and finished with fresh berry pieces. Sweet, bright and a little bit tart.",
    notes: ["Jammy", "Bright", "Creamy"],
    price: 1150,
    primaryCategory: "smoothies",
    categories: ["smoothies"],
    image: "/images/drinks/strawberry.webp",
    labelTop: 74,
    theme: {
      bg: "#F5A1B4",
      deep: "#CC3A5E",
      glow: "#FFE6EC",
      ink: "#3A0A17",
      accent: "#8E1031",
      onAccent: "#FFF0F3",
    },
    ingredients: [
      { src: `${I}/whole-strawberry.webp`, alt: "Whole strawberry", x: 15, y: 23, w: 21, rot: -16, depth: 0.9 },
      { src: `${I}/strawberry-slice.webp`, alt: "Strawberry half", x: 85, y: 27, w: 21, rot: 20, depth: 0.4 },
      { src: `${I}/blueberries.webp`, alt: "Blueberries", x: 86, y: 76, w: 19, rot: 8, depth: 0.95 },
      { src: `${I}/strawberry-slice.webp`, alt: "Strawberry slice", x: 15, y: 77, w: 20, rot: -28, depth: 0.7, flip: true },
      { src: `${I}/ice-cube-2.webp`, alt: "Ice cube", x: 71, y: 7, w: 12, rot: -14, depth: 0.15, flip: true },
      { src: `${I}/whole-strawberry.webp`, alt: "Strawberry", x: 29, y: 5, w: 10, rot: 30, depth: 0.2 },
    ],
    details: [
      { label: "Served", value: "Iced, blended" },
      { label: "Base", value: "Strawberries, milk" },
      { label: "Caffeine", value: "None" },
    ],
  },
  {
    id: "mango-sunfire",
    number: "04",
    name: "Mango Sunfire",
    word: "MANGO",
    kicker: "Mango · Passion Fruit · Citrus",
    tagline: "A holiday you can hold.",
    description:
      "Juicy mango, tangy passion fruit and fresh citrus shaken with ice and loaded with real fruit. Sunny, zesty and wonderfully refreshing.",
    longDescription:
      "Mango Sunfire loads the cup with ripe mango, passion fruit pulp, kiwi and fresh citrus, then shakes it all over ice. Every sip is sunny, tangy and wonderfully juicy — the closest thing to a beach day on a weekday.",
    notes: ["Juicy", "Tangy", "Zesty"],
    price: 1250,
    primaryCategory: "smoothies",
    categories: ["smoothies", "special"],
    image: "/images/drinks/tropical.webp",
    labelTop: 72,
    theme: {
      bg: "#FFBE3B",
      deep: "#EE6A24",
      glow: "#FFF3C9",
      ink: "#341703",
      accent: "#9A2F05",
      onAccent: "#FFF6E0",
    },
    ingredients: [
      { src: `${I}/mango-slice.webp`, alt: "Mango slice", x: 14, y: 25, w: 25, rot: -20, depth: 0.9 },
      { src: `${I}/passion-fruit-half.webp`, alt: "Passion fruit half", x: 86, y: 27, w: 21, rot: 16, depth: 0.4 },
      { src: `${I}/orange-slice.webp`, alt: "Orange slice", x: 86, y: 76, w: 21, rot: 24, depth: 0.95 },
      { src: `${I}/ice-cube-2.webp`, alt: "Ice cubes", x: 15, y: 77, w: 21, rot: -10, depth: 0.65 },
      { src: `${I}/orange-slice.webp`, alt: "Citrus slice", x: 71, y: 7, w: 12, rot: -30, depth: 0.15 },
      { src: `${I}/mango-slice.webp`, alt: "Mango piece", x: 29, y: 6, w: 12, rot: 40, depth: 0.2, flip: true },
    ],
    details: [
      { label: "Served", value: "Iced, shaken" },
      { label: "Base", value: "Mango, passion fruit, citrus" },
      { label: "Caffeine", value: "None" },
    ],
  },
  {
    id: "mocha-smolder",
    number: "05",
    name: "Mocha Smolder",
    word: "MOCHA",
    kicker: "Dark Chocolate Mocha",
    tagline: "Deep, dark and dangerously good.",
    description:
      "Dark chocolate melted into double espresso and cold milk, with chocolate swirled down the cup. Velvety, bittersweet and built for late nights.",
    longDescription:
      "Mocha Smolder melts dark chocolate into a double shot of espresso, then pours it over cold milk and ice with ribbons of chocolate down the cup. Velvety, bittersweet and intense — our most indulgent drink.",
    notes: ["Bittersweet", "Velvety", "Roasty"],
    price: 1450,
    primaryCategory: "coffee",
    categories: ["coffee", "special"],
    image: "/images/drinks/mocha.webp",
    labelTop: 75,
    theme: {
      bg: "#3B241A",
      deep: "#130B07",
      glow: "#8A5236",
      ink: "#FBEBDD",
      accent: "#F0A46E",
      onAccent: "#1E0F08",
      dark: true,
    },
    ingredients: [
      { src: `${I}/chocolate-chunk-1.webp`, alt: "Dark chocolate chunk", x: 14, y: 24, w: 22, rot: -12, depth: 0.9 },
      { src: `${I}/coffee-beans-1.webp`, alt: "Roasted coffee beans", x: 86, y: 27, w: 21, rot: 22, depth: 0.35 },
      { src: `${I}/chocolate-chunk-2.webp`, alt: "Chocolate pieces", x: 86, y: 76, w: 23, rot: 14, depth: 0.95 },
      { src: `${I}/coffee-beans-2.webp`, alt: "Scattered coffee beans", x: 15, y: 77, w: 24, rot: -10, depth: 0.6 },
      { src: `${I}/chocolate-chunk-1.webp`, alt: "Chocolate shard", x: 71, y: 7, w: 12, rot: 50, depth: 0.15, flip: true },
      { src: `${I}/coffee-beans-1.webp`, alt: "Coffee beans", x: 29, y: 5, w: 11, rot: -30, depth: 0.2 },
    ],
    details: [
      { label: "Served", value: "Iced" },
      { label: "Base", value: "Espresso, dark chocolate, milk" },
      { label: "Caffeine", value: "High" },
    ],
  },
];

export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);

export const BRAND = {
  name: "FIRESTRAW",
  tagline: "Ignite Your Taste.",
  description:
    "FIRESTRAW is a bold beverage brand from Colombo crafting vivid, ingredient-led drinks — made fresh, served cold and built to be remembered.",
  contact: {
    phone: "+94 77 000 0000",
    phoneHref: "tel:+94770000000",
    email: "hello@firestraw.lk",
    address: "Colombo, Sri Lanka",
  },
  social: {
    instagram: "https://instagram.com/firestraw",
    facebook: "https://facebook.com/firestraw",
    tiktok: "https://tiktok.com/@firestraw",
  },
  url: "https://firestraw.lk",
};
