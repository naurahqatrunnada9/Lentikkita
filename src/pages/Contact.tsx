import { useSearchParams } from "react-router-dom";
import { Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import {
  buildGeneralConsultationMessage,
  buildWhatsAppUrl,
} from "../utils/whatsapp";
import { InquiryForm } from "../components/InquiryForm";

export function Contact() {
  const [searchParams] = useSearchParams();
  const modelFromQuery = searchParams.get("model") ?? undefined;
  const waUrl = buildWhatsAppUrl(buildGeneralConsultationMessage());

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 md:py-16">
      <header className="max-w-2xl mb-12">
        <p className="text-xs font-semibold tracking-wide text-[#A96F83] mb-3">
          Kontak & Permintaan Penawaran
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-[#29252A] leading-tight">
          Konsultasikan Kebutuhan Produksi Anda
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-[#665D63]">
          Sampaikan rencana model, jumlah pesanan, serta kebutuhan kemasan
          private label Anda. Tim LentikKita beroperasi di {siteConfig.location}.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Direct Contact Info */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          <div className="bg-white border border-[#E5DCD5] rounded-2xl p-6 sm:p-7 space-y-6">
            <div>
              <p className="font-display text-2xl font-medium text-[#382333]">
                {siteConfig.brandName}
              </p>
              <p className="text-xs text-[#665D63] mt-1">
                {siteConfig.category}
              </p>
            </div>

            <dl className="space-y-4 text-sm border-t border-[#F0E8E1] pt-5">
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-4 h-4 text-[#A96F83] mt-0.5 shrink-0"
                  strokeWidth={1.75}
                />
                <div>
                  <dt className="text-xs text-[#665D63]">Wilayah operasional</dt>
                  <dd className="font-medium text-[#29252A]">
                    {siteConfig.location}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle
                  className="w-4 h-4 text-[#A96F83] mt-0.5 shrink-0"
                  strokeWidth={1.75}
                />
                <div>
                  <dt className="text-xs text-[#665D63]">WhatsApp bisnis</dt>
                  <dd className="font-medium text-[#29252A]">
                    Melalui tombol Chat WhatsApp
                  </dd>
                </div>
              </div>

              {siteConfig.email && (
                <div className="flex items-start gap-3">
                  <Mail
                    className="w-4 h-4 text-[#A96F83] mt-0.5 shrink-0"
                    strokeWidth={1.75}
                  />
                  <div>
                    <dt className="text-xs text-[#665D63]">Email bisnis</dt>
                    <dd className="font-medium text-[#29252A]">
                      {siteConfig.email}
                    </dd>
                  </div>
                </div>
              )}

              {siteConfig.instagramUrl && (
                <div className="flex items-start gap-3">
                  <Instagram
                    className="w-4 h-4 text-[#A96F83] mt-0.5 shrink-0"
                    strokeWidth={1.75}
                  />
                  <div>
                    <dt className="text-xs text-[#665D63]">Instagram</dt>
                    <dd className="font-medium text-[#29252A]">
                      {siteConfig.instagramHandle}
                    </dd>
                  </div>
                </div>
              )}
            </dl>

            <div className="flex flex-col gap-2.5 pt-2">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold bg-[#382333] text-[#FAF7F2] rounded-lg hover:bg-[#291825] transition-colors"
              >
                <MessageCircle
                  className="w-4 h-4 text-[#C7A77A]"
                  strokeWidth={2}
                />
                <span>Chat WhatsApp</span>
              </a>

              {siteConfig.instagramUrl ? (
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold border border-[#E5DCD5] text-[#382333] rounded-lg hover:bg-[#F3E5E8] transition-colors"
                >
                  <Instagram className="w-4 h-4" strokeWidth={1.75} />
                  <span>Kunjungi Instagram</span>
                </a>
              ) : (
                <span className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs text-[#665D63] border border-dashed border-[#E5DCD5] rounded-lg">
                  <Instagram className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>Instagram: menyusul setelah tautan resmi aktif</span>
                </span>
              )}

              {siteConfig.email ? (
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold border border-[#E5DCD5] text-[#382333] rounded-lg hover:bg-[#F3E5E8] transition-colors"
                >
                  <Mail className="w-4 h-4" strokeWidth={1.75} />
                  <span>Kirim Email</span>
                </a>
              ) : (
                <span className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs text-[#665D63] border border-dashed border-[#E5DCD5] rounded-lg">
                  <Mail className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>Email: menyusul setelah alamat resmi aktif</span>
                </span>
              )}
            </div>

            <p className="text-xs leading-relaxed text-[#665D63] pt-2 border-t border-[#F0E8E1]">
              {siteConfig.serviceHours}. Alamat lengkap dipublikasikan hanya
              setelah disetujui untuk keperluan bisnis.
            </p>
          </div>
        </aside>

        {/* Right: Validated Order Inquiry Form */}
        <div id="formulir-penawaran" className="lg:col-span-8 scroll-mt-24">
          <InquiryForm key={modelFromQuery ?? "default"} defaultModel={modelFromQuery} />
        </div>
      </div>
    </div>
  );
}
