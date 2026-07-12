import brushes from "@/assets/brushes.jpg.asset.json";
import powder from "@/assets/compact-powder.jpg.asset.json";
import lashesBrown from "@/assets/lashes-brown.jpg.asset.json";
import lashesBlack from "@/assets/lashes-black.jpg.asset.json";
import lipglossBox from "@/assets/lipgloss-box.jpg.asset.json";
import lipglossBottle from "@/assets/lipgloss-bottle.jpg.asset.json";
import lipglossPair from "@/assets/lipgloss-pair.jpg.asset.json";
import liquidLipstick from "@/assets/liquid-lipstick.jpg.asset.json";

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  price: number;
  compareAt?: number;
  image: string;
  gallery: string[];
  collection: string;
  variants: string[];
  rating: number;
  reviews: number;
  description: string;
  benefits: string[];
  ingredients: string;
  howToUse: string;
  bestSeller?: boolean;
  new?: boolean;
};

export const products: Product[] = [
  {
    slug: "velvet-shine-lip-gloss",
    name: "Velvet Shine Lip Gloss",
    tagline: "Ultra hydrating mirror shine",
    price: 24,
    compareAt: 32,
    image: lipglossBottle.url,
    gallery: [lipglossBottle.url, lipglossBox.url, lipglossPair.url],
    collection: "lips",
    variants: ["Nude Blush", "Rose Petal", "Warm Caramel"],
    rating: 4.9,
    reviews: 218,
    description:
      "A luxurious ultra-shiny lip gloss formulated to deliver hydration, smooth texture and radiant shine. Enhances lips with a fuller glossy appearance while remaining lightweight and comfortable throughout the day.",
    benefits: [
      "Non-sticky mirror finish",
      "Ultra hydrating formula",
      "Plumping visual effect",
      "Long wear comfort",
    ],
    ingredients:
      "Hydrogenated Polyisobutene, Polybutene, Mineral Oil, Caprylic/Capric Triglyceride, Silica Dimethyl Silylate, Tocopheryl Acetate, Flavor, Phenoxyethanol.",
    howToUse:
      "Apply directly to clean lips. Layer over your favorite lipstick for added shine, or wear alone for a natural glossy finish.",
    bestSeller: true,
  },
  {
    slug: "velvet-matte-liquid-lipstick",
    name: "Velvet Matte Liquid Lipstick",
    tagline: "Intense color, weightless matte",
    price: 26,
    image: liquidLipstick.url,
    gallery: [liquidLipstick.url],
    collection: "lips",
    variants: ["Cinnamon", "Mocha", "Toasted Rose"],
    rating: 4.8,
    reviews: 164,
    description:
      "A richly pigmented liquid lipstick designed for intense color payoff with a smooth matte finish. Long-wearing, non-drying and comfortable for everyday wear.",
    benefits: [
      "Full color payoff",
      "8H comfort wear",
      "Transfer resistant",
      "Non-drying formula",
    ],
    ingredients:
      "Isododecane, Dimethicone, Silica, Trimethylsiloxysilicate, Polyethylene, Tocopheryl Acetate.",
    howToUse:
      "Apply a thin, even layer starting from the center of the lips and working outward. Allow 60 seconds to set.",
    bestSeller: true,
  },
  {
    slug: "soft-matte-compact-powder",
    name: "Soft Matte Compact Powder",
    tagline: "Flawless airbrush finish",
    price: 28,
    image: powder.url,
    gallery: [powder.url],
    collection: "face",
    variants: ["Fair", "Light", "Medium", "Deep"],
    rating: 4.9,
    reviews: 342,
    description:
      "A lightweight compact powder designed to provide smooth coverage with a soft matte finish. Helps control excess oil while keeping skin comfortable and naturally flawless throughout the day.",
    benefits: [
      "Silky smooth texture",
      "Natural matte finish",
      "Long lasting wear",
      "Suitable for all skin types",
    ],
    ingredients:
      "Talc, Mica, Silica, Dimethicone, Titanium Dioxide, Iron Oxides, Magnesium Stearate, Tocopheryl Acetate.",
    howToUse:
      "Apply evenly using a sponge or powder brush. Blend gently across the face for a smooth matte finish. Reapply as needed.",
    bestSeller: true,
  },
  {
    slug: "signature-brush-set",
    name: "Signature Brush Set",
    tagline: "Six essentials in a leather case",
    price: 89,
    compareAt: 120,
    image: brushes.url,
    gallery: [brushes.url],
    collection: "tools",
    variants: ["Onyx / Gold"],
    rating: 5.0,
    reviews: 96,
    description:
      "A curated set of six premium brushes housed in a soft-touch cylindrical case with gold trim. Cruelty-free synthetic bristles engineered for a flawless application every time.",
    benefits: [
      "6 pro-grade brushes",
      "Cruelty-free bristles",
      "Travel-ready leather case",
      "Weighted matte handles",
    ],
    ingredients: "Synthetic taklon fibers, anodized aluminum ferrules, wood handles.",
    howToUse:
      "Use each brush for its intended purpose. Clean weekly with mild soap and reshape while damp.",
    new: true,
  },
  {
    slug: "luxe-mink-lashes-noir",
    name: "Luxe Lashes — Noir",
    tagline: "Bold, wispy, unapologetic",
    price: 18,
    image: lashesBlack.url,
    gallery: [lashesBlack.url],
    collection: "eyes",
    variants: ["Noir"],
    rating: 4.7,
    reviews: 128,
    description:
      "Dramatic multi-layered lashes handcrafted for a fluttery, weightless feel. Reusable up to 20 wears with proper care.",
    benefits: ["Reusable 20+ wears", "Cruelty-free fibers", "Lightweight band", "Bold volume"],
    ingredients: "Synthetic PBT fibers, cotton band.",
    howToUse:
      "Measure and trim to fit your eye. Apply a thin layer of lash glue along the band, wait 30 seconds, then press into place.",
    bestSeller: true,
  },
  {
    slug: "luxe-lashes-cocoa",
    name: "Luxe Lashes — Cocoa",
    tagline: "Soft warmth, everyday flutter",
    price: 18,
    image: lashesBrown.url,
    gallery: [lashesBrown.url],
    collection: "eyes",
    variants: ["Cocoa"],
    rating: 4.8,
    reviews: 92,
    description:
      "A softer, warmer take on our signature lash. Perfect for a natural daytime look with just enough drama.",
    benefits: ["Natural warm tone", "Reusable 15+ wears", "Cruelty-free", "Lightweight comfort"],
    ingredients: "Synthetic PBT fibers, cotton band.",
    howToUse:
      "Measure and trim to fit. Apply a thin layer of lash glue, wait 30 seconds, then press onto lash line.",
    new: true,
  },
];

export const collections = [
  { slug: "all", name: "Shop All" },
  { slug: "lips", name: "Lips" },
  { slug: "face", name: "Face" },
  { slug: "eyes", name: "Eyes" },
  { slug: "tools", name: "Tools" },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getByCollection = (slug: string) =>
  slug === "all" ? products : products.filter((p) => p.collection === slug);
