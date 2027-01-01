import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import {
  customizableOptions,
  privateLabelSteps,
  serviceTiers,
} from "../data/content";
import { buildServiceTierMessage, buildWhatsAppUrl } from "../utils/whatsapp";
import { MediaFrame } from "../components/MediaFrame";
import { Reveal } from "../components/Reveal";

export function PrivateLabel() {
  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 md:py-16">
      {/* Intro Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch pb-16 border-b border-[#E5DCD5]">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs font-semibold tracking-wide text-[#A96F83] mb-3">
            Layanan Private Label
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-[#29252A] leading-tight">
            Produksi Bulu Mata dengan Identitas Brand Anda.
          </h1>
          <p className="mt-5 text-[15px] leading-relaxed text-[#665D63] max-w-[58ch]">
            LentikKita membantu pelaku usaha kecantikan memiliki produk bulu mata
            berlabel sendiri tanpa harus membangun pabrik. Seluruh proses mulai
            dari pemilihan model hingga pengemasan didiskusikan secara terbuka.
          </p>
          <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm text-[#29252A]">
            {customizableOptions.map((item) => (
              <li
                key={item}
                className="pb-2.5 border-b border-[#E5DCD5] text-[#29252A]"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-[#665D63]">
            Seluruh opsi kustomisasi menyesuaikan kemampuan produksi, ketersediaan
            bahan, biaya, dan kesepakatan akhir.
          </p>
        </div>

        <div className="lg:col-span-6">
          <MediaFrame
            src={siteConfig.images.packaging}
            alt="Kemasan kotak magnetik polos untuk layanan private label bulu mata LentikKita"
            loading="eager"
            className="w-full aspect-[4/3] lg:h-full rounded-2xl min-h-[300px]"
            fallbackTitle="Private Label Packaging"
            fallbackSubtitle="LentikKita Purbalingga"
          />
        </div>
      </section>

      {/* 7-Step Private Label Workflow */}
      <section className="py-16 md:py-20 border-b border-[#E5DCD5]">
        <Reveal>
          <p className="text-xs font-semibold tracking-wide text-[#A96F83] mb-3">
            Tahapan Layanan
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-medium text-[#29252A] mb-12">
            Tujuh Langkah Pembuatan Private Label
          </h2>
        </Reveal>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {privateLabelSteps.map((step) => (
            <li key={step.number} className="pt-5 border-t border-[#E5DCD5]">
              <span className="font-mono text-xs text-[#A96F83] tabular-nums">
                {step.number}.
              </span>
              <h3 className="font-display text-xl font-medium text-[#29252A] mt-2">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#665D63]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Service Categories (No unconfirmed prices or MOQ) */}
      <section className="py-16 md:py-20">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-wide text-[#A96F83] mb-3">
              Kategori Layanan
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-medium text-[#29252A]">
              Pilih Pendekatan yang Sesuai Tahap Brand
            </h2>
            <p className="mt-3 text-sm md:text-[15px] text-[#665D63]">
              Rincian harga, minimum order (MOQ), dan fasilitas tambahan
              disampaikan setelah konsultasi kebutuhan produksi Anda.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {serviceTiers.map((tier) => {
            const waUrl = buildWhatsAppUrl(buildServiceTierMessage(tier.title));
            return (
              <Reveal key={tier.id} className="h-full">
                <article className="h-full flex flex-col bg-white border border-[#E5DCD5] rounded-2xl p-7">
                  <p className="text-xs text-[#A96F83] font-medium mb-2">
                    {tier.audience}
                  </p>
                  <h3 className="font-display text-2xl font-medium text-[#29252A]">
                    {tier.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#665D63]">
                    {tier.description}
                  </p>

                  <ul className="mt-6 pt-5 border-t border-[#F0E8E1] space-y-2.5 text-sm text-[#29252A] flex-1">
                    {tier.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="text-[#C7A77A] mt-0.5 select-none"
                        >
                          —
                        </span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 pt-4">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold bg-[#382333] text-[#FAF7F2] rounded-lg hover:bg-[#291825] transition-colors"
                    >
                      <MessageCircle
                        className="w-3.5 h-3.5 text-[#C7A77A]"
                        strokeWidth={2}
                      />
                      <span>Konsultasikan {tier.title}</span>
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-14 pt-8 border-t border-[#E5DCD5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#665D63]">
            Ingin melihat alur pemesanan lengkap dari konsultasi hingga pengiriman?
          </p>
          <Link
            to="/cara-pemesanan"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#382333] hover:text-[#A96F83] transition-colors whitespace-nowrap shrink-0 underline underline-offset-4 decoration-[#C7A77A]"
          >
            <span>Lihat Cara Pemesanan</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
          </Link>
        </div>
      </section>
    </div>
  );
}
