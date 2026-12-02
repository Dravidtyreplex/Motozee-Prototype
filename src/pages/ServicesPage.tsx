import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import {
  SERVICES,
  STORE_SERVICE_BAYS_IMAGE,
  VIDEO_SERVICE_BAY_IMAGE,
} from '../data/motozeeData';
import { InlineBookingSection } from '../components/InlineBookingSection';

interface ServicesPageProps {
  serviceId?: string;
  onNavigateRoute: (route: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  serviceId,
  onNavigateRoute,
}) => {
  const activeService =
    SERVICES.find((s) => s.id === serviceId) || SERVICES[0];

  const scrollToBooking = () => {
    const el = document.getElementById('service-booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen bg-[#FAFAFA] text-[#0E1013]"
    >
      {/* Clean Light Mode Split Hero */}
      <section className="bg-white text-[#0E1013] pt-22 sm:pt-24 pb-10 sm:pb-12 border-b border-black/8">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10">
          <div className="flex flex-wrap items-center justify-start gap-4 mb-6 sm:mb-8">
            <div className="grid grid-cols-2 sm:inline-flex sm:flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#F5F5F7] border border-black/[0.07] w-full sm:w-auto">
              {SERVICES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onNavigateRoute(`/services/${s.id}`)}
                  className={`px-4 sm:px-5 py-2.5 rounded-lg text-[12.5px] sm:text-[13px] font-semibold text-center transition-colors cursor-pointer whitespace-nowrap ${
                    activeService.id === s.id
                      ? 'bg-[#F5C400] text-[#0A0B0D]'
                      : 'text-[#4A4E57] hover:text-[#0E1013]'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 text-center lg:text-left">
              <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#F5B400]">
                OUR SERVICES · PRECISION CALIBRATION
              </p>
              <h1 className="font-display text-[32px] sm:text-[42px] lg:text-[46px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0E1013] mt-2.5">
                {activeService.name}
              </h1>
              <p className="text-[15px] sm:text-[16px] text-[#5B5F66] leading-relaxed mt-4 max-w-xl mx-auto lg:mx-0">
                {activeService.description}
              </p>

              <div className="mt-6 flex justify-center lg:justify-start">
                <div className="inline-flex items-center divide-x divide-black/10 rounded-xl bg-[#F8F9FA] border border-black/[0.07]">
                  <span className="px-4 py-2.5 inline-flex items-center gap-2 text-xs font-semibold text-[#0E1013] tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-[#F5B400]" />
                    <span>{activeService.duration}</span>
                  </span>
                  <span className="px-4 py-2.5 inline-flex items-center gap-2 text-xs tabular-nums">
                    <span className="font-medium text-[#5B5F66]">Starting from</span>
                    <strong className="font-bold text-[#0E1013] text-sm">
                      {activeService.price}
                    </strong>
                  </span>
                </div>
              </div>

              <div className="mt-6 flex justify-center lg:justify-start">
                <button
                  type="button"
                  onClick={scrollToBooking}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#F5C400] hover:bg-[#E0B200] text-[#0A0B0D] text-[13.5px] font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Reserve This Service</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-black/[0.08] shadow-[0_18px_45px_rgba(14,16,19,0.08)] aspect-[16/10] bg-[#EAEAEA]">
                <img
                  key={activeService.id}
                  src={activeService.image}
                  alt={activeService.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[12%_center]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Precision Workflow */}
      <section className="bg-[#FAFAFA] text-[#0E1013] py-14 lg:py-18">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 text-center lg:text-left">
              <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#F5B400]">
                THE PROCESS
              </p>
              <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.1] tracking-[-0.03em] mt-2">
                Precision in every step
              </h2>
              <ul className="mt-6 space-y-3 inline-block text-left">
                {activeService.includes.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-[#2A2D34]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#F5B400] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-5">
              {activeService.workflow.map((w) => (
                <div
                  key={w.step}
                  className="rounded-2xl bg-white border border-black/[0.08] shadow-[0_10px_28px_rgba(14,16,19,0.04)] p-6"
                >
                  <span className="inline-flex w-9 h-9 rounded-xl bg-[#FFFBEB] border border-[#F5C400]/50 items-center justify-center font-display text-sm font-bold text-[#0E1013] tabular-nums">
                    {w.step}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0E1013] mt-4">
                    {w.title}
                  </h3>
                  <p className="text-sm text-[#5B5F66] mt-2 leading-relaxed">
                    {w.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Inside the Workshop Visual Strip */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl overflow-hidden aspect-[16/10] bg-[#121417] relative shadow-sm">
              <img
                src={STORE_SERVICE_BAYS_IMAGE}
                alt="Motozee 6-bay precision service workshop"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-5 text-sm font-semibold text-white">
                Six-Bay Climate-Controlled Workshop
              </span>
            </div>
            <div className="rounded-2xl overflow-hidden aspect-[16/10] bg-[#121417] relative shadow-sm">
              <img
                src={VIDEO_SERVICE_BAY_IMAGE}
                alt="Live 3D wheel alignment telemetry display"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-5 text-sm font-semibold text-white">
                Live 3D Optical Telemetry Verification
              </span>
            </div>
          </div>
        </div>
      </section>

      <InlineBookingSection
        id="service-booking"
        preselectService={activeService.name}
        heading={`Schedule ${activeService.name} today`}
      />
    </motion.div>
  );
};
