import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import {
  SERVICES_CATALOG,
  ServiceCategory,
  ServiceItem,
} from '../data/tukangData';
import { formatRupiah } from '../utils/format';

interface ServiceCatalogProps {
  onSelectService: (service: ServiceItem) => void;
}

const CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'Semua Layanan' },
  { id: 'harian', label: 'Perbaikan Harian' },
  { id: 'renovasi', label: 'Renovasi & Bangun' },
  { id: 'elektrikal_pipa', label: 'Listrik & Pipa' },
  { id: 'las_mesin', label: 'Las & Peralatan' },
];

export default function ServiceCatalog({ onSelectService }: ServiceCatalogProps) {
  const [category, setCategory] = useState<ServiceCategory>('all');
  const [query, setQuery] = useState('');

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES_CATALOG.filter((item) => {
      const matchCat = category === 'all' || item.category === category;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [category, query]);

  return (
    <section
      id="layanan"
      className="py-16 lg:py-20 bg-[#FFF7ED] border-b border-orange-200 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold text-[#9A3412] mb-2">
              02. Katalog Layanan Terpadu
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Perbaikan bangunan hingga perawatan peralatan teknis satu pintu
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-700">
              Klik layanan di bawah untuk langsung mengisi kalkulator harian atau borongan sesuai kebutuhan Anda.
            </p>
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#C2410C] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari: atap bocor, pompa, las..."
              aria-label="Cari layanan"
              className="w-full pl-10 pr-4 py-2.5 text-sm text-slate-900 bg-white border border-orange-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
            />
          </div>
        </div>

        {/* Interactive Category Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                category === cat.id
                  ? 'bg-[#C2410C] text-white'
                  : 'bg-[#FFE8D6] text-[#7C2D12] hover:bg-[#FED7AA]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Asymmetric / Clean Service Grid */}
        {filteredServices.length === 0 ? (
          <div className="py-12 text-center border border-orange-200 rounded-xl bg-white">
            <p className="text-sm font-medium text-slate-700">
              Layanan "{query}" tidak ditemukan di kategori ini.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('all');
              }}
              className="mt-3 text-sm font-semibold text-[#C2410C] hover:underline cursor-pointer"
            >
              Tampilkan semua layanan
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between p-6 rounded-xl border border-orange-200 bg-white hover:border-[#EA580C] transition-colors shadow-xs"
              >
                <div>
                  {/* Quiet unboxed metadata line */}
                  <div className="text-xs text-slate-500 mb-3">
                    <span>{service.categoryLabel}</span>
                    <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
                    <span className="font-medium text-slate-700">
                      {service.mode === 'harian' ? 'Skema Harian' : 'Borongan / Anggaran'}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-slate-900 leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-base font-bold tabular-nums text-slate-900">
                      {formatRupiah(service.startingPrice)}{' '}
                      <span className="text-xs font-normal text-slate-500">
                        {service.priceUnit}
                      </span>
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {service.estimatedDuration} · {service.warranty}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#EA580C] hover:text-[#C2410C] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Pilih
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="mt-10 pt-6 border-t border-orange-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-slate-700">
            Mencari daftar material tertentu atau punya gambaran rumah / bangunan sendiri?
          </p>
          <a
            href="#konsultasi-custom"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C2410C] hover:text-[#9A3412] whitespace-nowrap shrink-0"
          >
            Isi Formulir Material, Renovasi &amp; Bangun Baru
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
