export type ServiceCategory =
  | 'all'
  | 'harian'
  | 'renovasi'
  | 'elektrikal_pipa'
  | 'las_mesin';

export type BookingMode = 'harian' | 'borongan';

export type MaterialQuality = 'ekonomis' | 'standar' | 'premium';

export interface WorkerRole {
  id: string;
  title: string;
  dailyRate: number;
  unit: string;
  description: string;
  typicalTasks: string;
  availableCount: number;
}

export interface ServiceItem {
  id: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  title: string;
  description: string;
  mode: BookingMode;
  startingPrice: number;
  priceUnit: string;
  estimatedDuration: string;
  warranty: string;
  defaultRoleId?: string;
  defaultScopeId?: string;
}

export interface RenovationScope {
  id: string;
  label: string;
  minRecommendedBudget: number;
  baseDurationDays: number;
  laborShare: number;
  materialShare: number;
  toolShare: number;
  supervisionShare: number;
  reserveShare: number;
  unitLabel: string;
  baseRatePerUnit: Record<MaterialQuality, number>;
  deliverablesByTier: {
    tier: string;
    maxHint: string;
    items: string[];
  }[];
  warrantyMonths: number;
}

export interface ProjectRecord {
  project: string;
  client: string;
  valueLabel: string;
  period: string;
  scope: string;
  status: 'ongoing' | 'completed';
}

export interface EquipmentItem {
  no: number;
  name: string;
  brand: string;
  condition: string;
  qty: number;
  usage: string;
}

export interface ManpowerItem {
  discipline: string;
  count: number;
  group: string;
}

export interface OrgPerson {
  role: string;
  name: string;
  phone?: string;
  level: 1 | 2 | 3 | 4;
}

export interface SavedOrder {
  id: string;
  createdAt: string;
  mode: BookingMode;
  customerName: string;
  customerPhone: string;
  location: string;
  scheduleDate: string;
  title: string;
  summaryLines: { label: string; value: string }[];
  totalEstimate: number;
  notes: string;
  status: 'Menunggu Konfirmasi' | 'Survei Lokasi' | 'Pengerjaan' | 'Selesai';
}

export const COMPANY_INFO = {
  brandName: 'tukang.online',
  legalName: 'PT. Gama Teknikal Servis',
  shortName: 'GTS',
  established: 2007,
  experienceYears: 19,
  totalManpower: 58,
  nib: '9120001920451',
  npwp: '24.391.246.6-516.000',
  kbli: '47521, 47529, 46631',
  notary: 'Lafita Katiri, S.H. (No. 05, 10 September 2019 — Kudus)',
  email: 'gama.teknikal.servis@gmail.com',
  phonePrimary: '0813 8118 9329',
  phonePrimaryDigits: '6281381189329',
  phoneSecondary: '081 6184 5149',
  contactPerson: 'S. Makmun',
  officeAddress: 'Krandon RT 01 RW 01, Kecamatan Kota, Kudus, Jawa Tengah',
  workshopAddress:
    'Jl. Raya Kudus Jepara KM 11, Tunggul Pandean, Nalumsari, Jepara',
  materialStoreName: 'Toko Bangunan Gama',
  materialStoreMapUrl: 'https://maps.app.goo.gl/gS3ZwHt56wDL7ze39',
};

export const CORE_VALUES = [
  { code: 'ON 1', title: 'ON Specification', desc: 'Material & hasil kerja sesuai RAB dan gambar teknis.' },
  { code: 'ON 2', title: 'ON Time', desc: 'Jadwal mobilisasi dan penyelesaian tepat waktu.' },
  { code: 'ON 3', title: 'ON Budget', desc: 'Disesuaikan anggaran customer tanpa biaya tersembunyi.' },
  { code: 'NO 1', title: 'NO Accident', desc: 'Prosedur K3 / HSE ketat untuk hunian dan industri.' },
  { code: 'NO 2', title: 'NO Complain', desc: 'Pengawasan mandor aktif dan garansi masa retensi.' },
];

export const WORKER_ROLES: WorkerRole[] = [
  {
    id: 'tukang-sipil',
    title: 'Tukang Bangunan & Sipil',
    dailyRate: 185000,
    unit: 'orang / hari',
    description: 'Pasang bata, plester, acian, keramik, atap bocor, dan beton.',
    typicalTasks: 'Perbaikan dinding, nat kamar mandi, dak bocor, pasang keramik.',
    availableCount: 18,
  },
  {
    id: 'fitter-pipa',
    title: 'Fitter & Tukang Pipa',
    dailyRate: 215000,
    unit: 'orang / hari',
    description: 'Instalasi pipa air bersih, saluran pembuangan, pompa, dan tangki.',
    typicalTasks: 'Pipa bocor, instalasi toren, water treatment, pipeline.',
    availableCount: 25,
  },
  {
    id: 'welder',
    title: 'Welder / Tukang Las Besi & Baja',
    dailyRate: 250000,
    unit: 'orang / hari',
    description: 'Pengelasan kanopi, pagar, rangka baja, tangga, dan tangki.',
    typicalTasks: 'Las struktur, perbaikan pagar, fabrikasi baja ringan/WF.',
    availableCount: 10,
  },
  {
    id: 'listrik',
    title: 'Teknisi Instalasi Listrik',
    dailyRate: 210000,
    unit: 'orang / hari',
    description: 'Pemasangan kabel, MCB, panel, stopkontak, dan grounding.',
    typicalTasks: 'Korsleting, tambah daya titik lampu, panel gedung/rumah.',
    availableCount: 6,
  },
  {
    id: 'cat-finishing',
    title: 'Tukang Cat, Plafon & Finishing',
    dailyRate: 180000,
    unit: 'orang / hari',
    description: 'Pengecatan interior/eksterior, gypsum, waterproofing, dan rapi-rapi.',
    typicalTasks: 'Cat ulang dinding lembap, plafon rusak, coating atap.',
    availableCount: 12,
  },
  {
    id: 'teknisi-mesin',
    title: 'Teknisi Mesin, Pompa & Kompresor',
    dailyRate: 275000,
    unit: 'orang / hari',
    description: 'Perawatan pompa air, kompresor, genset, dan peralatan teknis.',
    typicalTasks: 'Servis pompa booster, inspeksi genset, perawatan mesin.',
    availableCount: 5,
  },
  {
    id: 'helper',
    title: 'Kenek / Asisten Lapangan',
    dailyRate: 125000,
    unit: 'orang / hari',
    description: 'Membantu pengadukan material, bongkar muat, dan kebersihan proyek.',
    typicalTasks: 'Bongkaran puing, langsir material, bantu pasang.',
    availableCount: 14,
  },
  {
    id: 'supervisor',
    title: 'Supervisor / Mandor Pengawas',
    dailyRate: 300000,
    unit: 'orang / hari',
    description: 'Pengawasan mutu, jadwal, koordinasi material, dan standar K3.',
    typicalTasks: 'Kontrol kualitas harian dan laporan progres kerja.',
    availableCount: 5,
  },
];

export const RENOVATION_SCOPES: RenovationScope[] = [
  {
    id: 'perbaikan-rumah',
    label: 'Perbaikan Rumah & Atap',
    minRecommendedBudget: 1500000,
    baseDurationDays: 3,
    laborShare: 0.42,
    materialShare: 0.40,
    toolShare: 0.06,
    supervisionShare: 0.07,
    reserveShare: 0.05,
    unitLabel: 'm² area',
    baseRatePerUnit: {
      ekonomis: 185000,
      standar: 285000,
      premium: 420000,
    },
    deliverablesByTier: [
      {
        tier: 'Skala Ringan (Rp 1,5 jt – Rp 7 jt)',
        maxHint: 'Fokus perbaikan titik kritis',
        items: [
          'Deteksi & penambalan atap atau dak bocor',
          'Perbaikan plesteran, retak rambut & waterproofing lokal',
          'Pengecekan talang dan saluran pembuangan air hujan',
        ],
      },
      {
        tier: 'Skala Menengah (Rp 7 jt – Rp 25 jt)',
        maxHint: 'Penggantian komponen & finishing',
        items: [
          'Penggantian genteng / rangka atap area rusak & listplank',
          'Perbaikan plafon gypsum dan pengecatan ulang rapi',
          'Perapian dinding lembap dan sistem resapan air',
        ],
      },
      {
        tier: 'Skala Total (> Rp 25 jt)',
        maxHint: 'Peremajaan penuh + pengawasan',
        items: [
          'Renovasi struktur atap baja ringan menyeluruh',
          'Waterproofing berlapis & pengecatan eksterior tahan cuaca',
          'Garansi kebocoran tertulis dan laporan progres harian',
        ],
      },
    ],
    warrantyMonths: 3,
  },
  {
    id: 'renovasi-ruangan',
    label: 'Renovasi Dapur, Kamar Mandi & Interior',
    minRecommendedBudget: 5000000,
    baseDurationDays: 10,
    laborShare: 0.36,
    materialShare: 0.46,
    toolShare: 0.05,
    supervisionShare: 0.08,
    reserveShare: 0.05,
    unitLabel: 'm² ruangan',
    baseRatePerUnit: {
      ekonomis: 1400000,
      standar: 2150000,
      premium: 3250000,
    },
    deliverablesByTier: [
      {
        tier: 'Skala Ringan (Rp 5 jt – Rp 15 jt)',
        maxHint: 'Refresh permukaan & sanitair',
        items: [
          'Bongkar & pasang keramik area fokus atau meja dapur',
          'Ganti kran, shower, wastafel, dan perapian nat anti jamur',
          'Pengecatan ulang ruangan & penataan lampu pencahayaan',
        ],
      },
      {
        tier: 'Skala Menengah (Rp 15 jt – Rp 45 jt)',
        maxHint: 'Renovasi penuh 1–2 ruangan',
        items: [
          'Tata ulang pipa air bersih/kotor & waterproofing lantai',
          'Pemasangan keramik/granit lantai & dinding full tinggi',
          'Instalasi kabinet dasar, exhaust fan & titik listrik baru',
        ],
      },
      {
        tier: 'Skala Total (> Rp 45 jt)',
        maxHint: 'Custom finishing & multi-ruang',
        items: [
          'Desain kerja detail + pemilihan material Toko Bangunan Gama',
          'Sanitair & aksesoris kelas premium, kaca partisi & plafon',
          'Uji tekan pipa, uji fungsi listrik & garansi retensi',
        ],
      },
    ],
    warrantyMonths: 6,
  },
  {
    id: 'bangun-struktur',
    label: 'Bangun Baru & Pekerjaan Struktur',
    minRecommendedBudget: 25000000,
    baseDurationDays: 30,
    laborShare: 0.34,
    materialShare: 0.48,
    toolShare: 0.06,
    supervisionShare: 0.07,
    reserveShare: 0.05,
    unitLabel: 'm² bangunan',
    baseRatePerUnit: {
      ekonomis: 3200000,
      standar: 4300000,
      premium: 5900000,
    },
    deliverablesByTier: [
      {
        tier: 'Tahap Pondasi & Struktur (Rp 25 jt – Rp 75 jt)',
        maxHint: 'Ekspansi ruangan / pagar / kanopi struktur',
        items: [
          'Pekerjaan pondasi, sloof, kolom praktis & dinding bata',
          'Pembangunan tambahan kamar, garasi, atau gudang usaha',
          'RAB transparan per item dari material Toko Bangunan Gama',
        ],
      },
      {
        tier: 'Tahap Setengah Jadi (Rp 75 jt – Rp 180 jt)',
        maxHint: 'Struktur + atap + utilitas dasar',
        items: [
          'Struktur beton bertulang lengkap, atap & plester aci',
          'Instalasi jaringan pipa dasar dan jalur pipa kabel listrik',
          'Pengawasan supervisor & laporan mingguan terukur',
        ],
      },
      {
        tier: 'Terima Beres / Turnkey (> Rp 180 jt)',
        maxHint: 'Bangun rumah / ruko siap huni',
        items: [
          'Pekerjaan sipil, arsitektur, MEP, dan finishing lengkap',
          'Pembayaran bertahap berdasarkan progres fisik di lapangan',
          'Berita acara serah terima & masa pemeliharaan tertulis',
        ],
      },
    ],
    warrantyMonths: 12,
  },
  {
    id: 'listrik-pipa',
    label: 'Instalasi Listrik, Pipa & Water Treatment',
    minRecommendedBudget: 2000000,
    baseDurationDays: 3,
    laborShare: 0.38,
    materialShare: 0.44,
    toolShare: 0.08,
    supervisionShare: 0.05,
    reserveShare: 0.05,
    unitLabel: 'titik instalasi',
    baseRatePerUnit: {
      ekonomis: 250000,
      standar: 390000,
      premium: 650000,
    },
    deliverablesByTier: [
      {
        tier: 'Skala Rumah Tangga (Rp 2 jt – Rp 10 jt)',
        maxHint: 'Perbaikan jalur & penggantian komponen',
        items: [
          'Audit korsleting, rapikan jalur kabel & ganti MCB standar SNI',
          'Perbaikan pipa bocor, instalasi pompa pendorong & toren',
          'Pengecekan grounding dan uji fungsi seluruh titik',
        ],
      },
      {
        tier: 'Skala Ruko / Kantor (Rp 10 jt – Rp 40 jt)',
        maxHint: 'Panel distribusi & perpipaan penuh',
        items: [
          'Perakitan panel listrik, pembagian beban & pengkabelan rapi',
          'Sistem pipa air bersih, drainase & filter penjernih air',
          'Dokumentasi skema jalur agar mudah dirawat ke depannya',
        ],
      },
      {
        tier: 'Skala Industri / WTP (> Rp 40 jt)',
        maxHint: 'Pengalaman standar Pertamina & ESDM',
        items: [
          'Instalasi water treatment package, tangki & pipeline',
          'Pemasangan aksesoris kabel industri & uji tekan standar HSE',
          'Pendampingan teknik oleh panel engineer GTS',
        ],
      },
    ],
    warrantyMonths: 6,
  },
  {
    id: 'las-mesin',
    label: 'Fabrikasi Baja, Pengelasan & Peralatan Teknis',
    minRecommendedBudget: 2500000,
    baseDurationDays: 4,
    laborShare: 0.35,
    materialShare: 0.40,
    toolShare: 0.14,
    supervisionShare: 0.06,
    reserveShare: 0.05,
    unitLabel: 'm² / paket kerja',
    baseRatePerUnit: {
      ekonomis: 450000,
      standar: 680000,
      premium: 1100000,
    },
    deliverablesByTier: [
      {
        tier: 'Las & Servis Ringan (Rp 2,5 jt – Rp 12 jt)',
        maxHint: 'Pagar, kanopi, pintu & servis alat',
        items: [
          'Pengelasan perbaikan pagar, teralis, rangka atap atau meja kerja',
          'Perawatan pompa, kompresor, dan pengecekan kelistrikan mesin',
          'Lapisan anti karat (cat dasar zinc chromate) & finishing',
        ],
      },
      {
        tier: 'Fabrikasi Menengah (Rp 12 jt – Rp 50 jt)',
        maxHint: 'Kanopi baja, tangga & tangki air',
        items: [
          'Pembuatan struktur baja, mezzanine, railing atau tangki',
          'Penggunaan mesin las Miller® milik sendiri tanpa biaya calo',
          'Uji sambungan & keselamatan kerja sesuai standar K3',
        ],
      },
      {
        tier: 'Industri & Heavy Equipment (> Rp 50 jt)',
        maxHint: 'Piping, turbin, kompresor & mesin',
        items: [
          'Overhaul & maintenance mesin produksi, pompa & kompresor',
          'Welding habitat & bolt tightening dengan peralatan berstandar',
          'Supervisi tim welder & fitter bersertifikat GTS',
        ],
      },
    ],
    warrantyMonths: 6,
  },
];

export const SERVICES_CATALOG: ServiceItem[] = [
  {
    id: 'srv-bocor',
    category: 'harian',
    categoryLabel: 'Perbaikan Harian',
    title: 'Perbaikan Atap, Dak & Dinding Bocor',
    description:
      'Penanganan kebocoran genteng, talang, dak beton, serta rembes dinding menggunakan pelapis waterproofing.',
    mode: 'harian',
    startingPrice: 185000,
    priceUnit: '/ hari',
    estimatedDuration: '1–3 hari kerja',
    warranty: 'Garansi 30 hari',
    defaultRoleId: 'tukang-sipil',
  },
  {
    id: 'srv-cat',
    category: 'harian',
    categoryLabel: 'Perbaikan Harian',
    title: 'Pengecatan Interior, Eksterior & Plafon',
    description:
      'Cat ulang kamar, fasad rumah, ruko, perbaikan plafon gypsum berlubang atau berjamur dengan hasil rata.',
    mode: 'harian',
    startingPrice: 180000,
    priceUnit: '/ hari',
    estimatedDuration: '1–5 hari kerja',
    warranty: 'Garansi kerapian',
    defaultRoleId: 'cat-finishing',
  },
  {
    id: 'srv-keramik',
    category: 'harian',
    categoryLabel: 'Perbaikan Harian',
    title: 'Pasang & Bongkar Keramik / Granit',
    description:
      'Perbaikan lantai kopong, ganti keramik kamar mandi, teras, dan perapian nat tahan air.',
    mode: 'harian',
    startingPrice: 185000,
    priceUnit: '/ hari',
    estimatedDuration: '1–4 hari kerja',
    warranty: 'Garansi 30 hari',
    defaultRoleId: 'tukang-sipil',
  },
  {
    id: 'srv-ren-dapur',
    category: 'renovasi',
    categoryLabel: 'Renovasi & Bangun',
    title: 'Renovasi Dapur & Kamar Mandi Sesuai Anggaran',
    description:
      'Perombakan total atau bertahap menyesuaikan plafon biaya Anda, lengkap rincian upah dan material terpisah.',
    mode: 'borongan',
    startingPrice: 5000000,
    priceUnit: 'paket mulai',
    estimatedDuration: '7–21 hari kerja',
    warranty: 'Garansi 6 bulan',
    defaultScopeId: 'renovasi-ruangan',
  },
  {
    id: 'srv-bangun',
    category: 'renovasi',
    categoryLabel: 'Renovasi & Bangun',
    title: 'Bangun Rumah, Ruko & Tambah Ruang',
    description:
      'Pengerjaan konstruksi struktur & bangunan dari pondasi hingga serah terima dengan sistem termin progres.',
    mode: 'borongan',
    startingPrice: 25000000,
    priceUnit: 'tahap mulai',
    estimatedDuration: '30–120 hari kerja',
    warranty: 'Garansi 12 bulan',
    defaultScopeId: 'bangun-struktur',
  },
  {
    id: 'srv-listrik',
    category: 'elektrikal_pipa',
    categoryLabel: 'Listrik & Pipa',
    title: 'Instalasi Kabel, Panel & Perbaikan Korsleting',
    description:
      'Penambahan titik lampu/stopkontak, perakitan panel distribusi, grounding, dan pengecekan beban listrik.',
    mode: 'harian',
    startingPrice: 210000,
    priceUnit: '/ hari',
    estimatedDuration: '1–3 hari kerja',
    warranty: 'Garansi 30 hari',
    defaultRoleId: 'listrik',
  },
  {
    id: 'srv-pipa',
    category: 'elektrikal_pipa',
    categoryLabel: 'Listrik & Pipa',
    title: 'Perbaikan Pipa, Toren, Pompa & Water Treatment',
    description:
      'Instalasi saluran air bersih dan pembuangan, pompa booster, filter air rumah, hingga paket WTP industri.',
    mode: 'harian',
    startingPrice: 215000,
    priceUnit: '/ hari',
    estimatedDuration: '1–5 hari kerja',
    warranty: 'Garansi 60 hari',
    defaultRoleId: 'fitter-pipa',
  },
  {
    id: 'srv-las',
    category: 'las_mesin',
    categoryLabel: 'Las & Peralatan',
    title: 'Pengelasan Pagar, Kanopi, Baja & Tangki',
    description:
      'Fabrikasi dan perbaikan struktur besi/baja menggunakan welder berpengalaman & mesin las milik sendiri.',
    mode: 'harian',
    startingPrice: 250000,
    priceUnit: '/ hari',
    estimatedDuration: '1–7 hari kerja',
    warranty: 'Garansi sambungan',
    defaultRoleId: 'welder',
  },
  {
    id: 'srv-mesin',
    category: 'las_mesin',
    categoryLabel: 'Las & Peralatan',
    title: 'Servis Pompa, Kompresor, Genset & Mesin Kerja',
    description:
      'Instalasi, inspeksi berkala, serta perbaikan peralatan mekanikal dan mesin usaha maupun gedung.',
    mode: 'borongan',
    startingPrice: 2500000,
    priceUnit: 'paket mulai',
    estimatedDuration: '1–5 hari kerja',
    warranty: 'Garansi servis',
    defaultScopeId: 'las-mesin',
  },
];

export const EQUIPMENT_LIST: EquipmentItem[] = [
  {
    no: 1,
    name: 'Welding Machine Miller® Big Blue® 600X CC',
    brand: 'USA',
    condition: 'Siap Pakai (OK)',
    qty: 6,
    usage: 'Pengelasan struktur baja, pipa, dan tangki tanpa listrik PLN.',
  },
  {
    no: 2,
    name: 'Welding Habitat',
    brand: 'Indonesia',
    condition: 'Siap Pakai (OK)',
    qty: 4,
    usage: 'Ruang kerja las aman untuk area berisiko tinggi dan industri.',
  },
  {
    no: 3,
    name: 'Airman Compressor PDS 185 S',
    brand: 'Japan',
    condition: 'Siap Pakai (OK)',
    qty: 1,
    usage: 'Suplai udara tekan untuk alat kerja berat dan pembersihan pipa.',
  },
  {
    no: 4,
    name: 'Flange Management / Bolt Tightening',
    brand: 'Japan',
    condition: 'Siap Pakai (OK)',
    qty: 1,
    usage: 'Pengencangan baut presisi untuk sambungan pipa dan peralatan.',
  },
  {
    no: 5,
    name: 'Cold Cutter',
    brand: 'Japan · Taiwan · China',
    condition: 'Siap Pakai (OK)',
    qty: 1,
    usage: 'Pemotongan pipa presisi tanpa percikan api (cold work).',
  },
];

export const PROJECT_EXPERIENCES: ProjectRecord[] = [
  {
    project: 'Pembangunan Rumah Hunian Tunggul',
    client: 'Neurocare',
    valueLabel: 'Rp 5.000.000.000',
    period: '2026',
    scope: 'Engineering & Construction',
    status: 'ongoing',
  },
  {
    project: 'Man Power Supply',
    client: 'Konsorsium BRA-BKP',
    valueLabel: 'Rp 200.000.000',
    period: '2026',
    scope: 'Procurement / Manpower',
    status: 'ongoing',
  },
  {
    project: 'Supervision & Engineering Support',
    client: 'Konsorsium BRA-BKP',
    valueLabel: 'Rp 150.000.000',
    period: '2025',
    scope: 'Engineering',
    status: 'ongoing',
  },
  {
    project: 'Maintenance Block Machine (FABA)',
    client: 'PT PLN (Persero) PLTU Tanjung Jati B',
    valueLabel: 'Rp 50.000.000',
    period: '2025',
    scope: 'Construction / Maintenance',
    status: 'ongoing',
  },
  {
    project: 'Well Rigless 33 Well',
    client: 'Konsorsium BRA-BKP',
    valueLabel: 'Rp 1.800.000.000',
    period: '2024',
    scope: 'Engineering & Construction',
    status: 'completed',
  },
  {
    project: 'Supply & Install Water Treatment Package for GS',
    client: 'PT. Pertamina Hulu Rokan',
    valueLabel: 'Rp 12.000.000.000',
    period: '2021',
    scope: 'Construction',
    status: 'completed',
  },
  {
    project: 'Supply & Install Water Treatment Package',
    client: 'PT. Pertamina Jambi Merang',
    valueLabel: 'Rp 10.000.000.000',
    period: '2011',
    scope: 'Construction',
    status: 'completed',
  },
  {
    project: 'Pipeline Gas Instalasi 8" Cikarang',
    client: 'Kementerian ESDM',
    valueLabel: 'Rp 9.157.000.000',
    period: '2016',
    scope: 'Construction',
    status: 'completed',
  },
  {
    project: 'Installation 4" Flowline Jatinegara #3',
    client: 'KSO PT. Pertamina EP – PD Migas Kota Bekasi',
    valueLabel: 'Rp 3.000.000.000',
    period: '2018',
    scope: 'Construction',
    status: 'completed',
  },
  {
    project: 'Supply & Install Paving Block Machine (FABA)',
    client: 'PT. Indonesia Power PLTU Labuhan, Banten',
    valueLabel: 'Rp 500.000.000',
    period: '2019',
    scope: 'Construction',
    status: 'completed',
  },
  {
    project: 'Penguatan D-Wall Basement RSCM Gedung Ibu & Anak',
    client: 'PT. PP (Persero)',
    valueLabel: 'Rp 500.000.000',
    period: '2011',
    scope: 'Procurement',
    status: 'completed',
  },
  {
    project: 'Generator on Depkes RI Building Project',
    client: 'PT. PP (Persero)',
    valueLabel: 'Rp 300.000.000',
    period: '2012',
    scope: 'Procurement',
    status: 'completed',
  },
  {
    project: 'Engineering & Topography Survey Flowline #3',
    client: 'KSO PT. Pertamina EP – PD Migas Kota Bekasi',
    valueLabel: 'Rp 250.000.000',
    period: '2017',
    scope: 'Engineering',
    status: 'completed',
  },
  {
    project: 'Piping Instalasi SPBG Cikarang',
    client: 'Kementerian ESDM',
    valueLabel: 'Rp 254.600.000',
    period: '2016',
    scope: 'Construction',
    status: 'completed',
  },
  {
    project: 'Engineering Support',
    client: 'PT Bukaka Teknika Utama',
    valueLabel: 'Rp 200.000.000',
    period: '2021',
    scope: 'Engineering',
    status: 'completed',
  },
  {
    project: 'Maintenance Block Machine (FABA)',
    client: 'PT PLN (Persero) PLTU Tanjung Jati B',
    valueLabel: 'Rp 200.000.000',
    period: '2022',
    scope: 'Construction',
    status: 'completed',
  },
  {
    project: 'Supervision & Engineering Support',
    client: 'PT Wahana Teknika Utama',
    valueLabel: 'Rp 150.000.000',
    period: '2022',
    scope: 'Engineering & Construction',
    status: 'completed',
  },
];

export const MANPOWER_DATA: ManpowerItem[] = [
  { discipline: 'Fitter & Teknisi Pipa', count: 25, group: 'Tim Konstruksi' },
  { discipline: 'Welder / Juru Las', count: 10, group: 'Tim Konstruksi' },
  { discipline: 'Construction Management', count: 6, group: 'Manajemen' },
  { discipline: 'Supervisor Lapangan', count: 5, group: 'Tim Konstruksi' },
  { discipline: 'Panel of Engineer', count: 3, group: 'Engineering' },
  { discipline: 'Project Engineering', count: 2, group: 'Engineering' },
  { discipline: 'Construction Coordinator', count: 2, group: 'Tim Konstruksi' },
  { discipline: 'Procurement Material', count: 2, group: 'Operasional' },
  { discipline: 'Superintendent', count: 1, group: 'Tim Konstruksi' },
  { discipline: 'Project Management & HSE', count: 1, group: 'Manajemen' },
  { discipline: 'ICT & Sistem Order', count: 1, group: 'Operasional' },
];

export const ORG_CHART: OrgPerson[] = [
  { role: 'Direktur Utama', name: 'S. Makmun', phone: '0813 8118 9329', level: 1 },
  { role: 'Direktur Operasi', name: 'Adi', level: 2 },
  { role: 'Direktur Keuangan', name: 'Vivianita Mayangsari', level: 2 },
  { role: 'Teknikal Manager', name: 'Noor Chamid', level: 3 },
  { role: 'Procurement Manager', name: 'Puji Ono', level: 3 },
  { role: 'Account Manager', name: 'Yudi', level: 3 },
  { role: 'Project PIC', name: 'Ferdi Hermawan', level: 4 },
  { role: 'Project PIC', name: 'Abdullah', level: 4 },
  { role: 'Project PIC', name: 'Eko', level: 4 },
];

export const COMPARISON_ROWS = [
  {
    aspect: 'Rincian Biaya Harian & Borongan',
    tukangOnline: 'Terbuka sejak awal: pisah upah tukang, material, sewa alat, supervisi & dana cadangan.',
    conventional: 'Sering berupa satu angka gelondongan tanpa rincian komponen kerja.',
  },
  {
    aspect: 'Penyesuaian Anggaran Customer',
    tukangOnline: 'Input anggaran maksimal Anda terlebih dahulu, lalu kami susun prioritas ruang lingkup terbaik.',
    conventional: 'Pekerjaan sering melampaui budget karena tidak dirancang dari plafon dana pelanggan.',
  },
  {
    aspect: 'Sumber Material Bangunan',
    tukangOnline: 'Suplai langsung dari Toko Bangunan Gama (milik sendiri) atau opsi beli sendiri oleh customer.',
    conventional: 'Risiko mark-up toko pihak ketiga dan keterlambatan kirim material.',
  },
  {
    aspect: 'Perbaikan Bangunan + Peralatan',
    tukangOnline: 'Satu pintu untuk sipil, renovasi, listrik, pipa, las baja, hingga pompa/kompresor/mesin.',
    conventional: 'Harus mencari dan mengoordinasi banyak tukang berbeda secara terpisah.',
  },
  {
    aspect: 'Peralatan Berat & Armada',
    tukangOnline: 'Memiliki mesin las Miller®, Welding Habitat, kompresor Airman & cold cutter sendiri.',
    conventional: 'Harus menyewa alat dari pihak luar dengan biaya mobilisasi lebih tinggi.',
  },
  {
    aspect: 'Legalitas & Pengalaman',
    tukangOnline: 'PT resmi (NIB 9120001920451), berdiri 2007, berpengalaman di Pertamina, PLN, ESDM & PP.',
    conventional: 'Sering tanpa badan hukum jelas, tanpa K3, dan sulit klaim garansi.',
  },
];

export const KEY_CLIENTS = [
  'PT. Pertamina Hulu Rokan',
  'PT. Pertamina Jambi Merang',
  'Kementerian ESDM',
  'PT PLN (Persero)',
  'PT. PP (Persero)',
  'PT. Indonesia Power',
  'PT Bukaka Teknika Utama',
  'Trakindo CAT',
  'Kohler',
  'Tidex',
  'BPPT',
  'Neurocare',
];
