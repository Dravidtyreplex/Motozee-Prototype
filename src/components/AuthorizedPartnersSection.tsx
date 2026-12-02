import React from 'react';
import { ArrowRight } from 'lucide-react';

interface AuthorizedPartnersSectionProps {
  onNavigateRoute: (route: string) => void;
}

const PARTNER_BRANDS = [
  { name: 'MICHELIN', route: '/range/tyres' },
  { name: 'PIRELLI', route: '/range/tyres' },
  { name: 'CONTINENTAL', route: '/range/tyres' },
  { name: 'BRIDGESTONE', route: '/range/tyres' },
  { name: 'YOKOHAMA', route: '/range/tyres' },
  { name: 'AMARON', route: '/range/batteries' },
  { name: 'BBS', route: '/range/alloys' },
  { name: 'ENKEI', route: '/range/alloys' },
];

export const AuthorizedPartnersSection: React.FC<
  AuthorizedPartnersSectionProps
> = ({ onNavigateRoute }) => {
  return (
    <section
      id="partners"
      className="bg-white text-[#0E1013] border-t border-black/8 py-14 sm:py-16 lg:py-20"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column (4 cols) */}
          <div className="lg:col-span-4 text-center lg:text-left">
            <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#F5B400]">
              AUTHORIZED PARTNERS
            </p>
            <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.1] tracking-[-0.03em] text-[#0E1013] mt-2.5">
              Trusted by
              <br />
              global leaders
            </h2>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => onNavigateRoute('/range/tyres')}
                className="px-5 py-2.5 rounded-full bg-[#0E1013] hover:bg-[#F5C400] text-white hover:text-[#0A0B0D] text-[13px] font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>Explore All Brands</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Column (8 cols) — 3x3 Silver Monochrome Brand Matrix */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              {PARTNER_BRANDS.map((brand) => (
                <button
                  key={brand.name}
                  type="button"
                  onClick={() => onNavigateRoute(brand.route)}
                  className="group h-20 sm:h-24 rounded-2xl bg-[#F8F9FA] hover:bg-[#FFFBEB] border border-black/[0.07] hover:border-[#F5C400] flex items-center justify-center px-4 transition-all duration-200 cursor-pointer"
                >
                  <span className="font-display text-[15px] sm:text-[17px] font-bold tracking-[0.14em] text-[#8C929C] group-hover:text-[#0E1013] transition-colors">
                    {brand.name}
                  </span>
                </button>
              ))}

              {/* 9th Tile: & Many More */}
              <button
                type="button"
                onClick={() => onNavigateRoute('/range/tyres')}
                className="col-span-2 sm:col-span-1 h-20 sm:h-24 rounded-2xl bg-[#FFFBEB] hover:bg-[#F5C400] border border-[#F5C400]/60 flex flex-col items-center justify-center px-4 transition-all duration-200 cursor-pointer group"
              >
                <span className="font-display text-[15px] font-bold text-[#0E1013]">
                  &amp; Many More
                </span>
                <span className="text-[11.5px] font-semibold text-[#5B5F66] group-hover:text-[#0A0B0D] inline-flex items-center gap-1 mt-0.5">
                  <span>25+ Global Brands</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
