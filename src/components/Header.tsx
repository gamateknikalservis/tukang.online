import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  orderCount: number;
  onOpenOrders: () => void;
  onJumpToBooking: (mode?: 'harian' | 'borongan') => void;
}

export default function Header({
  orderCount,
  onOpenOrders,
  onJumpToBooking,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavJump = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#C2410C] border-b border-[#9A3412] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-xl font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          tukang<span className="text-[#FED7AA]">.online</span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-orange-50"
        >
          <a
            href="#layanan"
            onClick={(e) => {
              e.preventDefault();
              handleNavJump('layanan');
            }}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-white"
          >
            Layanan
          </a>
          <a
            href="#kalkulator"
            onClick={(e) => {
              e.preventDefault();
              handleNavJump('kalkulator');
            }}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-white"
          >
            Kalkulator
          </a>
          <a
            href="#proyek"
            onClick={(e) => {
              e.preventDefault();
              handleNavJump('proyek');
            }}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-white"
          >
            Proyek
          </a>
          <a
            href="#daftar-tukang"
            onClick={(e) => {
              e.preventDefault();
              handleNavJump('daftar-tukang');
            }}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-white"
          >
            Daftar Tukang
          </a>
          <button
            type="button"
            onClick={onOpenOrders}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-white cursor-pointer"
          >
            Pesanan{orderCount > 0 ? ` (${orderCount})` : ''}
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onJumpToBooking('borongan')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#0F172A] hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Pesan Tukang
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-orange-300/60 text-white hover:bg-[#9A3412] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileOpen && (
        <div className="md:hidden bg-[#9A3412] border-t border-orange-400/30 px-4 py-4 space-y-1">
          {[
            { label: 'Layanan', id: 'layanan' },
            { label: 'Kalkulator & Pemesanan', id: 'kalkulator' },
            { label: 'Proyek', id: 'proyek' },
            { label: 'Daftar Mitra Tukang', id: 'daftar-tukang' },
            { label: 'Tentang & Legalitas', id: 'tentang' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavJump(item.id)}
              className="w-full text-left px-3 py-2.5 text-sm font-medium text-orange-50 hover:bg-[#7C2D12] rounded-lg cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenOrders();
            }}
            className="w-full text-left px-3 py-2.5 text-sm font-medium text-orange-50 hover:bg-[#7C2D12] rounded-lg cursor-pointer"
          >
            Riwayat Pesanan{orderCount > 0 ? ` (${orderCount})` : ''}
          </button>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onJumpToBooking('borongan');
              }}
              className="w-full px-4 py-3 text-sm font-semibold text-white bg-[#0F172A] hover:bg-slate-800 rounded-lg cursor-pointer"
            >
              Pesan Tukang Sekarang
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
