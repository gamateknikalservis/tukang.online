import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ExternalLink,
  HardHat,
  Trash2,
} from 'lucide-react';
import {
  COMPANY_INFO,
  PARTNER_SPECIALTIES,
  PartnerRegistrationRecord,
} from '../data/tukangData';
import {
  buildWhatsAppPartnerUrl,
  generatePartnerId,
  isValidIndonesianPhone,
} from '../utils/format';
import WhatsAppIcon from './WhatsAppIcon';

const PARTNER_STORAGE_KEY = 'tukang_online_partners_v1';

const EXPERIENCE_OPTIONS = [
  'Kurang dari 1 tahun',
  '1 – 3 tahun',
  '3 – 5 tahun',
  'Lebih dari 5 tahun',
];

const TOOL_OPTIONS = [
  'Membawa alat kerja lengkap',
  'Membawa alat kerja dasar',
  'Belum memiliki alat pribadi',
];

export default function PartnerRegistration() {
  const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>([
    'Tukang Bangunan Civil',
  ]);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [domicile, setDomicile] = useState('');
  const [experience, setExperience] = useState(EXPERIENCE_OPTIONS[2]);
  const [workScheme, setWorkScheme] =
    useState<PartnerRegistrationRecord['workScheme']>('Harian & Borongan');
  const [toolStatus, setToolStatus] = useState(TOOL_OPTIONS[1]);
  const [expectedDailyRate, setExpectedDailyRate] = useState('');
  const [portfolioNote, setPortfolioNote] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [latestSubmitted, setLatestSubmitted] =
    useState<PartnerRegistrationRecord | null>(null);

  const [savedApplications, setSavedApplications] = useState<
    PartnerRegistrationRecord[]
  >(() => {
    try {
      const raw = window.localStorage.getItem(PARTNER_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(
        PARTNER_STORAGE_KEY,
        JSON.stringify(savedApplications)
      );
    } catch {
      // Ignore storage errors silently
    }
  }, [savedApplications]);

  const toggleSpecialty = (label: string) => {
    setSelectedSpecialties((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (selectedSpecialties.length === 0) {
      setError('Pilih minimal 1 keahlian tukang yang Anda kuasai.');
      return;
    }
    if (fullName.trim().length < 2) {
      setError('Mohon isi nama lengkap Anda.');
      return;
    }
    if (!isValidIndonesianPhone(phone)) {
      setError('Nomor WhatsApp / telepon tidak valid (contoh: 081234567890).');
      return;
    }
    if (domicile.trim().length < 3) {
      setError('Mohon isi kota atau kecamatan domisili Anda.');
      return;
    }
    if (!agreed) {
      setError('Mohon centang persetujuan standar kerja 3 ON – 2 NO.');
      return;
    }

    const record: PartnerRegistrationRecord = {
      id: generatePartnerId(),
      createdAt: new Date().toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      fullName: fullName.trim(),
      phone: phone.trim(),
      domicile: domicile.trim(),
      specialties: selectedSpecialties,
      experience,
      workScheme,
      toolStatus,
      expectedDailyRate: expectedDailyRate.trim(),
      portfolioNote: portfolioNote.trim(),
    };

    setSavedApplications((prev) => [record, ...prev]);
    setLatestSubmitted(record);
    setFullName('');
    setPhone('');
    setDomicile('');
    setExpectedDailyRate('');
    setPortfolioNote('');
    setAgreed(false);
  };

  const handleDelete = (id: string) => {
    setSavedApplications((prev) => prev.filter((item) => item.id !== id));
    if (latestSubmitted?.id === id) {
      setLatestSubmitted(null);
    }
  };

  return (
    <section
      id="daftar-tukang"
      className="py-16 lg:py-20 bg-[#FFE8D6] border-b border-orange-200 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-bold text-[#9A3412] mb-2">
                07. Pendaftaran Mitra Tukang
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Gabung bersama tim {COMPANY_INFO.brandName}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                Terbuka bagi tukang berpengalaman maupun tenaga terampil di bidang konstruksi bangunan, kayu, interior, pengelasan, taman, dan aluminium untuk proyek harian maupun borongan di bawah manajemen {COMPANY_INFO.legalName}.
              </p>
            </div>

            <div className="bg-white border border-orange-200 rounded-xl p-6 space-y-4 shadow-xs">
              <div className="flex items-center gap-2.5 text-slate-900 font-display font-bold text-base">
                <HardHat className="w-5 h-5 text-[#C2410C]" />
                Keuntungan Menjadi Mitra
              </div>
              <ul className="space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C2410C] shrink-0 mt-0.5" />
                  <span>Upah harian dan termin borongan dibayar tepat waktu &amp; transparan.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C2410C] shrink-0 mt-0.5" />
                  <span>Akses proyek hunian, ruko, gedung, hingga industri bersama tim GTS.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C2410C] shrink-0 mt-0.5" />
                  <span>Dukungan peralatan kerja berat &amp; material dari Toko Bangunan Gama.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C2410C] shrink-0 mt-0.5" />
                  <span>Pembinaan keselamatan kerja (K3 / HSE) &amp; jenjang mandor/supervisor.</span>
                </li>
              </ul>
            </div>

            {/* Saved Applications History (if any) */}
            {savedApplications.length > 0 && (
              <div className="bg-white border border-orange-200 rounded-xl p-5 space-y-3 shadow-xs">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  Riwayat Pendaftaran di Perangkat Ini ({savedApplications.length})
                </h3>
                <div className="space-y-2.5">
                  {savedApplications.map((app) => (
                    <div
                      key={app.id}
                      className="p-3 rounded-lg bg-[#FFF7ED] border border-orange-200/80 text-xs space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-semibold text-[#9A3412]">
                          {app.id}
                        </span>
                        <span className="text-slate-500">{app.createdAt}</span>
                      </div>
                      <p className="font-semibold text-slate-900 text-sm">
                        {app.fullName}
                      </p>
                      <p className="text-slate-600">
                        {app.specialties.join(' · ')}
                      </p>
                      <div className="pt-1.5 flex items-center gap-2">
                        <a
                          href={buildWhatsAppPartnerUrl(app)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-md"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                          Kirim Ulang WA
                        </a>
                        <button
                          type="button"
                          onClick={() => handleDelete(app.id)}
                          aria-label={`Hapus pendaftaran ${app.fullName}`}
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

          {/* Right Form Column */}
          <div className="lg:col-span-7 bg-white border border-orange-200 rounded-xl p-6 sm:p-8 shadow-sm">
            {latestSubmitted ? (
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-emerald-700" />
                  </div>
                  <div>
                    <p className="text-xs font-mono font-semibold text-emerald-700">
                      Pendaftaran Tercatat · {latestSubmitted.id}
                    </p>
                    <h3 className="font-display text-xl font-bold text-slate-900 mt-0.5">
                      Terima kasih, {latestSubmitted.fullName}!
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      Kirimkan data pendaftaran Anda ke WhatsApp resmi {COMPANY_INFO.legalName} agar tim kami dapat segera menghubungi untuk verifikasi dan penempatan proyek.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-orange-100 text-sm">
                  <div>
                    <dt className="text-xs text-slate-500">Keahlian Dipilih</dt>
                    <dd className="font-semibold text-slate-900 mt-0.5">
                      {latestSubmitted.specialties.join(', ')}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">No. WhatsApp</dt>
                    <dd className="font-mono font-semibold tabular-nums text-slate-900 mt-0.5">
                      {latestSubmitted.phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Domisili / Area</dt>
                    <dd className="text-slate-900 mt-0.5">{latestSubmitted.domicile}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Skema &amp; Pengalaman</dt>
                    <dd className="text-slate-900 mt-0.5">
                      {latestSubmitted.workScheme} · {latestSubmitted.experience}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppPartnerUrl(latestSubmitted)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[220px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-lg transition-colors"
                  >
                    <WhatsAppIcon className="w-5 h-5 shrink-0" />
                    Kirim Data Pendaftaran via WA
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setLatestSubmitted(null)}
                    className="px-5 py-3 text-sm font-semibold text-slate-800 border border-slate-300 hover:border-slate-900 rounded-lg cursor-pointer"
                  >
                    Daftarkan Tukang Lain
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Formulir Pendaftaran Tukang
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Boleh memilih lebih dari satu keahlian sesuai pengalaman lapangan Anda.
                  </p>
                </div>

                {/* Specialty Multi-Select Grid */}
                <div className="space-y-2.5">
                  <span className="block text-sm font-semibold text-slate-900">
                    1. Bidang keahlian tukang *
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {PARTNER_SPECIALTIES.map((spec) => {
                      const active = selectedSpecialties.includes(spec.label);
                      return (
                        <button
                          key={spec.id}
                          type="button"
                          onClick={() => toggleSpecialty(spec.label)}
                          aria-pressed={active}
                          className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer flex items-start gap-3 ${
                            active
                              ? 'border-[#C2410C] bg-[#FFF7ED]'
                              : 'border-slate-200 bg-white hover:border-orange-300'
                          }`}
                        >
                          <span
                            className={`mt-0.5 w-4 h-4 rounded-xs border flex items-center justify-center shrink-0 ${
                              active
                                ? 'bg-[#C2410C] border-[#C2410C] text-white'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {active && <Check className="w-3 h-3 stroke-[3]" />}
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-slate-900 leading-snug">
                              {spec.label}
                            </span>
                            <span className="block text-xs text-slate-500 mt-0.5 leading-snug">
                              {spec.examples}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Identity Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label
                      htmlFor="partner-name"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Nama lengkap *
                    </label>
                    <input
                      id="partner-name"
                      type="text"
                      required
                      placeholder="Contoh: Slamet Riyadi"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="partner-phone"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      No. WhatsApp aktif *
                    </label>
                    <input
                      id="partner-phone"
                      type="tel"
                      required
                      placeholder="0812xxxxxxxx"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="partner-domicile"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Domisili / area kerja siap dipanggil *
                    </label>
                    <input
                      id="partner-domicile"
                      type="text"
                      required
                      placeholder="Contoh: Nalumsari, Jepara / Kudus"
                      value={domicile}
                      onChange={(e) => setDomicile(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="partner-exp"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Lama pengalaman kerja
                    </label>
                    <select
                      id="partner-exp"
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
                    >
                      {EXPERIENCE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Scheme & Tools */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="partner-scheme"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Skema kerja diminati
                    </label>
                    <select
                      id="partner-scheme"
                      value={workScheme}
                      onChange={(e) =>
                        setWorkScheme(
                          e.target.value as PartnerRegistrationRecord['workScheme']
                        )
                      }
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
                    >
                      <option value="Harian & Borongan">Harian &amp; Borongan</option>
                      <option value="Harian">Harian saja</option>
                      <option value="Borongan">Borongan saja</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="partner-tools"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Ketersediaan alat pribadi
                    </label>
                    <select
                      id="partner-tools"
                      value={toolStatus}
                      onChange={(e) => setToolStatus(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
                    >
                      {TOOL_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Rate & Portfolio */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="partner-rate"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Ekspektasi upah harian (opsional)
                    </label>
                    <input
                      id="partner-rate"
                      type="text"
                      placeholder="Contoh: Rp 180.000 / hari"
                      value={expectedDailyRate}
                      onChange={(e) => setExpectedDailyRate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="partner-portfolio"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Pengalaman proyek terakhir (opsional)
                    </label>
                    <input
                      id="partner-portfolio"
                      type="text"
                      placeholder="Misal: renovasi rumah 2 lantai di Kudus"
                      value={portfolioNote}
                      onChange={(e) => setPortfolioNote(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
                    />
                  </div>
                </div>

                <label className="flex items-start gap-3 cursor-pointer text-xs sm:text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#C2410C] focus:ring-[#C2410C]"
                  />
                  <span>
                    Saya bersedia bekerja jujur, rapi, tepat waktu, serta mematuhi prinsip <strong>3 ON – 2 NO</strong> (ON Specification, ON Time, ON Budget, NO Accident, NO Complain).
                  </span>
                </label>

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
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
                >
                  Daftar sebagai Mitra Tukang
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
