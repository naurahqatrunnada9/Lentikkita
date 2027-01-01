import { MessageCircle } from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { artisanFlowSteps } from "../data/content";
import {
  buildArtisanPartnershipMessage,
  buildWhatsAppUrl,
} from "../utils/whatsapp";
import { MediaFrame } from "../components/MediaFrame";
import { WageCalculator } from "../components/WageCalculator";
import { Reveal } from "../components/Reveal";

export function ArtisanPartnership() {
  const waUrl = buildWhatsAppUrl(buildArtisanPartnershipMessage());

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 md:py-16">
      {/* Intro Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch pb-16 border-b border-[#E5DCD5]">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs font-semibold tracking-wide text-[#A96F83] mb-3">
            Kemitraan Pengrajin Rumahan · {siteConfig.location}
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-[#29252A] leading-tight">
            Menghubungkan Pesanan Brand dengan Pengrajin Lokal
          </h1>
          <p className="mt-5 text-[15px] leading-relaxed text-[#665D63] max-w-[58ch]">
            LentikKita mengelola permintaan pesanan dan mengoordinasikan
            pengerjaan kepada jaringan pengrajin rumahan di Purbalingga
            berdasarkan kapasitas serta standar pengerjaan yang disepakati.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#665D63] max-w-[58ch]">
            Seluruh ketentuan kerja, pembagian tugas, standar pemeriksaan, dan
            pembayaran upah dijelaskan secara tertulis di luar website sebelum
            pengerjaan dimulai.
          </p>
          <div className="mt-8">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#382333] text-[#FAF7F2] rounded-lg hover:bg-[#291825] transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 text-[#C7A77A]" strokeWidth={2} />
              <span>Tanyakan Kemitraan Pengrajin</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <MediaFrame
            src={siteConfig.images.artisan}
            alt="Pengrajin bulu mata rumahan di Purbalingga mengerjakan pesanan dengan teliti"
            loading="eager"
            className="w-full aspect-[4/3] lg:h-full rounded-2xl min-h-[300px]"
            fallbackTitle="Pengrajin Rumahan"
            fallbackSubtitle="Purbalingga, Jawa Tengah"
          />
        </div>
      </section>

      {/* 7-Step Artisan Workflow */}
      <section className="py-16 md:py-20 border-b border-[#E5DCD5]">
        <Reveal>
          <p className="text-xs font-semibold tracking-wide text-[#A96F83] mb-3">
            Alur Pengerjaan
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-medium text-[#29252A] mb-12">
            Cara Pekerjaan Dialokasikan & Dicatat
          </h2>
        </Reveal>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {artisanFlowSteps.map((step) => (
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

      {/* Static Wage Principle Reference */}
      <section className="py-16 md:py-20 border-b border-[#E5DCD5]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#A96F83] mb-3">
              Prinsip Pencatatan Upah
            </p>
            <h2 className="font-display text-3xl font-medium text-[#29252A] leading-tight">
              Perhitungan Transparan per Pasang yang Diterima
            </h2>
            <p className="mt-4 text-sm md:text-[15px] leading-relaxed text-[#665D63]">
              Rumus dasar pencatatan yang digunakan adalah mengalikan jumlah
              pasang yang lulus pemeriksaan kualitas dengan tarif per pasang yang
              telah disepakati bersama pengrajin.
            </p>
            <p className="mt-4 px-4 py-3 bg-[#F3E5E8]/60 rounded-lg font-mono text-xs text-[#382333]">
              Total Upah = Jumlah Pasang Diterima × Tarif Upah per Pasang
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E5DCD5] rounded-2xl overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-[#FAF7F2] border-b border-[#E5DCD5] text-xs font-semibold text-[#665D63]">
                    <th className="py-3.5 px-6">Keterangan (Contoh Simulasi)</th>
                    <th className="py-3.5 px-6 text-right">Nilai</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0E8E1]">
                  <tr>
                    <td className="py-3.5 px-6 text-[#665D63]">Nama pengrajin</td>
                    <td className="py-3.5 px-6 text-right font-medium text-[#29252A]">
                      Pengrajin A
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-6 text-[#665D63]">
                      Jumlah pasang diterima
                    </td>
                    <td className="py-3.5 px-6 text-right font-mono tabular-nums text-[#29252A]">
                      250 pasang
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-6 text-[#665D63]">
                      Tarif upah per pasang
                    </td>
                    <td className="py-3.5 px-6 text-right font-mono tabular-nums text-[#29252A]">
                      Rp1.500
                    </td>
                  </tr>
                  <tr className="bg-[#FAF7F2]/60">
                    <td className="py-4 px-6 font-semibold text-[#29252A]">
                      Total upah kotor (simulasi)
                    </td>
                    <td className="py-4 px-6 text-right font-mono font-semibold tabular-nums text-[#382333]">
                      Rp375.000
                    </td>
                  </tr>
                </tbody>
              </table>
              <p className="px-6 py-3 text-xs text-[#665D63] border-t border-[#E5DCD5]">
                Contoh di atas hanya simulasi antarmuka, bukan tarif atau
                penghasilan aktual LentikKita.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Wage Calculator */}
      <section id="simulasi-upah" className="py-16 md:py-20 scroll-mt-20">
        <WageCalculator />
      </section>

      {/* Recruitment Info */}
      <section className="pt-12 border-t border-[#E5DCD5]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold tracking-wide text-[#A96F83]">
              Informasi Bergabung
            </p>
            <h2 className="font-display text-3xl font-medium text-[#29252A]">
              Tertarik Menjadi Bagian dari Jaringan Pengrajin?
            </h2>
            <p className="text-[15px] leading-relaxed text-[#665D63] max-w-[62ch]">
              Pengrajin rumahan di wilayah Purbalingga dapat menghubungi
              koordinator LentikKita untuk memperoleh gambaran pekerjaan,
              persyaratan keterampilan, mekanisme arahan/pelatihan apabila
              tersedia, serta sistem pembagian pekerjaan sesuai antrean pesanan.
            </p>
            <p className="text-xs leading-relaxed text-[#665D63] max-w-[62ch]">
              Catatan keterbukaan: LentikKita tidak menjanjikan jumlah
              penghasilan tertentu, ketersediaan pekerjaan tetap, atau status
              hubungan kerja sebelum disepakati secara tertulis bersama
              koordinator.
            </p>
          </div>
          <div className="lg:col-span-5 lg:flex lg:justify-end lg:pt-8">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold bg-[#382333] text-[#FAF7F2] rounded-lg hover:bg-[#291825] transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 text-[#C7A77A]" strokeWidth={2} />
              <span>Tanyakan Kemitraan Pengrajin</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
