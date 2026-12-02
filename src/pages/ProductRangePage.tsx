import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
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
  const [selectedBrand, setSelectedBrand] = useState<string>('All');

  useEffect(() => {
    setSelectedBrand('All');
  }, [activeProduct.id]);

  const filteredModels =
    selectedBrand === 'All'
      ? activeProduct.featuredModels
      : activeProduct.featuredModels.filter((m) =>
          m.brand.toLowerCase().includes(selectedBrand.toLowerCase())
        );

  const displayModels =
    filteredModels.length > 0 ? filteredModels : activeProduct.featuredModels;

  const scrollToBooking = () => {
    const el = document.getElementById('product-booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen bg-[#FAFAFA] text-[#0E1013]"
    >
      {/* Clean Light Mode Header */}
      <section className="bg-white text-[#0E1013] pt-22 sm:pt-24 pb-10 border-b border-black/8">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10">
          <div className="flex flex-wrap items-center justify-start gap-4 mb-6 sm:mb-7">
            <div className="grid grid-cols-2 sm:inline-flex sm:flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#F5F5F7] border border-black/[0.07] w-full sm:w-auto">
              {PRODUCTS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onNavigateRoute(`/range/${p.id}`)}
                  className={`px-4 sm:px-5 py-2.5 rounded-lg text-[12.5px] sm:text-[13px] font-semibold text-center transition-colors cursor-pointer whitespace-nowrap ${
                    activeProduct.id === p.id
                      ? 'bg-[#F5C400] text-[#0A0B0D]'
                      : 'text-[#4A4E57] hover:text-[#0E1013]'
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 text-center lg:text-left">
            <div>
              <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#F5B400]">
                OUR RANGE · {activeProduct.name.toUpperCase()}
              </p>
              <h1 className="font-display text-[32px] sm:text-[42px] lg:text-[46px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0E1013] mt-2 max-w-3xl mx-auto lg:mx-0">
                {activeProduct.tagline}
              </h1>
            </div>

            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#F8F9FA] border border-black/[0.07] self-center lg:self-auto shrink-0">
              <span className="text-xs font-medium text-[#5B5F66]">
                Starting from
              </span>
              <span className="font-display text-lg font-bold text-[#0E1013] tabular-nums">
                {activeProduct.startingPrice}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Showcase Split */}
      <section className="py-10 sm:py-12 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div className="lg:col-span-5 rounded-2xl bg-[#F2F2F3] border border-black/[0.07] p-6 sm:p-8 flex flex-col justify-between min-h-[280px] sm:min-h-[320px]">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.18em] uppercase text-[#0E1013]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#F5B400]" />
                  <span>100% GST-Billed Genuine Stock</span>
                </span>
              </div>

              <div className="my-auto py-4 flex items-center justify-center">
                <motion.img
                  key={activeProduct.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35 }}
                  src={activeProduct.image}
                  alt={activeProduct.name}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[240px] object-contain rounded-xl"
                />
              </div>

              <div className="text-xs text-[#5B5F66] text-center lg:text-left">
                Includes complimentary nitrogen fill &amp; valve check at all Motozee flagships.
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between bg-white rounded-2xl border border-black/[0.08] p-6 sm:p-8 shadow-[0_14px_38px_rgba(14,16,19,0.04)]">
              <div>
                <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#F5B400] text-center lg:text-left">
                  WHY MOTOZEE {activeProduct.name.toUpperCase()}
                </p>
                <p className="text-sm sm:text-[15px] text-[#32363E] leading-relaxed mt-2.5 text-center lg:text-left">
                  {activeProduct.description}
                </p>

                <ul className="mt-6 pt-6 border-t border-black/8 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                  {activeProduct.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-[13.5px] text-[#2A2D34]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#F5B400] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-6 border-t border-black/8 flex justify-center lg:justify-start">
                <button
                  type="button"
                  onClick={scrollToBooking}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#F5C400] hover:bg-[#E0B200] text-[#0A0B0D] text-[13.5px] font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Reserve {activeProduct.name} Fitment</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Curated Featured Models Grid */}
          <div className="mt-14">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
              <div className="text-center lg:text-left">
                <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#F5B400]">
                  CURATED IN-STORE SELECTION
                </p>
                <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.1] tracking-[-0.03em] mt-1.5">
                  Popular {activeProduct.name} Models
                </h2>
              </div>

              {/* Brand Filter Pills placed directly above the model grid */}
              <div className="flex flex-wrap items-center justify-center lg:justify-end gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedBrand('All')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    selectedBrand === 'All'
                      ? 'bg-[#0E1013] text-white'
                      : 'bg-white border border-black/10 text-[#32363E] hover:bg-black/5'
                  }`}
                >
                  All Brands
                </button>
                {activeProduct.brands.map((brand) => (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => setSelectedBrand(brand)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      selectedBrand === brand
                        ? 'bg-[#F5C400] text-[#0A0B0D]'
                        : 'bg-white border border-black/10 text-[#32363E] hover:bg-black/5'
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {displayModels.map((model) => {
                const specs = model.spec.split('·').map((s) => s.trim());
                return (
                  <div
                    key={model.name}
                    className="group rounded-2xl bg-white border border-black/[0.08] overflow-hidden flex flex-col justify-between hover:border-[#F5C400] shadow-[0_10px_28px_rgba(14,16,19,0.04)] transition-all text-left"
                  >
                    <div>
                      {/* Top E-commerce Product Image Stage */}
                      <div className="aspect-[4/3] bg-[#F2F2F3] p-5 flex items-center justify-center border-b border-black/[0.06]">
                        <img
                          src={activeProduct.image}
                          alt={`${model.brand} ${model.name}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>

                      <div className="p-5 pb-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2.5 py-0.5 rounded-md bg-[#FFFBEB] border border-[#F5C400]/50 text-[10.5px] font-bold tracking-[0.14em] uppercase text-[#0E1013]">
                            {model.brand}
                          </span>
                          <span className="text-[16px] font-bold text-[#0E1013] tabular-nums">
                            {model.price}
                          </span>
                        </div>

                        <h3 className="font-display text-[17px] font-bold tracking-[-0.02em] text-[#0E1013] mt-2.5 leading-snug">
                          {model.name}
                        </h3>

                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {specs.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 rounded-md bg-[#F5F5F7] text-[11px] font-medium text-[#4A4E57] tabular-nums"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-3 border-t border-black/8 space-y-3">
                      <p className="text-xs text-[#5B5F66] leading-snug">
                        Ideal for: <strong className="text-[#0E1013]">{model.bestFor}</strong>
                      </p>
                      <button
                        type="button"
                        onClick={scrollToBooking}
                        className="w-full py-2.5 px-4 rounded-xl bg-[#F5C400] hover:bg-[#E0B200] text-[#0A0B0D] text-[13px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <span>Check Fitment</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <InlineBookingSection
        id="product-booking"
        preselectService={`${activeProduct.name} — Fitment Consultation`}
        heading={`Upgrade your vehicle with Motozee ${activeProduct.name}`}
      />
    </motion.div>
  );
};
