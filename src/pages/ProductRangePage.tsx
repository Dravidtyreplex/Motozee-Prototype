import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PRODUCTS } from '../data/motozeeData';
import { InlineBookingSection } from '../components/InlineBookingSection';

interface ProductRangePageProps {
  productId?: string;
  onNavigateRoute: (route: string) => void;
}

export const ProductRangePage: React.FC<ProductRangePageProps> = ({
  productId,
  onNavigateRoute,
}) => {
  const activeProduct =
    PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];

  const scrollToBooking = () => {
    const el = document.getElementById('product-booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen bg-[#F5F5F5] text-[#0E1013]"
    >
      {/* Top Dark Header Band */}
      <section className="bg-[#0A0B0D] text-white pt-28 pb-12 border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <button
              type="button"
              onClick={() => onNavigateRoute('/')}
              className="inline-flex items-center gap-2 text-xs font-semibold text-white/75 hover:text-[#F5C400] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </button>

            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-white/[0.06] border border-white/12">
              {PRODUCTS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onNavigateRoute(`/range/${p.id}`)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    activeProduct.id === p.id
                      ? 'bg-[#F5C400] text-[#0A0B0D]'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#F5C400]">
            OUR RANGE · {activeProduct.name.toUpperCase()}
          </p>
          <h1 className="font-display text-[38px] sm:text-[52px] font-bold leading-[1.05] tracking-[-0.03em] mt-2.5 max-w-3xl">
            {activeProduct.tagline}.
          </h1>
        </div>
      </section>

      {/* Studio Showcase Split */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-6 rounded-2xl bg-[#EAEAEA] border border-black/[0.06] p-10 flex items-center justify-center min-h-[340px]">
              <motion.img
                key={activeProduct.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                src={activeProduct.image}
                alt={activeProduct.name}
                referrerPolicy="no-referrer"
                className="w-full max-h-[340px] object-contain mix-blend-multiply"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between bg-white rounded-2xl border border-black/[0.06] p-8 sm:p-10">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold text-[#5B5F66]">
                    Starting from
                  </span>
                  <span className="font-display text-xl font-bold text-[#0E1013] tabular-nums">
                    {activeProduct.startingPrice}
                  </span>
                </div>

                <p className="text-[16px] text-[#32363E] leading-relaxed mt-5">
                  {activeProduct.description}
                </p>

                <div className="mt-6 pt-6 border-t border-black/8">
                  <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#5B5F66]">
                    Featured Global Brands
                  </p>
                  <p className="text-sm font-semibold text-[#0E1013] mt-2">
                    {activeProduct.brands.join('  ·  ')}
                  </p>
                </div>

                <ul className="mt-6 space-y-3">
                  {activeProduct.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-3 text-sm text-[#2A2D34]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#C89B00] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-black/8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={scrollToBooking}
                  className="px-6 py-3 rounded-full bg-[#0E1013] hover:bg-[#F5C400] text-white hover:text-[#0A0B0D] text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Reserve {activeProduct.name} Fitment</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateRoute('/store-tour')}
                  className="px-5 py-3 rounded-full border border-black/15 hover:border-black/40 text-sm font-semibold text-[#0E1013] transition-colors cursor-pointer"
                >
                  Inspect Showroom Gallery
                </button>
              </div>
            </div>
          </div>

          {/* Curated Featured Models Grid */}
          <div className="mt-16">
            <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#C89B00]">
              CURATED IN-STORE SELECTION
            </p>
            <h2 className="font-display text-[30px] sm:text-[36px] font-bold tracking-[-0.03em] mt-2">
              Popular {activeProduct.name} Models
            </h2>

            <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5">
              {activeProduct.featuredModels.map((model) => (
                <div
                  key={model.name}
                  className="rounded-2xl bg-white border border-black/[0.06] p-6 flex flex-col justify-between hover:border-black/20 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-bold tracking-[0.12em] uppercase text-[#C89B00]">
                        {model.brand}
                      </span>
                      <span className="text-sm font-bold text-[#0E1013] tabular-nums">
                        {model.price}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0E1013] mt-1.5">
                      {model.name}
                    </h3>
                    <p className="text-xs text-[#5B5F66] mt-1.5 tabular-nums">
                      {model.spec}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-black/6 flex items-center justify-between gap-4">
                    <span className="text-xs text-[#5B5F66]">
                      Ideal for: <strong className="text-[#0E1013]">{model.bestFor}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={scrollToBooking}
                      className="text-xs font-bold text-[#0E1013] hover:text-[#C89B00] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                    >
                      <span>Check Fitment</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <InlineBookingSection
        id="product-booking"
        preselectService={`${activeProduct.name} — Fitment Consultation`}
        heading={`Upgrade your vehicle with Motozee ${activeProduct.name}.`}
      />
    </motion.div>
  );
};
