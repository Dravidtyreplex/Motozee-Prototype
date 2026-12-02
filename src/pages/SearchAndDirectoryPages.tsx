import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import {
  ALL_FILMS,
  PRODUCTS,
  SERVICES,
  STORES,
  STORE_GALLERY_PHOTOS,
} from '../data/motozeeData';

interface RoutePageProps {
  onNavigateRoute: (route: string) => void;
}

/* ==================== FULL-PAGE SEARCH ==================== */
export const SearchPage: React.FC<RoutePageProps> = ({ onNavigateRoute }) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const match = (val: string) => !q || val.toLowerCase().includes(q);
    return {
      products: PRODUCTS.filter(
        (p) =>
          match(p.name) ||
          match(p.tagline) ||
          p.brands.some((b) => match(b))
      ),
      services: SERVICES.filter((s) => match(s.name) || match(s.description)),
      stores: STORES.filter(
        (s) => match(s.city) || match(s.area) || match(s.address)
      ),
      spaces: STORE_GALLERY_PHOTOS.filter(
        (g) => match(g.title) || match(g.space) || match(g.caption)
      ),
      films: ALL_FILMS.filter((f) => match(f.title) || match(f.description)),
    };
  }, [query]);

  const quickQueries = ['Michelin', 'Alloys', 'Wheel Alignment', 'Gurugram', 'Lounge', 'Bengaluru'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen bg-[#FAFAFA] text-[#0E1013] pt-22 sm:pt-24 pb-16 sm:pb-20"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-10">
        <div className="text-center sm:text-left">
          <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#F5B400]">
            SEARCH MOTOZEE
          </p>
          <h1 className="font-display text-[32px] sm:text-[42px] lg:text-[46px] font-bold leading-[1.08] tracking-[-0.03em] mt-2 text-[#0E1013]">
            Find products, services &amp; stores
          </h1>
        </div>

        <div className="mt-7 flex items-center gap-3 px-5 py-4 rounded-2xl bg-white border border-black/12 shadow-[0_10px_30px_rgba(14,16,19,0.05)] focus-within:border-[#0E1013] transition-colors">
          <Search className="w-5 h-5 text-[#F5B400] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tyres, Michelin, alloys, alignment, lounge, Bengaluru..."
            className="w-full bg-transparent text-[#0E1013] placeholder:text-[#7A808B] text-base focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs text-[#5B5F66] hover:text-[#0E1013] cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {quickQueries.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="px-3.5 py-1.5 rounded-full bg-black/[0.05] hover:bg-[#F5C400] text-xs font-medium text-[#32363E] hover:text-[#0A0B0D] transition-colors cursor-pointer"
            >
              {term}
            </button>
          ))}
        </div>

        <div className="mt-12 space-y-10">
          {results.stores.length > 0 && (
            <div>
              <h2 className="text-xs font-bold tracking-[0.16em] uppercase text-[#F5B400] mb-4">
                Flagship Stores
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {results.stores.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onNavigateRoute(`/stores/${s.id}`)}
                    className="group rounded-2xl overflow-hidden bg-white border border-black/[0.08] hover:border-[#0E1013] text-left transition-colors cursor-pointer shadow-xs"
                  >
                    <img
                      src={s.image}
                      alt={s.city}
                      referrerPolicy="no-referrer"
                      className="w-full h-36 object-cover"
                    />
                    <div className="p-4 flex items-center justify-between">
                      <div>
                        <div className="font-display font-bold text-[#0E1013]">
                          {s.city}
                        </div>
                        <div className="text-xs text-[#5B5F66]">{s.area}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#F5B400]" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.products.length > 0 && (
            <div>
              <h2 className="text-xs font-bold tracking-[0.16em] uppercase text-[#F5B400] mb-4">
                Our Range
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {results.products.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onNavigateRoute(`/range/${p.id}`)}
                    className="rounded-2xl bg-white border border-black/[0.08] hover:border-[#0E1013] p-4 text-left transition-colors cursor-pointer shadow-xs"
                  >
                    <div className="h-28 rounded-xl bg-[#EAEAEA] p-3 flex items-center justify-center">
                      <img
                        src={p.image}
                        alt={p.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain mix-blend-multiply"
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="font-display font-bold text-[#0E1013]">
                        {p.name}
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#F5B400]" />
                    </div>
                    <p className="text-xs text-[#5B5F66] mt-1 tabular-nums">
                      {p.startingPrice}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.services.length > 0 && (
            <div>
              <h2 className="text-xs font-bold tracking-[0.16em] uppercase text-[#F5B400] mb-4">
                Precision Services
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {results.services.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onNavigateRoute(`/services/${s.id}`)}
                    className="flex items-center justify-between gap-4 p-4 rounded-xl bg-white border border-black/[0.08] hover:border-[#0E1013] text-left transition-colors cursor-pointer shadow-xs"
                  >
                    <div>
                      <div className="font-display font-bold text-[#0E1013]">
                        {s.name}
                      </div>
                      <div className="text-xs text-[#5B5F66] mt-0.5 tabular-nums">
                        {s.duration} · {s.price}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#F5B400]" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

/* ==================== FULL-PAGE NAVIGATION DIRECTORY ==================== */
export const DirectoryPage: React.FC<RoutePageProps> = ({ onNavigateRoute }) => {
  const navEntries = [
    { label: 'Home Showcase', subtitle: 'Return to the main experience', route: '/' },
    { label: 'Explore Our Range', subtitle: 'Tyres · Batteries · Alloys · Auto Care', route: '/range/tyres' },
    { label: 'Store Tour & Gallery', subtitle: 'Explore Gurugram, Bengaluru & Noida stores', route: '/store-tour' },
    { label: 'Precision Services', subtitle: 'Alignment · Balancing · Fitting · Care', route: '/services/wheel-alignment' },
    { label: 'Watch Motozee Films', subtitle: 'Brand film, guides & workshop stories', route: '/watch/brand-film' },
    { label: 'Search Motozee', subtitle: 'Find brands, services & locations', route: '/search' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen bg-[#FAFAFA] text-[#0E1013] pt-22 sm:pt-24 pb-16 sm:pb-20"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-2">
            <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#F5B400] mb-4">
              SITE DIRECTORY
            </p>
            {navEntries.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => onNavigateRoute(item.route)}
                className="w-full py-5 border-b border-black/10 flex items-center justify-between gap-4 text-left group cursor-pointer"
              >
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-bold text-[#0E1013] group-hover:text-[#F5B400] transition-colors">
                    {item.label}
                  </div>
                  <div className="text-xs text-[#5B5F66] mt-1">{item.subtitle}</div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#5B5F66] group-hover:text-[#F5B400] group-hover:translate-x-1 transition-all shrink-0" />
              </button>
            ))}
          </div>

          <div className="lg:col-span-5 space-y-5">
            <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#F5B400]">
              FLAGSHIP STORES
            </p>
            {STORES.map((store) => (
              <button
                key={store.id}
                type="button"
                onClick={() => onNavigateRoute(`/stores/${store.id}`)}
                className="group w-full rounded-2xl overflow-hidden bg-white border border-black/[0.08] hover:border-[#0E1013] flex items-center gap-4 p-3 text-left transition-colors cursor-pointer shadow-xs"
              >
                <img
                  src={store.image}
                  alt={store.city}
                  referrerPolicy="no-referrer"
                  className="w-28 h-20 rounded-xl object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="font-display text-lg font-bold text-[#0E1013] group-hover:text-[#F5B400] transition-colors">
                    {store.city}
                  </div>
                  <div className="text-xs text-[#5B5F66] truncate">
                    {store.area} · {store.bays.split('·')[0].trim()}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-white/50 group-hover:text-[#F5C400] mr-2 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
