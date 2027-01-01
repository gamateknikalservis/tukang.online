import { useEffect, useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import BookingPlanner from './components/BookingPlanner';
import ServiceCatalog from './components/ServiceCatalog';
import CustomerInquiryForm from './components/CustomerInquiryForm';
import CompanyProof from './components/CompanyProof';
import PartnerRegistration from './components/PartnerRegistration';
import OrderTrackerModal from './components/OrderTrackerModal';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { BookingMode, SavedOrder, ServiceItem } from './data/tukangData';

const STORAGE_KEY = 'tukang_online_orders_v1';

export default function App() {
  const [bookingMode, setBookingMode] = useState<BookingMode>('borongan');
  const [preselectedRoleId, setPreselectedRoleId] = useState<string | null>(null);
  const [preselectedScopeId, setPreselectedScopeId] = useState<string | null>(null);
  const [preselectedLabel, setPreselectedLabel] = useState<string | null>(null);
  const [ordersOpen, setOrdersOpen] = useState(false);

  const [orders, setOrders] = useState<SavedOrder[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors silently
    }
  }, [orders]);

  const scrollToCalculator = (mode?: BookingMode) => {
    if (mode) setBookingMode(mode);
    const el = document.getElementById('kalkulator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (service: ServiceItem) => {
    setBookingMode(service.mode);
    setPreselectedLabel(service.title);
    if (service.mode === 'harian' && service.defaultRoleId) {
      setPreselectedRoleId(service.defaultRoleId);
      setPreselectedScopeId(null);
    } else if (service.defaultScopeId) {
      setPreselectedScopeId(service.defaultScopeId);
      setPreselectedRoleId(null);
    }
    scrollToCalculator(service.mode);
  };

  const handleOrderCreated = (order: SavedOrder) => {
    setOrders((prev) => [order, ...prev]);
  };

  const handleDeleteOrder = (orderId: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== orderId));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF3E8] text-[#0F172A]">
      <Header
        orderCount={orders.length}
        onOpenOrders={() => setOrdersOpen(true)}
        onJumpToBooking={scrollToCalculator}
      />

      <main className="flex-1">
        <HeroSection onStartBooking={scrollToCalculator} />

        <BookingPlanner
          activeMode={bookingMode}
          onModeChange={setBookingMode}
          preselectedRoleId={preselectedRoleId}
          preselectedScopeId={preselectedScopeId}
          preselectedLabel={preselectedLabel}
          onOrderCreated={handleOrderCreated}
          onOpenOrders={() => setOrdersOpen(true)}
        />

        <ServiceCatalog onSelectService={handleSelectService} />

        <CustomerInquiryForm />

        <CompanyProof />

        <PartnerRegistration />
      </main>

      <Footer />

      <OrderTrackerModal
        open={ordersOpen}
        onClose={() => setOrdersOpen(false)}
        orders={orders}
        onDeleteOrder={handleDeleteOrder}
        onCreateNew={() => scrollToCalculator('borongan')}
      />

      <FloatingWhatsApp />
    </div>
  );
}
