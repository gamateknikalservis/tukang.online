import { ArrowRight, CheckCircle2, ShieldCheck, Wrench } from 'lucide-react';
import { COMPANY_INFO, CORE_VALUES } from '../data/tukangData';

interface HeroSectionProps {
  onStartBooking: (mode: 'harian' | 'borongan') => void;
}

export default function HeroSection({ onStartBooking }: HeroSectionProps) {
  return (
    <section
      id="beranda"
      className="bg-gradient-to-br from-[#C2410C] via-[#EA580C] to-[#9A3412] text-white border-b border-[#9A3412]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <p className="text-xs sm:text-sm font-medium text-orange-100">
                <span>Dikelola {COMPANY_INFO.legalName}</span>
                <span aria-hidden="true" className="mx-2 text-orange-200/60">·</span>
                <span>Kudus &amp; Jepara</span>
                <span aria-hidden="true" className="mx-2 text-orange-200/60">·</span>
                <span>Berdiri {COMPANY_INFO.established}</span>
              </p>

              <h1
                className="font-display font-extrabold text-white tracking-tight leading-[1.12] max-w-2xl"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance' }}
              >
                Pesan tukang harian dan borongan dengan rincian biaya yang jujur.
              </h1>

              <p className="text-base sm:text-lg text-orange-50 leading-relaxed max-w-2xl">
                Semua perbaikan bangunan, renovasi ruangan, instalasi listrik, perpipaan, pengelasan, hingga perawatan peralatan teknis dirancang langsung mengikuti anggaran Anda—bukan menebak harga di akhir pekerjaan.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onStartBooking('borongan')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F172A] hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white shadow-sm"
                >
                  Hitung Sesuai Anggaran
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onStartBooking('harian')}
                  className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#9A3412] bg-white hover:bg-orange-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Pesan Tukang Harian
                </button>
              </div>
            </div>

            {/* Quiet Commitment Line */}
            <div className="pt-4 border-t border-white/25 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-orange-50">
              {CORE_VALUES.map((val) => (
                <span key={val.code} className="whitespace-nowrap font-semibold text-white">
                  {val.title}
                </span>
              ))}
            </div>
          </div>

          {/* Right Architectural Visual Blueprint Panel */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex-1 rounded-xl bg-[#0F172A] text-white p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-xl ring-1 ring-white/15">
              {/* Subtle Architectural Grid Pattern */}
              <svg
                aria-hidden="true"
                className="absolute inset-0 w-full h-full opacity-[0.1] pointer-events-none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <pattern
                    id="blueprint-grid"
                    width="32"
                    height="32"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 32 0 L 0 0 0 32"
                      fill="none"
                      stroke="#FDBA74"
                      strokeWidth="0.75"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#blueprint-grid)" />
              </svg>

              <div className="relative z-10 flex items-start justify-between gap-4 pb-5 border-b border-white/10">
                <div>
                  <p className="text-xs font-medium text-orange-200">
                    Contoh Transparansi Alokasi
                  </p>
                  <p className="font-display text-lg font-bold text-white mt-0.5">
                    Skema Anggaran Terbuka
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-orange-400 font-medium whitespace-nowrap">
                  0% Biaya Tersembunyi
                </span>
              </div>

              {/* Clean Architectural Isometric Illustration */}
              <div className="relative z-10 my-5 flex items-center justify-center">
                <svg
                  viewBox="0 0 360 175"
                  className="w-full h-auto max-h-44"
                  role="img"
                  aria-label="Ilustrasi teknis bangunan, instalasi pipa, kelistrikan, dan struktur baja"
                >
                  {/* Ground Isometric Plane */}
                  <polygon
                    points="180,152 332,96 180,44 28,96"
                    fill="#1E293B"
                    stroke="#F97316"
                    strokeOpacity="0.4"
                    strokeWidth="1.2"
                  />
                  {/* Building Base Left Face */}
                  <polygon
                    points="96,104 180,134 180,68 96,38"
                    fill="#0F172A"
                    stroke="#94A3B8"
                    strokeWidth="1.4"
                  />
                  {/* Building Right Face */}
                  <polygon
                    points="180,134 264,104 264,38 180,68"
                    fill="#1E293B"
                    stroke="#94A3B8"
                    strokeWidth="1.4"
                  />
                  {/* Roof Slab */}
                  <polygon
                    points="180,68 264,38 180,10 96,38"
                    fill="#EA580C"
                    fillOpacity="0.42"
                    stroke="#FB923C"
                    strokeWidth="1.8"
                  />
                  {/* Structural Grid Windows */}
                  <line x1="118" y1="54" x2="118" y2="104" stroke="#64748B" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="149" y1="65" x2="149" y2="116" stroke="#64748B" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="204" y1="64" x2="204" y2="118" stroke="#64748B" strokeWidth="1" />
                  <line x1="234" y1="53" x2="234" y2="107" stroke="#64748B" strokeWidth="1" />
                  {/* Pipe Line Callout */}
                  <polyline
                    points="264,88 296,88 296,112 316,112"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="2"
                  />
                  <circle cx="316" cy="112" r="3.5" fill="#38BDF8" />
                  {/* Electrical Line Callout */}
                  <polyline
                    points="96,76 62,76 62,56 44,56"
                    fill="none"
                    stroke="#FDBA74"
                    strokeWidth="2"
                  />
                  <circle cx="44" cy="56" r="3.5" fill="#FDBA74" />
                  {/* Dimension Marks */}
                  <text x="16" y="50" fill="#FED7AA" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                    Listrik &amp; Panel
                  </text>
                  <text x="275" y="128" fill="#BAE6FD" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                    Pipa &amp; Pompa
                  </text>
                  <text x="148" y="166" fill="#CBD5E1" fontSize="9" fontFamily="IBM Plex Mono, monospace">
                    Struktur · Atap · Sipil
                  </text>
                </svg>
              </div>

              {/* Mini Transparent Breakdown */}
              <div className="relative z-10 space-y-2.5 pt-4 border-t border-white/10 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-200 flex items-center gap-2">
                    <Wrench className="w-3.5 h-3.5 text-orange-400" />
                    Upah tukang harian terbuka
                  </span>
                  <span className="font-mono text-xs tabular-nums text-orange-200">
                    mulai Rp 125rb
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-200 flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-orange-400" />
                    Material dari Toko Bangunan Gama
                  </span>
                  <span className="font-mono text-xs tabular-nums text-orange-200">
                    harga langsung
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-200 flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-orange-400" />
                    Pembayaran termin sesuai progres
                  </span>
                  <span className="font-mono text-xs tabular-nums text-orange-200">
                    garansi 1–12 bln
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Trust & Proof Strip */}
      <div className="bg-[#7C2D12]/35 border-t border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
              {COMPANY_INFO.experienceYears} Thn
            </p>
            <p className="mt-1 text-sm text-orange-100">
              Pengalaman konstruksi, energi &amp; perawatan sejak {COMPANY_INFO.established}
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
              {COMPANY_INFO.totalManpower} Personel
            </p>
            <p className="mt-1 text-sm text-orange-100">
              Fitter, welder, supervisor, engineer &amp; tim K3 internal
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
              Rp 12 M+
            </p>
            <p className="mt-1 text-sm text-orange-100">
              Rekam jejak nilai proyek terbesar bersama BUMN &amp; swasta
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
              13 Unit
            </p>
            <p className="mt-1 text-sm text-orange-100">
              Peralatan las &amp; kerja berat milik sendiri siap mobilisasi
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
