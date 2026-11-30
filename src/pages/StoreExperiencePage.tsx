import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Phone,
  Star,
} from 'lucide-react';
import {
  EXPERIENCE_STORE_IMAGE,
  REVIEWS,
  STORES,
  STORE_GALLERY_PHOTOS,
  type StoreGalleryPhoto,
} from '../data/motozeeData';
import { InlineBookingSection } from '../components/InlineBookingSection';

interface StoreExperiencePageProps {
  storeId?: string;
  onNavigateRoute: (route: string) => void;
}

const SPACE_FILTERS: Array<'All Spaces' | StoreGalleryPhoto['space']> = [
  'All Spaces',
  'Showroom & Lounge',
  'Precision Bays',
  'Exteriors',
];

export const StoreExperiencePage: React.FC<StoreExperiencePageProps> = ({
  storeId,
  onNavigateRoute,
}) => {
  const activeStore = useMemo(
    () => STORES.find((s) => s.id === storeId) || null,
    [storeId]
  );

  const [spaceFilter, setSpaceFilter] = useState<
    'All Spaces' | StoreGalleryPhoto['space']
  >('All Spaces');
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
  const viewerRef = useRef<HTMLDivElement>(null);

  const basePhotos = activeStore ? activeStore.gallery : STORE_GALLERY_PHOTOS;

  const filteredPhotos = useMemo(() => {
    if (spaceFilter === 'All Spaces') return basePhotos;
    return basePhotos.filter((photo) => photo.space === spaceFilter);
  }, [basePhotos, spaceFilter]);

  useEffect(() => {
    setSelectedPhotoIndex(0);
  }, [storeId, spaceFilter]);

  const featuredPhoto =
    filteredPhotos[selectedPhotoIndex] || filteredPhotos[0] || basePhotos[0];

  const localReview = activeStore
    ? REVIEWS.find((r) => r.storeId === activeStore.id) || REVIEWS[0]
    : null;

  const handleSelectPhoto = (index: number, scrollToViewer = false) => {
    setSelectedPhotoIndex(index);
    if (scrollToViewer && viewerRef.current) {
      const top =
        viewerRef.current.getBoundingClientRect().top + window.scrollY - 92;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen bg-[#0A0B0D] text-white"
    >
      {/* ==================== PAGE HERO ==================== */}
      <section className="relative min-h-[460px] lg:min-h-[540px] flex items-end overflow-hidden bg-[#0A0B0D] pt-28 pb-14">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={activeStore ? activeStore.image : EXPERIENCE_STORE_IMAGE}
            alt={
              activeStore
                ? `Motozee ${activeStore.city} — ${activeStore.area}`
                : 'Motozee Flagship Architectural Showroom'
            }
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(10,11,13,0.72) 0%, rgba(10,11,13,0.45) 42%, rgba(10,11,13,0.96) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto w-full px-6 md:px-10">
          {/* Breadcrumb + City Switcher Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <button
              type="button"
              onClick={() => onNavigateRoute('/')}
              className="inline-flex items-center gap-2 text-xs font-semibold text-white/80 hover:text-[#F5C400] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </button>

            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-black/55 backdrop-blur-md border border-white/12">
              <button
                type="button"
                onClick={() => onNavigateRoute('/store-tour')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  !activeStore
                    ? 'bg-[#F5C400] text-[#0A0B0D]'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                All Stores Tour
              </button>
              {STORES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onNavigateRoute(`/stores/${s.id}`)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    activeStore?.id === s.id
                      ? 'bg-[#F5C400] text-[#0A0B0D]'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  {s.city}
                </button>
              ))}
            </div>
          </div>

          <div className="max-w-3xl">
            <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#F5C400]">
              {activeStore
                ? `FLAGSHIP STORE · ${activeStore.area.toUpperCase()}`
                : 'THE MOTOZEE EXPERIENCE'}
            </p>
            <h1 className="font-display text-[40px] sm:text-[54px] font-bold leading-[1.04] tracking-[-0.03em] text-white mt-3">
              {activeStore
                ? `Motozee ${activeStore.city}.`
                : 'Step inside our flagship stores.'}
            </h1>
            <p className="text-[15px] sm:text-[17px] text-white/78 leading-relaxed mt-4 max-w-2xl">
              {activeStore
                ? activeStore.address
                : 'Explore every corner of our architectural showrooms — from climate-controlled espresso viewing lounges and forged alloy walls to spotless 3D laser alignment bays.'}
            </p>
          </div>

          {/* Store Quick Facts Bar */}
          {activeStore ? (
            <div className="mt-8 pt-6 border-t border-white/12 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-white/80">
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#F5C400] shrink-0" />
                <span>{activeStore.hours}</span>
              </div>
              <div className="flex items-center gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-[#F5C400] shrink-0" />
                <span>{activeStore.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#F5C400] shrink-0" />
                <span>{activeStore.bays}</span>
              </div>
            </div>
          ) : (
            <div className="mt-8 pt-6 border-t border-white/12 flex flex-wrap items-center gap-x-8 gap-y-2 text-xs text-white/65">
              <span>10 Architectural Store Photographs</span>
              <span aria-hidden="true">·</span>
              <span>3 Flagship Cities (Gurugram, Badshahpur, Bengaluru)</span>
              <span aria-hidden="true">·</span>
              <span>19 Precision Service Bays</span>
            </div>
          )}
        </div>
      </section>

      {/* ==================== INTERACTIVE IN-PAGE CINEMA VIEWER ==================== */}
      <section
        ref={viewerRef}
        className="bg-[#0E1013] border-t border-white/10 py-14 lg:py-20"
      >
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#F5C400]">
                INTERACTIVE SPACE GALLERY
              </p>
              <h2 className="font-display text-[30px] sm:text-[38px] font-bold leading-[1.08] tracking-[-0.03em] text-white mt-2">
                {activeStore
                  ? `Inside ${activeStore.city} — ${activeStore.area}`
                  : 'Every detail of the showroom.'}
              </h2>
            </div>

            {/* Space Category Filter Controls */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white/[0.05] border border-white/10">
              {SPACE_FILTERS.map((space) => (
                <button
                  key={space}
                  type="button"
                  onClick={() => setSpaceFilter(space)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    spaceFilter === space
                      ? 'bg-[#F5C400] text-[#0A0B0D]'
                      : 'text-white/75 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  {space}
                </button>
              ))}
            </div>
          </div>

          {/* Large Featured Photo Stage (In-Page, Zero Popup) */}
          {featuredPhoto && (
            <div className="rounded-2xl overflow-hidden bg-[#14171C] border border-white/10">
              <div className="relative aspect-[16/9] max-h-[620px] w-full overflow-hidden bg-black">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={featuredPhoto.id}
                    src={featuredPhoto.image}
                    alt={featuredPhoto.title}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/15" />

                {/* Prev / Next Controls right inside the showcase */}
                {filteredPhotos.length > 1 && (
                  <div className="absolute top-5 right-5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleSelectPhoto(
                          (selectedPhotoIndex - 1 + filteredPhotos.length) %
                            filteredPhotos.length
                        )
                      }
                      aria-label="Previous store photo"
                      className="w-10 h-10 rounded-full bg-black/55 hover:bg-[#F5C400] text-white hover:text-[#0A0B0D] border border-white/20 backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleSelectPhoto(
                          (selectedPhotoIndex + 1) % filteredPhotos.length
                        )
                      }
                      aria-label="Next store photo"
                      className="w-10 h-10 rounded-full bg-black/55 hover:bg-[#F5C400] text-white hover:text-[#0A0B0D] border border-white/20 backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-2 text-xs text-[#F5C400] font-semibold">
                      <span>{featuredPhoto.space}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-white/75 font-normal">
                        {featuredPhoto.location}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1.5">
                      {featuredPhoto.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-white/80 mt-2 leading-relaxed">
                      {featuredPhoto.caption}
                    </p>
                  </div>
                  <div className="text-xs font-semibold text-white/65 tabular-nums shrink-0">
                    {String(selectedPhotoIndex + 1).padStart(2, '0')} /{' '}
                    {String(filteredPhotos.length).padStart(2, '0')}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Complete Store Photo Grid (All Store Images Displayed Cleanly) */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPhotos.map((photo, idx) => {
              const isSelected = idx === selectedPhotoIndex;
              return (
                <motion.button
                  key={photo.id}
                  type="button"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => handleSelectPhoto(idx, true)}
                  className={`group text-left rounded-2xl overflow-hidden bg-[#14171C] border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#F5C400] ring-1 ring-[#F5C400]/50'
                      : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={photo.image}
                      alt={photo.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-4 text-[11px] font-medium text-white/80">
                      {photo.space} · {photo.location}
                    </span>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display text-[16px] font-bold text-white group-hover:text-[#F5C400] transition-colors">
                        {photo.title}
                      </h4>
                      <ArrowRight className="w-4 h-4 text-white/45 group-hover:text-[#F5C400] group-hover:translate-x-0.5 transition-all shrink-0" />
                    </div>
                    <p className="text-xs text-white/60 mt-1.5 line-clamp-2 leading-relaxed">
                      {photo.caption}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== STORE HIGHLIGHTS / OTHER LOCATIONS ==================== */}
      <section className="bg-[#F5F5F5] text-[#0E1013] py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          {activeStore && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 mb-14 border-b border-black/10 items-start">
              <div className="lg:col-span-5">
                <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#C89B00]">
                  FACILITY HIGHLIGHTS
                </p>
                <h2 className="font-display text-[32px] sm:text-[38px] font-bold leading-[1.08] tracking-[-0.03em] mt-2">
                  Built for precision &amp; comfort.
                </h2>
                <ul className="mt-6 space-y-3">
                  {activeStore.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-3 text-[15px] text-[#2A2D34]"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#C89B00] shrink-0 mt-0.5" />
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
            <div className="lg:col-span-3">
              <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#14161A]">
                ALL LOCATIONS
              </p>
              <h2 className="font-display text-[32px] font-bold leading-[1.08] tracking-[-0.03em] mt-2">
                Visit a Motozee near you.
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
                  className={`group relative rounded-2xl overflow-hidden aspect-[16/11] text-left bg-[#121417] cursor-pointer transition-all ${
                    activeStore?.id === store.id
                      ? 'ring-2 ring-[#F5C400]'
                      : 'hover:-translate-y-1'
                  }`}
                >
                  <img
                    src={store.image}
                    alt={`Motozee ${store.city}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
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
            ? `Book your visit at Motozee ${activeStore.city}.`
            : 'Experience Motozee in person.'
        }
      />
    </motion.div>
  );
};
