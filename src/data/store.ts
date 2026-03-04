export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  collection: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  fabric: string;
  fit: string;
  description: string;
  details: string[];
  modelHeight?: string;
  isNew?: boolean;
  isBestseller?: boolean;
  inStock: boolean;
  stockCount?: number;
}

export interface CartItem {
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

export interface WishlistItem {
  product: Product;
}

export const products: Product[] = [
  {
    id: "shadow-coat-01",
    name: "The Shadow Coat",
    tagline: "Move unseen through any room",
    price: 1890,
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80",
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&q=80"
    ],
    category: "Outerwear",
    collection: "Void Collection",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Obsidian", hex: "#1a1a1a" },
      { name: "Storm", hex: "#4a4a4a" },
      { name: "Fog", hex: "#8a8a8a" }
    ],
    fabric: "Italian wool blend",
    fit: "Oversized",
    description: "A statement piece crafted for those who command attention through restraint. The Shadow Coat embodies quiet authority.",
    details: [
      "100% Italian virgin wool exterior",
      "Silk-blend lining",
      "Hidden magnetic closures",
      "Internal pockets",
      "Handcrafted in Portugal"
    ],
    modelHeight: "Model is 6'1\" wearing size M",
    isNew: true,
    inStock: true,
    stockCount: 12
  },
  {
    id: "silence-hoodie-01",
    name: "Silence Hoodie",
    tagline: "Comfort without compromise",
    price: 420,
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
      "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=800&q=80"
    ],
    category: "Tops",
    collection: "Essentials",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Void", hex: "#0f0f0f" },
      { name: "Ash", hex: "#5a5a5a" },
      { name: "Bone", hex: "#e8e4de" }
    ],
    fabric: "Organic cotton fleece",
    fit: "Relaxed",
    description: "Engineered for those who value substance over spectacle. Premium weight cotton, invisible seams, perfect silence.",
    details: [
      "400gsm organic cotton",
      "Kangaroo pocket",
      "Ribbed cuffs and hem",
      "Tonal embroidery",
      "Made in Japan"
    ],
    modelHeight: "Model is 5'10\" wearing size S",
    isBestseller: true,
    inStock: true,
    stockCount: 45
  },
  {
    id: "phantom-trousers-01",
    name: "Phantom Trousers",
    tagline: "Tailored for the invisible elite",
    price: 680,
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80"
    ],
    category: "Bottoms",
    collection: "Void Collection",
    sizes: ["28", "30", "32", "34", "36", "38"],
    colors: [
      { name: "Midnight", hex: "#141414" },
      { name: "Charcoal", hex: "#3a3a3a" }
    ],
    fabric: "Technical wool blend",
    fit: "Tapered",
    description: "Where classic tailoring meets modern innovation. These trousers move with you, never against you.",
    details: [
      "Stretch wool blend",
      "Hidden elastic waistband",
      "Articulated knees",
      "Water-resistant finish",
      "Made in Italy"
    ],
    modelHeight: "Model is 6'2\" wearing size 32",
    isNew: true,
    inStock: true,
    stockCount: 8
  },
  {
    id: "whisper-tee-01",
    name: "Whisper Tee",
    tagline: "Say less. Mean more.",
    price: 180,
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80"
    ],
    category: "Tops",
    collection: "Essentials",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Pure", hex: "#fafafa" },
      { name: "Shadow", hex: "#1a1a1a" },
      { name: "Dust", hex: "#9a9a9a" }
    ],
    fabric: "Pima cotton",
    fit: "Regular",
    description: "The perfect tee doesn't shout. 180gsm Pima cotton, precision cut, understated excellence.",
    details: [
      "100% Pima cotton",
      "Reinforced collar",
      "Dropped shoulder",
      "Side-seam construction",
      "Made in Peru"
    ],
    modelHeight: "Model is 5'11\" wearing size M",
    isBestseller: true,
    inStock: true,
    stockCount: 120
  },
  {
    id: "void-blazer-01",
    name: "Void Blazer",
    tagline: "Authority, deconstructed",
    price: 1240,
    images: [
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80",
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&q=80"
    ],
    category: "Outerwear",
    collection: "Void Collection",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Noir", hex: "#0a0a0a" },
      { name: "Graphite", hex: "#2d2d2d" }
    ],
    fabric: "Wool-silk blend",
    fit: "Slim",
    description: "A blazer that speaks in whispers yet commands the room. Unstructured shoulders, impeccable drape.",
    details: [
      "Wool-silk blend fabric",
      "Unstructured shoulders",
      "Functioning cuff buttons",
      "Internal pocket system",
      "Handmade in Naples"
    ],
    modelHeight: "Model is 6'0\" wearing size M",
    inStock: true,
    stockCount: 5
  },
  {
    id: "echo-knit-01",
    name: "Echo Knit",
    tagline: "Warmth without weight",
    price: 520,
    images: [
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80"
    ],
    category: "Tops",
    collection: "Essentials",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Cream", hex: "#f5f0e8" },
      { name: "Slate", hex: "#4a4a4a" },
      { name: "Dusk", hex: "#6a5a4a" }
    ],
    fabric: "Merino wool",
    fit: "Regular",
    description: "Breathable, temperature-regulating merino that adapts to your environment. Invisible comfort.",
    details: [
      "100% extra-fine merino",
      "Seamless construction",
      "Naturally antibacterial",
      "Machine washable",
      "Made in Scotland"
    ],
    modelHeight: "Model is 5'9\" wearing size S",
    isNew: true,
    inStock: true,
    stockCount: 28
  },
  {
    id: "drift-joggers-01",
    name: "Drift Joggers",
    tagline: "Engineered leisure",
    price: 340,
    images: [
      "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800&q=80",
      "https://images.unsplash.com/photo-1584865288642-42078afe6942?w=800&q=80"
    ],
    category: "Bottoms",
    collection: "Essentials",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Onyx", hex: "#181818" },
      { name: "Concrete", hex: "#7a7a7a" }
    ],
    fabric: "Technical jersey",
    fit: "Tapered",
    description: "Where performance meets refinement. Technical fabric, elevated design, zero compromise.",
    details: [
      "Four-way stretch fabric",
      "Hidden zip pockets",
      "Elastic waistband with internal drawcord",
      "Reflective logo detail",
      "Made in Portugal"
    ],
    modelHeight: "Model is 6'0\" wearing size M",
    isBestseller: true,
    inStock: true,
    stockCount: 67
  },
  {
    id: "stealth-jacket-01",
    name: "Stealth Jacket",
    tagline: "Weather the storm in silence",
    price: 890,
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
      "https://images.unsplash.com/photo-1544923246-77307dd628b0?w=800&q=80"
    ],
    category: "Outerwear",
    collection: "Technical",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Phantom", hex: "#1f1f1f" },
      { name: "Mist", hex: "#9a9a9a" }
    ],
    fabric: "Gore-Tex Pro",
    fit: "Regular",
    description: "Full weather protection without the technical aesthetic. Stealth mode, activated.",
    details: [
      "Gore-Tex Pro 3L fabric",
      "Fully seam-sealed",
      "Adjustable hood",
      "Ventilation system",
      "Made in Switzerland"
    ],
    modelHeight: "Model is 6'1\" wearing size L",
    inStock: true,
    stockCount: 15
  }
];

export const collections = [
  {
    name: "Void Collection",
    tagline: "Where presence meets absence",
    description: "Our flagship collection. Pieces designed for those who understand that true power needs no announcement.",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=80"
  },
  {
    name: "Essentials",
    tagline: "The foundation of invisibility",
    description: "Everyday pieces elevated to extraordinary standards. Building blocks for the unannounced.",
    image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200&q=80"
  },
  {
    name: "Technical",
    tagline: "Performance in disguise",
    description: "Advanced materials, understated design. Protection without proclamation.",
    image: "https://images.unsplash.com/photo-1467043237213-65f2da53396f?w=1200&q=80"
  }
];

export const testimonials = [
  {
    quote: "Finally, a brand that understands subtlety. The quality speaks for itself.",
    author: "A.M.",
    location: "New York"
  },
  {
    quote: "I've never felt more confident while drawing less attention. Paradoxical perfection.",
    author: "S.K.",
    location: "Tokyo"
  },
  {
    quote: "The Shadow Coat changed how I enter rooms. Quietly powerful.",
    author: "L.C.",
    location: "Paris"
  }
];

export const categories = ["All", "Outerwear", "Tops", "Bottoms"];
export const fits = ["Oversized", "Relaxed", "Regular", "Slim", "Tapered"];
export const fabrics = ["Italian wool blend", "Organic cotton fleece", "Technical wool blend", "Pima cotton", "Wool-silk blend", "Merino wool", "Technical jersey", "Gore-Tex Pro"];
