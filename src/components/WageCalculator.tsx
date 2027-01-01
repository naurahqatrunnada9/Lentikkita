import { useMemo, useState } from "react";
import { AlertCircle, Plus, RotateCcw, Trash2 } from "lucide-react";
import { formatCurrencyIDR, formatNumberID } from "../utils/formatCurrency";
import { useToast } from "./Toast";

interface ArtisanRow {
  id: string;
  name: string;
  submitted: string;
  rejected: string;
  rate: string;
}

const INITIAL_ROWS: ArtisanRow[] = [
  {
    id: "row-1",
    name: "Pengrajin A (Contoh)",
    submitted: "260",
    rejected: "10",
    rate: "1500",
  },
];

interface RowComputed {
  submittedNum: number;
  rejectedNum: number;
  rateNum: number;
  accepted: number;
  totalWage: number;
  errors: string[];
}

function evaluateRow(row: ArtisanRow): RowComputed {
  const errors: string[] = [];
  const submittedNum = Number(row.submitted);
  const rejectedNum = Number(row.rejected);
  const rateNum = Number(row.rate);

  if (row.submitted.trim() === "" || Number.isNaN(submittedNum) || submittedNum < 0) {
    errors.push("Jumlah diserahkan tidak boleh negatif.");
  }
  if (row.rejected.trim() === "" || Number.isNaN(rejectedNum) || rejectedNum < 0) {
    errors.push("Jumlah tidak memenuhi kriteria tidak boleh negatif.");
  }
  if (
    !Number.isNaN(submittedNum) &&
    !Number.isNaN(rejectedNum) &&
    submittedNum >= 0 &&
    rejectedNum > submittedNum
  ) {
    errors.push("Jumlah tidak memenuhi kriteria melebihi jumlah diserahkan.");
  }
  if (row.rate.trim() === "" || Number.isNaN(rateNum) || rateNum <= 0) {
    errors.push("Tarif per pasang harus berupa angka positif.");
  }

  const valid = errors.length === 0;
  const accepted = valid ? submittedNum - rejectedNum : 0;
  const totalWage = valid ? accepted * rateNum : 0;

  return {
    submittedNum: Number.isNaN(submittedNum) ? 0 : submittedNum,
    rejectedNum: Number.isNaN(rejectedNum) ? 0 : rejectedNum,
    rateNum: Number.isNaN(rateNum) ? 0 : rateNum,
    accepted,
    totalWage,
    errors,
  };
}

export function WageCalculator() {
  const [rows, setRows] = useState<ArtisanRow[]>(INITIAL_ROWS);
  const { showToast } = useToast();

  const evaluations = useMemo(() => rows.map(evaluateRow), [rows]);

  const totals = useMemo(() => {
    return evaluations.reduce(
      (acc, item) => ({
        submitted: acc.submitted + Math.max(0, item.submittedNum),
        rejected: acc.rejected + Math.max(0, item.rejectedNum),
        accepted: acc.accepted + item.accepted,
        wage: acc.wage + item.totalWage,
      }),
      { submitted: 0, rejected: 0, accepted: 0, wage: 0 }
    );
  }, [evaluations]);

  const updateRow = (
    id: string,
    field: keyof Omit<ArtisanRow, "id">,
    value: string
  ) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
  };

  const addRow = () => {
    const nextIndex = rows.length + 1;
    const label = String.fromCharCode(64 + ((nextIndex - 1) % 26) + 1);
    setRows((prev) => [
      ...prev,
      {
        id: `row-${Date.now()}-${nextIndex}`,
        name: `Pengrajin ${label}`,
        submitted: "100",
        rejected: "0",
        rate: "1500",
      },
    ]);
  };

  const removeRow = (id: string) => {
    if (rows.length <= 1) return;
    setRows((prev) => prev.filter((row) => row.id !== id));
  };

  const resetRows = () => {
    setRows(INITIAL_ROWS);
    showToast("Simulasi dikembalikan ke contoh awal.");
  };

  const hasAnyError = evaluations.some((e) => e.errors.length > 0);

  return (
    <div className="bg-white border border-[#E5DCD5] rounded-2xl overflow-hidden">
      {/* Header & Honest Disclaimer */}
      <div className="px-6 sm:px-8 py-6 border-b border-[#E5DCD5] flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#FAF7F2]">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#A96F83] mb-1">
            Simulasi — bukan catatan pembayaran resmi
          </p>
          <h3 className="font-display text-2xl font-medium text-[#29252A]">
            Kalkulator Simulasi Produksi & Upah per Pasang
          </h3>
          <p className="text-sm text-[#665D63] mt-1">
            Ilustrasi transparansi perhitungan: Jumlah Diterima × Tarif per Pasang.
            Angka awal hanya contoh tampilan, bukan tarif aktual LentikKita.
          </p>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={addRow}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold bg-[#382333] text-[#FAF7F2] rounded-lg hover:bg-[#291825] transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Tambah Baris</span>
          </button>
          <button
            type="button"
            onClick={resetRows}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold border border-[#E5DCD5] text-[#382333] rounded-lg hover:bg-[#F3E5E8] transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E5DCD5] text-xs font-semibold text-[#665D63] bg-[#FDFBF8]">
              <th className="py-3.5 pl-8 pr-3">Nama / Kode Pengrajin</th>
              <th className="py-3.5 px-3">Diserahkan (pasang)</th>
              <th className="py-3.5 px-3">Tidak Memenuhi (pasang)</th>
              <th className="py-3.5 px-3">Tarif / Pasang (Rp)</th>
              <th className="py-3.5 px-3 text-right">Diterima</th>
              <th className="py-3.5 px-3 text-right">Total Upah Simulasi</th>
              <th className="py-3.5 pl-2 pr-6 text-right w-14">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0E8E1]">
            {rows.map((row, idx) => {
              const calc = evaluations[idx];
              return (
                <tr key={row.id} className="align-top">
                  <td className="py-4 pl-8 pr-3">
                    <input
                      type="text"
                      value={row.name}
                      onChange={(e) => updateRow(row.id, "name", e.target.value)}
                      aria-label="Nama atau kode pengrajin"
                      placeholder="Contoh: Pengrajin A"
                      className="w-full min-w-[160px] px-3 py-2 text-sm bg-[#FAF7F2] border border-[#E5DCD5] rounded-lg text-[#29252A] focus:outline-none focus:border-[#382333]"
                    />
                    {calc.errors.length > 0 && (
                      <div className="mt-2 space-y-1">
                        {calc.errors.map((err) => (
                          <p
                            key={err}
                            className="flex items-start gap-1.5 text-xs text-[#9E2A3B]"
                          >
                            <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                            <span>{err}</span>
                          </p>
                        ))}
                      </div>
                    )}
                  </td>
                  <td className="py-4 px-3">
                    <input
                      type="number"
                      min="0"
                      step="1"
                      inputMode="numeric"
                      value={row.submitted}
                      onChange={(e) => updateRow(row.id, "submitted", e.target.value)}
                      aria-label="Jumlah pasang diserahkan"
                      className="w-32 px-3 py-2 text-sm font-mono tabular-nums bg-[#FAF7F2] border border-[#E5DCD5] rounded-lg text-[#29252A] focus:outline-none focus:border-[#382333]"
                    />
                  </td>
                  <td className="py-4 px-3">
                    <input
                      type="number"
                      min="0"
                      step="1"
                      inputMode="numeric"
                      value={row.rejected}
                      onChange={(e) => updateRow(row.id, "rejected", e.target.value)}
                      aria-label="Jumlah pasang tidak memenuhi kriteria"
                      className="w-32 px-3 py-2 text-sm font-mono tabular-nums bg-[#FAF7F2] border border-[#E5DCD5] rounded-lg text-[#29252A] focus:outline-none focus:border-[#382333]"
                    />
                  </td>
                  <td className="py-4 px-3">
                    <input
                      type="number"
                      min="1"
                      step="100"
                      inputMode="numeric"
                      value={row.rate}
                      onChange={(e) => updateRow(row.id, "rate", e.target.value)}
                      aria-label="Tarif upah per pasang dalam rupiah"
                      className="w-36 px-3 py-2 text-sm font-mono tabular-nums bg-[#FAF7F2] border border-[#E5DCD5] rounded-lg text-[#29252A] focus:outline-none focus:border-[#382333]"
                    />
                  </td>
                  <td className="py-4 px-3 text-right font-mono text-sm tabular-nums text-[#29252A] pt-6">
                    {calc.errors.length === 0 ? (
                      `${formatNumberID(calc.accepted)} psg`
                    ) : (
                      <span className="text-[#9E2A3B]">—</span>
                    )}
                  </td>
                  <td className="py-4 px-3 text-right font-mono text-sm font-medium tabular-nums text-[#382333] pt-6">
                    {calc.errors.length === 0 ? (
                      formatCurrencyIDR(calc.totalWage)
                    ) : (
                      <span className="text-[#9E2A3B]">Periksa input</span>
                    )}
                  </td>
                  <td className="py-4 pl-2 pr-6 text-right pt-5">
                    <button
                      type="button"
                      onClick={() => removeRow(row.id)}
                      disabled={rows.length <= 1}
                      aria-label={`Hapus baris ${row.name}`}
                      className="p-2 rounded-lg text-[#665D63] hover:text-[#9E2A3B] hover:bg-[#F3E5E8] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#665D63] transition-colors"
                    >
                      <Trash2 className="w-4 h-4" strokeWidth={1.75} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile / Tablet Stacked Editor */}
      <div className="lg:hidden divide-y divide-[#E5DCD5]">
        {rows.map((row, idx) => {
          const calc = evaluations[idx];
          return (
            <div key={row.id} className="p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <input
                  type="text"
                  value={row.name}
                  onChange={(e) => updateRow(row.id, "name", e.target.value)}
                  aria-label="Nama atau kode pengrajin"
                  className="flex-1 px-3 py-2 text-sm font-medium bg-[#FAF7F2] border border-[#E5DCD5] rounded-lg text-[#29252A] focus:outline-none focus:border-[#382333]"
                />
                <button
                  type="button"
                  onClick={() => removeRow(row.id)}
                  disabled={rows.length <= 1}
                  aria-label={`Hapus baris ${row.name}`}
                  className="p-2 rounded-lg border border-[#E5DCD5] text-[#665D63] hover:text-[#9E2A3B] disabled:opacity-30"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="block">
                  <span className="block text-xs text-[#665D63] mb-1">
                    Diserahkan (pasang)
                  </span>
                  <input
                    type="number"
                    min="0"
                    inputMode="numeric"
                    value={row.submitted}
                    onChange={(e) => updateRow(row.id, "submitted", e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#FAF7F2] border border-[#E5DCD5] rounded-lg text-[#29252A] focus:outline-none focus:border-[#382333]"
                  />
                </label>
                <label className="block">
                  <span className="block text-xs text-[#665D63] mb-1">
                    Tidak memenuhi
                  </span>
                  <input
                    type="number"
                    min="0"
                    inputMode="numeric"
                    value={row.rejected}
                    onChange={(e) => updateRow(row.id, "rejected", e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#FAF7F2] border border-[#E5DCD5] rounded-lg text-[#29252A] focus:outline-none focus:border-[#382333]"
                  />
                </label>
                <label className="block">
                  <span className="block text-xs text-[#665D63] mb-1">
                    Tarif / pasang (Rp)
                  </span>
                  <input
                    type="number"
                    min="1"
                    step="100"
                    inputMode="numeric"
                    value={row.rate}
                    onChange={(e) => updateRow(row.id, "rate", e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#FAF7F2] border border-[#E5DCD5] rounded-lg text-[#29252A] focus:outline-none focus:border-[#382333]"
                  />
                </label>
              </div>

              {calc.errors.length > 0 && (
                <div className="space-y-1">
                  {calc.errors.map((err) => (
                    <p
                      key={err}
                      className="flex items-start gap-1.5 text-xs text-[#9E2A3B]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                      <span>{err}</span>
                    </p>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between pt-3 border-t border-[#F0E8E1] text-sm">
                <span className="text-[#665D63]">
                  Diterima:{" "}
                  <strong className="font-mono tabular-nums text-[#29252A]">
                    {calc.errors.length === 0
                      ? `${formatNumberID(calc.accepted)} psg`
                      : "—"}
                  </strong>
                </span>
                <span className="font-mono tabular-nums font-semibold text-[#382333]">
                  {calc.errors.length === 0
                    ? formatCurrencyIDR(calc.totalWage)
                    : "Periksa input"}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary Footer */}
      <div className="px-6 sm:px-8 py-6 bg-[#F3E5E8]/60 border-t border-[#E5DCD5]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs text-[#665D63]">Total Diserahkan</p>
            <p className="font-mono text-lg font-medium tabular-nums text-[#29252A] mt-1">
              {formatNumberID(totals.submitted)} psg
            </p>
          </div>
          <div>
            <p className="text-xs text-[#665D63]">Tidak Memenuhi Kriteria</p>
            <p className="font-mono text-lg font-medium tabular-nums text-[#29252A] mt-1">
              {formatNumberID(totals.rejected)} psg
            </p>
          </div>
          <div>
            <p className="text-xs text-[#665D63]">Total Diterima</p>
            <p className="font-mono text-lg font-medium tabular-nums text-[#29252A] mt-1">
              {formatNumberID(totals.accepted)} psg
            </p>
          </div>
          <div>
            <p className="text-xs text-[#665D63]">Total Upah Simulasi</p>
            <p className="font-mono text-xl font-semibold tabular-nums text-[#382333] mt-1">
              {formatCurrencyIDR(totals.wage)}
            </p>
          </div>
        </div>
        <p className="mt-5 text-xs text-[#665D63] leading-relaxed">
          {hasAnyError
            ? "Terdapat baris dengan input yang belum sesuai validasi. Baris tersebut tidak dihitung pada total di atas."
            : "Simulasi berjalan sepenuhnya di perangkat Anda tanpa menyimpan data, tidak menerbitkan slip pembayaran resmi, dan tidak menggantikan administrasi internal."}
        </p>
      </div>
    </div>
  );
}
