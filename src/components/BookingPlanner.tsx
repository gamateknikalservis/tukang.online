import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  ExternalLink,
  MapPin,
  Minus,
  Plus,
  Printer,
  ShieldCheck,
  User,
} from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import {
  BookingMode,
  COMPANY_INFO,
  MaterialQuality,
  RENOVATION_SCOPES,
  SavedOrder,
  WORKER_ROLES,
} from '../data/tukangData';
import {
  buildWhatsAppOrderUrl,
  formatCompactRupiah,
  formatRupiah,
  generateOrderId,
  isValidIndonesianPhone,
} from '../utils/format';

interface BookingPlannerProps {
  activeMode: BookingMode;
  onModeChange: (mode: BookingMode) => void;
  preselectedRoleId: string | null;
  preselectedScopeId: string | null;
  preselectedLabel: string | null;
  onOrderCreated: (order: SavedOrder) => void;
  onOpenOrders: () => void;
}

const BUDGET_PRESETS = [
  { label: 'Rp 3 Jt', value: 3_000_000 },
  { label: 'Rp 10 Jt', value: 10_000_000 },
  { label: 'Rp 25 Jt', value: 25_000_000 },
  { label: 'Rp 75 Jt', value: 75_000_000 },
  { label: 'Rp 200 Jt', value: 200_000_000 },
];

const HEAVY_TOOL_OPTIONS = [
  { id: 'none', label: 'Tanpa alat berat khusus (peralatan standar tukang)', pricePerDay: 0 },
  { id: 'welding', label: 'Mesin Las Miller® Big Blue® 600X CC (milik GTS)', pricePerDay: 450000 },
  { id: 'compressor', label: 'Airman Compressor PDS 185 S (milik GTS)', pricePerDay: 550000 },
  { id: 'coldcutter', label: 'Cold Cutter & Bolt Tightening (milik GTS)', pricePerDay: 350000 },
];

function getTomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export default function BookingPlanner({
  activeMode,
  onModeChange,
  preselectedRoleId,
  preselectedScopeId,
  preselectedLabel,
  onOrderCreated,
  onOpenOrders,
}: BookingPlannerProps) {
  // === HARIAN STATE ===
  const [roleCounts, setRoleCounts] = useState<Record<string, number>>({
    'tukang-sipil': 1,
    helper: 1,
  });
  const [days, setDays] = useState<number>(2);
  const [materialSourceHarian, setMaterialSourceHarian] = useState<'gama' | 'customer'>('customer');
  const [includeSupervisor, setIncludeSupervisor] = useState<boolean>(false);
  const [selectedToolId, setSelectedToolId] = useState<string>('none');

  // === BORONGAN (BUDGET-FIRST) STATE ===
  const [scopeId, setScopeId] = useState<string>(RENOVATION_SCOPES[0].id);
  const [budget, setBudget] = useState<number>(15_000_000);
  const [quality, setQuality] = useState<MaterialQuality>('standar');
  const [materialSourceBorongan, setMaterialSourceBorongan] = useState<'gama' | 'customer'>('gama');
  const [surveyFirst, setSurveyFirst] = useState<boolean>(true);

  // === CUSTOMER FORM STATE ===
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [location, setLocation] = useState('');
  const [scheduleDate, setScheduleDate] = useState(getTomorrowIso());
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedOrder, setSubmittedOrder] = useState<SavedOrder | null>(null);

  // Apply external preselection from ServiceCatalog
  useEffect(() => {
    if (preselectedRoleId) {
      setRoleCounts({ [preselectedRoleId]: 1 });
      if (preselectedLabel) {
        setNotes(`Kebutuhan layanan: ${preselectedLabel}`);
      }
      setSubmittedOrder(null);
    }
  }, [preselectedRoleId, preselectedLabel]);

  useEffect(() => {
    if (preselectedScopeId) {
      setScopeId(preselectedScopeId);
      const found = RENOVATION_SCOPES.find((s) => s.id === preselectedScopeId);
      if (found && budget < found.minRecommendedBudget) {
        setBudget(found.minRecommendedBudget * 2);
      }
      if (preselectedLabel) {
        setNotes(`Kebutuhan layanan: ${preselectedLabel}`);
      }
      setSubmittedOrder(null);
    }
  }, [preselectedScopeId, preselectedLabel]);

  // === HARIAN CALCULATIONS ===
  const selectedRolesList = useMemo(() => {
    return WORKER_ROLES.filter((role) => (roleCounts[role.id] ?? 0) > 0).map((role) => ({
      ...role,
      qty: roleCounts[role.id] ?? 0,
      subtotal: role.dailyRate * (roleCounts[role.id] ?? 0) * days,
    }));
  }, [roleCounts, days]);

  const totalWorkers = useMemo(
    () => selectedRolesList.reduce((acc, r) => acc + r.qty, 0),
    [selectedRolesList]
  );

  const laborTotalHarian = useMemo(
    () => selectedRolesList.reduce((acc, r) => acc + r.subtotal, 0),
    [selectedRolesList]
  );

  const supervisorCostHarian = useMemo(() => {
    if (!includeSupervisor) return 0;
    const supervisorRole = WORKER_ROLES.find((r) => r.id === 'supervisor');
    return supervisorRole ? supervisorRole.dailyRate * days : 0;
  }, [includeSupervisor, days]);

  const toolCostHarian = useMemo(() => {
    const found = HEAVY_TOOL_OPTIONS.find((t) => t.id === selectedToolId);
    return found ? found.pricePerDay * days : 0;
  }, [selectedToolId, days]);

  const mobilizationFeeHarian = totalWorkers > 0 ? 75000 : 0;
  const totalHarian =
    laborTotalHarian + supervisorCostHarian + toolCostHarian + mobilizationFeeHarian;

  // === BORONGAN CALCULATIONS ===
  const activeScope = useMemo(
    () => RENOVATION_SCOPES.find((s) => s.id === scopeId) ?? RENOVATION_SCOPES[0],
    [scopeId]
  );

  const boronganBreakdown = useMemo(() => {
    const safeBudget = Math.max(500_000, budget);
    const effectiveMaterialShare =
      materialSourceBorongan === 'gama' ? activeScope.materialShare : 0;
    const laborAdj =
      materialSourceBorongan === 'gama'
        ? activeScope.laborShare
        : activeScope.laborShare + 0.14;
    const toolAdj =
      materialSourceBorongan === 'gama'
        ? activeScope.toolShare
        : activeScope.toolShare + 0.04;
    const totalWeight =
      laborAdj +
      effectiveMaterialShare +
      toolAdj +
      activeScope.supervisionShare +
      activeScope.reserveShare;

    const labor = Math.round((safeBudget * laborAdj) / totalWeight);
    const material = Math.round((safeBudget * effectiveMaterialShare) / totalWeight);
    const tools = Math.round((safeBudget * toolAdj) / totalWeight);
    const supervision = Math.round((safeBudget * activeScope.supervisionShare) / totalWeight);
    const reserve = safeBudget - (labor + material + tools + supervision);

    const ratePerUnit = activeScope.baseRatePerUnit[quality];
    const effectiveProductionValue =
      materialSourceBorongan === 'gama' ? labor + material : labor * 1.95;
    const estVolume = Math.max(1, Math.round(effectiveProductionValue / ratePerUnit));
    const estDurationDays = Math.max(
      activeScope.baseDurationDays,
      Math.round(
        activeScope.baseDurationDays *
          Math.pow(safeBudget / activeScope.minRecommendedBudget, 0.42)
      )
    );

    let tierIndex = 0;
    if (safeBudget >= activeScope.minRecommendedBudget * 8) tierIndex = 2;
    else if (safeBudget >= activeScope.minRecommendedBudget * 3) tierIndex = 1;

    const termin1 = Math.round(safeBudget * 0.3);
    const termin2 = Math.round(safeBudget * 0.4);
    const termin3 = Math.round(safeBudget * 0.25);
    const termin4 = safeBudget - (termin1 + termin2 + termin3);

    return {
      labor,
      material,
      tools,
      supervision,
      reserve,
      laborPct: Math.round((labor / safeBudget) * 100),
      materialPct: Math.round((material / safeBudget) * 100),
      toolsPct: Math.round((tools / safeBudget) * 100),
      supervisionPct: Math.round((supervision / safeBudget) * 100),
      reservePct: Math.round((reserve / safeBudget) * 100),
      estVolume,
      estDurationDays,
      deliverableTier: activeScope.deliverablesByTier[tierIndex],
      termin: [
        { label: 'Termin 1 (DP Material & Mobilisasi · 30%)', amount: termin1 },
        { label: 'Termin 2 (Progres Fisik 50% · 40%)', amount: termin2 },
        { label: 'Termin 3 (Serah Terima Kerja · 25%)', amount: termin3 },
        { label: `Retensi Garansi ${activeScope.warrantyMonths} Bln (5%)`, amount: termin4 },
      ],
      isBelowMin: safeBudget < activeScope.minRecommendedBudget,
    };
  }, [activeScope, budget, quality, materialSourceBorongan]);

  const updateRoleCount = (roleId: string, delta: number) => {
    setRoleCounts((prev) => {
      const current = prev[roleId] ?? 0;
      const role = WORKER_ROLES.find((r) => r.id === roleId);
      const max = role?.availableCount ?? 10;
      const next = Math.max(0, Math.min(max, current + delta));
      return { ...prev, [roleId]: next };
    });
    setSubmittedOrder(null);
  };

  const handleBudgetInput = (raw: string) => {
    const digits = raw.replace(/[^\d]/g, '');
    const parsed = digits ? parseInt(digits, 10) : 0;
    setBudget(Math.min(1_000_000_000, parsed));
    setSubmittedOrder(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (activeMode === 'harian' && totalWorkers === 0) {
      setFormError('Pilih minimal 1 tenaga tukang terlebih dahulu.');
      return;
    }
    if (activeMode === 'borongan' && budget < 500_000) {
      setFormError('Masukkan estimasi anggaran minimal Rp 500.000.');
      return;
    }
    if (customerName.trim().length < 2) {
      setFormError('Mohon isi nama lengkap pemesan.');
      return;
    }
    if (!isValidIndonesianPhone(customerPhone)) {
      setFormError('Nomor telepon / WhatsApp tidak valid (contoh: 081234567890).');
      return;
    }
    if (location.trim().length < 5) {
      setFormError('Mohon cantumkan alamat atau kota lokasi pekerjaan.');
      return;
    }

    const summaryLines =
      activeMode === 'harian'
        ? [
            ...selectedRolesList.map((r) => ({
              label: `${r.title} (${r.qty} org × ${days} hr)`,
              value: formatRupiah(r.subtotal),
            })),
            ...(includeSupervisor
              ? [
                  {
                    label: `Supervisor / Mandor (${days} hr)`,
                    value: formatRupiah(supervisorCostHarian),
                  },
                ]
              : []),
            ...(toolCostHarian > 0
              ? [
                  {
                    label: `Alat Berat (${HEAVY_TOOL_OPTIONS.find((t) => t.id === selectedToolId)?.label})`,
                    value: formatRupiah(toolCostHarian),
                  },
                ]
              : []),
            {
              label: 'Mobilisasi & Perlengkapan Dasar',
              value: formatRupiah(mobilizationFeeHarian),
            },
            {
              label: 'Sumber Material',
              value:
                materialSourceHarian === 'gama'
                  ? 'Suplai Toko Bangunan Gama (sesuai nota riil)'
                  : 'Disediakan sendiri oleh customer',
            },
          ]
        : [
            { label: 'Kategori Pekerjaan', value: activeScope.label },
            {
              label: 'Kualitas Material',
              value:
                quality === 'ekonomis'
                  ? 'Ekonomis'
                  : quality === 'standar'
                  ? 'Standar SNI'
                  : 'Premium',
            },
            {
              label: 'Upah Tenaga Kerja',
              value: `${formatRupiah(boronganBreakdown.labor)} (${boronganBreakdown.laborPct}%)`,
            },
            ...(materialSourceBorongan === 'gama'
              ? [
                  {
                    label: 'Material Toko Bangunan Gama',
                    value: `${formatRupiah(boronganBreakdown.material)} (${boronganBreakdown.materialPct}%)`,
                  },
                ]
              : [
                  {
                    label: 'Material Bangunan',
                    value: 'Disediakan sendiri oleh customer',
                  },
                ]),
            {
              label: 'Alat & Mobilisasi',
              value: `${formatRupiah(boronganBreakdown.tools)} (${boronganBreakdown.toolsPct}%)`,
            },
            {
              label: 'Supervisi, K3 & Garansi',
              value: `${formatRupiah(boronganBreakdown.supervision)} (${boronganBreakdown.supervisionPct}%)`,
            },
            {
              label: 'Dana Cadangan Tak Terduga',
              value: `${formatRupiah(boronganBreakdown.reserve)} (${boronganBreakdown.reservePct}%)`,
            },
            {
              label: 'Estimasi Durasi',
              value: `± ${boronganBreakdown.estDurationDays} hari kerja`,
            },
            {
              label: 'Jadwal Survei Awal',
              value: surveyFirst ? 'Ya, survei lokasi dulu sebelum kontrak' : 'Konsultasi online / WA',
            },
          ];

    const newOrder: SavedOrder = {
      id: generateOrderId(),
      createdAt: new Date().toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      mode: activeMode,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      location: location.trim(),
      scheduleDate,
      title:
        activeMode === 'harian'
          ? `Pemesanan Tukang Harian (${totalWorkers} personel · ${days} hari)`
          : `${activeScope.label} (Plafon ${formatCompactRupiah(budget)})`,
      summaryLines,
      totalEstimate: activeMode === 'harian' ? totalHarian : budget,
      notes: notes.trim(),
      status: surveyFirst && activeMode === 'borongan' ? 'Survei Lokasi' : 'Menunggu Konfirmasi',
    };

    onOrderCreated(newOrder);
    setSubmittedOrder(newOrder);
  };

  return (
    <section
      id="kalkulator"
      className="py-16 lg:py-20 bg-[#FFE8D6] border-b border-orange-200 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold text-[#9A3412] mb-2">
              01. Pemesanan &amp; Kalkulator Transparan
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Pilih skema harian atau susun borongan sesuai anggaran Anda
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-700">
              Tidak ada angka tersembunyi. Semua komponen upah, material, alat, pengawasan K3, hingga dana cadangan dihitung terbuka sebelum Anda memesan.
            </p>
          </div>

          {/* Interactive Mode Switcher (allowed segmented button control) */}
          <div
            role="tablist"
            aria-label="Skema pemesanan"
            className="inline-flex p-1 bg-orange-200/80 rounded-lg self-start shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeMode === 'borongan'}
              onClick={() => {
                onModeChange('borongan');
                setSubmittedOrder(null);
              }}
              className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeMode === 'borongan'
                  ? 'bg-[#C2410C] text-white shadow-sm'
                  : 'text-[#7C2D12] hover:text-slate-900'
              }`}
            >
              Borongan &amp; Anggaran
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeMode === 'harian'}
              onClick={() => {
                onModeChange('harian');
                setSubmittedOrder(null);
              }}
              className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeMode === 'harian'
                  ? 'bg-[#C2410C] text-white shadow-sm'
                  : 'text-[#7C2D12] hover:text-slate-900'
              }`}
            >
              Tukang Harian
            </button>
          </div>
        </div>

        {/* Main 2-Column Interactive Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Configurator */}
          <div className="lg:col-span-7 bg-white border border-orange-200 rounded-xl p-6 sm:p-8 space-y-8 shadow-sm">
            {activeMode === 'borongan' ? (
              <>
                {/* Scope Selection */}
                <div className="space-y-3">
                  <label className="block text-sm font-semibold text-slate-900">
                    1. Pilih jenis perbaikan, renovasi, atau peralatan
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {RENOVATION_SCOPES.map((scope) => {
                      const active = scope.id === scopeId;
                      return (
                        <button
                          key={scope.id}
                          type="button"
                          onClick={() => {
                            setScopeId(scope.id);
                            setSubmittedOrder(null);
                          }}
                          className={`text-left px-4 py-3 rounded-lg border text-sm transition-colors cursor-pointer ${
                            active
                              ? 'border-[#EA580C] bg-[#FFF7ED] text-slate-900 font-semibold'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                          }`}
                        >
                          <div className="leading-snug">{scope.label}</div>
                          <div className="mt-1 font-mono text-xs tabular-nums text-slate-500 font-normal">
                            Mulai {formatCompactRupiah(scope.minRecommendedBudget)} · garansi {scope.warrantyMonths} bln
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Budget Slider & Direct Input */}
                <div className="space-y-4 pt-6 border-t border-slate-200">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <div>
                      <label
                        htmlFor="budget-input"
                        className="block text-sm font-semibold text-slate-900"
                      >
                        2. Masukkan anggaran maksimal Anda
                      </label>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Kami sesuaikan prioritas pekerjaan agar tidak melebihi plafon dana Anda.
                      </p>
                    </div>
                    <div className="relative w-full sm:w-56">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-mono text-slate-500">
                        Rp
                      </span>
                      <input
                        id="budget-input"
                        type="text"
                        inputMode="numeric"
                        value={budget.toLocaleString('id-ID')}
                        onChange={(e) => handleBudgetInput(e.target.value)}
                        className="w-full pl-10 pr-3.5 py-2.5 text-right font-mono font-semibold text-base tabular-nums text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
                      />
                    </div>
                  </div>

                  <input
                    type="range"
                    aria-label="Geser anggaran maksimal"
                    min={1_500_000}
                    max={300_000_000}
                    step={500_000}
                    value={Math.min(300_000_000, Math.max(1_500_000, budget))}
                    onChange={(e) => {
                      setBudget(Number(e.target.value));
                      setSubmittedOrder(null);
                    }}
                    className="w-full budget-slider"
                  />

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs text-slate-500 mr-1">Pilihan cepat:</span>
                    {BUDGET_PRESETS.map((preset) => (
                      <button
                        key={preset.value}
                        type="button"
                        onClick={() => {
                          setBudget(preset.value);
                          setSubmittedOrder(null);
                        }}
                        className={`px-3 py-1.5 text-xs font-mono font-medium rounded-md border transition-colors cursor-pointer ${
                          budget === preset.value
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>

                  {boronganBreakdown.isBelowMin && (
                    <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
                      <span>
                        Anggaran di bawah rekomendasi minimum ({formatRupiah(activeScope.minRecommendedBudget)}) untuk kategori ini. Disarankan memilih skema <strong>Tukang Harian</strong> atau fokus perbaikan titik paling mendesak saat survei.
                      </span>
                    </div>
                  )}
                </div>

                {/* Quality & Material Source */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-200">
                  <div className="space-y-2.5">
                    <label className="block text-sm font-semibold text-slate-900">
                      3. Standar material &amp; spesifikasi
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(
                        [
                          { id: 'ekonomis', label: 'Ekonomis' },
                          { id: 'standar', label: 'Standar SNI' },
                          { id: 'premium', label: 'Premium' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setQuality(opt.id)}
                          className={`py-2 px-2 text-xs font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                            quality === opt.id
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <label className="block text-sm font-semibold text-slate-900">
                      4. Pengadaan material
                    </label>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => setMaterialSourceBorongan('gama')}
                        className={`py-2 px-2.5 text-xs font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                          materialSourceBorongan === 'gama'
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                        }`}
                      >
                        Toko Bangunan Gama
                      </button>
                      <button
                        type="button"
                        onClick={() => setMaterialSourceBorongan('customer')}
                        className={`py-2 px-2.5 text-xs font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                          materialSourceBorongan === 'customer'
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                        }`}
                      >
                        Beli Sendiri
                      </button>
                    </div>
                  </div>
                </div>

                {/* Transparent Stacked Allocation Bar */}
                <div className="space-y-4 pt-6 border-t border-slate-200">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-sm font-semibold text-slate-900">
                      Pecahan Alokasi Anggaran Anda
                    </h3>
                    <span className="text-xs font-mono tabular-nums text-slate-600">
                      Estimasi volume ± {boronganBreakdown.estVolume} {activeScope.unitLabel}
                    </span>
                  </div>

                  <div
                    className="h-3.5 w-full rounded-full overflow-hidden flex bg-slate-100"
                    role="img"
                    aria-label="Grafik proporsi alokasi anggaran"
                  >
                    <div
                      style={{ width: `${boronganBreakdown.laborPct}%` }}
                      className="bg-slate-900 transition-all duration-200"
                      title={`Upah Tukang ${boronganBreakdown.laborPct}%`}
                    />
                    {materialSourceBorongan === 'gama' && (
                      <div
                        style={{ width: `${boronganBreakdown.materialPct}%` }}
                        className="bg-[#EA580C] transition-all duration-200"
                        title={`Material ${boronganBreakdown.materialPct}%`}
                      />
                    )}
                    <div
                      style={{ width: `${boronganBreakdown.toolsPct}%` }}
                      className="bg-sky-600 transition-all duration-200"
                      title={`Alat & Mobilisasi ${boronganBreakdown.toolsPct}%`}
                    />
                    <div
                      style={{ width: `${boronganBreakdown.supervisionPct}%` }}
                      className="bg-slate-500 transition-all duration-200"
                      title={`Supervisi & Garansi ${boronganBreakdown.supervisionPct}%`}
                    />
                    <div
                      style={{ width: `${boronganBreakdown.reservePct}%` }}
                      className="bg-slate-300 transition-all duration-200"
                      title={`Dana Cadangan ${boronganBreakdown.reservePct}%`}
                    />
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <tbody className="divide-y divide-slate-100">
                        <tr>
                          <td className="py-2 text-slate-700">
                            <span className="inline-block w-2.5 h-2.5 rounded-xs bg-slate-900 mr-2 align-middle" />
                            Upah tenaga kerja &amp; tim teknis
                          </td>
                          <td className="py-2 text-right font-mono text-xs tabular-nums text-slate-500">
                            {boronganBreakdown.laborPct}%
                          </td>
                          <td className="py-2 text-right font-mono font-medium tabular-nums text-slate-900">
                            {formatRupiah(boronganBreakdown.labor)}
                          </td>
                        </tr>
                        {materialSourceBorongan === 'gama' && (
                          <tr>
                            <td className="py-2 text-slate-700">
                              <span className="inline-block w-2.5 h-2.5 rounded-xs bg-[#EA580C] mr-2 align-middle" />
                              Material Toko Bangunan Gama (sesuai nota)
                            </td>
                            <td className="py-2 text-right font-mono text-xs tabular-nums text-slate-500">
                              {boronganBreakdown.materialPct}%
                            </td>
                            <td className="py-2 text-right font-mono font-medium tabular-nums text-slate-900">
                              {formatRupiah(boronganBreakdown.material)}
                            </td>
                          </tr>
                        )}
                        <tr>
                          <td className="py-2 text-slate-700">
                            <span className="inline-block w-2.5 h-2.5 rounded-xs bg-sky-600 mr-2 align-middle" />
                            Alat kerja, armada &amp; mobilisasi
                          </td>
                          <td className="py-2 text-right font-mono text-xs tabular-nums text-slate-500">
                            {boronganBreakdown.toolsPct}%
                          </td>
                          <td className="py-2 text-right font-mono font-medium tabular-nums text-slate-900">
                            {formatRupiah(boronganBreakdown.tools)}
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2 text-slate-700">
                            <span className="inline-block w-2.5 h-2.5 rounded-xs bg-slate-500 mr-2 align-middle" />
                            Supervisi lapangan, K3/HSE &amp; garansi
                          </td>
                          <td className="py-2 text-right font-mono text-xs tabular-nums text-slate-500">
                            {boronganBreakdown.supervisionPct}%
                          </td>
                          <td className="py-2 text-right font-mono font-medium tabular-nums text-slate-900">
                            {formatRupiah(boronganBreakdown.supervision)}
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2 text-slate-700">
                            <span className="inline-block w-2.5 h-2.5 rounded-xs bg-slate-300 mr-2 align-middle" />
                            Dana cadangan (hanya terpakai bila disetujui)
                          </td>
                          <td className="py-2 text-right font-mono text-xs tabular-nums text-slate-500">
                            {boronganBreakdown.reservePct}%
                          </td>
                          <td className="py-2 text-right font-mono font-medium tabular-nums text-slate-900">
                            {formatRupiah(boronganBreakdown.reserve)}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Realistic Deliverables & Fair Payment Milestones */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-200">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Cakupan yang realistis
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5 mb-3">
                      {boronganBreakdown.deliverableTier.tier}
                    </p>
                    <ul className="space-y-2 text-sm text-slate-700">
                      {boronganBreakdown.deliverableTier.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Jadwal termin adil (tanpa bayar penuh di muka)
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5 mb-3">
                      Estimasi waktu ± {boronganBreakdown.estDurationDays} hari kerja
                    </p>
                    <ul className="space-y-2 text-xs text-slate-700">
                      {boronganBreakdown.termin.map((t) => (
                        <li
                          key={t.label}
                          className="flex items-center justify-between gap-3 py-1 border-b border-slate-100 last:border-0"
                        >
                          <span>{t.label}</span>
                          <span className="font-mono font-semibold tabular-nums text-slate-900 whitespace-nowrap">
                            {formatRupiah(t.amount)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <label className="flex items-start gap-3 pt-2 cursor-pointer text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={surveyFirst}
                    onChange={(e) => setSurveyFirst(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-slate-300 text-[#EA580C] focus:ring-[#EA580C]"
                  />
                  <span>
                    Jadwalkan survei lokasi &amp; cek teknis dulu sebelum menyepakati RAB final (gratis konsultasi awal area Kudus &amp; Jepara).
                  </span>
                </label>
              </>
            ) : (
              /* === HARIAN MODE === */
              <>
                <div className="space-y-3">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">
                        1. Pilih jumlah &amp; jenis tenaga tukang
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Tarif upah standar per orang per hari (8 jam kerja) ditampilkan terbuka.
                      </p>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-slate-600 whitespace-nowrap">
                      {totalWorkers} personel dipilih
                    </span>
                  </div>

                  <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden">
                    {WORKER_ROLES.filter((r) => r.id !== 'supervisor').map((role) => {
                      const count = roleCounts[role.id] ?? 0;
                      return (
                        <div
                          key={role.id}
                          className={`p-3.5 sm:p-4 flex items-center justify-between gap-4 transition-colors ${
                            count > 0 ? 'bg-[#FFF7ED]/60' : 'bg-white'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-slate-900">
                              {role.title}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">
                              {role.description}
                            </div>
                            <div className="mt-1 text-xs font-mono tabular-nums text-slate-700">
                              {formatRupiah(role.dailyRate)} / {role.unit}
                              <span className="text-slate-400 mx-1.5">·</span>
                              <span className="text-slate-500">
                                Tersedia {role.availableCount} personel
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              aria-label={`Kurangi ${role.title}`}
                              onClick={() => updateRoleCount(role.id, -1)}
                              disabled={count === 0}
                              className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-slate-300 text-slate-700 hover:bg-slate-100 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-7 text-center font-mono text-sm font-semibold tabular-nums text-slate-900">
                              {count}
                            </span>
                            <button
                              type="button"
                              aria-label={`Tambah ${role.title}`}
                              onClick={() => updateRoleCount(role.id, 1)}
                              disabled={count >= role.availableCount}
                              className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-slate-300 text-slate-700 hover:bg-slate-100 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Duration & Options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-200">
                  <div className="space-y-2.5">
                    <label
                      htmlFor="days-input"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      2. Durasi pengerjaan (hari)
                    </label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 5, 7].map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setDays(d)}
                          className={`px-3 py-2 text-xs font-mono font-semibold rounded-md border cursor-pointer ${
                            days === d
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                          }`}
                        >
                          {d} hr
                        </button>
                      ))}
                      <input
                        id="days-input"
                        type="number"
                        min={1}
                        max={60}
                        value={days}
                        onChange={(e) => setDays(Math.max(1, Math.min(60, Number(e.target.value) || 1)))}
                        className="w-16 px-2.5 py-2 text-center font-mono text-sm font-semibold tabular-nums border border-slate-300 rounded-md focus:outline-none focus:border-[#EA580C]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <label className="block text-sm font-semibold text-slate-900">
                      3. Pengadaan material
                    </label>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => setMaterialSourceHarian('customer')}
                        className={`py-2 px-2.5 text-xs font-semibold rounded-md border cursor-pointer ${
                          materialSourceHarian === 'customer'
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                        }`}
                      >
                        Beli Sendiri
                      </button>
                      <button
                        type="button"
                        onClick={() => setMaterialSourceHarian('gama')}
                        className={`py-2 px-2.5 text-xs font-semibold rounded-md border cursor-pointer ${
                          materialSourceHarian === 'gama'
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                        }`}
                      >
                        Toko Gama (Nota Riil)
                      </button>
                    </div>
                  </div>
                </div>

                {/* Heavy Tool & Supervision Options */}
                <div className="space-y-4 pt-6 border-t border-slate-200">
                  <div className="space-y-2">
                    <label
                      htmlFor="heavy-tool-select"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      4. Opsi alat berat milik PT. Gama Teknikal Servis
                    </label>
                    <select
                      id="heavy-tool-select"
                      value={selectedToolId}
                      onChange={(e) => setSelectedToolId(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
                    >
                      {HEAVY_TOOL_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                          {opt.pricePerDay > 0 ? ` — ${formatRupiah(opt.pricePerDay)}/hari` : ''}
                        </option>
                      ))}
                    </select>
                  </div>

                  <label className="flex items-start gap-3 cursor-pointer text-sm text-slate-700">
                    <input
                      type="checkbox"
                      checked={includeSupervisor}
                      onChange={(e) => setIncludeSupervisor(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-[#EA580C] focus:ring-[#EA580C]"
                    />
                    <span>
                      Tambahkan Supervisor / Mandor Pengawas K3 (+{formatRupiah(300000)}/hari) untuk laporan progres dan pengawasan mutu harian.
                    </span>
                  </label>
                </div>
              </>
            )}
          </div>

          {/* RIGHT: Live Summary & Order Submission */}
          <div className="lg:col-span-5 lg:sticky lg:top-20">
            {submittedOrder ? (
              <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                  </div>
                  <div>
                    <p className="text-xs font-mono font-semibold text-emerald-700">
                      Pesanan Tersimpan · {submittedOrder.id}
                    </p>
                    <h3 className="font-display text-lg font-bold text-slate-900 mt-0.5">
                      Ringkasan estimasi siap dikonfirmasi
                    </h3>
                    <p className="text-xs text-slate-600 mt-1">
                      Data tersimpan di riwayat pesanan perangkat ini. Lanjutkan kirim ke WhatsApp resmi {COMPANY_INFO.legalName} untuk konfirmasi jadwal.
                    </p>
                  </div>
                </div>

                <div className="border-t border-b border-slate-200 py-4 space-y-2 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Pemesan</span>
                    <span className="font-medium text-slate-900 text-right">
                      {submittedOrder.customerName}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Lokasi</span>
                    <span className="font-medium text-slate-900 text-right">
                      {submittedOrder.location}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Estimasi Total</span>
                    <span className="font-mono font-bold tabular-nums text-slate-900">
                      {formatRupiah(submittedOrder.totalEstimate)}
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <a
                    href={buildWhatsAppOrderUrl(submittedOrder)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-lg transition-colors"
                  >
                    <WhatsAppIcon className="w-5 h-5 shrink-0" />
                    Kirim Rincian via WhatsApp
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={onOpenOrders}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      Lihat &amp; Cetak RAB
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmittedOrder(null)}
                      className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-semibold text-slate-700 border border-slate-300 hover:border-slate-900 rounded-lg cursor-pointer"
                    >
                      Buat Pesanan Baru
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white border border-orange-200 rounded-xl p-6 sm:p-8 space-y-5 shadow-sm"
              >
                <div className="pb-4 border-b border-slate-200">
                  <p className="text-xs font-medium text-slate-500">
                    {activeMode === 'harian'
                      ? 'Ringkasan Pesanan Tukang Harian'
                      : 'Ringkasan Borongan Berbasis Anggaran'}
                  </p>
                  <p className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-slate-900 mt-1">
                    {formatRupiah(activeMode === 'harian' ? totalHarian : budget)}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {activeMode === 'harian'
                      ? `${totalWorkers} personel · ${days} hari kerja · belum termasuk material bila beli lewat toko`
                      : `Plafon anggaran terkunci · estimasi ± ${boronganBreakdown.estDurationDays} hari · garansi ${activeScope.warrantyMonths} bulan`}
                  </p>
                </div>

                {/* Live Line Items */}
                <div className="space-y-2 text-xs text-slate-700 pb-4 border-b border-slate-200">
                  {activeMode === 'harian' ? (
                    selectedRolesList.length === 0 ? (
                      <p className="text-slate-500 italic">
                        Belum ada personel dipilih. Gunakan tombol + di samping kiri.
                      </p>
                    ) : (
                      <>
                        {selectedRolesList.map((r) => (
                          <div key={r.id} className="flex justify-between gap-3">
                            <span>
                              {r.title} ({r.qty}×{days} hr)
                            </span>
                            <span className="font-mono tabular-nums font-medium text-slate-900 whitespace-nowrap">
                              {formatRupiah(r.subtotal)}
                            </span>
                          </div>
                        ))}
                        {includeSupervisor && (
                          <div className="flex justify-between gap-3">
                            <span>Supervisor / Mandor K3 ({days} hr)</span>
                            <span className="font-mono tabular-nums font-medium text-slate-900 whitespace-nowrap">
                              {formatRupiah(supervisorCostHarian)}
                            </span>
                          </div>
                        )}
                        {toolCostHarian > 0 && (
                          <div className="flex justify-between gap-3">
                            <span>Sewa alat berat GTS ({days} hr)</span>
                            <span className="font-mono tabular-nums font-medium text-slate-900 whitespace-nowrap">
                              {formatRupiah(toolCostHarian)}
                            </span>
                          </div>
                        )}
                        <div className="flex justify-between gap-3">
                          <span>Mobilisasi &amp; alat bantu dasar</span>
                          <span className="font-mono tabular-nums font-medium text-slate-900 whitespace-nowrap">
                            {formatRupiah(mobilizationFeeHarian)}
                          </span>
                        </div>
                      </>
                    )
                  ) : (
                    <>
                      <div className="flex justify-between gap-3">
                        <span>Kategori</span>
                        <span className="font-medium text-slate-900 text-right">
                          {activeScope.label}
                        </span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span>Upah &amp; tenaga kerja</span>
                        <span className="font-mono tabular-nums text-slate-900">
                          {formatRupiah(boronganBreakdown.labor)}
                        </span>
                      </div>
                      {materialSourceBorongan === 'gama' && (
                        <div className="flex justify-between gap-3">
                          <span>Material (Toko Bangunan Gama)</span>
                          <span className="font-mono tabular-nums text-slate-900">
                            {formatRupiah(boronganBreakdown.material)}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between gap-3">
                        <span>Alat, supervisi K3 &amp; garansi</span>
                        <span className="font-mono tabular-nums text-slate-900">
                          {formatRupiah(boronganBreakdown.tools + boronganBreakdown.supervision)}
                        </span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span>Dana cadangan tak terduga</span>
                        <span className="font-mono tabular-nums text-slate-900">
                          {formatRupiah(boronganBreakdown.reserve)}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                {/* Customer Details */}
                <div className="space-y-3">
                  <div>
                    <label
                      htmlFor="cust-name"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Nama pemesan
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        id="cust-name"
                        type="text"
                        required
                        placeholder="Contoh: Budi Santoso"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 text-sm text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="cust-phone"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        No. WhatsApp / Telepon
                      </label>
                      <input
                        id="cust-phone"
                        type="tel"
                        required
                        placeholder="0812xxxxxxxx"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full px-3 py-2.5 text-sm font-mono tabular-nums text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="cust-date"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        Rencana mulai
                      </label>
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="cust-date"
                          type="date"
                          required
                          value={scheduleDate}
                          onChange={(e) => setScheduleDate(e.target.value)}
                          className="w-full pl-9 pr-2.5 py-2.5 text-sm text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cust-loc"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Alamat / lokasi pengerjaan
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        id="cust-loc"
                        type="text"
                        required
                        placeholder="Contoh: Kec. Kota, Kudus / Nalumsari, Jepara"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 text-sm text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cust-notes"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Detail keluhan / kebutuhan (opsional)
                    </label>
                    <textarea
                      id="cust-notes"
                      rows={2}
                      placeholder="Misal: atap dapur bocor 4m², perlu ganti talang dan servis pompa air."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full px-3 py-2 text-sm text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
                    />
                  </div>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{formError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
                >
                  Simpan &amp; Buat Rincian Pesanan
                </button>

                <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500 text-center">
                  <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                  Tanpa kewajiban bayar di muka sebelum survei &amp; kesepakatan RAB.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
