import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { targetAudiences } from "../data/content";
import { faqs } from "../data/faqs";
import {
  buildGeneralConsultationMessage,
  buildWhatsAppUrl,
} from "../utils/whatsapp";
import { FAQAccordion } from "../components/FAQAccordion";
import { MediaFrame } from "../components/MediaFrame";

export function About() {
  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 md:py-16">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch pb-16 border-b border-[#E5DCD5]">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs font-semibold tracking-wide text-[#A96F83] mb-3">
            Tentang {siteConfig.brandName}
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-[#29252A] leading-tight">
            {siteConfig.tagline}
          </h1>
          <p className="mt-5 text-[15px] leading-relaxed text-[#665D63] max-w-[58ch]">
            LentikKita adalah platform mitra produksi bulu mata private label
            yang berbasis di {siteConfig.location}. Kami bukan marketplace umum
            dan bukan pabrik besar, melainkan penghubung antara pelaku usaha
            kecantikan dengan jaringan pengrajin bulu mata rumahan.
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-[#665D63] max-w-[58ch]">
            Visi kami adalah menjadi penghubung terpercaya antara merek
            kecantikan lokal dan pengrajin bulu mata rumahan melalui sistem
            produksi private label yang fleksibel, transparan, dan berorientasi
            pada kualitas.
          </p>
        </div>
        <div className="lg:col-span-6">
          <MediaFrame
            src={siteConfig.images.hero}
            alt="Koleksi bulu mata buatan tangan LentikKita dari Purbalingga"
            loading="eager"
            className="w-full aspect-[4/3] lg:h-full rounded-2xl min-h-[280px]"
          />
        </div>
      </section>

      <section className="py-16 md:py-20 border-b border-[#E5DCD5]">
        <p className="text-xs font-semibold tracking-wide text-[#A96F83] mb-3">
          Siapa yang Kami Dampingi
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-medium text-[#29252A] mb-10">
          Mitra Bisnis yang Dapat Bekerja Sama
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {targetAudiences.map((aud, i) => (
            <div key={aud.title} className="pt-5 border-t border-[#E5DCD5]">
              <p className="font-mono text-xs text-[#A96F83] tabular-nums mb-2">
                0{i + 1}.
              </p>
              <h3 className="font-display text-2xl font-medium text-[#29252A]">
                {aud.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#665D63]">
                {aud.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="pt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-2xl md:text-3xl font-medium text-[#29252A]">
            {siteConfig.altTagline}
          </h2>
          <p className="mt-2 text-sm text-[#665D63]">
            Diskusikan rencana lini bulu mata private label Anda bersama tim kami.
          </p>
        </div>
        <Link
          to="/kontak#formulir-penawaran"
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#382333] text-[#FAF7F2] rounded-lg hover:bg-[#291825] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Mulai Pesanan</span>
          <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
        </Link>
      </section>
    </div>
  );
}

export function FAQPage() {
  const waUrl = buildWhatsAppUrl(buildGeneralConsultationMessage());

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 py-12 md:py-16">
      <header className="mb-12">
        <p className="text-xs font-semibold tracking-wide text-[#A96F83] mb-3">
          Tanya Jawab (FAQ)
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-[#29252A] leading-tight">
          Pertanyaan yang Sering Diajukan
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-[#665D63]">
          Ringkasan jawaban mengenai layanan private label, alur pemesanan,
          pemeriksaan kualitas, hingga kemitraan pengrajin rumahan.
        </p>
      </header>

      <FAQAccordion items={faqs} defaultOpenId="faq-1" />

      <div className="mt-12 p-7 bg-[#F3E5E8]/60 border border-[#E5DCD5] rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div>
          <h2 className="font-display text-xl font-medium text-[#29252A]">
            Masih memiliki pertanyaan lain?
          </h2>
          <p className="text-sm text-[#665D63] mt-1">
            Hubungi tim LentikKita untuk mendapatkan penjelasan yang sesuai
            dengan kebutuhan brand Anda.
          </p>
        </div>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold bg-[#382333] text-[#FAF7F2] rounded-lg hover:bg-[#291825] transition-colors whitespace-nowrap shrink-0"
        >
          <MessageCircle className="w-4 h-4 text-[#C7A77A]" strokeWidth={2} />
          <span>Chat WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
