import WhatsAppIcon from './WhatsAppIcon';

const DIRECT_WA_URL = 'https://wa.me/6281381189329';

export default function FloatingWhatsApp() {
  return (
    <a
      href={DIRECT_WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hubungi tukang.online langsung via WhatsApp"
      className="no-print fixed bottom-5 right-5 z-40 inline-flex items-center justify-center gap-2.5 h-13 px-3.5 sm:px-4 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white shadow-lg shadow-slate-900/25 ring-2 ring-white/90 transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
    >
      <WhatsAppIcon className="w-6 h-6 shrink-0" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
        Hubungi WA
      </span>
    </a>
  );
}
