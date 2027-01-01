import { siteConfig } from "../config/siteConfig";

export interface InquiryMessagePayload {
  fullName: string;
  brandName: string;
  whatsapp: string;
  businessType: string;
  selectedModel: string;
  estimatedQuantity: string;
  privateLabelNeed: string;
  packagingDesignNeed: string;
  notes: string;
}

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = siteConfig.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralConsultationMessage(): string {
  return [
    "Halo tim LentikKita,",
    "Saya ingin berkonsultasi mengenai layanan produksi bulu mata private label.",
    "Mohon informasi lebih lanjut terkait pilihan model, kemasan, dan alur pemesanan.",
    "Terima kasih.",
  ].join("\n");
}

export function buildProductInquiryMessage(
  productName: string,
  productCode: string
): string {
  return [
    "Halo tim LentikKita,",
    `Saya tertarik menanyakan model bulu mata *${productName}* (${productCode}).`,
    "Mohon informasi terkait ketersediaan spesifikasi, opsi private label, MOQ, dan estimasi jadwal produksi.",
    "Terima kasih.",
  ].join("\n");
}

export function buildServiceTierMessage(tierTitle: string): string {
  return [
    "Halo tim LentikKita,",
    `Saya ingin berkonsultasi mengenai layanan *${tierTitle}* untuk kebutuhan produksi bulu mata private label.`,
    "Mohon info lebih lanjut mengenai alur dan spesifikasi yang dapat didiskusikan.",
    "Terima kasih.",
  ].join("\n");
}

export function buildArtisanPartnershipMessage(): string {
  return [
    "Halo koordinator LentikKita,",
    "Saya ingin menanyakan informasi mengenai kemitraan pengrajin bulu mata rumahan di Purbalingga.",
    "Mohon informasi terkait alur pengerjaan, standar kualitas, dan ketentuan kemitraan.",
    "Terima kasih.",
  ].join("\n");
}

export function buildOrderInquiryMessage(data: InquiryMessagePayload): string {
  const lines = [
    "Halo tim LentikKita, saya ingin mengirim permintaan penawaran produksi bulu mata:",
    "",
    `Nama lengkap: ${data.fullName}`,
    `Nama brand/usaha: ${data.brandName}`,
    `Nomor WhatsApp: ${data.whatsapp}`,
    `Jenis usaha: ${data.businessType}`,
    `Model yang diminati: ${data.selectedModel}`,
    `Perkiraan jumlah pesanan: ${data.estimatedQuantity}`,
    `Kebutuhan private label: ${data.privateLabelNeed}`,
    `Kebutuhan desain kemasan: ${data.packagingDesignNeed}`,
  ];

  if (data.notes.trim()) {
    lines.push(`Catatan tambahan: ${data.notes.trim()}`);
  }

  lines.push(
    "",
    "Mohon dibantu untuk konsultasi spesifikasi, opsi kemasan, serta estimasi jadwal. Terima kasih."
  );

  return lines.join("\n");
}
