import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { LashProduct } from "../data/products";
import {
  buildProductInquiryMessage,
  buildWhatsAppUrl,
} from "../utils/whatsapp";
import { MediaFrame } from "./MediaFrame";
import { LashConceptArtwork } from "./LashConceptArtwork";

interface ProductCardProps {
  product: LashProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const waUrl = buildWhatsAppUrl(
    buildProductInquiryMessage(product.name, product.id)
  );

  return (
    <article className="group flex flex-col h-full bg-white border border-[#E5DCD5] rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-14px_rgba(56,35,51,0.16)]">
      <Link
        to={`/katalog/${product.id}`}
        className="block aspect-[4/3] w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#382333]"
        aria-label={`Lihat detail model ${product.name}`}
      >
        {product.image ? (
          <MediaFrame
            src={product.image}
            alt={`Foto contoh model bulu mata ${product.name} kode ${product.id}`}
            className="w-full h-full"
            imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
            fallbackTitle={product.name}
            fallbackSubtitle={product.id}
          />
        ) : (
          <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.02]">
            <LashConceptArtwork
              variant={product.conceptVariant ?? "wispy"}
              code={product.id}
              label={`Ilustrasi konsep model bulu mata ${product.name}`}
            />
          </div>
        )}
      </Link>

      <div className="flex flex-col flex-1 p-6">
        {/* Zero-pill quiet metadata line */}
        <p className="text-xs text-[#665D63] tracking-wide mb-2 tabular-nums">
          <span>{product.id}</span>
          <span aria-hidden="true" className="mx-1.5 text-[#C7A77A]">
            ·
          </span>
          <span>{product.category}</span>
          <span aria-hidden="true" className="mx-1.5 text-[#C7A77A]">
            ·
          </span>
          <span>{product.occasion}</span>
        </p>

        <Link
          to={`/katalog/${product.id}`}
          className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#382333]"
        >
          <h3 className="font-display text-xl font-medium text-[#29252A] group-hover:text-[#382333] transition-colors">
            {product.name}
          </h3>
        </Link>

        <p className="text-sm text-[#665D63] leading-relaxed mt-2 mb-5">
          {product.shortCharacter}
        </p>

        <div className="mt-auto pt-4 border-t border-[#F0E8E1] flex items-center justify-between gap-4">
          <Link
            to={`/katalog/${product.id}`}
            className="text-xs font-medium text-[#665D63] hover:text-[#382333] transition-colors whitespace-nowrap shrink-0 underline underline-offset-4 decoration-[#E5DCD5] hover:decoration-[#382333]"
          >
            Lihat Detail
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#382333] hover:text-[#A96F83] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Tanyakan Model Ini</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
          </a>
        </div>
      </div>
    </article>
  );
}
