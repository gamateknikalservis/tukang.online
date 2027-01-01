import { COMPANY_INFO, PartnerRegistrationRecord, SavedOrder } from '../data/tukangData';

export function formatRupiah(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(safe);
}

export function formatCompactRupiah(amount: number): string {
  if (amount >= 1_000_000_000) {
    return `Rp ${(amount / 1_000_000_000).toFixed(amount % 1_000_000_000 === 0 ? 0 : 1).replace('.', ',')} M`;
  }
  if (amount >= 1_000_000) {
    return `Rp ${(amount / 1_000_000).toFixed(amount % 1_000_000 === 0 ? 0 : 1).replace('.', ',')} Jt`;
  }
  if (amount >= 1_000) {
    return `Rp ${Math.round(amount / 1_000)} Rb`;
  }
  return formatRupiah(amount);
}

export function generateOrderId(): string {
  const year = new Date().getFullYear();
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `TO-${year}-${suffix}`;
}

export function generatePartnerId(): string {
  const year = new Date().getFullYear();
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `MT-${year}-${suffix}`;
}

export function buildWhatsAppOrderUrl(order: SavedOrder): string {
  const lines = [
    `Halo *tukang.online (${COMPANY_INFO.legalName})*,`,
    `Saya ingin mengonfirmasi pesanan berikut:`,
    ``,
    `Kode Pesanan: *${order.id}*`,
    `Skema: *${order.mode === 'harian' ? 'Tukang Harian' : 'Borongan Sesuai Anggaran'}*`,
    `Layanan: *${order.title}*`,
    `Nama: ${order.customerName}`,
    `No. Telepon/WA: ${order.customerPhone}`,
    `Lokasi: ${order.location}`,
    `Rencana Mulai: ${order.scheduleDate}`,
    ``,
    `*Rincian Transparan:*`,
    ...order.summaryLines.map((l) => `- ${l.label}: ${l.value}`),
    ``,
    `*Estimasi Total: ${formatRupiah(order.totalEstimate)}*`,
  ];

  if (order.notes.trim()) {
    lines.push(``, `Catatan: ${order.notes.trim()}`);
  }

  lines.push(``, `Mohon konfirmasi ketersediaan tim dan jadwal survei/pengerjaan. Terima kasih.`);

  return `https://wa.me/${COMPANY_INFO.phonePrimaryDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildWhatsAppPartnerUrl(partner: PartnerRegistrationRecord): string {
  const lines = [
    `Halo *tukang.online (${COMPANY_INFO.legalName})*,`,
    `Saya ingin mendaftar sebagai *Mitra Tukang*. Berikut data pendaftaran saya:`,
    ``,
    `Kode Daftar: *${partner.id}*`,
    `Nama Lengkap: *${partner.fullName}*`,
    `No. WhatsApp: ${partner.phone}`,
    `Domisili / Area Kerja: ${partner.domicile}`,
    `Keahlian: *${partner.specialties.join(', ')}*`,
    `Pengalaman: ${partner.experience}`,
    `Skema Kerja: ${partner.workScheme}`,
    `Peralatan Kerja: ${partner.toolStatus}`,
    `Ekspektasi Upah Harian: ${partner.expectedDailyRate || 'Mengikuti standar tukang.online'}`,
  ];

  if (partner.portfolioNote.trim()) {
    lines.push(`Pengalaman / Proyek Terakhir: ${partner.portfolioNote.trim()}`);
  }

  lines.push(``, `Saya siap mengikuti standar kerja 3 ON - 2 NO. Mohon info tahap seleksi selanjutnya. Terima kasih.`);

  return `https://wa.me/${COMPANY_INFO.phonePrimaryDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildQuickWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY_INFO.phonePrimaryDigits}?text=${encodeURIComponent(message)}`;
}

export function isValidIndonesianPhone(phone: string): boolean {
  const digits = phone.replace(/[^\d]/g, '');
  return digits.length >= 9 && digits.length <= 15;
}
