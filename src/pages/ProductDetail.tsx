import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { products } from "../data/products";
import {
  buildProductInquiryMessage,
  buildWhatsAppUrl,
} from "../utils/whatsapp";
import { MediaFrame } from "../components/MediaFrame";
import { LashConceptArtwork } from "../components/LashConceptArtwork";
import { ProductCard } from "../components/ProductCard";

const CONSULT_TEXT = "Konsultasikan dengan tim LentikKita";

export function ProductDetail() {
  const { productId } = useParams<{ productId: string }>();
  const [viewMode, setViewMode] = useState<"front" | "closeup">("front");

  const product = products.find((item) => item.id === productId);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-24 text-center">
        <h1 className="font-display text-3xl md:text-4xl font-medium text-[#29252A]">
          Model Tidak Ditemukan
        </h1>
        <p className="mt-3 text-sm text-[#665D63]">
          Kode model yang Anda tuju tidak tersedia di katalog saat ini.
        </p>
        <Link
          to="/katalog"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#382333] text-[#FAF7F2] rounded-lg hover:bg-[#291825] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Katalog</span>
        </Link>
      </div>
    );
  }

  const related = products.filter((item) => item.id !== product.id).slice(0, 3);
  const waUrl = buildWhatsAppUrl(
    buildProductInquiryMessage(product.name, product.id)
  );

  const specRows = [
    { label: "Kode model", value: product.id },
    { label: "Kategori", value: `${product.category} · ${product.occasion}` },
    { label: "Bahan", value: product.material },
    { label: "Pilihan warna / variasi", value: product.variations },
    { label: "Opsi kemasan", value: product.packaging },
    { label: "Kustomisasi", value: product.customization },
    { label: "Minimum order (MOQ)", value: product.moq ?? CONSULT_TEXT },
    { label: "Estimasi harga", value: product.price ?? CONSULT_TEXT },
    {
      label: "Estimasi waktu produksi",
      value: product.leadTime ?? CONSULT_TEXT,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 md:py-16">
      <Link
        to="/katalog"
        className="inline-flex items-center gap-2 text-xs font-semibold text-[#665D63] hover:text-[#382333] transition-colors mb-8"
      >
        <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2} />
        <span>Kembali ke Katalog</span>
      </Link>

      {/* Contiguous Gallery + Spec Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
          <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#E5DCD5] bg-white">
            {product.image ? (
              <MediaFrame
                src={product.image}
                alt={
                  viewMode === "front"
                    ? `Tampak depan contoh model ${product.name}`
                    : `Tampilan close-up detail serat model ${product.name}`
                }
                loading="eager"
                className="w-full h-full"
                imgClassName={`transition-transform duration-300 ${
                  viewMode === "closeup" ? "scale-150" : "scale-100"
                }`}
                fallbackTitle={product.name}
                fallbackSubtitle={product.id}
              />
            ) : (
              <div
                className={`w-full h-full transition-transform duration-300 ${
                  viewMode === "closeup" ? "scale-[1.38]" : "scale-100"
                }`}
              >
                <LashConceptArtwork
                  variant={product.conceptVariant ?? "wispy"}
                  code={product.id}
                />
              </div>
            )}
          </div>

          <div
            role="group"
            aria-label="Pilihan tampilan foto"
            className="flex items-center gap-2"
          >
            <button
              type="button"
              onClick={() => setViewMode("front")}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                viewMode === "front"
                  ? "bg-[#382333] text-[#FAF7F2]"
                  : "bg-white border border-[#E5DCD5] text-[#665D63] hover:text-[#382333]"
              }`}
            >
              Tampak Depan
            </button>
            <button
              type="button"
              onClick={() => setViewMode("closeup")}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                viewMode === "closeup"
                  ? "bg-[#382333] text-[#FAF7F2]"
                  : "bg-white border border-[#E5DCD5] text-[#665D63] hover:text-[#382333]"
              }`}
            >
              Detail Close-Up
            </button>
          </div>
          {product.isConceptExample && (
            <p className="text-xs text-[#665D63]">
              Status visual: Contoh konsep model untuk referensi konsultasi awal.
            </p>
          )}
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div>
            <p className="text-xs text-[#A96F83] font-semibold tracking-wide tabular-nums mb-2">
              {product.id} · {product.category} · {product.occasion}
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-[#29252A] leading-tight">
              {product.name}
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-[#665D63]">
              {product.description}
            </p>
          </div>

          {/* Specification Rows */}
          <dl className="divide-y divide-[#E5DCD5] border-t border-b border-[#E5DCD5] text-sm">
            {specRows.map((row) => (
              <div
                key={row.label}
                className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
              >
                <dt className="sm:col-span-5 text-[#665D63]">{row.label}</dt>
                <dd className="sm:col-span-7 font-medium text-[#29252A]">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#382333] text-[#FAF7F2] rounded-lg hover:bg-[#291825] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#C7A77A]" strokeWidth={2} />
              <span>Konsultasi Model Ini via WhatsApp</span>
            </a>
            <Link
              to={`/kontak?model=${encodeURIComponent(product.id)}#formulir-penawaran`}
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold border border-[#382333] text-[#382333] rounded-lg hover:bg-[#F3E5E8] transition-colors"
            >
              Minta Penawaran
            </Link>
          </div>
        </div>
      </div>

      {/* Related Models */}
      <section className="mt-20 pt-14 border-t border-[#E5DCD5]">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-display text-2xl md:text-3xl font-medium text-[#29252A]">
            Model Lainnya
          </h2>
          <Link
            to="/katalog"
            className="text-xs font-semibold text-[#382333] underline underline-offset-4 decoration-[#C7A77A]"
          >
            Lihat semua
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
