import React, { useEffect, useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { MotozeeLogo } from './MotozeeLogo';

interface NavbarProps {
  currentRoute: string;
  onNavigateRoute: (route: string) => void;
  onNavigateHomeSection: (sectionId: string) => void;
  scrollProgress: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigateRoute,
  onNavigateHomeSection,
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

  const isRouteActive = (key: string) => {
    if (key === 'explore') return currentRoute.startsWith('/range');
    if (key === 'services') return currentRoute.startsWith('/services');
    if (key === 'stores')
      return (
        currentRoute.startsWith('/store-tour') ||
        currentRoute.startsWith('/stores')
      );
    return false;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled || currentRoute !== '/'
          ? 'bg-[#0A0B0D]/90 backdrop-blur-xl border-b border-white/10 py-3.5'
          : 'bg-gradient-to-b from-black/70 via-black/30 to-transparent py-5'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-10 flex items-center justify-between gap-4 md:gap-8">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigateRoute('/');
          }}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400] rounded-sm"
          aria-label="Motozee Home"
        >
          <MotozeeLogo />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-9"
        >
          <a
            href="#/range/tyres"
            onClick={(e) => {
              e.preventDefault();
              onNavigateRoute('/range/tyres');
            }}
            className={`relative text-[14px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 py-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400] rounded-sm ${
              isRouteActive('explore')
                ? 'text-[#F5C400]'
                : 'text-white/85 hover:text-white'
            }`}
          >
            Explore
            <span
              className={`absolute left-0 bottom-0 h-[1.5px] bg-[#F5C400] transition-all duration-200 ${
                isRouteActive('explore') ? 'w-full' : 'w-0 group-hover:w-full'
              }`}
            />
          </a>

          <a
            href="#/services/wheel-alignment"
            onClick={(e) => {
              e.preventDefault();
              onNavigateRoute('/services/wheel-alignment');
            }}
            className={`relative text-[14px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 py-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400] rounded-sm ${
              isRouteActive('services')
                ? 'text-[#F5C400]'
                : 'text-white/85 hover:text-white'
            }`}
          >
            Services
            <span
              className={`absolute left-0 bottom-0 h-[1.5px] bg-[#F5C400] transition-all duration-200 ${
                isRouteActive('services') ? 'w-full' : 'w-0 group-hover:w-full'
              }`}
            />
          </a>

          <a
            href="#/store-tour"
            onClick={(e) => {
              e.preventDefault();
              onNavigateRoute('/store-tour');
            }}
            className={`relative text-[14px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 py-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400] rounded-sm ${
              isRouteActive('stores')
                ? 'text-[#F5C400]'
                : 'text-white/85 hover:text-white'
            }`}
          >
            Our Stores
            <span
              className={`absolute left-0 bottom-0 h-[1.5px] bg-[#F5C400] transition-all duration-200 ${
                isRouteActive('stores') ? 'w-full' : 'w-0 group-hover:w-full'
              }`}
            />
          </a>

          <a
            href="#why-motozee"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHomeSection('why-motozee');
            }}
            className="relative text-[14px] font-medium text-white/85 hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 py-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400] rounded-sm"
          >
            Why Motozee
            <span className="absolute left-0 bottom-0 h-[1.5px] w-0 bg-[#F5C400] transition-all duration-200 group-hover:w-full" />
          </a>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() =>
              onNavigateRoute(currentRoute === '/search' ? '/' : '/search')
            }
            aria-label="Search tyres, services, and stores"
            className={`w-10 h-10 inline-flex items-center justify-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400] cursor-pointer ${
              currentRoute === '/search'
                ? 'bg-[#F5C400] text-[#0A0B0D]'
                : 'text-white/90 hover:text-[#F5C400] hover:bg-white/10'
            }`}
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.8} />
          </button>
          <button
            type="button"
            onClick={() =>
              onNavigateRoute(currentRoute === '/menu' ? '/' : '/menu')
            }
            aria-label={
              currentRoute === '/menu' ? 'Close site directory' : 'Open site directory'
            }
            className={`w-10 h-10 inline-flex items-center justify-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400] cursor-pointer ${
              currentRoute === '/menu'
                ? 'bg-[#F5C400] text-[#0A0B0D]'
                : 'text-white/90 hover:text-[#F5C400] hover:bg-white/10'
            }`}
          >
            {currentRoute === '/menu' ? (
              <X className="w-[20px] h-[20px]" strokeWidth={2} />
            ) : (
              <Menu className="w-[20px] h-[20px]" strokeWidth={1.8} />
            )}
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
