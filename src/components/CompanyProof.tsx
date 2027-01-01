import { useMemo, useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import {
  COMPANY_INFO,
  COMPARISON_ROWS,
  EQUIPMENT_LIST,
  KEY_CLIENTS,
  MANPOWER_DATA,
  ORG_CHART,
  PROJECT_EXPERIENCES,
} from '../data/tukangData';

export default function CompanyProof() {
  const [projectFilter, setProjectFilter] = useState<'all' | 'ongoing' | 'completed'>('all');

  const visibleProjects = useMemo(() => {
    if (projectFilter === 'all') return PROJECT_EXPERIENCES;
    return PROJECT_EXPERIENCES.filter((p) => p.status === projectFilter);
  }, [projectFilter]);

  const ongoingCount = PROJECT_EXPERIENCES.filter((p) => p.status === 'ongoing').length;
  const completedCount = PROJECT_EXPERIENCES.filter((p) => p.status === 'completed').length;

  return (
    <>
      {/* Section 03: Transparent Comparison (Bold Signature Orange Band) */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-[#C2410C] via-[#EA580C] to-[#9A3412] text-white border-b border-[#9A3412]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold text-orange-100 mb-2">
              03. Mengapa Lebih Transparan
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Dirancang untuk memperbaiki kekurangan pemesanan tukang konvensional
            </h2>
            <p className="mt-2 text-sm sm:text-base text-orange-50">
              Bukan sekadar perantara aplikasi. Pekerjaan dijalankan oleh tim teknis berbadan hukum dengan toko bangunan dan peralatan kerja milik sendiri.
            </p>
          </div>

          <div className="bg-white border border-orange-300/60 rounded-xl overflow-hidden shadow-lg">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-orange-200 bg-[#FFF3E8] text-xs font-semibold text-[#7C2D12]">
                    <th className="py-3.5 px-5 min-w-[180px]">Aspek Layanan</th>
                    <th className="py-3.5 px-5 min-w-[260px] text-[#9A3412]">
                      tukang.online (GTS)
                    </th>
                    <th className="py-3.5 px-5 min-w-[240px] text-slate-600">
                      Cara Lama / Umumnya
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-orange-100 text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.aspect}>
                      <td className="py-4 px-5 font-semibold text-slate-900 align-top">
                        {row.aspect}
                      </td>
                      <td className="py-4 px-5 text-slate-900 align-top bg-[#FFF7ED]">
                        {row.tukangOnline}
                      </td>
                      <td className="py-4 px-5 text-slate-500 align-top">
                        {row.conventional}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Section 04: Experience / Track Record */}
      <section
        id="proyek"
        className="py-16 lg:py-20 bg-[#FFE8D6] border-b border-orange-200 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold text-[#9A3412] mb-2">
                04. Rekam Jejak Proyek 2007–2026
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Pengalaman menangani hunian, gedung, hingga infrastruktur energi
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-700">
                Data proyek nyata milik {COMPANY_INFO.legalName} dari sektor perumahan, konstruksi bangunan, kelistrikan, perpipaan, dan migas.
              </p>
            </div>

            <div className="inline-flex p-1 bg-orange-200/80 rounded-lg self-start shrink-0">
              <button
                type="button"
                onClick={() => setProjectFilter('all')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  projectFilter === 'all'
                    ? 'bg-[#C2410C] text-white shadow-sm'
                    : 'text-[#7C2D12] hover:text-slate-900'
                }`}
              >
                Semua ({PROJECT_EXPERIENCES.length})
              </button>
              <button
                type="button"
                onClick={() => setProjectFilter('ongoing')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  projectFilter === 'ongoing'
                    ? 'bg-[#C2410C] text-white shadow-sm'
                    : 'text-[#7C2D12] hover:text-slate-900'
                }`}
              >
                Berjalan ({ongoingCount})
              </button>
              <button
                type="button"
                onClick={() => setProjectFilter('completed')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  projectFilter === 'completed'
                    ? 'bg-[#C2410C] text-white shadow-sm'
                    : 'text-[#7C2D12] hover:text-slate-900'
                }`}
              >
                Selesai ({completedCount})
              </button>
            </div>
          </div>

          {/* Client Wordmarks Line */}
          <div className="mb-8 pb-6 border-b border-orange-200">
            <p className="text-xs font-medium text-[#7C2D12] mb-3">
              Dipercaya oleh klien dari sektor energi, konstruksi, kelistrikan &amp; properti:
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-slate-800">
              {KEY_CLIENTS.map((client) => (
                <span key={client} className="whitespace-nowrap">
                  {client}
                </span>
              ))}
            </div>
          </div>

          {/* Project Experience Table */}
          <div className="border border-orange-200 rounded-xl overflow-hidden bg-white shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-orange-200 bg-[#FFF3E8] text-xs font-semibold text-[#7C2D12]">
                    <th className="py-3 px-4 min-w-[230px]">Nama Proyek</th>
                    <th className="py-3 px-4 min-w-[190px]">Klien</th>
                    <th className="py-3 px-4 min-w-[150px] text-right">Nilai Kontrak</th>
                    <th className="py-3 px-4 whitespace-nowrap">Tahun</th>
                    <th className="py-3 px-4 min-w-[150px]">Lingkup</th>
                    <th className="py-3 px-4 whitespace-nowrap">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-orange-100 text-sm">
                  {visibleProjects.map((proj) => (
                    <tr key={`${proj.project}-${proj.period}`} className="hover:bg-[#FFF7ED]">
                      <td className="py-3 px-4 font-medium text-slate-900">
                        {proj.project}
                      </td>
                      <td className="py-3 px-4 text-slate-600">{proj.client}</td>
                      <td className="py-3 px-4 text-right font-mono text-xs sm:text-sm tabular-nums text-slate-900 whitespace-nowrap">
                        {proj.valueLabel}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs tabular-nums text-slate-600 whitespace-nowrap">
                        {proj.period}
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-600">
                        {proj.scope}
                      </td>
                      <td className="py-3 px-4 text-xs whitespace-nowrap">
                        <span
                          className={
                            proj.status === 'ongoing'
                              ? 'font-semibold text-[#EA580C]'
                              : 'font-medium text-slate-600'
                          }
                        >
                          {proj.status === 'ongoing' ? 'Berjalan' : 'Selesai'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Equipment & Toko Bangunan Gama Split */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-8 border border-orange-200 rounded-xl p-6 bg-[#FFF7ED] shadow-xs">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Peralatan Kerja Berat Milik Sendiri
              </h3>
              <p className="text-sm text-slate-700 mt-1 mb-5">
                Menekan biaya sewa pihak ketiga sehingga anggaran pelanggan lebih fokus pada kualitas hasil kerja.
              </p>

              <div className="overflow-x-auto bg-white border border-orange-200 rounded-lg">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-orange-200 bg-[#FFF3E8] text-xs font-semibold text-[#7C2D12]">
                      <th className="py-2.5 px-4">Nama Peralatan</th>
                      <th className="py-2.5 px-4">Asal</th>
                      <th className="py-2.5 px-4 text-center">Jumlah</th>
                      <th className="py-2.5 px-4">Kondisi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-orange-100">
                    {EQUIPMENT_LIST.map((eq) => (
                      <tr key={eq.no}>
                        <td className="py-3 px-4">
                          <div className="font-medium text-slate-900">{eq.name}</div>
                          <div className="text-xs text-slate-500 mt-0.5">{eq.usage}</div>
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-600 whitespace-nowrap">
                          {eq.brand}
                        </td>
                        <td className="py-3 px-4 text-center font-mono font-semibold tabular-nums text-slate-900 whitespace-nowrap">
                          {eq.qty} unit
                        </td>
                        <td className="py-3 px-4 text-xs font-medium text-emerald-700 whitespace-nowrap">
                          {eq.condition}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-xl bg-gradient-to-br from-[#C2410C] to-[#7C2D12] text-white p-6 sm:p-7 flex flex-col justify-between shadow-sm">
              <div className="space-y-4">
                <p className="text-xs font-semibold text-orange-100">
                  Suplai Material Terintegrasi
                </p>
                <h3 className="font-display text-xl font-bold leading-snug">
                  {COMPANY_INFO.materialStoreName}
                </h3>
                <p className="text-sm text-orange-50 leading-relaxed">
                  Belanja bahan bangunan langsung dari gudang &amp; toko kami sendiri dengan nota terbuka. Anda tetap bebas membandingkan harga atau membeli material secara mandiri.
                </p>
                <div className="pt-3 border-t border-white/20 text-xs text-orange-50 flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-orange-200 shrink-0 mt-0.5" />
                  <span>{COMPANY_INFO.workshopAddress}</span>
                </div>
              </div>

              <a
                href={COMPANY_INFO.materialStoreMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-slate-800 rounded-lg transition-colors"
              >
                Buka Lokasi di Google Maps
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 05: Company Profile, Manpower, Org & Legality */}
      <section
        id="tentang"
        className="py-16 lg:py-20 bg-[#FFF7ED] border-b border-orange-200 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold text-[#9A3412] mb-2">
              05. Legalitas, Tim &amp; Struktur Organisasi
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Dijalankan oleh tim resmi {COMPANY_INFO.legalName}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Berdiri tahun 2007 dengan nama CV Kharisma Saudara Mandiri dan meningkat menjadi PT. Gama Teknikal Servis pada tahun 2019.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Manpower Breakdown */}
            <div className="lg:col-span-5 bg-white border border-orange-200 rounded-xl p-6 shadow-xs">
              <div className="flex items-baseline justify-between pb-4 border-b border-orange-100">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Komposisi Tenaga Teknis
                </h3>
                <span className="font-mono text-sm font-semibold tabular-nums text-[#C2410C]">
                  Total {COMPANY_INFO.totalManpower} Personel
                </span>
              </div>

              <div className="divide-y divide-orange-100/70 text-sm mt-2">
                {MANPOWER_DATA.map((item) => (
                  <div
                    key={item.discipline}
                    className="py-2.5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <span className="text-slate-900 font-medium">{item.discipline}</span>
                      <span className="text-xs text-slate-400 ml-2">{item.group}</span>
                    </div>
                    <span className="font-mono font-semibold tabular-nums text-slate-900 whitespace-nowrap">
                      {item.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Organization Chart & Legal Info */}
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-white border border-orange-200 rounded-xl p-6 shadow-xs">
                <h3 className="font-display text-base font-bold text-slate-900 pb-4 border-b border-orange-100">
                  Struktur Manajemen &amp; Penanggung Jawab Proyek
                </h3>

                <div className="mt-5 space-y-4">
                  {/* Level 1 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {ORG_CHART.filter((p) => p.level === 1).map((person) => (
                      <div
                        key={person.name}
                        className="p-3.5 rounded-lg bg-[#C2410C] text-white"
                      >
                        <p className="text-xs text-orange-100">{person.role}</p>
                        <p className="font-display font-bold text-base mt-0.5">
                          {person.name}
                        </p>
                        {person.phone && (
                          <p className="font-mono text-xs text-orange-300 mt-1 tabular-nums">
                            {person.phone}
                          </p>
                        )}
                      </div>
                    ))}
                    <div className="p-3.5 rounded-lg bg-[#FFF7ED] border border-orange-200/80 flex flex-col justify-center">
                      <p className="text-xs font-medium text-slate-600">Visi Perusahaan</p>
                      <p className="text-sm font-semibold text-slate-900 mt-0.5">
                        Menjadi mitra Engineering, Procurement &amp; Construction yang profesional.
                      </p>
                    </div>
                  </div>

                  {/* Level 2 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {ORG_CHART.filter((p) => p.level === 2).map((person) => (
                      <div
                        key={person.name}
                        className="p-3.5 rounded-lg border border-slate-200 bg-slate-50"
                      >
                        <p className="text-xs text-slate-500">{person.role}</p>
                        <p className="font-semibold text-sm text-slate-900 mt-0.5">
                          {person.name}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Level 3 */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {ORG_CHART.filter((p) => p.level === 3).map((person) => (
                      <div
                        key={person.name}
                        className="p-3 rounded-lg border border-slate-200 bg-white"
                      >
                        <p className="text-xs text-slate-500">{person.role}</p>
                        <p className="font-semibold text-sm text-slate-900 mt-0.5">
                          {person.name}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Level 4 */}
                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600">
                    <span className="font-semibold text-slate-900">Project PIC:</span>
                    {ORG_CHART.filter((p) => p.level === 4).map((person) => (
                      <span key={person.name}>{person.name}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Official Legality Summary */}
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <h3 className="font-display text-base font-bold text-slate-900 pb-4 border-b border-slate-200">
                  Dokumen Legalitas Usaha (PMDN)
                </h3>
                <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                  <div>
                    <dt className="text-xs text-slate-500">Nomor Induk Berusaha (NIB)</dt>
                    <dd className="font-mono font-semibold tabular-nums text-slate-900 mt-0.5">
                      {COMPANY_INFO.nib}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">NPWP Badan Usaha</dt>
                    <dd className="font-mono font-semibold tabular-nums text-slate-900 mt-0.5">
                      {COMPANY_INFO.npwp}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Akta Notaris</dt>
                    <dd className="text-slate-900 mt-0.5">{COMPANY_INFO.notary}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Kode KBLI</dt>
                    <dd className="font-mono text-slate-900 mt-0.5 tabular-nums">
                      {COMPANY_INFO.kbli}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
