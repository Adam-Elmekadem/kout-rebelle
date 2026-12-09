import type { CollectionSlug } from "./products";

export type Collection = {
  slug: CollectionSlug;
  number: string;
  name: string;
  season: string;
  tagline: string;
  intro: string;
  story: string[];
  hero: string;
  cover: string;
  palette: { name: string; hex: string }[];
  products: string[];
};

export const collections: Collection[] = [
  {
    slug: "shift-01",
    number: "01",
    name: "Shift / 01",
    season: "City to altitude",
    tagline: "Oversized protection. A glint of silver.",
    intro:
      "The first capsule joins oversized protection with precise lines and a glint of silver, made for people who move between city nights, travel and open landscape.",
    story: [
      "Shift / 01 began with one question: what if the outer layer felt as expressive as the person inside it? The answer is volume: puffers that take up space, cargos with room to move, a vest that adds a new outline.",
      "Silver and reflective lines connect the capsule to the city after dark. Navy and graphite keep it grounded. Every piece is part of a system: layer, carry, finish.",
    ],
    hero: "/images/hero.webp",
    cover: "/images/silver-puffer.webp",
    palette: [
      { name: "Deep night", hex: "#0E1E2C" },
      { name: "Glacier slate", hex: "#526E82" },
      { name: "Ice silver", hex: "#B5C9D3" },
      { name: "Whiteout", hex: "#EDF4F5" },
    ],
    products: ["aether-puffer", "nightshift-puffer", "glacier-shell", "vector-cargo", "strata-vest", "pressure-knit", "orbit-sling", "signal-gloves"],
  },
  {
    slug: "whiteout",
    number: "02",
    name: "Whiteout",
    season: "Shift / 02",
    tagline: "Built for the moment the horizon disappears.",
    intro:
      "Shift / 02 goes higher. When snow and sky become the same colour, Whiteout keeps you warm, keeps you visible and keeps you moving.",
    story: [
      "Whiteout is the colder, quieter sequel. Matte white volume, close base layers and a boot made for deep snow. Silver seam lines remain, so even in a storm the silhouette never fully disappears.",
      "Design it as a system: Thermal Base close to the skin, Whiteout Parka on top, Frost Hood against the wind, Drift Boot underfoot. Glacier Shell and Vector Cargo carry over from Shift / 01.",
    ],
    hero: "/images/look-icecave.webp",
    cover: "/images/whiteout-parka.webp",
    palette: [
      { name: "Whiteout", hex: "#EDF4F5" },
      { name: "Frost", hex: "#D9E7EC" },
      { name: "Ice blue", hex: "#9FB8C8" },
      { name: "Graphite", hex: "#2A3440" },
    ],
    products: ["whiteout-parka", "thermal-base", "drift-boot", "frost-hood", "glacier-shell", "vector-cargo"],
  },
];

export const collectionBySlug = (slug: string) => collections.find((c) => c.slug === slug);

export type Look = { number: string; title: string; place: string; time: string; image: string; products: string[] };

export const looks: Look[] = [
  { number: "01", title: "Visor", place: "Studio, cold room", time: "-4°C", image: "/images/hero.webp", products: ["aether-puffer"] },
  { number: "02", title: "Rooftop", place: "City, blue hour", time: "-7°C", image: "/images/look-rooftop.webp", products: ["aether-puffer", "vector-cargo"] },
  { number: "03", title: "Last train", place: "Underground platform", time: "-2°C", image: "/images/look-subway.webp", products: ["nightshift-puffer", "vector-cargo"] },
  { number: "04", title: "Night crew", place: "Riverside, 01:00", time: "-5°C", image: "/images/city-campaign.webp", products: ["glacier-shell", "nightshift-puffer", "orbit-sling"] },
  { number: "05", title: "Ice cave", place: "Glacier, 2,900 m", time: "-15°C", image: "/images/look-icecave.webp", products: ["glacier-shell", "drift-boot"] },
];

export type Article = {
  slug: string;
  title: string;
  kicker: string;
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
  body: { heading?: string; text: string }[];
  pullQuote?: string;
};

export const articles: Article[] = [
  {
    slug: "the-r-and-the-slash",
    title: "The R and the slash",
    kicker: "Identity",
    date: "2026-10-05",
    readTime: "3 min",
    image: "/images/detail-frost.webp",
    excerpt: "Why the Rebelle mark is a block R interrupted by one diagonal: a change of direction.",
    pullQuote: "A slash is the moment you decide to go another way.",
    body: [
      { text: "The Rebelle mark is a heavy block R with a diagonal cut straight through it. The slash is the whole idea: motion, a change of direction, a refusal to stay on the line you were given." },
      { heading: "Small on purpose", text: "It appears as a tiny patch on a sleeve, a pull on a zip, a signature at the end of a campaign. Never as decoration across a chest." },
      { heading: "What we left behind", text: "The early Rebelle seed had a scarlet racing accent. For the cold capsules it is retired. Motion lives in the slash, the sharp crop and the silver instead." },
    ],
  },
  {
    slug: "designing-for-minus-fifteen",
    title: "Designing for minus fifteen",
    kicker: "Design",
    date: "2026-11-01",
    readTime: "5 min",
    image: "/images/whiteout-parka.webp",
    excerpt: "How Whiteout turned a feeling of cold into a layering system: base, parka, hood, boot.",
    pullQuote: "Volume is not a look. Volume is air, and air is warmth.",
    body: [
      { text: "Whiteout started with a temperature, not a mood board. If the capsule had to work at minus fifteen in the wind, what would each layer need to do?" },
      { heading: "Base", text: "Thermal Base sits close and moves moisture away. Its grid fleece keeps warmth in the pockets of the grid while letting heat out when you climb." },
      { heading: "Volume", text: "The Whiteout Parka is knee length because legs get cold too. Its hood is oversized so it fits over the Frost Hood and still turns with your head." },
      { heading: "Ground", text: "Drift Boot has toggle laces you can work in gloves. Small decisions like that are the difference between a concept and a system." },
      { text: "Rebelle is a concept: these performance ideas are design intentions, not tested claims." },
    ],
  },
  {
    slug: "night-crew",
    title: "Night crew",
    kicker: "Campaign",
    date: "2026-11-22",
    readTime: "3 min",
    image: "/images/city-campaign.webp",
    excerpt: "Shooting Shift / 01 after midnight: rooftops, platforms and a river that never froze.",
    pullQuote: "City light is the best reflective test there is.",
    body: [
      { text: "Shift / 01 is a city capsule first, so we shot it where the city is loudest after dark: a rooftop at blue hour, the last train, the riverside at one in the morning." },
      { heading: "Light", text: "No flash. Every highlight is from the street: sodium lamps, train windows, phone screens. The silver pieces did the rest." },
      { text: "The images are AI-generated concept visuals created for Kout Project." },
    ],
  },
];

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug);

export const koutWorlds = [
  { name: "Mercereze", note: "Tailoring in motion", number: "01", href: "https://kout-mercereze.netlify.app/" },
  { name: "Couture-Cola", note: "Painted streetwear", number: "02", href: "https://kout-couture-cola.netlify.app/" },
  { name: "Rebelle", note: "Cold technical streetwear", number: "03", current: true },
  { name: "Jaguère", note: "Nocturnal tailoring", number: "04" },
  { name: "Jaoudé", note: "Contemporary resortwear", number: "05" },
] as { name: string; note: string; number: string; href?: string; current?: boolean }[];

export const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/collections/shift-01", label: "Shift / 01" },
  { href: "/collections/whiteout", label: "Whiteout" },
  { href: "/lookbook", label: "Lookbook" },
  { href: "/campaign", label: "Campaign" },
  { href: "/house", label: "Our world" },
  { href: "/journal", label: "Journal" },
];
