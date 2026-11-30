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
      className="min-h-screen bg-[#0A0B0D] text-white"
    >
      {/* Hero Banner */}
      <section className="relative min-h-[460px] flex items-end pt-28 pb-14 overflow-hidden bg-[#0A0B0D]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="relative w-full lg:w-[70%] h-full overflow-hidden">
            <img
              src={activeService.image}
              alt={activeService.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-left"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(10,11,13,0.45) 0%, rgba(10,11,13,0.58) 54%, rgba(10,11,13,0.95) 75%, #0A0B0D 88%)',
              }}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D] via-[#0A0B0D]/35 to-black/55" />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto w-full px-6 md:px-10">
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
              {SERVICES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onNavigateRoute(`/services/${s.id}`)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    activeService.id === s.id
                      ? 'bg-[#F5C400] text-[#0A0B0D]'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>

          <div className="max-w-2xl">
            <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#F5C400]">
              OUR SERVICES · PRECISION CALIBRATION
            </p>
            <h1 className="font-display text-[40px] sm:text-[54px] font-bold leading-[1.04] tracking-[-0.03em] mt-2.5">
              {activeService.name}.
            </h1>
            <p className="text-[15px] sm:text-[17px] text-white/78 leading-relaxed mt-4">
              {activeService.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-6 text-sm">
              <span className="inline-flex items-center gap-2 text-white/85 tabular-nums">
                <Clock className="w-4 h-4 text-[#F5C400]" />
                Duration: <strong className="text-white">{activeService.duration}</strong>
              </span>
              <span className="text-white/30" aria-hidden="true">|</span>
              <span className="text-white/85 tabular-nums">
                Standard Pricing:{' '}
                <strong className="text-[#F5C400]">{activeService.price}</strong>
              </span>
              <button
                type="button"
                onClick={scrollToBooking}
                className="px-5 py-2.5 rounded-full bg-[#F5C400] hover:bg-[#E0B200] text-[#0A0B0D] text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Reserve This Service</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Precision Workflow */}
      <section className="bg-[#F5F5F5] text-[#0E1013] py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#C89B00]">
                THE PROCESS
              </p>
              <h2 className="font-display text-[32px] sm:text-[38px] font-bold leading-[1.08] tracking-[-0.03em] mt-2">
                Precision in every step.
              </h2>
              <ul className="mt-6 space-y-3">
                {activeService.includes.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-[#2A2D34]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#C89B00] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-5">
              {activeService.workflow.map((w) => (
                <div
                  key={w.step}
                  className="rounded-2xl bg-white border border-black/[0.06] p-6"
                >
                  <span className="font-display text-2xl font-bold text-[#C89B00] tabular-nums">
                    {w.step}.
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0E1013] mt-3">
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
            <div className="rounded-2xl overflow-hidden aspect-[16/10] bg-[#121417] relative">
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
            <div className="rounded-2xl overflow-hidden aspect-[16/10] bg-[#121417] relative">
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
        heading={`Schedule ${activeService.name} today.`}
      />
    </motion.div>
  );
};
