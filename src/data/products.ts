export type ProductCategory =
  | "Natural"
  | "Volume"
  | "Wispy"
  | "Dramatic";

export type ProductOccasion = "Daily Wear" | "Special Occasion";

export type ConceptVariant = "wispy" | "doll" | "cat";

export interface LashProduct {
  id: string;
  name: string;
  category: ProductCategory;
  occasion: ProductOccasion;
  shortCharacter: string;
  description: string;
  image?: string;
  conceptVariant?: ConceptVariant;
  isConceptExample: boolean;
  material: string;
  variations: string;
  packaging: string;
  customization: string;
  moq: string | null;
  price: string | null;
  leadTime: string | null;
  available: boolean;
}

const DEFAULT_CONSULT = "Konsultasikan dengan tim LentikKita";

export const products: LashProduct[] = [
  {
    id: "LK-001",
    name: "Natural Daily",
    category: "Natural",
    occasion: "Daily Wear",
    shortCharacter: "Tipis dan ringan untuk tampilan sehari-hari",
    description:
      "Contoh model dengan susunan serat halus dan jarak teratur untuk hasil riasan mata yang rapi, lembut, dan nyaman dipakai sepanjang hari.",
    image: "/src/assets/images/product_natural_daily_1798780173030.jpg",
    isConceptExample: true,
    material: DEFAULT_CONSULT,
    variations: DEFAULT_CONSULT,
    packaging: "Opsi kemasan private label sesuai kesepakatan",
    customization: "Nama merek, logo kemasan, label, dan insert card",
    moq: null,
    price: null,
    leadTime: null,
    available: true,
  },
  {
    id: "LK-002",
    name: "Soft Volume",
    category: "Volume",
    occasion: "Daily Wear",
    shortCharacter: "Bervolume lembut dengan efek silang halus",
    description:
      "Contoh model dengan kepadatan sedang dan pola silang berlapis untuk memberikan dimensi mata lebih tegas tanpa terasa berlebihan.",
    image: "/src/assets/images/product_soft_volume_1798780172993.jpg",
    isConceptExample: true,
    material: DEFAULT_CONSULT,
    variations: DEFAULT_CONSULT,
    packaging: "Opsi kemasan private label sesuai kesepakatan",
    customization: "Nama merek, logo kemasan, label, dan insert card",
    moq: null,
    price: null,
    leadTime: null,
    available: true,
  },
  {
    id: "LK-003",
    name: "Wispy Look",
    category: "Wispy",
    occasion: "Daily Wear",
    shortCharacter: "Panjang bertahap dengan ujung berjarak",
    description:
      "Contoh konsep model dengan kombinasi serat panjang dan pendek yang memberi efek ringan serta bertekstur alami untuk riasan modern.",
    conceptVariant: "wispy",
    isConceptExample: true,
    material: DEFAULT_CONSULT,
    variations: DEFAULT_CONSULT,
    packaging: "Opsi kemasan private label sesuai kesepakatan",
    customization: "Nama merek, logo kemasan, label, dan insert card",
    moq: null,
    price: null,
    leadTime: null,
    available: true,
  },
  {
    id: "LK-004",
    name: "Doll Eye",
    category: "Natural",
    occasion: "Special Occasion",
    shortCharacter: "Lebih panjang di bagian tengah untuk efek terbuka",
    description:
      "Contoh konsep model dengan fokus panjang pada titik tengah lengkungan sehingga memberikan kesan mata tampak lebih bulat dan segar.",
    conceptVariant: "doll",
    isConceptExample: true,
    material: DEFAULT_CONSULT,
    variations: DEFAULT_CONSULT,
    packaging: "Opsi kemasan private label sesuai kesepakatan",
    customization: "Nama merek, logo kemasan, label, dan insert card",
    moq: null,
    price: null,
    leadTime: null,
    available: true,
  },
  {
    id: "LK-005",
    name: "Cat Eye",
    category: "Wispy",
    occasion: "Special Occasion",
    shortCharacter: "Memanjang bertahap menuju sudut luar mata",
    description:
      "Contoh konsep model dengan aksen memanjang di sisi luar untuk menciptakan siluet mata tegas dan memikat bagi riasan acara maupun studio.",
    conceptVariant: "cat",
    isConceptExample: true,
    material: DEFAULT_CONSULT,
    variations: DEFAULT_CONSULT,
    packaging: "Opsi kemasan private label sesuai kesepakatan",
    customization: "Nama merek, logo kemasan, label, dan insert card",
    moq: null,
    price: null,
    leadTime: null,
    available: true,
  },
  {
    id: "LK-006",
    name: "Full Glam",
    category: "Dramatic",
    occasion: "Special Occasion",
    shortCharacter: "Kepadatan penuh untuk riasan panggung & pengantin",
    description:
      "Contoh model dengan kepadatan serat penuh dan lengkungan tegas yang dirancang untuk kebutuhan riasan pesta, pemotretan, dan MUA profesional.",
    image: "/src/assets/images/product_full_glam_1798780173586.jpg",
    isConceptExample: true,
    material: DEFAULT_CONSULT,
    variations: DEFAULT_CONSULT,
    packaging: "Opsi kemasan private label sesuai kesepakatan",
    customization: "Nama merek, logo kemasan, label, dan insert card",
    moq: null,
    price: null,
    leadTime: null,
    available: true,
  },
];

export const CATALOG_FILTERS = [
  "Semua",
  "Natural",
  "Volume",
  "Wispy",
  "Dramatic",
  "Daily Wear",
  "Special Occasion",
] as const;

export type CatalogFilterOption = (typeof CATALOG_FILTERS)[number];
