import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { orderSteps } from "../data/content";
import {
  buildGeneralConsultationMessage,
  buildWhatsAppUrl,
} from "../utils/whatsapp";
import { Reveal } from "../components/Reveal";

export function HowToOrder() {
  const waUrl = buildWhatsAppUrl(buildGeneralConsultationMessage());

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 md:py-16">
      <header className="max-w-2xl mb-14">
        <p className="text-xs font-semibold tracking-wide text-[#A96F83] mb-3">
          Cara Pemesanan
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-[#29252A] leading-tight">
          Delapan Tahap dari Konsultasi hingga Pengiriman
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-[#665D63]">
          Alur pemesanan disusun sederhana agar Anda memahami setiap tahapan
          produksi private label bersama LentikKita. Jadwal produksi dihitung
          setelah spesifikasi, jumlah, dan kesepakatan dikonfirmasi.
        </p>
      </header>

      {/* Editorial 8-step Stepper Table / List */}
      <ol className="divide-y divide-[#E5DCD5] border-t border-b border-[#E5DCD5]">
        {orderSteps.map((item) => (
          <Reveal key={item.step}>
            <li className="py-7 md:py-8 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline">
              <div className="md:col-span-2 flex items-center gap-3">
                <span className="font-mono text-sm font-medium text-[#A96F83] tabular-nums">
                  Tahap {String(item.step).padStart(2, "0")}
                </span>
              </div>
              <h2 className="md:col-span-4 font-display text-2xl font-medium text-[#29252A]">
                {item.title}
              </h2>
              <p className="md:col-span-6 text-[15px] leading-relaxed text-[#665D63]">
                {item.description}
              </p>
            </li>
          </Reveal>
        ))}
      </ol>

      {/* Action Footer */}
      <section className="mt-14 bg-[#F3E5E8]/60 border border-[#E5DCD5] rounded-2xl p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl md:text-3xl font-medium text-[#29252A]">
            Siap Memulai Tahap Pertama?
          </h2>
          <p className="mt-3 text-sm md:text-[15px] text-[#665D63] leading-relaxed">
            Kirim kebutuhan awal melalui formulir penawaran agar tim LentikKita
            dapat meninjau model, perkiraan jumlah, serta opsi kemasan brand Anda.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            to="/kontak#formulir-penawaran"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#382333] text-[#FAF7F2] rounded-lg hover:bg-[#291825] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Isi Formulir Penawaran</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold border border-[#382333] text-[#382333] rounded-lg hover:bg-white transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
            <span>Tanya via WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
}
