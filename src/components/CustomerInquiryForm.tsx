import { ChangeEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  Building2,
  Check,
  CheckCircle2,
  ExternalLink,
  Hammer,
  Package,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  COMPANY_INFO,
  CustomerInquiryRecord,
  InquiryType,
  MATERIAL_CATEGORIES,
} from '../data/tukangData';
import {
  buildWhatsAppInquiryUrl,
  generateInquiryId,
  isValidIndonesianPhone,
} from '../utils/format';
import WhatsAppIcon from './WhatsAppIcon';

const INQUIRY_STORAGE_KEY = 'tukang_online_inquiries_v1';

const BUILDING_TYPES = [
  'Rumah Hunian',
  'Ruko / Tempat Usaha',
  'Gedung / Kantor',
  'Sekolah / Fasilitas Umum',
  'Gudang / Workshop',
];

const FLOOR_OPTIONS = ['1 Lantai', '2 Lantai', '3+ Lantai / Bertingkat'];

const DESIGN_STYLES = [
  'Minimalis Modern',
  'Tropis / Asri',
  'Klasik / Elegan',
  'Industrial / Fungsional',
  'Sesuai Gambaran / Sketsa Pribadi',
];

const BUDGET_OPTIONS = [
  'Di bawah Rp 10 juta',
  'Rp 10 juta – Rp 50 juta',
  'Rp 50 juta – Rp 150 juta',
  'Rp 150 juta – Rp 500 juta',
  'Di atas Rp 500 juta',
  'Belum pasti / minta dibantu hitung RAB',
];

const TYPE_OPTIONS: {
  id: InquiryType;
  label: string;
  desc: string;
  icon: typeof Package;
}[] = [
  {
    id: 'material',
    label: 'Cari Material Bangunan',
    desc: 'Penawaran harga & pengiriman langsung dari Toko Bangunan Gama.',
    icon: Package,
  },
  {
    id: 'renovasi',
    label: 'Renovasi Bangunan',
    desc: 'Perombakan dapur, kamar mandi, atap, fasad, atau tambah ruang.',
    icon: Hammer,
  },
  {
    id: 'bangun_baru',
    label: 'Bangun dari Nol',
    desc: 'Wujudkan rumah, ruko, gedung, atau sekolah sesuai gambaran Anda.',
    icon: Building2,
  },
];

export default function CustomerInquiryForm() {
  const [type, setType] = useState<InquiryType>('bangun_baru');
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [deliveryOption, setDeliveryOption] = useState(
    'Antar langsung ke lokasi proyek'
  );
  const [buildingType, setBuildingType] = useState(BUILDING_TYPES[0]);
  const [areaEstimate, setAreaEstimate] = useState('');
  const [floors, setFloors] = useState(FLOOR_OPTIONS[0]);
  const [designStyle, setDesignStyle] = useState(DESIGN_STYLES[0]);
  const [budgetRange, setBudgetRange] = useState(BUDGET_OPTIONS[2]);
  const [targetTimeline, setTargetTimeline] = useState('');
  const [visionDescription, setVisionDescription] = useState('');
  const [attachmentNames, setAttachmentNames] = useState<string[]>([]);

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<CustomerInquiryRecord | null>(null);

  const [savedInquiries, setSavedInquiries] = useState<CustomerInquiryRecord[]>(
    () => {
      try {
        const raw = window.localStorage.getItem(INQUIRY_STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    }
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(
        INQUIRY_STORAGE_KEY,
        JSON.stringify(savedInquiries)
      );
    } catch {
      // Ignore storage quota errors silently
    }
  }, [savedInquiries]);

  const toggleMaterial = (cat: string) => {
    setSelectedMaterials((prev) =>
      prev.includes(cat) ? prev.filter((item) => item !== cat) : [...prev, cat]
    );
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setAttachmentNames(files.slice(0, 5).map((f) => f.name));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (customerName.trim().length < 2) {
      setError('Mohon isi nama lengkap Anda.');
      return;
    }
    if (!isValidIndonesianPhone(phone)) {
      setError('Nomor WhatsApp / telepon tidak valid (contoh: 081234567890).');
      return;
    }
    if (location.trim().length < 4) {
      setError('Mohon isi alamat atau kota lokasi pengiriman / pembangunan.');
      return;
    }
    if (type === 'material' && selectedMaterials.length === 0 && visionDescription.trim().length < 5) {
      setError('Pilih minimal 1 kategori material atau tulis daftar barang yang dibutuhkan.');
      return;
    }
    if (visionDescription.trim().length < 10) {
      setError(
        type === 'material'
          ? 'Tuliskan rincian jenis / jumlah material yang dicari agar tim dapat menghitung penawaran.'
          : 'Ceritakan singkat gambaran, ukuran, atau keinginan bangunan/renovasi Anda.'
      );
      return;
    }

    const record: CustomerInquiryRecord = {
      id: generateInquiryId(),
      createdAt: new Date().toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      type,
      customerName: customerName.trim(),
      phone: phone.trim(),
      location: location.trim(),
      budgetRange,
      buildingType,
      areaEstimate: areaEstimate.trim(),
      floors,
      designStyle,
      selectedMaterials,
      deliveryOption,
      targetTimeline: targetTimeline.trim(),
      visionDescription: visionDescription.trim(),
      attachmentNames,
    };

    setSavedInquiries((prev) => [record, ...prev]);
    setSubmitted(record);
    setVisionDescription('');
    setAttachmentNames([]);
  };

  const handleDelete = (id: string) => {
    setSavedInquiries((prev) => prev.filter((item) => item.id !== id));
    if (submitted?.id === id) setSubmitted(null);
  };

  const getTypeLabel = (t: InquiryType) =>
    t === 'material'
      ? 'Cari Material'
      : t === 'renovasi'
      ? 'Renovasi Bangunan'
      : 'Bangun dari Nol';

  return (
    <section
      id="konsultasi-custom"
      className="py-16 lg:py-20 bg-[#FFE8D6] border-b border-orange-200 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-bold text-[#9A3412] mb-2">
            03. Formulir Kebutuhan Konsumen
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Cari material, renovasi, atau bangun dari nol sesuai gambaran Anda
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-700">
            Sampaikan daftar bahan bangunan atau cerita rencana rumah/gedung impian Anda. Tim teknis {COMPANY_INFO.legalName} &amp; {COMPANY_INFO.materialStoreName} akan menyiapkan estimasi harga dan rekomendasi terbaik.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Form Column */}
          <div className="lg:col-span-8 bg-white border border-orange-200 rounded-xl p-6 sm:p-8 shadow-sm">
            {submitted ? (
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-emerald-700" />
                  </div>
                  <div>
                    <p className="text-xs font-mono font-semibold text-emerald-700">
                      Permintaan Tersimpan · {submitted.id}
                    </p>
                    <h3 className="font-display text-xl font-bold text-slate-900 mt-0.5">
                      Permintaan {getTypeLabel(submitted.type)} siap dikirim
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      Klik tombol di bawah untuk langsung mengirim rincian gambaran Anda ke WhatsApp resmi kami. Jika ada foto/sketsa denah, Anda dapat langsung melampirkannya di ruang chat.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-orange-100 text-sm">
                  <div>
                    <dt className="text-xs text-slate-500">Pemesan</dt>
                    <dd className="font-semibold text-slate-900 mt-0.5">
                      {submitted.customerName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">No. WhatsApp</dt>
                    <dd className="font-mono font-semibold tabular-nums text-slate-900 mt-0.5">
                      {submitted.phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Lokasi</dt>
                    <dd className="text-slate-900 mt-0.5">{submitted.location}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Perkiraan Anggaran</dt>
                    <dd className="text-slate-900 mt-0.5">{submitted.budgetRange}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-slate-500">Gambaran / Daftar Kebutuhan</dt>
                    <dd className="text-slate-800 mt-1 whitespace-pre-line">
                      {submitted.visionDescription}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppInquiryUrl(submitted)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[230px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-lg transition-colors"
                  >
                    <WhatsAppIcon className="w-5 h-5 shrink-0" />
                    Kirim Gambaran via WhatsApp
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="px-5 py-3 text-sm font-semibold text-slate-800 border border-slate-300 hover:border-slate-900 rounded-lg cursor-pointer"
                  >
                    Buat Permintaan Baru
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Step 1: Choose Need Type */}
                <div className="space-y-2.5">
                  <span className="block text-sm font-semibold text-slate-900">
                    1. Apa yang sedang Anda butuhkan?
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {TYPE_OPTIONS.map((opt) => {
                      const Icon = opt.icon;
                      const active = type === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setType(opt.id);
                            setError(null);
                          }}
                          className={`text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                            active
                              ? 'border-[#C2410C] bg-[#FFF7ED]'
                              : 'border-slate-200 bg-white hover:border-orange-300'
                          }`}
                        >
                          <Icon
                            className={`w-5 h-5 mb-2 ${
                              active ? 'text-[#C2410C]' : 'text-slate-500'
                            }`}
                          />
                          <div className="text-sm font-bold text-slate-900 leading-snug">
                            {opt.label}
                          </div>
                          <div className="text-xs text-slate-500 mt-1 leading-snug">
                            {opt.desc}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Conditional Details */}
                {type === 'material' ? (
                  <div className="space-y-4 pt-4 border-t border-slate-200">
                    <div>
                      <span className="block text-sm font-semibold text-slate-900 mb-2">
                        2. Pilih kategori material yang dicari
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {MATERIAL_CATEGORIES.map((cat) => {
                          const active = selectedMaterials.includes(cat);
                          return (
                            <button
                              key={cat}
                              type="button"
                              onClick={() => toggleMaterial(cat)}
                              aria-pressed={active}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#C2410C] text-white border-[#C2410C]'
                                  : 'bg-white text-slate-700 border-slate-200 hover:border-orange-300'
                              }`}
                            >
                              {active && <Check className="w-3 h-3 stroke-[3]" />}
                              {cat}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="inq-delivery"
                          className="block text-xs font-semibold text-slate-700 mb-1"
                        >
                          Pengambilan / pengiriman
                        </label>
                        <select
                          id="inq-delivery"
                          value={deliveryOption}
                          onChange={(e) => setDeliveryOption(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#EA580C]"
                        >
                          <option value="Antar langsung ke lokasi proyek">
                            Antar langsung ke lokasi proyek
                          </option>
                          <option value="Ambil sendiri di Toko Bangunan Gama">
                            Ambil sendiri di Toko Bangunan Gama
                          </option>
                          <option value="Masih tanya harga & stok dulu">
                            Masih tanya harga &amp; stok dulu
                          </option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="inq-budget-mat"
                          className="block text-xs font-semibold text-slate-700 mb-1"
                        >
                          Perkiraan anggaran belanja
                        </label>
                        <select
                          id="inq-budget-mat"
                          value={budgetRange}
                          onChange={(e) => setBudgetRange(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#EA580C]"
                        >
                          {BUDGET_OPTIONS.map((b) => (
                            <option key={b} value={b}>
                              {b}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 pt-4 border-t border-slate-200">
                    <span className="block text-sm font-semibold text-slate-900">
                      2. Detail awal bangunan &amp; konsep impian
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label
                          htmlFor="inq-btype"
                          className="block text-xs font-semibold text-slate-700 mb-1"
                        >
                          Jenis bangunan
                        </label>
                        <select
                          id="inq-btype"
                          value={buildingType}
                          onChange={(e) => setBuildingType(e.target.value)}
                          className="w-full px-3 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#EA580C]"
                        >
                          {BUILDING_TYPES.map((bt) => (
                            <option key={bt} value={bt}>
                              {bt}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="inq-area"
                          className="block text-xs font-semibold text-slate-700 mb-1"
                        >
                          Perkiraan luas (m²)
                        </label>
                        <input
                          id="inq-area"
                          type="text"
                          placeholder="Misal: 72 m² atau 6×12 m"
                          value={areaEstimate}
                          onChange={(e) => setAreaEstimate(e.target.value)}
                          className="w-full px-3 py-2.5 text-sm text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:border-[#EA580C]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="inq-floors"
                          className="block text-xs font-semibold text-slate-700 mb-1"
                        >
                          Jumlah lantai
                        </label>
                        <select
                          id="inq-floors"
                          value={floors}
                          onChange={(e) => setFloors(e.target.value)}
                          className="w-full px-3 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#EA580C]"
                        >
                          {FLOOR_OPTIONS.map((f) => (
                            <option key={f} value={f}>
                              {f}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="inq-style"
                          className="block text-xs font-semibold text-slate-700 mb-1"
                        >
                          Gaya / konsep yang diinginkan
                        </label>
                        <select
                          id="inq-style"
                          value={designStyle}
                          onChange={(e) => setDesignStyle(e.target.value)}
                          className="w-full px-3 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#EA580C]"
                        >
                          {DESIGN_STYLES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="inq-budget"
                          className="block text-xs font-semibold text-slate-700 mb-1"
                        >
                          Perkiraan anggaran Anda
                        </label>
                        <select
                          id="inq-budget"
                          value={budgetRange}
                          onChange={(e) => setBudgetRange(e.target.value)}
                          className="w-full px-3 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#EA580C]"
                        >
                          {BUDGET_OPTIONS.map((b) => (
                            <option key={b} value={b}>
                              {b}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Vision Description */}
                <div className="space-y-2">
                  <label
                    htmlFor="inq-vision"
                    className="block text-sm font-semibold text-slate-900"
                  >
                    {type === 'material'
                      ? '3. Tulis daftar barang, ukuran, atau merek yang diinginkan *'
                      : '3. Ceritakan gambaran, denah, atau keinginan Anda *'}
                  </label>
                  <textarea
                    id="inq-vision"
                    rows={4}
                    required
                    placeholder={
                      type === 'material'
                        ? 'Contoh: 50 sak semen Gresik, 20 batang besi 10mm SNI, 30 dus keramik lantai 60x60 motif putih polos, pipa PVC AW 3 inch 10 batang...'
                        : 'Contoh: Mau bangun rumah 2 lantai ukuran tanah 7×14 m, lantai 1 ada 2 kamar tidur, ruang tamu terbuka, dapur dan carport. Lantai 2 untuk 2 kamar anak dan jemuran tertutup. Mohon saran desain & RAB sesuai anggaran.'
                    }
                    value={visionDescription}
                    onChange={(e) => setVisionDescription(e.target.value)}
                    className="w-full px-3.5 py-3 text-sm text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C] leading-relaxed"
                  />
                </div>

                {/* Optional Reference Attachment */}
                <div className="space-y-2">
                  <label
                    htmlFor="inq-files"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#7C2D12] bg-[#FFF7ED] border border-orange-200 hover:border-[#EA580C] rounded-lg cursor-pointer"
                  >
                    <Upload className="w-4 h-4" />
                    Tandai foto lokasi / sketsa denah (opsional)
                  </label>
                  <input
                    id="inq-files"
                    type="file"
                    multiple
                    accept="image/*,.pdf"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                  {attachmentNames.length > 0 && (
                    <p className="text-xs text-slate-600">
                      File dicatat: <span className="font-medium text-slate-900">{attachmentNames.join(', ')}</span> (akan diingatkan untuk dilampirkan langsung saat chat WhatsApp).
                    </p>
                  )}
                </div>

                {/* Contact Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Nama lengkap *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      placeholder="Contoh: Ibu Siti Rahayu"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:border-[#EA580C]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      No. WhatsApp aktif *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      required
                      placeholder="0812xxxxxxxx"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:border-[#EA580C]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-loc"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Alamat / lokasi proyek atau kirim *
                    </label>
                    <input
                      id="inq-loc"
                      type="text"
                      required
                      placeholder="Contoh: Tunggul Pandean, Nalumsari, Jepara"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:border-[#EA580C]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-timeline"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Target waktu mulai (opsional)
                    </label>
                    <input
                      id="inq-timeline"
                      type="text"
                      placeholder="Contoh: Minggu depan / bulan depan"
                      value={targetTimeline}
                      onChange={(e) => setTargetTimeline(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:border-[#EA580C]"
                    />
                  </div>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors cursor-pointer"
                >
                  Simpan &amp; Konsultasikan Sekarang
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Helpful Process & History */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-orange-200 rounded-xl p-6 space-y-4 shadow-xs">
              <h3 className="font-display text-base font-bold text-slate-900">
                Alur Layanan dari Gambaran Anda
              </h3>
              <ol className="space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs font-bold text-white bg-[#C2410C] w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    <strong className="text-slate-900">Kirim kebutuhan / gambaran</strong> — daftar material atau cerita rencana renovasi &amp; bangun baru.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs font-bold text-white bg-[#C2410C] w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    <strong className="text-slate-900">Survei &amp; hitung RAB</strong> — tim kami memetakan spesifikasi, volume, dan harga material Toko Bangunan Gama.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs font-bold text-white bg-[#C2410C] w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <span>
                    <strong className="text-slate-900">Penyesuaian anggaran</strong> — rincian diselaraskan dengan dana Anda sebelum mulai bekerja.
                  </span>
                </li>
              </ol>
            </div>

            {savedInquiries.length > 0 && (
              <div className="bg-white border border-orange-200 rounded-xl p-5 space-y-3 shadow-xs">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  Permintaan Tersimpan ({savedInquiries.length})
                </h3>
                <div className="space-y-2.5">
                  {savedInquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="p-3 rounded-lg bg-[#FFF7ED] border border-orange-200/80 text-xs space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-semibold text-[#9A3412]">
                          {inq.id}
                        </span>
                        <span className="text-slate-500">{inq.createdAt}</span>
                      </div>
                      <p className="font-semibold text-slate-900 text-sm">
                        {getTypeLabel(inq.type)} · {inq.customerName}
                      </p>
                      <p className="text-slate-600 line-clamp-2">
                        {inq.visionDescription}
                      </p>
                      <div className="pt-1.5 flex items-center gap-2">
                        <a
                          href={buildWhatsAppInquiryUrl(inq)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-md"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                          Kirim Ulang WA
                        </a>
                        <button
                          type="button"
                          onClick={() => handleDelete(inq.id)}
                          aria-label={`Hapus permintaan ${inq.id}`}
                          className="inline-flex items-center justify-center p-1.5 text-red-700 border border-red-200 hover:bg-red-50 rounded-md cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
