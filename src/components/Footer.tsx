import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/tukangData';
import WhatsAppIcon from './WhatsAppIcon';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#7C2D12] text-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/20">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#beranda"
              className="font-display text-2xl font-extrabold tracking-tight text-white inline-block"
            >
              tukang<span className="text-[#FED7AA]">.online</span>
            </a>
            <p className="text-sm leading-relaxed text-orange-100/90 max-w-sm">
              Platform pemesanan tukang harian, borongan transparan, renovasi bangunan, dan perbaikan peralatan teknis berbasis anggaran customer. Dikelola resmi oleh{' '}
              <span className="text-white font-semibold">{COMPANY_INFO.legalName}</span>.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://wa.me/6281381189329"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-lg transition-colors shadow-sm"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                Hubungi WhatsApp ({COMPANY_INFO.phonePrimary})
              </a>
              <a
                href="#konsultasi-custom"
                className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-slate-800 rounded-lg transition-colors"
              >
                Cari Material / Bangun Baru
              </a>
              <a
                href="#daftar-tukang"
                className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white border border-orange-300/60 hover:bg-[#9A3412] rounded-lg transition-colors"
              >
                Daftar Jadi Mitra Tukang
              </a>
            </div>
          </div>

          {/* Office & Workshop */}
          <div className="md:col-span-4 space-y-3 text-sm">
            <h3 className="font-display font-bold text-white text-sm mb-3">
              Kantor &amp; Workshop
            </h3>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#FED7AA] shrink-0 mt-1" />
              <div>
                <p className="text-white font-medium">Kantor Pusat (Kudus)</p>
                <p className="text-orange-100/85 text-xs mt-0.5 leading-relaxed">
                  {COMPANY_INFO.officeAddress}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 pt-1">
              <MapPin className="w-4 h-4 text-[#FED7AA] shrink-0 mt-1" />
              <div>
                <p className="text-white font-medium">
                  Workshop &amp; {COMPANY_INFO.materialStoreName}
                </p>
                <p className="text-orange-100/85 text-xs mt-0.5 leading-relaxed">
                  {COMPANY_INFO.workshopAddress}
                </p>
                <a
                  href={COMPANY_INFO.materialStoreMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#FED7AA] hover:text-white hover:underline inline-flex items-center gap-1 mt-1"
                >
                  Lihat peta lokasi
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="md:col-span-3 space-y-3 text-sm">
            <h3 className="font-display font-bold text-white text-sm mb-3">
              Kontak Langsung
            </h3>
            <p className="text-xs text-orange-100/85">
              Narahubung: <span className="text-white font-medium">{COMPANY_INFO.contactPerson}</span>
            </p>
            <div className="flex items-center gap-2.5 text-white font-mono text-xs tabular-nums">
              <Phone className="w-4 h-4 text-[#FED7AA] shrink-0" />
              <a
                href="https://wa.me/6281381189329"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {COMPANY_INFO.phonePrimary}
              </a>
              <span className="text-orange-200/70">/</span>
              <span>{COMPANY_INFO.phoneSecondary}</span>
            </div>
            <div className="flex items-center gap-2.5 text-white text-xs">
              <Mail className="w-4 h-4 text-[#FED7AA] shrink-0" />
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="hover:underline break-all"
              >
                {COMPANY_INFO.email}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-orange-100/85">
          <p>
            © {year} tukang.online · {COMPANY_INFO.legalName}. Seluruh hak cipta dilindungi.
          </p>
          <p className="font-mono tabular-nums">
            NIB {COMPANY_INFO.nib} · Berdiri {COMPANY_INFO.established}
          </p>
        </div>
      </div>
    </footer>
  );
}
