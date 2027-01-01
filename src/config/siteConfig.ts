export interface SiteConfig {
  brandName: string;
  tagline: string;
  altTagline: string;
  location: string;
  category: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  instagramUrl: string;
  instagramHandle: string;
  email: string;
  serviceHours: string;
  images: {
    hero: string;
    artisan: string;
    packaging: string;
  };
}

export const siteConfig: SiteConfig = {
  brandName: "LentikKita",
  tagline: "Bulu Mata Brand Kamu, Dibuat oleh Tangan Lokal.",
  altTagline: "Dari Tangan Lokal, Tumbuh Menjadi Brand Besar.",
  location: "Purbalingga, Jawa Tengah",
  category: "Private Label Eyelash Manufacturing & Local Artisan Partnership",
  // Ganti dengan nomor WhatsApp bisnis resmi (format internasional tanpa +, spasi, atau tanda baca)
  whatsappNumber: "6281200000000",
  whatsappDisplay: "Konfigurasikan di siteConfig.ts",
  instagramUrl: "",
  instagramHandle: "@lentikkita",
  email: "",
  serviceHours: "Konsultasi sesuai jadwal konfirmasi tim LentikKita",
  images: {
    hero: "/src/assets/images/hero_eyelashes_1798780171642.jpg",
    artisan: "/src/assets/images/artisan_hands_1798780172608.jpg",
    packaging: "/src/assets/images/private_label_packaging_1798780172482.jpg",
  },
};

export const isWhatsappConfigured = () =>
  /^\d{10,15}$/.test(siteConfig.whatsappNumber) &&
  !siteConfig.whatsappNumber.includes("X");
