import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { products } from "../data/products";
import {
  brandValues,
  customizableOptions,
  orderSteps,
} from "../data/content";
import {
  buildGeneralConsultationMessage,
  buildWhatsAppUrl,
} from "../utils/whatsapp";
import { MediaFrame } from "../components/MediaFrame";
import { ProductCard } from "../components/ProductCard";
import { Reveal } from "../components/Reveal";

const HOMEPAGE_PROCESS_PREVIEW = orderSteps.filter((s) => s.step !== 5);

export function Home() {
  const waUrl = buildWhatsAppUrl(buildGeneralConsultationMessage());

  return (
    <div>
      {/* 1. Split Editorial Hero */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-12 md:pt-14 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-8">
            <p className="text-xs font-semibold tracking-wide text-[#A96F83] mb-4">
              {siteConfig.location} · Mitra Produksi Private Label
            </p>
            <h1 className="font-display text-[clamp(2.35rem,4.2vw,3.85rem)] font-semibold leading-[1.08] tracking-tight text-[#29252A]">
              Bangun Brand Bulu Matamu. Produksinya, Kami Bantu.
            </h1>
            <p className="mt-6 text-base md:text-[17px] leading-relaxed text-[#665D63] max-w-[54ch]">
              LentikKita menghubungkan merek kecantikan, MUA, salon, dan penjual
              daring dengan jaringan pengrajin bulu mata rumahan di Purbalingga.
              Mulai dari pilihan model hingga kemasan bermerek sendiri.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/kontak#formulir-penawaran"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#382333] text-[#FAF7F2] rounded-lg hover:bg-[#291825] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Konsultasi Pesanan</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </Link>
              <Link
                to="/katalog"
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold border border-[#382333] text-[#382333] rounded-lg hover:bg-[#F3E5E8] transition-colors whitespace-nowrap shrink-0"
              >
                Jelajahi Katalog
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <MediaFrame
              src={siteConfig.images.hero}
              alt="Bulu mata buatan tangan pengrajin lokal LentikKita di atas batu travertine ivory"
              loading="eager"
              className="w-full aspect-[4/3] lg:aspect-auto lg:h-full rounded-2xl min-h-[300px] lg:min-h-[460px] shadow-[0_16px_40px_-20px_rgba(56,35,51,0.22)]"
              fallbackTitle="LentikKita"
              fallbackSubtitle="Brand Kamu, Bulu Mata Buatan Tangan Lokal"
            />
          </div>
        </div>

        {/* Full-width Brand Value Strip (4 columns below hero split) */}
        <div className="mt-12 md:mt-16 pt-10 border-t border-[#E5DCD5] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {brandValues.map((value) => (
            <div key={value.index}>
              <p className="font-mono text-xs text-[#A96F83] tabular-nums mb-2">
                {value.index}.
              </p>
              <h2 className="font-display text-xl font-medium text-[#29252A]">
                {value.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#665D63]">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Featured Products Collection */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-24 border-t border-[#E5DCD5]">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#A96F83] mb-3">
                Koleksi Contoh Model
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-medium text-[#29252A] leading-tight">
                Pilihan Model untuk Dikonsultasikan
              </h2>
              <p className="mt-3 text-sm md:text-[15px] text-[#665D63] max-w-[60ch]">
                Enam contoh arah desain bulu mata yang dapat dijadikan referensi
                awal. Detail bahan, ketersediaan, MOQ, dan harga dikonfirmasi
                bersama tim LentikKita.
              </p>
            </div>
            <Link
              to="/katalog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#382333] hover:text-[#A96F83] transition-colors whitespace-nowrap shrink-0 underline underline-offset-4 decoration-[#C7A77A]"
            >
              <span>Buka Katalog & Filter</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {products.map((product) => (
            <Reveal key={product.id}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. Private Label Highlight */}
      <section className="bg-[#F3E5E8]/55 border-y border-[#E5DCD5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <Reveal className="lg:col-span-6">
              <MediaFrame
                src={siteConfig.images.packaging}
                alt="Contoh kemasan bulu mata private label polos berwarna ivory dan deep plum"
                className="w-full aspect-[4/3] lg:h-full rounded-2xl min-h-[280px]"
                fallbackTitle="Kemasan Private Label"
                fallbackSubtitle="Identitas Brand Anda"
              />
            </Reveal>

            <Reveal className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wide text-[#A96F83] mb-3">
                Layanan Private Label
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-medium text-[#29252A] leading-tight">
                Satu Produk, Identitas Brand Milikmu.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#665D63] max-w-[58ch]">
                LentikKita membantu pelaku usaha memiliki produk bulu mata dengan
                merek sendiri. Opsi berikut dapat didiskusikan sesuai kemampuan
                produksi, bahan, biaya, dan kesepakatan bersama.
              </p>

              <ul className="mt-7 divide-y divide-[#DFD0D4] border-t border-b border-[#DFD0D4]">
                {customizableOptions.map((option, idx) => (
                  <li
                    key={option}
                    className="py-3 flex items-center gap-4 text-sm text-[#29252A]"
                  >
                    <span className="font-mono text-xs text-[#A96F83] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{option}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link
                  to="/private-label"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#382333] hover:text-[#A96F83] transition-colors underline underline-offset-4 decoration-[#C7A77A]"
                >
                  <span>Pelajari Alur Private Label</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Local Artisan Section */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <Reveal className="lg:col-span-6 order-2 lg:order-1 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-wide text-[#A96F83] mb-3">
              Jaringan Pengrajin Rumahan
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-medium text-[#29252A] leading-tight">
              Produksi yang Menghidupkan Keterampilan Lokal.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#665D63] max-w-[58ch]">
              Setiap pesanan yang masuk dikelola oleh tim LentikKita dan
              dikoordinasikan kepada pengrajin rumahan di Purbalingga berdasarkan
              kapasitas serta keterampilan pengerjaan.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-[#665D63] max-w-[58ch]">
              Hasil pengerjaan melewati tahap pemeriksaan kualitas sebelum
              dicatat untuk pengemasan dan perhitungan upah per pasang secara
              terbuka.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                to="/kemitraan-pengrajin"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold bg-[#382333] text-[#FAF7F2] rounded-lg hover:bg-[#291825] transition-colors whitespace-nowrap shrink-0"
              >
                Lihat Kemitraan Pengrajin
              </Link>
              <Link
                to="/kemitraan-pengrajin#simulasi-upah"
                className="text-sm font-semibold text-[#382333] hover:text-[#A96F83] transition-colors underline underline-offset-4 decoration-[#C7A77A] whitespace-nowrap shrink-0"
              >
                Coba Simulasi Upah
              </Link>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6 order-1 lg:order-2">
            <MediaFrame
              src={siteConfig.images.artisan}
              alt="Tangan pengrajin bulu mata rumahan di Purbalingga menyusun serat menggunakan pinset"
              className="w-full aspect-[4/3] lg:h-full rounded-2xl min-h-[280px]"
              fallbackTitle="Pengrajin Rumahan"
              fallbackSubtitle="Purbalingga, Jawa Tengah"
            />
          </Reveal>
        </div>
      </section>

      {/* 5. How It Works Preview */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20 border-t border-[#E5DCD5]">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#A96F83] mb-3">
                Alur Kerja Terarah
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-medium text-[#29252A]">
                Cara Memulai Pesanan
              </h2>
            </div>
            <Link
              to="/cara-pemesanan"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#382333] hover:text-[#A96F83] transition-colors whitespace-nowrap shrink-0 underline underline-offset-4 decoration-[#C7A77A]"
            >
              <span>Lihat Tahapan Lengkap</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </Link>
          </div>
        </Reveal>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {HOMEPAGE_PROCESS_PREVIEW.map((item, index) => (
            <li
              key={item.step}
              className="pt-5 border-t border-[#E5DCD5] flex flex-col"
            >
              <span className="font-mono text-xs text-[#A96F83] tabular-nums mb-2">
                0{index + 1}
              </span>
              <h3 className="font-display text-xl font-medium text-[#29252A]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#665D63]">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* 6. Closing CTA */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-6 pb-8">
        <Reveal>
          <div className="bg-[#382333] text-[#FAF7F2] rounded-2xl px-7 py-14 sm:px-12 md:py-20 text-center">
            <p className="text-xs font-semibold tracking-wide text-[#C7A77A] mb-4">
              {siteConfig.brandName} · {siteConfig.location}
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium leading-tight max-w-2xl mx-auto">
              Siap Membawa Brand Kecantikanmu ke Level Berikutnya?
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-[#FAF7F2]/80 max-w-xl mx-auto">
              Ceritakan kebutuhan produk dan jumlah pesananmu. Tim LentikKita
              siap membantu mendiskusikan model, spesifikasi, dan proses private
              label.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold bg-[#FAF7F2] text-[#382333] rounded-lg hover:bg-[#F3E5E8] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={2} />
                <span>Konsultasi via WhatsApp</span>
              </a>
              <Link
                to="/kontak#formulir-penawaran"
                className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold border border-[#FAF7F2]/35 text-[#FAF7F2] rounded-lg hover:bg-[#FAF7F2]/10 transition-colors whitespace-nowrap shrink-0"
              >
                Isi Formulir Penawaran
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
