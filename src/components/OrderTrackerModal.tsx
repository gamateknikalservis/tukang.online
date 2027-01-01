import { useState } from 'react';
import { ExternalLink, Printer, Trash2, X } from 'lucide-react';
import { COMPANY_INFO, SavedOrder } from '../data/tukangData';
import { buildWhatsAppOrderUrl, formatRupiah } from '../utils/format';
import WhatsAppIcon from './WhatsAppIcon';

interface OrderTrackerModalProps {
  open: boolean;
  onClose: () => void;
  orders: SavedOrder[];
  onDeleteOrder: (orderId: string) => void;
  onCreateNew: () => void;
}

export default function OrderTrackerModal({
  open,
  onClose,
  orders,
  onDeleteOrder,
  onCreateNew,
}: OrderTrackerModalProps) {
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  if (!open) return null;

  const selectedOrder =
    orders.find((o) => o.id === selectedOrderId) ?? orders[0] ?? null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
    >
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-4xl max-h-[88vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 no-print">
          <div>
            <h2
              id="order-modal-title"
              className="font-display text-lg font-bold text-slate-900"
            >
              Riwayat Pesanan &amp; Cetak Ringkasan RAB
            </h2>
            <p className="text-xs text-slate-500">
              Tersimpan otomatis di perangkat Anda. Kirim ulang ke WhatsApp atau cetak untuk arsip.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela pesanan"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {orders.length === 0 ? (
            <div className="py-12 text-center space-y-4">
              <p className="font-display text-base font-bold text-slate-900">
                Belum ada pesanan tersimpan
              </p>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Gunakan kalkulator tukang harian atau borongan sesuai anggaran untuk membuat rincian estimasi dan menyimpannya di sini.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onCreateNew();
                }}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-lg cursor-pointer"
              >
                Buat Estimasi Pertama
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Order List Sidebar */}
              <div className="md:col-span-5 space-y-2.5 no-print">
                {orders.map((ord) => {
                  const active = selectedOrder?.id === ord.id;
                  return (
                    <button
                      key={ord.id}
                      type="button"
                      onClick={() => setSelectedOrderId(ord.id)}
                      className={`w-full text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#EA580C] bg-[#FFF7ED]/70'
                          : 'border-slate-200 bg-white hover:border-slate-400'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="font-mono font-semibold text-slate-900">
                          {ord.id}
                        </span>
                        <span>{ord.createdAt}</span>
                      </div>
                      <p className="text-sm font-semibold text-slate-900 mt-1 line-clamp-2">
                        {ord.title}
                      </p>
                      <div className="mt-2 flex items-center justify-between gap-2 text-xs">
                        <span className="text-slate-600">{ord.status}</span>
                        <span className="font-mono font-semibold tabular-nums text-slate-900">
                          {formatRupiah(ord.totalEstimate)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected Order Printable Slip */}
              {selectedOrder && (
                <div
                  id="printable-rab"
                  className="md:col-span-7 border border-slate-200 rounded-xl p-5 sm:p-6 bg-white space-y-5"
                >
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
                    <div>
                      <p className="font-display font-extrabold text-lg text-slate-900">
                        tukang<span className="text-[#EA580C]">.online</span>
                      </p>
                      <p className="text-xs text-slate-500">
                        {COMPANY_INFO.legalName} · NIB {COMPANY_INFO.nib}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-sm font-bold text-slate-900">
                        {selectedOrder.id}
                      </p>
                      <p className="text-xs text-slate-500">{selectedOrder.createdAt}</p>
                    </div>
                  </div>

                  {/* Stepper Status */}
                  <div className="grid grid-cols-4 gap-2 text-center text-[11px] pb-3 border-b border-slate-100">
                    {(
                      [
                        'Menunggu Konfirmasi',
                        'Survei Lokasi',
                        'Pengerjaan',
                        'Selesai',
                      ] as const
                    ).map((step, idx) => {
                      const activeIdx = [
                        'Menunggu Konfirmasi',
                        'Survei Lokasi',
                        'Pengerjaan',
                        'Selesai',
                      ].indexOf(selectedOrder.status);
                      const reached = idx <= activeIdx;
                      return (
                        <div key={step} className="space-y-1.5">
                          <div
                            className={`h-1.5 rounded-full ${
                              reached ? 'bg-[#EA580C]' : 'bg-slate-200'
                            }`}
                          />
                          <span
                            className={
                              reached
                                ? 'font-semibold text-slate-900 block leading-tight'
                                : 'text-slate-400 block leading-tight'
                            }
                          >
                            {step}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <dt className="text-slate-500">Nama Pemesan</dt>
                      <dd className="font-semibold text-slate-900 mt-0.5">
                        {selectedOrder.customerName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Telepon / WhatsApp</dt>
                      <dd className="font-mono font-semibold tabular-nums text-slate-900 mt-0.5">
                        {selectedOrder.customerPhone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Lokasi Pekerjaan</dt>
                      <dd className="text-slate-900 mt-0.5">{selectedOrder.location}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Rencana Mulai</dt>
                      <dd className="font-mono text-slate-900 mt-0.5 tabular-nums">
                        {selectedOrder.scheduleDate}
                      </dd>
                    </div>
                  </dl>

                  <div className="pt-3 border-t border-slate-200 space-y-2 text-xs">
                    <p className="font-semibold text-slate-900">
                      Rincian Transparan — {selectedOrder.title}
                    </p>
                    {selectedOrder.summaryLines.map((line) => (
                      <div key={line.label} className="flex justify-between gap-4">
                        <span className="text-slate-600">{line.label}</span>
                        <span className="font-mono font-medium tabular-nums text-slate-900 text-right whitespace-nowrap">
                          {line.value}
                        </span>
                      </div>
                    ))}
                    <div className="pt-3 mt-3 border-t border-slate-200 flex justify-between items-baseline">
                      <span className="text-sm font-bold text-slate-900">
                        Estimasi Total
                      </span>
                      <span className="font-mono text-lg font-bold tabular-nums text-slate-900">
                        {formatRupiah(selectedOrder.totalEstimate)}
                      </span>
                    </div>
                  </div>

                  {selectedOrder.notes && (
                    <div className="p-3 rounded-lg bg-slate-50 text-xs text-slate-700">
                      <span className="font-semibold text-slate-900">Catatan: </span>
                      {selectedOrder.notes}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2.5 pt-2 no-print">
                    <a
                      href={buildWhatsAppOrderUrl(selectedOrder)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-lg"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      Kirim ke WhatsApp
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      Cetak
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteOrder(selectedOrder.id);
                        setSelectedOrderId(null);
                      }}
                      aria-label="Hapus pesanan ini"
                      className="inline-flex items-center justify-center px-3 py-2.5 text-xs font-semibold text-red-700 border border-red-200 hover:bg-red-50 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
