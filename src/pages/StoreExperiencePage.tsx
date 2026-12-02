import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Star,
} from 'lucide-react';
import {
  EXPERIENCE_STORE_IMAGE,
  REVIEWS,
  STORES,
} from '../data/motozeeData';
import { InlineBookingSection } from '../components/InlineBookingSection';

interface StoreExperiencePageProps {
  storeId?: string;
  onNavigateRoute: (route: string) => void;
}

export const StoreExperiencePage: React.FC<StoreExperiencePageProps> = ({
  storeId,
  onNavigateRoute,
}) => {
  const activeStore = useMemo(
    () => STORES.find((s) => s.id === storeId) || null,
    [storeId]
  );

  const basePhotos = useMemo(
    () =>
      activeStore
        ? activeStore.gallery
        : STORES.flatMap((store) => store.gallery.slice(0, 3)),
    [activeStore]
  );

  const localReview = activeStore
    ? REVIEWS.find((r) => r.storeId === activeStore.id) || REVIEWS[0]
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen bg-[#FAFAFA] text-[#0E1013]"
    >
      {/* ==================== PAGE HERO (LIGHT MODE SPLIT) ==================== */}
      <section className="bg-white text-[#0E1013] border-b border-black/8 pt-22 sm:pt-24 pb-10 sm:pb-12">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10">
          {/* City Switcher Tabs */}
          <div className="flex flex-wrap items-center justify-start gap-4 mb-6 sm:mb-8">
            <div className="grid grid-cols-2 sm:inline-flex sm:flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#F5F5F7] border border-black/[0.07] w-full sm:w-auto">
              <button
                type="button"
                onClick={() => onNavigateRoute('/store-tour')}
                className={`px-4 sm:px-5 py-2.5 rounded-lg text-[12.5px] sm:text-[13px] font-semibold text-center transition-colors cursor-pointer whitespace-nowrap ${
                  !activeStore
                    ? 'bg-[#F5C400] text-[#0A0B0D]'
                    : 'text-[#4A4E57] hover:text-[#0E1013]'
                }`}
              >
                All Stores Tour
              </button>
              {STORES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onNavigateRoute(`/stores/${s.id}`)}
                  className={`px-4 sm:px-5 py-2.5 rounded-lg text-[12.5px] sm:text-[13px] font-semibold text-center transition-colors cursor-pointer whitespace-nowrap ${
                    activeStore?.id === s.id
                      ? 'bg-[#F5C400] text-[#0A0B0D]'
                      : 'text-[#4A4E57] hover:text-[#0E1013]'
                  }`}
                >
                  {s.city}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 text-center lg:text-left">
              <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#F5B400]">
                {activeStore
                  ? `FLAGSHIP STORE · ${activeStore.area.toUpperCase()}`
                  : 'THE MOTOZEE EXPERIENCE'}
              </p>
              <h1 className="font-display text-[32px] sm:text-[42px] lg:text-[46px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0E1013] mt-1.5">
                {activeStore
                  ? `Motozee ${activeStore.city}`
                  : 'Step inside our flagship stores'}
              </h1>
              <p className="text-[15px] sm:text-[16px] text-[#5B5F66] leading-relaxed mt-2 max-w-xl mx-auto lg:mx-0">
                {activeStore
                  ? activeStore.address
                  : 'Explore every corner of our architectural showrooms — from climate-controlled espresso viewing lounges and forged alloy walls to spotless 3D laser alignment bays.'}
              </p>

              {/* Store Quick Facts Bar */}
              {activeStore ? (
                <div className="mt-5 pt-5 border-t border-black/8 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-medium text-[#32363E]">
                  <div className="flex items-center justify-center lg:justify-start gap-2">
                    <Clock className="w-4 h-4 text-[#F5B400] shrink-0" />
                    <span>{activeStore.hours}</span>
                  </div>
                  <div className="flex items-center justify-center lg:justify-start gap-2 tabular-nums">
                    <Phone className="w-4 h-4 text-[#F5B400] shrink-0" />
                    <span>{activeStore.phone}</span>
                  </div>
                  <div className="flex items-center justify-center lg:justify-start gap-2">
                    <MapPin className="w-4 h-4 text-[#F5B400] shrink-0" />
                    <span>{activeStore.bays}</span>
                  </div>
                </div>
              ) : (
                <div className="mt-5 pt-5 border-t border-black/8 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs font-medium text-[#5B5F66]">
                  <span>Curated Store Gallery</span>
                  <span className="hidden lg:inline" aria-hidden="true">·</span>
                  <span>3 Flagship Cities (Gurugram, Bengaluru, Noida)</span>
                  <span className="hidden lg:inline" aria-hidden="true">·</span>
                  <span>19 Precision Service Bays</span>
                </div>
              )}
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-black/[0.08] shadow-[0_18px_45px_rgba(14,16,19,0.08)] aspect-[16/9] bg-[#0A0B0D]">
                <img
                  src={activeStore ? activeStore.image : EXPERIENCE_STORE_IMAGE}
                  alt={
                    activeStore
                      ? `Motozee ${activeStore.city} — ${activeStore.area}`
                      : 'Motozee Flagship Architectural Showroom'
                  }
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== STORE SPACE GALLERY GRID ==================== */}
      <section className="bg-[#F5F5F7] border-t border-black/8 text-[#0E1013] py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10">
          <div className="text-center md:text-left mb-8">
            <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#F5B400]">
              INTERACTIVE SPACE GALLERY
            </p>
            <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.1] tracking-[-0.03em] text-[#0E1013] mt-2">
              {activeStore
                ? `Inside ${activeStore.city} Store`
                : 'Every detail of the showroom'}
            </h2>
          </div>

          {/* Complete Store Photo Grid — Vertical Columns per Store on All Stores Tour */}
          {!activeStore ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {STORES.map((store) => (
                <div key={store.id} className="space-y-4">
                  <div className="flex items-center justify-between px-1">
                    <h3 className="font-display text-[17px] font-bold text-[#0E1013]">
                      {store.city}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onNavigateRoute(`/stores/${store.id}`)}
                      className="text-xs font-semibold text-[#F5B400] hover:text-[#0E1013] transition-colors cursor-pointer"
                    >
                      View all →
                    </button>
                  </div>
                  <div className="space-y-4">
                    {store.gallery.slice(0, 3).map((photo) => (
                      <div
                        key={photo.id}
                        className="group relative rounded-2xl overflow-hidden bg-white border border-black/[0.08] shadow-[0_10px_28px_rgba(14,16,19,0.06)] aspect-[16/9]"
                      >
                        <img
                          src={photo.image}
                          alt={photo.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 sm:p-5 pointer-events-none">
                          <p className="font-sans text-[14.5px] font-medium text-white leading-snug">
                            {photo.title}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {basePhotos.map((photo) => (
                <div
                  key={photo.id}
                  className="group relative rounded-2xl overflow-hidden bg-white border border-black/[0.08] shadow-[0_10px_28px_rgba(14,16,19,0.06)] aspect-[16/9]"
                >
                  <img
                    src={photo.image}
                    alt={photo.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 sm:p-5 pointer-events-none">
                    <p className="font-sans text-[14.5px] font-medium text-white leading-snug">
                      {photo.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ==================== STORE HIGHLIGHTS / OTHER LOCATIONS ==================== */}
      <section className="bg-[#F5F5F5] text-[#0E1013] py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          {activeStore && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 mb-14 border-b border-black/10 items-start">
              <div className="lg:col-span-5 text-center lg:text-left">
                <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#F5B400]">
                  FACILITY HIGHLIGHTS
                </p>
                <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.1] tracking-[-0.03em] mt-2">
                  Built for precision &amp; comfort
                </h2>
                <ul className="mt-6 space-y-3 inline-block text-left">
                  {activeStore.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-3 text-[15px] text-[#2A2D34]"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#F5B400] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {localReview && (
                <div className="lg:col-span-7">
                  <div className="rounded-2xl bg-[#0E1013] text-white p-7 sm:p-8">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: localReview.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-[#F5C400] text-[#F5C400]"
                        />
                      ))}
                    </div>
                    <p className="font-display text-xl sm:text-2xl font-semibold leading-snug mt-4">
                      {localReview.quote}
                    </p>
                    <div className="mt-6 flex items-center gap-3.5">
                      <img
                        src={localReview.avatar}
                        alt={localReview.name}
                        referrerPolicy="no-referrer"
                        className="w-11 h-11 rounded-full object-cover border border-white/20"
                      />
                      <div>
                        <div className="text-sm font-semibold text-white">
                          {localReview.name}
                        </div>
                        <div className="text-xs text-white/60">
                          {localReview.vehicle} · Motozee {localReview.city}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Flagship Cities Directory */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-3 text-center lg:text-left">
              <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#14161A]">
                ALL LOCATIONS
              </p>
              <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.1] tracking-[-0.03em] mt-2">
                Visit a Motozee near you
              </h2>
              <p className="text-sm text-[#5B5F66] mt-3 leading-relaxed">
                Select any flagship location to inspect its facility photos, bay
                specifications, and direct contact details.
              </p>
            </div>
            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {STORES.map((store) => (
                <button
                  key={store.id}
                  type="button"
                  onClick={() => onNavigateRoute(`/stores/${store.id}`)}
                  className={`group relative rounded-2xl overflow-hidden aspect-[16/9] text-left bg-[#121417] cursor-pointer transition-all ${
                    activeStore?.id === store.id
                      ? 'ring-2 ring-[#F5C400]'
                      : 'hover:-translate-y-1'
                  }`}
                >
                  <img
                    src={store.image}
                    alt={`Motozee ${store.city}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between">
                    <div>
                      <h3 className="font-display text-[19px] font-bold text-white">
                        {store.city}
                      </h3>
                      <p className="text-xs text-white/75">{store.area}</p>
                    </div>
                    <span className="w-8 h-8 rounded-full border border-white/45 group-hover:bg-[#F5C400] group-hover:border-[#F5C400] text-white group-hover:text-[#0A0B0D] flex items-center justify-center transition-colors">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== INLINE BOOKING SECTION ==================== */}
      <InlineBookingSection
        preselectStore={
          activeStore ? `${activeStore.city} — ${activeStore.area}` : undefined
        }
        preselectService="Store Tour & Vehicle Checkup"
        heading={
          activeStore
            ? `Book your visit at Motozee ${activeStore.city}`
            : 'Experience Motozee in person'
        }
      />
    </motion.div>
  );
};
