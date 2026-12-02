import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, SlidersHorizontal } from 'lucide-react';

const FAQS = [
  {
    q: 'How often should I get 3D wheel alignment and balancing done?',
    a: 'Every 5,000 km or after hitting a major pothole, replacing tyres, or noticing steering pull. Regular 3D alignment prevents uneven shoulder wear and improves high-speed stability.',
  },
  {
    q: 'Do Motozee tyres carry official manufacturer warranty?',
    a: 'Yes. Every tyre, battery, and alloy sold at our Gurugram, Noida, and Bengaluru stores is 100% GST-billed and backed by official manufacturer warranty.',
  },
  {
    q: 'Can you source rare staggered sizes, run-flats, or forged alloys?',
    a: 'Yes. If a specific 20"–22" staggered fitment or OEM run-flat spec is not on the rack, our custom order desk sources fresh stock within 24–48 hours.',
  },
  {
    q: 'How long does a 4-tyre replacement with alignment take?',
    a: 'With an express bay reservation, a complete 4-tyre fitment, road-force balancing, and 3D laser alignment typically completes in 45–60 minutes.',
  },
  {
    q: 'What are Motozee store timings across Gurugram, Noida & Bengaluru?',
    a: 'All flagship Motozee stores are open daily from 9:30 AM to 8:30 PM, including weekends, with climate-controlled espresso lounges while you wait.',
  },
];

const QUICK_SPECS = ['285/35 R21', 'OEM Run-Flat', 'Forged 20" Alloy'];

export const MotozeeTrustAndFaqSection: React.FC = () => {
  const [customSpec, setCustomSpec] = useState('');
  const [customCar, setCustomCar] = useState('');
  const [customPhone, setCustomPhone] = useState('');
  const [customError, setCustomError] = useState('');
  const [customSent, setCustomSent] = useState(false);

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customSpec.trim()) {
      setCustomError('Enter the tyre size or alloy spec you are looking for.');
      return;
    }
    if (customPhone.replace(/\D/g, '').length < 10) {
      setCustomError('Enter a valid 10-digit mobile number.');
      return;
    }
    setCustomError('');
    setCustomSent(true);
  };

  return (
    <section className="bg-white text-[#0E1013] border-t border-black/8 py-14 sm:py-16 lg:py-20">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Custom Requirement Micro-Form (Desktop only) */}
          <div className="hidden lg:block lg:col-span-5 rounded-2xl bg-[#F8F9FA] border border-black/[0.08] p-6 sm:p-7 shadow-[0_14px_36px_rgba(14,16,19,0.04)]">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#F5B400]">
                CUSTOM FITMENT DESK
              </p>
              <span className="w-8 h-8 rounded-full bg-white border border-black/[0.07] flex items-center justify-center text-[#0E1013]">
                <SlidersHorizontal className="w-3.5 h-3.5" />
              </span>
            </div>

            <h3 className="font-display text-[26px] sm:text-[28px] font-bold tracking-[-0.02em] text-[#0E1013] mt-2 leading-[1.1]">
              Need a custom size?
            </h3>

            {/* Quick Spec Chips */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {QUICK_SPECS.map((spec) => (
                <button
                  key={spec}
                  type="button"
                  onClick={() => {
                    setCustomSpec(spec);
                    setCustomSent(false);
                  }}
                  className={`px-3 py-1 rounded-full text-[11.5px] font-semibold border transition-colors cursor-pointer ${
                    customSpec === spec
                      ? 'bg-[#0E1013] text-white border-[#0E1013]'
                      : 'bg-white text-[#5B5F66] border-black/10 hover:border-black/25 hover:text-[#0E1013]'
                  }`}
                >
                  {spec}
                </button>
              ))}
            </div>

            {customSent ? (
              <div className="mt-5 rounded-xl bg-[#FFFBEB] border border-[#F5C400]/60 p-4 space-y-2.5">
                <div className="inline-flex items-center gap-2 text-sm font-bold text-[#0E1013]">
                  <CheckCircle2 className="w-4 h-4 text-[#F5B400]" />
                  <span>Custom request logged.</span>
                </div>
                <p className="text-xs text-[#32363E] leading-relaxed">
                  Our sourcing desk will call{' '}
                  <strong className="tabular-nums text-[#0E1013]">{customPhone}</strong>{' '}
                  with availability &amp; pricing for{' '}
                  <strong className="text-[#0E1013]">{customSpec}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCustomSent(false);
                    setCustomSpec('');
                    setCustomCar('');
                    setCustomPhone('');
                  }}
                  className="text-xs font-bold text-[#0E1013] underline cursor-pointer"
                >
                  Request another size
                </button>
              </div>
            ) : (
              <form onSubmit={handleCustomSubmit} className="mt-5 space-y-3">
                <div>
                  <label className="block text-[11px] font-bold tracking-[0.12em] uppercase text-[#5B5F66] mb-1.5">
                    Tyre Size or Alloy Spec
                  </label>
                  <input
                    type="text"
                    value={customSpec}
                    onChange={(e) => setCustomSpec(e.target.value)}
                    placeholder="e.g. 285/35 R21 Run-Flat"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/12 text-sm text-[#0E1013] placeholder:text-[#7A808B] focus:outline-none focus:border-[#0E1013] focus:ring-2 focus:ring-[#F5C400]/30 transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold tracking-[0.12em] uppercase text-[#5B5F66] mb-1.5">
                      Car Model
                    </label>
                    <input
                      type="text"
                      value={customCar}
                      onChange={(e) => setCustomCar(e.target.value)}
                      placeholder="Optional"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/12 text-sm text-[#0E1013] placeholder:text-[#7A808B] focus:outline-none focus:border-[#0E1013] focus:ring-2 focus:ring-[#F5C400]/30 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold tracking-[0.12em] uppercase text-[#5B5F66] mb-1.5">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      value={customPhone}
                      onChange={(e) => setCustomPhone(e.target.value)}
                      placeholder="10-digit mobile"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/12 text-sm text-[#0E1013] placeholder:text-[#7A808B] focus:outline-none focus:border-[#0E1013] focus:ring-2 focus:ring-[#F5C400]/30 transition-all tabular-nums"
                    />
                  </div>
                </div>

                {customError && (
                  <p className="text-xs font-medium text-[#F5B400]">{customError}</p>
                )}

                <button
                  type="submit"
                  className="w-full mt-1 py-3 px-5 rounded-full bg-[#F5C400] hover:bg-[#E0B200] text-[#0A0B0D] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Request Custom Sourcing</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Collapsible FAQs */}
          <div className="lg:col-span-7">
            <div className="text-center lg:text-left">
              <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#F5B400]">
                TYRE CARE &amp; STORE FAQS
              </p>
              <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold tracking-[-0.03em] text-[#0E1013] mt-2.5 leading-[1.1]">
                Quick answers
              </h2>
            </div>

            <div className="mt-6 space-y-3">
              {FAQS.slice(0, 3).map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className={`rounded-2xl border transition-colors duration-200 ${
                      isOpen
                        ? 'bg-[#FFFBEB]/60 border-[#F5C400]/70'
                        : 'bg-[#F8F9FA] border-black/[0.07] hover:border-black/15'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-3 sm:gap-4 text-left cursor-pointer"
                    >
                      <span className="font-sans text-[14px] sm:text-[15px] font-semibold leading-snug text-[#0E1013]">
                        {faq.q}
                      </span>
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#F5C400] text-[#0A0B0D]'
                            : 'bg-white text-[#5B5F66] border border-black/8'
                        }`}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    </button>
                    {isOpen && (
                      <p className="px-4 sm:px-5 pb-4 text-[13px] sm:text-[13.5px] text-[#4A4E57] leading-relaxed">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
