import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Menu, MessageCircle, X } from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import {
  buildGeneralConsultationMessage,
  buildWhatsAppUrl,
} from "../utils/whatsapp";

// Strict 5 concise single-line links for desktop Top Bar Contract
const HEADER_NAV_LINKS = [
  { to: "/katalog", label: "Katalog" },
  { to: "/private-label", label: "Private Label" },
  { to: "/cara-pemesanan", label: "Cara Pesan" },
  { to: "/kemitraan-pengrajin", label: "Pengrajin" },
  { to: "/kontak", label: "Kontak" },
];

// Complete 8 PRD navigation links for mobile menu & footer
const ALL_NAV_LINKS = [
  { to: "/", label: "Beranda" },
  { to: "/katalog", label: "Katalog" },
  { to: "/private-label", label: "Layanan Private Label" },
  { to: "/cara-pemesanan", label: "Cara Pemesanan" },
  { to: "/kemitraan-pengrajin", label: "Kemitraan Pengrajin" },
  { to: "/tentang", label: "Tentang LentikKita" },
  { to: "/faq", label: "FAQ" },
  { to: "/kontak", label: "Kontak" },
];

export function Layout({ children }: { children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    if (hash) {
      const targetId = hash.replace("#", "");
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 480);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const waUrl = buildWhatsAppUrl(buildGeneralConsultationMessage());

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#29252A]">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-40 h-16 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E5DCD5]">
        <div className="max-w-7xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <Link
            to="/"
            className="font-display text-2xl font-semibold tracking-tight text-[#382333] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#382333]"
          >
            {siteConfig.brandName}
          </Link>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden lg:flex items-center gap-7"
          >
            {HEADER_NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[#382333] after:transition-all after:duration-200 ${
                    isActive
                      ? "text-[#382333] after:w-full"
                      : "text-[#665D63] hover:text-[#382333] after:w-0 hover:after:w-full"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 primary action (desktop) + mobile hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/kontak#formulir-penawaran"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wide bg-[#382333] text-[#FAF7F2] rounded-lg hover:bg-[#291825] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#382333]"
            >
              Mulai Pesanan
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu navigasi"}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E5DCD5] text-[#382333] hover:bg-[#F3E5E8] transition-colors shrink-0"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" strokeWidth={1.75} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation drawer containing all 8 PRD links */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-16 z-30 bg-[#FAF7F2] lg:hidden overflow-y-auto border-t border-[#E5DCD5]"
          >
            <nav
              aria-label="Navigasi mobile"
              className="px-6 py-8 flex flex-col gap-1 max-w-md mx-auto"
            >
              {ALL_NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `py-3.5 text-lg font-display border-b border-[#EFE8E1] transition-colors ${
                      isActive ? "text-[#382333] font-semibold" : "text-[#665D63]"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-6 flex flex-col gap-3">
                <Link
                  to="/kontak#formulir-penawaran"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold bg-[#382333] text-[#FAF7F2] rounded-lg hover:bg-[#291825] transition-colors"
                >
                  Mulai Pesanan
                </Link>
                <Link
                  to="/katalog"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold border border-[#382333] text-[#382333] rounded-lg hover:bg-[#F3E5E8] transition-colors"
                >
                  Lihat Katalog
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#382333] text-[#FAF7F2] mt-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#FAF7F2]/15">
            <div className="md:col-span-5">
              <p className="font-display text-3xl font-semibold tracking-tight text-[#FAF7F2]">
                {siteConfig.brandName}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/80 max-w-sm">
                {siteConfig.tagline} Mitra produksi bulu mata private label
                berbasis jaringan pengrajin rumahan di {siteConfig.location}.
              </p>
              <p className="mt-5 text-xs text-[#C7A77A] tracking-wide">
                {siteConfig.altTagline}
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold tracking-wide text-[#C7A77A] mb-4">
                Navigasi
              </p>
              <ul className="space-y-2.5 text-sm text-[#FAF7F2]/80">
                {ALL_NAV_LINKS.slice(0, 4).map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="hover:text-[#FAF7F2] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <p className="text-xs font-semibold tracking-wide text-[#C7A77A] mb-4">
                Informasi
              </p>
              <ul className="space-y-2.5 text-sm text-[#FAF7F2]/80">
                {ALL_NAV_LINKS.slice(4).map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="hover:text-[#FAF7F2] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <p className="text-xs font-semibold tracking-wide text-[#C7A77A] mb-4">
                Operasional
              </p>
              <p className="text-sm text-[#FAF7F2]/80 leading-relaxed">
                {siteConfig.location}
              </p>
              <div className="mt-4">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#FAF7F2] underline underline-offset-4 decoration-[#C7A77A] hover:text-[#C7A77A] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
                  <span>Chat WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FAF7F2]/65">
            <p>© {new Date().getFullYear()} {siteConfig.brandName}. Seluruh hak cipta dilindungi.</p>
            <p>Formulir permintaan diteruskan ke WhatsApp tanpa penyimpanan basis data.</p>
          </div>
        </div>
      </footer>

      {/* Compact Floating Controls (total sticky height stays far below 15% mobile cap) */}
      <div className="fixed bottom-5 right-5 z-30 flex items-center gap-2.5">
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Kembali ke atas"
              className="w-11 h-11 rounded-full bg-white text-[#382333] border border-[#E5DCD5] shadow-md flex items-center justify-center hover:bg-[#F3E5E8] transition-colors"
            >
              <ArrowUp className="w-4 h-4" strokeWidth={2} />
            </motion.button>
          )}
        </AnimatePresence>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Konsultasi via WhatsApp"
          className="inline-flex items-center gap-2 h-11 px-4 rounded-full bg-[#382333] text-[#FAF7F2] shadow-lg hover:bg-[#291825] transition-colors text-xs font-semibold whitespace-nowrap shrink-0"
        >
          <MessageCircle className="w-4 h-4 text-[#C7A77A]" strokeWidth={2} />
          <span className="hidden sm:inline">Konsultasi</span>
        </a>
      </div>
    </div>
  );
}
