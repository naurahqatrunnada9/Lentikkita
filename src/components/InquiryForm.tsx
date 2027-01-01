import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Edit3,
  MessageCircle,
} from "lucide-react";
import { products } from "../data/products";
import {
  buildOrderInquiryMessage,
  buildWhatsAppUrl,
  type InquiryMessagePayload,
} from "../utils/whatsapp";
import { useToast } from "./Toast";

const BUSINESS_TYPES = [
  "Brand kecantikan",
  "Makeup Artist (MUA)",
  "Salon / studio kecantikan",
  "Reseller",
  "Penjual daring",
  "Lainnya",
];

const PRIVATE_LABEL_OPTIONS = ["Ya", "Tidak", "Ingin konsultasi"];

interface InquiryFormProps {
  defaultModel?: string;
}

export function InquiryForm({ defaultModel }: InquiryFormProps) {
  const { showToast } = useToast();
  const [summaryData, setSummaryData] = useState<InquiryMessagePayload | null>(
    null
  );

  const initialModel = useMemo(() => {
    if (!defaultModel) return "Ingin dikonsultasikan";
    const found = products.find(
      (p) => p.id === defaultModel || p.name === defaultModel
    );
    return found ? `${found.name} (${found.id})` : defaultModel;
  }, [defaultModel]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<InquiryMessagePayload>({
    defaultValues: {
      fullName: "",
      brandName: "",
      whatsapp: "",
      businessType: "",
      selectedModel: initialModel,
      estimatedQuantity: "",
      privateLabelNeed: "Ingin konsultasi",
      packagingDesignNeed: "Ingin konsultasi desain kemasan",
      notes: "",
    },
  });

  const onSubmit = (data: InquiryMessagePayload) => {
    setSummaryData(data);
    showToast("Ringkasan permintaan siap dikirim melalui WhatsApp.");
  };

  const compiledMessage = summaryData
    ? buildOrderInquiryMessage(summaryData)
    : "";
  const whatsappUrl = compiledMessage ? buildWhatsAppUrl(compiledMessage) : "#";

  const handleCopyMessage = async () => {
    if (!compiledMessage) return;
    try {
      await navigator.clipboard.writeText(compiledMessage);
      showToast("Pesan permintaan berhasil disalin.");
    } catch {
      showToast("Tidak dapat menyalin otomatis. Silakan salin dari kotak pesan.");
    }
  };

  const handleResetAll = () => {
    setSummaryData(null);
    reset({
      fullName: "",
      brandName: "",
      whatsapp: "",
      businessType: "",
      selectedModel: "Ingin dikonsultasikan",
      estimatedQuantity: "",
      privateLabelNeed: "Ingin konsultasi",
      packagingDesignNeed: "Ingin konsultasi desain kemasan",
      notes: "",
    });
    showToast("Formulir telah dibersihkan.");
  };

  if (summaryData) {
    return (
      <div className="bg-white border border-[#E5DCD5] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="w-6 h-6 text-[#382333] shrink-0 mt-0.5"
            strokeWidth={1.75}
          />
          <div>
            <h3 className="font-display text-2xl font-medium text-[#29252A]">
              Ringkasan Permintaan Penawaran
            </h3>
            <p className="text-sm text-[#665D63] mt-1">
              Periksa kembali rincian di bawah ini sebelum meneruskannya ke
              WhatsApp tim LentikKita.
            </p>
          </div>
        </div>

        <dl className="divide-y divide-[#F0E8E1] border-t border-b border-[#E5DCD5] text-sm">
          <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
            <dt className="text-[#665D63]">Nama lengkap</dt>
            <dd className="sm:col-span-2 font-medium text-[#29252A]">
              {summaryData.fullName}
            </dd>
          </div>
          <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
            <dt className="text-[#665D63]">Nama brand / usaha</dt>
            <dd className="sm:col-span-2 font-medium text-[#29252A]">
              {summaryData.brandName}
            </dd>
          </div>
          <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
            <dt className="text-[#665D63]">Nomor WhatsApp</dt>
            <dd className="sm:col-span-2 font-mono tabular-nums text-[#29252A]">
              {summaryData.whatsapp}
            </dd>
          </div>
          <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
            <dt className="text-[#665D63]">Jenis usaha</dt>
            <dd className="sm:col-span-2 text-[#29252A]">
              {summaryData.businessType}
            </dd>
          </div>
          <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
            <dt className="text-[#665D63]">Model diminati</dt>
            <dd className="sm:col-span-2 text-[#29252A]">
              {summaryData.selectedModel}
            </dd>
          </div>
          <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
            <dt className="text-[#665D63]">Perkiraan jumlah</dt>
            <dd className="sm:col-span-2 text-[#29252A]">
              {summaryData.estimatedQuantity}
            </dd>
          </div>
          <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
            <dt className="text-[#665D63]">Private label</dt>
            <dd className="sm:col-span-2 text-[#29252A]">
              {summaryData.privateLabelNeed}
            </dd>
          </div>
          <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
            <dt className="text-[#665D63]">Desain kemasan</dt>
            <dd className="sm:col-span-2 text-[#29252A]">
              {summaryData.packagingDesignNeed}
            </dd>
          </div>
          {summaryData.notes.trim() && (
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
              <dt className="text-[#665D63]">Catatan tambahan</dt>
              <dd className="sm:col-span-2 text-[#29252A] whitespace-pre-line">
                {summaryData.notes}
              </dd>
            </div>
          )}
        </dl>

        <div className="bg-[#FAF7F2] border border-[#E5DCD5] rounded-xl p-4">
          <p className="text-xs font-semibold text-[#665D63] mb-2">
            Pratinjau Pesan WhatsApp
          </p>
          <pre className="text-xs leading-relaxed text-[#29252A] whitespace-pre-wrap font-sans">
            {compiledMessage}
          </pre>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#382333] text-[#FAF7F2] rounded-lg hover:bg-[#291825] transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#C7A77A]" strokeWidth={2} />
            <span>Kirim Permintaan via WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={handleCopyMessage}
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium border border-[#E5DCD5] text-[#382333] rounded-lg hover:bg-[#F3E5E8] transition-colors"
          >
            <Copy className="w-4 h-4" strokeWidth={1.75} />
            <span>Salin Pesan</span>
          </button>
          <button
            type="button"
            onClick={() => setSummaryData(null)}
            className="inline-flex items-center justify-center gap-2 px-4 py-3.5 text-sm font-medium text-[#665D63] hover:text-[#382333] transition-colors"
          >
            <Edit3 className="w-4 h-4" strokeWidth={1.75} />
            <span>Ubah Data</span>
          </button>
        </div>

        <div className="flex items-center justify-between pt-2 text-xs text-[#665D63]">
          <span>Data hanya disusun di browser Anda dan tidak disimpan di database.</span>
          <button
            type="button"
            onClick={handleResetAll}
            className="underline underline-offset-4 hover:text-[#382333]"
          >
            Buat baru
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="bg-white border border-[#E5DCD5] rounded-2xl p-6 sm:p-8 space-y-5"
    >
      <div className="pb-2 border-b border-[#F0E8E1]">
        <h3 className="font-display text-2xl font-medium text-[#29252A]">
          Formulir Permintaan Penawaran
        </h3>
        <p className="text-sm text-[#665D63] mt-1">
          Lengkapi detail kebutuhan produksi Anda. Setelah dikonfirmasi, ringkasan
          akan diteruskan ke WhatsApp tanpa disimpan ke database.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Nama lengkap */}
        <label className="block">
          <span className="block text-xs font-semibold text-[#29252A] mb-1.5">
            Nama lengkap <span className="text-[#9E2A3B]">*</span>
          </span>
          <input
            type="text"
            placeholder="Contoh: Nadia Larasati"
            {...register("fullName", {
              required: "Nama lengkap wajib diisi.",
              minLength: {
                value: 2,
                message: "Masukkan minimal 2 karakter.",
              },
            })}
            className={`w-full px-4 py-3 text-sm bg-[#FAF7F2] border rounded-lg text-[#29252A] focus:outline-none focus:border-[#382333] ${
              errors.fullName ? "border-[#9E2A3B]" : "border-[#E5DCD5]"
            }`}
          />
          {errors.fullName && (
            <span className="mt-1.5 flex items-center gap-1 text-xs text-[#9E2A3B]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.fullName.message}
            </span>
          )}
        </label>

        {/* Nama brand */}
        <label className="block">
          <span className="block text-xs font-semibold text-[#29252A] mb-1.5">
            Nama brand / usaha <span className="text-[#9E2A3B]">*</span>
          </span>
          <input
            type="text"
            placeholder="Contoh: Senja Beauty Studio"
            {...register("brandName", {
              required: "Nama brand atau usaha wajib diisi.",
            })}
            className={`w-full px-4 py-3 text-sm bg-[#FAF7F2] border rounded-lg text-[#29252A] focus:outline-none focus:border-[#382333] ${
              errors.brandName ? "border-[#9E2A3B]" : "border-[#E5DCD5]"
            }`}
          />
          {errors.brandName && (
            <span className="mt-1.5 flex items-center gap-1 text-xs text-[#9E2A3B]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.brandName.message}
            </span>
          )}
        </label>

        {/* WhatsApp */}
        <label className="block">
          <span className="block text-xs font-semibold text-[#29252A] mb-1.5">
            Nomor WhatsApp <span className="text-[#9E2A3B]">*</span>
          </span>
          <input
            type="tel"
            inputMode="tel"
            placeholder="Contoh: 081234567890"
            {...register("whatsapp", {
              required: "Nomor WhatsApp wajib diisi.",
              pattern: {
                value: /^(\+?62|0)8\d{7,12}$/,
                message:
                  "Gunakan format nomor Indonesia yang valid (contoh: 0812xxxx atau +62812xxxx).",
              },
            })}
            className={`w-full px-4 py-3 text-sm font-mono tabular-nums bg-[#FAF7F2] border rounded-lg text-[#29252A] focus:outline-none focus:border-[#382333] ${
              errors.whatsapp ? "border-[#9E2A3B]" : "border-[#E5DCD5]"
            }`}
          />
          {errors.whatsapp && (
            <span className="mt-1.5 flex items-center gap-1 text-xs text-[#9E2A3B]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.whatsapp.message}
            </span>
          )}
        </label>

        {/* Jenis usaha */}
        <label className="block">
          <span className="block text-xs font-semibold text-[#29252A] mb-1.5">
            Jenis usaha <span className="text-[#9E2A3B]">*</span>
          </span>
          <select
            {...register("businessType", {
              required: "Pilih salah satu jenis usaha.",
            })}
            className={`w-full px-4 py-3 text-sm bg-[#FAF7F2] border rounded-lg text-[#29252A] focus:outline-none focus:border-[#382333] ${
              errors.businessType ? "border-[#9E2A3B]" : "border-[#E5DCD5]"
            }`}
          >
            <option value="">Pilih jenis usaha...</option>
            {BUSINESS_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.businessType && (
            <span className="mt-1.5 flex items-center gap-1 text-xs text-[#9E2A3B]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.businessType.message}
            </span>
          )}
        </label>

        {/* Model bulu mata */}
        <label className="block">
          <span className="block text-xs font-semibold text-[#29252A] mb-1.5">
            Model bulu mata yang diminati
          </span>
          <select
            {...register("selectedModel")}
            className="w-full px-4 py-3 text-sm bg-[#FAF7F2] border border-[#E5DCD5] rounded-lg text-[#29252A] focus:outline-none focus:border-[#382333]"
          >
            <option value="Ingin dikonsultasikan">
              Ingin dikonsultasikan terlebih dahulu
            </option>
            {products.map((item) => (
              <option key={item.id} value={`${item.name} (${item.id})`}>
                {item.name} ({item.id}) — {item.category}
              </option>
            ))}
            <option value="Beberapa model campuran">
              Beberapa model campuran
            </option>
            <option value="Referensi model khusus">
              Referensi model khusus (di luar katalog)
            </option>
          </select>
        </label>

        {/* Jumlah perkiraan pesanan */}
        <label className="block">
          <span className="block text-xs font-semibold text-[#29252A] mb-1.5">
            Perkiraan jumlah pesanan <span className="text-[#9E2A3B]">*</span>
          </span>
          <input
            type="text"
            placeholder="Contoh: 100 pasang / belum pasti"
            {...register("estimatedQuantity", {
              required: "Sampaikan perkiraan jumlah pesanan atau tulis belum pasti.",
            })}
            className={`w-full px-4 py-3 text-sm bg-[#FAF7F2] border rounded-lg text-[#29252A] focus:outline-none focus:border-[#382333] ${
              errors.estimatedQuantity ? "border-[#9E2A3B]" : "border-[#E5DCD5]"
            }`}
          />
          {errors.estimatedQuantity && (
            <span className="mt-1.5 flex items-center gap-1 text-xs text-[#9E2A3B]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.estimatedQuantity.message}
            </span>
          )}
        </label>

        {/* Kebutuhan private label */}
        <label className="block">
          <span className="block text-xs font-semibold text-[#29252A] mb-1.5">
            Kebutuhan private label
          </span>
          <select
            {...register("privateLabelNeed")}
            className="w-full px-4 py-3 text-sm bg-[#FAF7F2] border border-[#E5DCD5] rounded-lg text-[#29252A] focus:outline-none focus:border-[#382333]"
          >
            {PRIVATE_LABEL_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        {/* Kebutuhan desain kemasan */}
        <label className="block">
          <span className="block text-xs font-semibold text-[#29252A] mb-1.5">
            Kebutuhan desain kemasan
          </span>
          <select
            {...register("packagingDesignNeed")}
            className="w-full px-4 py-3 text-sm bg-[#FAF7F2] border border-[#E5DCD5] rounded-lg text-[#29252A] focus:outline-none focus:border-[#382333]"
          >
            <option value="Ingin konsultasi desain kemasan">
              Ingin konsultasi desain kemasan
            </option>
            <option value="Sudah memiliki desain sendiri">
              Sudah memiliki desain sendiri
            </option>
            <option value="Membutuhkan bantuan konsep & label">
              Membutuhkan bantuan konsep & label
            </option>
            <option value="Kemasan polos / standar saja">
              Kemasan polos / standar saja
            </option>
          </select>
        </label>
      </div>

      {/* Catatan tambahan */}
      <label className="block">
        <span className="block text-xs font-semibold text-[#29252A] mb-1.5">
          Catatan tambahan
        </span>
        <textarea
          rows={4}
          placeholder="Ceritakan referensi model, preferensi kemasan, atau pertanyaan lain..."
          {...register("notes")}
          className="w-full px-4 py-3 text-sm bg-[#FAF7F2] border border-[#E5DCD5] rounded-lg text-[#29252A] focus:outline-none focus:border-[#382333] resize-y"
        />
      </label>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-[#665D63] max-w-sm leading-relaxed">
          Data formulir diteruskan ke pesan WhatsApp dan tidak disimpan di server
          atau database.
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold bg-[#382333] text-[#FAF7F2] rounded-lg hover:bg-[#291825] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Tinjau & Kirim via WhatsApp</span>
        </button>
      </div>
    </form>
  );
}
