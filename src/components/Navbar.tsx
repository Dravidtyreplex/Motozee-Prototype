import React, { useEffect, useState } from 'react';
import { Menu, Search } from 'lucide-react';
import { MotozeeLogo } from './MotozeeLogo';

interface NavbarProps {
  currentRoute: string;
  onNavigateRoute: (route: string) => void;
  onNavigateHomeSection: (sectionId: string) => void;
  onOpenBooking: () => void;
  onOpenMenu: () => void;
  scrollProgress: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigateRoute,
  onOpenBooking,
  onOpenMenu,
  scrollProgress,
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isOverDarkHero = !scrolled && currentRoute === '/';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isOverDarkHero
          ? 'bg-gradient-to-b from-black/75 via-black/30 to-transparent py-5'
          : 'bg-white/95 backdrop-blur-xl border-b border-black/10 shadow-[0_4px_20px_rgba(14,16,19,0.05)] py-3.5'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-10 grid grid-cols-3 items-center gap-2">
        {/* Left: Hamburger Menu */}
        <div className="justify-self-start">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
            className={`w-10 h-10 inline-flex items-center justify-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400] cursor-pointer ${
              isOverDarkHero
                ? 'text-white hover:bg-white/10'
                : 'text-[#0E1013] hover:bg-black/5'
            }`}
          >
            <Menu className="w-5 h-5" strokeWidth={1.8} />
          </button>
        </div>

        {/* Center: Motozee Logo */}
        <div className="justify-self-center">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateRoute('/');
            }}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400] rounded-sm inline-flex"
            aria-label="Motozee Home"
          >
            <MotozeeLogo />
          </a>
        </div>

        {/* Right: Search & Book Now CTA */}
        <div className="justify-self-end flex items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={() =>
              onNavigateRoute(currentRoute === '/search' ? '/' : '/search')
            }
            aria-label="Search tyres, services, and stores"
            className={`hidden md:inline-flex w-9 h-9 sm:w-10 sm:h-10 items-center justify-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400] cursor-pointer ${
              currentRoute === '/search'
                ? 'bg-[#F5C400] text-[#0A0B0D]'
                : isOverDarkHero
                ? 'text-white/90 hover:text-[#F5C400] hover:bg-white/10'
                : 'text-[#0E1013] hover:bg-black/5'
            }`}
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.8} />
          </button>

          <button
            type="button"
            onClick={onOpenBooking}
            className={`px-3.5 sm:px-4 py-2 rounded-full text-[12px] sm:text-[13px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
              isOverDarkHero
                ? 'bg-[#F5C400] hover:bg-[#E0B200] text-[#0A0B0D]'
                : 'bg-[#F5C400] hover:bg-[#E0B200] text-[#0A0B0D]'
            }`}
          >
            Book Now
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <div
        className="absolute bottom-0 left-0 h-[2px] bg-[#F5C400] origin-left pointer-events-none"
        style={{
          width: '100%',
          transform: `scaleX(${Math.min(1, Math.max(0, scrollProgress))})`,
        }}
      />
    </header>
  );
};
