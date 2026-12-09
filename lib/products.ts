export type Category = "Outerwear" | "Layers" | "Bottoms" | "Accessories";
export type CollectionSlug = "shift-01" | "whiteout";

export type Product = {
  slug: string;
  name: string;
  descriptor: string;
  category: Category;
  collection: CollectionSlug;
  color: string;
  price: number;
  image: string;
  gallery: string[];
  alt: string;
  description: string;
  material: string;
  fit: string;
  details: string[];
  care: string[];
  sizes: string[];
  pairsWith: string[];
  label?: string;
};

const S = ["XS", "S", "M", "L", "XL"];
const outerCare = ["Wash cold on a gentle cycle", "Tumble dry low with dryer balls to restore loft", "Do not dry clean"];

export const products: Product[] = [
  {
    slug: "aether-puffer", name: "Aether Puffer", descriptor: "The capsule signature", category: "Outerwear", collection: "shift-01", color: "Ice silver", price: 690,
    image: "/images/silver-puffer.webp", gallery: ["/images/silver-puffer.webp", "/images/look-rooftop.webp", "/images/detail-frost.webp", "/images/hero.webp"],
    alt: "Metallic ice-silver oversized puffer jacket with a sculpted hood",
    description: "A high-volume silhouette for cold city nights and the spaces beyond. Its metallic shell makes protection visible without making it loud.",
    material: "Metallic coated ripstop shell, recycled synthetic insulation", fit: "Oversized, hip length. Take your usual size; size down for a closer volume.",
    details: ["Oversized insulated profile", "Protective sculpted hood", "Reflective ice-silver finish", "Two-way front closure"], care: outerCare, sizes: S,
    pairsWith: ["vector-cargo", "pressure-knit", "signal-gloves"], label: "Signature",
  },
  {
    slug: "nightshift-puffer", name: "Nightshift Puffer", descriptor: "For the after-hours", category: "Outerwear", collection: "shift-01", color: "Midnight navy", price: 640,
    image: "/images/navy-puffer.webp", gallery: ["/images/navy-puffer.webp", "/images/look-subway.webp"],
    alt: "Midnight navy puffer jacket with angular quilting and reflective piping",
    description: "Deep navy volume cut with angular lines and utility in mind. A quieter outer layer that comes alive under city light.",
    material: "Matte nylon shell, synthetic insulation, reflective piping", fit: "Relaxed, hip length. True to size.",
    details: ["Angular insulated construction", "Utility pocket system", "Reflective seam accents", "Adjustable hood and cuffs"], care: outerCare, sizes: S,
    pairsWith: ["vector-cargo", "orbit-sling"],
  },
  {
    slug: "glacier-shell", name: "Glacier Shell", descriptor: "A lighter kind of armor", category: "Outerwear", collection: "shift-01", color: "Frost white", price: 520,
    image: "/images/white-shell.webp", gallery: ["/images/white-shell.webp", "/images/look-icecave.webp"],
    alt: "Long frost-white shell jacket with translucent ice-blue panels",
    description: "An elongated shell with translucent ice-blue panels. Made as a study in light, volume, and a more fluid kind of protection.",
    material: "Coated shell with translucent TPU panels", fit: "Long and fluid with an adjustable waist. True to size.",
    details: ["Long-form shell silhouette", "Translucent blue paneling", "Adjustable waist and hood", "Layer-friendly fit"], care: ["Wipe clean", "Hand wash cold", "Line dry"], sizes: S,
    pairsWith: ["thermal-base", "drift-boot", "frost-hood"],
  },
  {
    slug: "vector-cargo", name: "Vector Cargo", descriptor: "Built to move", category: "Bottoms", collection: "shift-01", color: "Steel grey", price: 280,
    image: "/images/cargo-trouser.webp", gallery: ["/images/cargo-trouser.webp", "/images/look-subway.webp", "/images/look-rooftop.webp"],
    alt: "Steel-grey wide technical cargo trousers with reflective contour seams",
    description: "Wide technical cargos with a modular pocket language and reflective contours. The line between everyday uniform and expedition kit.",
    material: "Water-repellent nylon twill, webbing", fit: "Wide relaxed leg, mid rise, toggle hems. True to size.",
    details: ["Wide relaxed leg", "Modular cargo pockets", "Webbing waist detail", "Reflective contour piping"], care: ["Wash 30°", "Line dry", "Re-proof yearly"], sizes: S,
    pairsWith: ["aether-puffer", "nightshift-puffer", "drift-boot"],
  },
  {
    slug: "strata-vest", name: "Strata Vest", descriptor: "Space for another layer", category: "Layers", collection: "shift-01", color: "Ice blue", price: 390,
    image: "/images/ice-vest.webp", gallery: ["/images/ice-vest.webp"],
    alt: "Ice-blue sculpted insulated vest with a stand collar",
    description: "Sculpted insulation without sleeves. The Strata Vest adds dimension to the silhouette while leaving movement open.",
    material: "Ripstop shell, synthetic insulation", fit: "Boxy, hip length. True to size.",
    details: ["High-volume sleeveless profile", "Sculpted stand collar", "Angular quilt lines", "Technical ripstop appearance"], care: outerCare, sizes: S,
    pairsWith: ["pressure-knit", "vector-cargo"], label: "New",
  },
  {
    slug: "pressure-knit", name: "Pressure Knit", descriptor: "The undercurrent", category: "Layers", collection: "shift-01", color: "Graphite", price: 230,
    image: "/images/thermal-knit.webp", gallery: ["/images/thermal-knit.webp"],
    alt: "Dense charcoal knit with engineered ribs and a boxy shape",
    description: "A dense charcoal knit with engineered ribs and a compact, boxy shape. A quieter counterpoint to the outerwear.",
    material: "Wool-blend heavyweight knit", fit: "Boxy, cropped. True to size.",
    details: ["Heavyweight textured knit", "Engineered shoulder rib", "Boxy cropped fit", "Steel-blue seam line"], care: ["Hand wash cold", "Dry flat"], sizes: S,
    pairsWith: ["strata-vest", "aether-puffer"],
  },
  {
    slug: "orbit-sling", name: "Orbit Sling", descriptor: "Carry only what moves", category: "Accessories", collection: "shift-01", color: "Chrome / graphite", price: 180,
    image: "/images/crossbody.webp", gallery: ["/images/crossbody.webp", "/images/city-campaign.webp"],
    alt: "Compact crossbody sling with silver panels and graphite webbing",
    description: "A compact crossbody with sculpted silver panels and dark technical webbing. Close to the body, ready to go.",
    material: "Coated nylon, molded panels, webbing", fit: "26 × 16 × 8 cm. Adjustable strap.",
    details: ["Adjustable crossbody strap", "Compact curved profile", "Secure front closure", "Mixed silver and graphite finish"], care: ["Wipe clean"], sizes: ["One size"],
    pairsWith: ["nightshift-puffer"], label: "New",
  },
  {
    slug: "signal-gloves", name: "Signal Gloves", descriptor: "A final line of defense", category: "Accessories", collection: "shift-01", color: "Midnight navy", price: 120,
    image: "/images/storm-gloves.webp", gallery: ["/images/storm-gloves.webp"],
    alt: "Insulated navy gloves with reflective piping",
    description: "Insulated gloves with an expressive contour of reflected light. An essential finishing point for the Shift / 01 system.",
    material: "Softshell, synthetic insulation, reflective piping", fit: "Articulated fit. Choose your usual glove size.",
    details: ["Articulated finger shape", "Insulated technical profile", "Reflective piping", "Adjustable wrist straps"], care: ["Hand wash cold", "Air dry"], sizes: ["S", "M", "L"],
    pairsWith: ["aether-puffer"],
  },
  {
    slug: "whiteout-parka", name: "Whiteout Parka", descriptor: "Disappear into the storm", category: "Outerwear", collection: "whiteout", color: "Whiteout", price: 820,
    image: "/images/whiteout-parka.webp", gallery: ["/images/whiteout-parka.webp", "/images/alpine.webp"],
    alt: "Long white technical down parka with a large sculpted hood and silver seam lines",
    description: "The longest, warmest Rebelle piece yet. Matte white volume that blends into snow, with silver seam lines so you never fully disappear.",
    material: "Matte ripstop shell, high-loft insulation, reflective seam tape", fit: "Oversized, knee length. Size down for a closer fit.",
    details: ["Knee-length insulated body", "Oversized sculpted hood", "Reflective silver seam lines", "Two-way zip with storm flap"], care: outerCare, sizes: S,
    pairsWith: ["thermal-base", "drift-boot", "frost-hood"], label: "Shift / 02",
  },
  {
    slug: "thermal-base", name: "Thermal Base", descriptor: "The first layer", category: "Layers", collection: "whiteout", color: "Ice blue", price: 160,
    image: "/images/base-layer.webp", gallery: ["/images/base-layer.webp"],
    alt: "Fitted ice-blue thermal half-zip base layer with grid fleece texture",
    description: "A close grid-fleece half-zip that traps warmth and lets heat escape when you move. The layer every other piece is built on.",
    material: "Grid fleece, recycled polyester blend", fit: "Close, next-to-skin. True to size.",
    details: ["Grid fleece interior", "High collar half zip", "Thumb loops", "Reflective zip pull"], care: ["Machine wash 30°", "Do not tumble dry"], sizes: S,
    pairsWith: ["whiteout-parka", "glacier-shell"], label: "Shift / 02",
  },
  {
    slug: "drift-boot", name: "Drift Boot", descriptor: "Grip for the deep stuff", category: "Accessories", collection: "whiteout", color: "Frost / graphite", price: 340,
    image: "/images/drift-boot.webp", gallery: ["/images/drift-boot.webp", "/images/look-icecave.webp"],
    alt: "Chunky insulated frost-white and graphite winter boots with a lugged sole",
    description: "An insulated quilted boot on a sculpted lug sole, with quick toggle lacing you can work in gloves and a silver heel panel that catches headlights.",
    material: "Quilted nylon upper, rubber shell, lugged sole", fit: "Roomy for thick socks. Take your usual size.",
    details: ["Quick-lace toggles", "Lugged rubber sole", "Insulated quilted shaft", "Reflective heel panel"], care: ["Brush off snow and salt", "Air dry away from heat"], sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    pairsWith: ["whiteout-parka", "vector-cargo"], label: "Shift / 02",
  },
  {
    slug: "frost-hood", name: "Frost Hood", descriptor: "Close to the face", category: "Accessories", collection: "whiteout", color: "Graphite / ice", price: 95,
    image: "/images/frost-hood.webp", gallery: ["/images/frost-hood.webp"],
    alt: "Graphite technical knit balaclava with silver reflective trim",
    description: "A ribbed technical knit balaclava with a reflective trim around the face. Pull it up in the wind, push it down as a neck warmer.",
    material: "Merino-blend technical rib knit", fit: "Stretch fit. One size.",
    details: ["Reflective face opening", "Long neck panel", "Ribbed stretch knit"], care: ["Hand wash cold", "Dry flat"], sizes: ["One size"],
    pairsWith: ["whiteout-parka", "glacier-shell"], label: "Shift / 02",
  },
];

export const categories = ["All", "Outerwear", "Layers", "Bottoms", "Accessories"] as const;
export type FilterCategory = (typeof categories)[number];

export const productBySlug = (slug: string) => products.find((product) => product.slug === slug);

export const currency = (amount: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);
