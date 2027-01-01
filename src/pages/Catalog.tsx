import { useMemo, useState } from "react";
import { Search, ArrowUpDown, RotateCcw } from "lucide-react";
import {
  CATALOG_FILTERS,
  products,
  type CatalogFilterOption,
} from "../data/products";
import { ProductCard } from "../components/ProductCard";

type SortMode = "az" | "za";

export function Catalog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<CatalogFilterOption>("Semua");
  const [sortMode, setSortMode] = useState<SortMode>("az");

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      const matchesFilter =
        activeFilter === "Semua" ||
        item.category === activeFilter ||
        item.occasion === activeFilter;

      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.id.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.shortCharacter.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });

    return [...list].sort((a, b) =>
      sortMode === "az"
        ? a.name.localeCompare(b.name, "id")
        : b.name.localeCompare(a.name, "id")
    );
  }, [searchQuery, activeFilter, sortMode]);

  const resetFilters = () => {
    setSearchQuery("");
    setActiveFilter("Semua");
    setSortMode("az");
  };

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 md:py-16">
      <header className="max-w-2xl mb-10">
        <p className="text-xs font-semibold tracking-wide text-[#A96F83] mb-3">
          Katalog Bulu Mata
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-[#29252A] leading-tight">
          Contoh Model untuk Produksi Private Label
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-[#665D63]">
          Telusuri pilihan contoh model berdasarkan karakter tampilan atau kode
          model. Spesifikasi bahan, variasi, MOQ, harga, dan estimasi waktu
          produksi dikonfirmasi bersama tim LentikKita sesuai kebutuhan brand.
        </p>
      </header>

      {/* Search, Filter Tabs, Sort Toolbar */}
      <div className="pb-8 mb-10 border-b border-[#E5DCD5] space-y-5">
        <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-[#665D63] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.75}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama atau kode model (mis. LK-001)..."
              aria-label="Cari nama atau kode model bulu mata"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#E5DCD5] rounded-lg text-[#29252A] placeholder:text-[#665D63]/70 focus:outline-none focus:border-[#382333]"
            />
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs text-[#665D63] tabular-nums">
              {filteredProducts.length} model
            </span>
            <button
              type="button"
              onClick={() => setSortMode((prev) => (prev === "az" ? "za" : "az"))}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-white border border-[#E5DCD5] rounded-lg text-[#382333] hover:bg-[#F3E5E8] transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowUpDown className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Urutkan: {sortMode === "az" ? "A–Z" : "Z–A"}</span>
            </button>
          </div>
        </div>

        {/* Interactive Filter Controls */}
        <div
          role="group"
          aria-label="Filter kategori bulu mata"
          className="flex items-center gap-2 overflow-x-auto pb-1"
        >
          {CATALOG_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? "bg-[#382333] text-[#FAF7F2]"
                    : "bg-white border border-[#E5DCD5] text-[#665D63] hover:text-[#382333] hover:border-[#382333]/40"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid or Empty State */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="bg-white border border-[#E5DCD5] rounded-2xl p-12 text-center">
          <h2 className="font-display text-2xl font-medium text-[#29252A]">
            Model tidak ditemukan
          </h2>
          <p className="mt-2 text-sm text-[#665D63] max-w-md mx-auto">
            Tidak ada model yang sesuai dengan pencarian atau filter yang dipilih.
            Anda dapat mereset filter atau berkonsultasi mengenai model khusus.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#382333] text-[#FAF7F2] rounded-lg hover:bg-[#291825] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Reset Filter</span>
          </button>
        </div>
      )}

      {/* Honest Data Disclaimer */}
      <p className="mt-12 pt-6 border-t border-[#E5DCD5] text-xs leading-relaxed text-[#665D63] max-w-3xl">
        Catatan: Katalog ini menampilkan contoh struktur model untuk kebutuhan
        konsultasi awal. Model bertanda ilustrasi konsep merupakan representasi
        arah desain. Pastikan ketersediaan model akhir, bahan baku, MOQ, harga,
        serta estimasi jadwal bersama tim LentikKita.
      </p>
    </div>
  );
}
