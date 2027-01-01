import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { ToastProvider } from "./components/Toast";
import { Home } from "./pages/Home";
import { Catalog } from "./pages/Catalog";
import { ProductDetail } from "./pages/ProductDetail";
import { PrivateLabel } from "./pages/PrivateLabel";
import { HowToOrder } from "./pages/HowToOrder";
import { ArtisanPartnership } from "./pages/ArtisanPartnership";
import { About, FAQPage } from "./pages/AboutAndFAQ";
import { Contact } from "./pages/Contact";

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/katalog" element={<Catalog />} />
            <Route path="/katalog/:productId" element={<ProductDetail />} />
            <Route path="/private-label" element={<PrivateLabel />} />
            <Route path="/cara-pemesanan" element={<HowToOrder />} />
            <Route
              path="/kemitraan-pengrajin"
              element={<ArtisanPartnership />}
            />
            <Route path="/tentang" element={<About />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/kontak" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </ToastProvider>
    </BrowserRouter>
  );
}
