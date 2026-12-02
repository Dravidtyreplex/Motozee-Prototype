import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Calendar, MapPin, Search, X } from 'lucide-react';
import { STORES } from '../data/motozeeData';
import { MotozeeLogo } from './MotozeeLogo';

interface SidebarDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateRoute: (route: string) => void;
  onOpenBooking: () => void;
}

const NAV_ENTRIES = [
  { label: 'Home Showcase', subtitle: 'Main Motozee experience', route: '/' },
  { label: 'Explore Our Range', subtitle: 'Tyres · Batteries · Alloys · Auto Care', route: '/range/tyres' },
  { label: 'Precision Services', subtitle: 'Alignment · Balancing · Fitting · Care', route: '/services/wheel-alignment' },
  { label: 'Store Tour & Gallery', subtitle: 'All 10 architectural showroom photos', route: '/store-tour' },
];

export const SidebarDrawer: React.FC<SidebarDrawerProps> = ({
  isOpen,
  onClose,
  onNavigateRoute,
  onOpenBooking,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.classList.add('lenis-stopped');
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.documentElement.classList.remove('lenis-stopped');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleNav = (route: string) => {
    onClose();
    onNavigateRoute(route);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 flex justify-start overscroll-contain"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
          />

          {/* Slide-over Panel (Left) */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[400px] h-full bg-white text-[#0E1013] shadow-[20px_0_60px_rgba(14,16,19,0.18)] flex flex-col"
          >
            {/* Drawer Header */}
            <div className="px-6 py-5 border-b border-black/8 flex items-center justify-between gap-4">
              <MotozeeLogo size="sm" variant="dark" />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleNav('/search')}
                  aria-label="Search Motozee"
                  className="w-9 h-9 rounded-full bg-[#F5F5F7] hover:bg-black/10 text-[#0E1013] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="w-9 h-9 rounded-full bg-[#F5C400] hover:bg-[#E0B200] text-[#0A0B0D] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto overscroll-contain px-6 py-4 space-y-5"
            >
              <div className="space-y-0.5">
                <p className="text-[10.5px] font-bold tracking-[0.18em] uppercase text-[#F5B400] mb-1.5">
                  NAVIGATION
                </p>
                {NAV_ENTRIES.map((item) => (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => handleNav(item.route)}
                    className="w-full py-3.5 border-b border-black/[0.06] flex items-center justify-between gap-3 text-left group cursor-pointer"
                  >
                    <div className="font-display text-[16px] font-bold text-[#0E1013] group-hover:text-[#F5B400] transition-colors">
                      {item.label}
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#5B5F66] group-hover:text-[#F5B400] group-hover:translate-x-0.5 transition-all shrink-0" />
                  </button>
                ))}
              </div>

              <div>
                <p className="text-[10.5px] font-bold tracking-[0.18em] uppercase text-[#F5B400] mb-3">
                  FLAGSHIP STORES
                </p>
                <div className="space-y-2.5">
                  {STORES.map((store) => (
                    <button
                      key={store.id}
                      type="button"
                      onClick={() => handleNav(`/stores/${store.id}`)}
                      className="group w-full rounded-xl bg-[#F8F9FA] hover:bg-[#FFFBEB] border border-black/[0.07] hover:border-[#F5C400] p-2.5 flex items-center gap-3 text-left transition-colors cursor-pointer"
                    >
                      <img
                        src={store.image}
                        alt={store.city}
                        referrerPolicy="no-referrer"
                        className="w-16 h-12 rounded-lg object-cover shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="font-display text-[14px] font-bold text-[#0E1013]">
                          {store.city}
                        </div>
                        <div className="text-[11.5px] text-[#5B5F66] truncate flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#F5B400] shrink-0" />
                          <span className="truncate">{store.area}</span>
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#5B5F66] group-hover:text-[#0E1013] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Bottom CTA */}
            <div className="p-5 border-t border-black/8 bg-[#FAFAFA]">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenBooking();
                }}
                className="w-full py-3 px-5 rounded-full bg-[#F5C400] hover:bg-[#E0B200] text-[#0A0B0D] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Express Bay</span>
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
