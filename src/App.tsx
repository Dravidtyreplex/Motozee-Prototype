import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  Gem,
  Play,
  ShieldCheck,
  Star,
  Zap,
} from 'lucide-react';
import {
  ALIGNMENT_SERVICE_IMAGE,
  BRAND_FILM,
  EXPERIENCE_STORE_IMAGE,
  HERO_IMAGE,
  PRODUCTS,
  REVIEWS,
  SCENIC_ROAD_IMAGE,
  SERVICES,
  STORES,
  VIDEOS,
  WET_TYRE_IMAGE,
  WHY_MOTOZEE,
} from './data/motozeeData';
import { MotozeeLogo } from './components/MotozeeLogo';
import { Navbar } from './components/Navbar';
import {
  AutoCareIcon,
  InstagramBadge,
  LongerLifeIcon,
  SaferDrivesIcon,
  SmootherRidesIcon,
  TyreFittingIcon,
  WheelAlignmentIcon,
  WheelBalancingIcon,
  YouTubeBadge,
} from './components/ServiceIcons';
import { StoreExperiencePage } from './pages/StoreExperiencePage';
import { ProductRangePage } from './pages/ProductRangePage';
import { ServicesPage } from './pages/ServicesPage';
import { WatchPage } from './pages/WatchPage';
import { DirectoryPage, SearchPage } from './pages/SearchAndDirectoryPages';

gsap.registerPlugin(ScrollTrigger);

function getRouteFromHash(): string {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || !raw.startsWith('/')) return '/';
  return raw;
}

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [route, setRoute] = useState<string>(() => getRouteFromHash());
  const [scrollProgress, setScrollProgress] = useState(0);
  const [rangeStartIndex, setRangeStartIndex] = useState(0);
  const pendingSectionRef = useRef<string | null>(null);

  // Visible 3 products in the "Meet your next upgrade." showcase
  const visibleProducts = [
    PRODUCTS[rangeStartIndex % PRODUCTS.length],
    PRODUCTS[(rangeStartIndex + 1) % PRODUCTS.length],
    PRODUCTS[(rangeStartIndex + 2) % PRODUCTS.length],
  ];

  // Keep route synced with browser Back / Forward buttons
  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Initialize persistent Lenis inertial smooth scrolling
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      const handleFallbackScroll = () => {
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(maxScroll > 0 ? window.scrollY / maxScroll : 0);
      };
      window.addEventListener('scroll', handleFallbackScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleFallbackScroll);
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', () => {
      ScrollTrigger.update();
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? window.scrollY / maxScroll : 0);
    });

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset: sectionId === 'hero' ? 0 : -64,
        duration: 1.2,
      });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  // Scroll to top cleanly on page navigation, or jump to pending Home section
  useEffect(() => {
    if (route === '/' && pendingSectionRef.current) {
      const targetId = pendingSectionRef.current;
      pendingSectionRef.current = null;
      const t = window.setTimeout(() => {
        scrollToSection(targetId);
      }, 120);
      return () => window.clearTimeout(t);
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    setScrollProgress(0);
  }, [route, scrollToSection]);

  // GSAP ScrollTrigger animations for the Home page
  useEffect(() => {
    if (route !== '/') return;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .from('.hero-bg', { scale: 1.12, duration: 1.35, ease: 'power2.out' }, 0)
        .from(
          '.hero-stagger',
          {
            y: 28,
            opacity: 0,
            duration: 0.85,
            stagger: 0.1,
            clearProps: 'transform,opacity',
          },
          0.16
        )
        .from(
          '.hero-scroll-cue',
          {
            y: 12,
            opacity: 0,
            duration: 0.7,
            clearProps: 'transform,opacity',
          },
          0.72
        );

      gsap.utils.toArray<HTMLElement>('.gsap-parallax').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -6, scale: 1.09 },
          {
            yPercent: 6,
            scale: 1.09,
            ease: 'none',
            scrollTrigger: {
              trigger: el.closest('section') || el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.gsap-reveal-group').forEach((group) => {
        const items = group.querySelectorAll('.gsap-reveal-item');
        if (!items.length) return;
        gsap.from(items, {
          y: 26,
          opacity: 0,
          duration: 0.78,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.gsap-card-grid').forEach((grid) => {
        const cards = grid.querySelectorAll('.gsap-card');
        if (!cards.length) return;
        gsap.from(cards, {
          y: 34,
          opacity: 0,
          duration: 0.82,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: grid,
            start: 'top 85%',
            once: true,
          },
        });
      });

      ScrollTrigger.refresh();
    }, rootRef);

    return () => ctx.revert();
  }, [route]);

  const navigateRoute = useCallback((nextRoute: string) => {
    const normalized = nextRoute.startsWith('/') ? nextRoute : `/${nextRoute}`;
    if (window.location.hash !== `#${normalized}`) {
      window.location.hash = `#${normalized}`;
    }
    setRoute(normalized);
  }, []);

  const navigateHomeSection = useCallback(
    (sectionId: string) => {
      if (route === '/') {
        scrollToSection(sectionId);
      } else {
        pendingSectionRef.current = sectionId;
        navigateRoute('/');
      }
    },
    [route, navigateRoute, scrollToSection]
  );

  const handleCycleRange = () => {
    setRangeStartIndex((prev) => (prev + 1) % PRODUCTS.length);
  };

  const renderServiceIcon = (id: string) => {
    switch (id) {
      case 'wheel-alignment':
        return <WheelAlignmentIcon className="w-7 h-7" />;
      case 'wheel-balancing':
        return <WheelBalancingIcon className="w-7 h-7" />;
      case 'tyre-fitting':
        return <TyreFittingIcon className="w-7 h-7" />;
      default:
        return <AutoCareIcon className="w-7 h-7" />;
    }
  };

  const renderWhyIcon = (id: string) => {
    const cls = 'w-6 h-6 text-[#181A1E] stroke-[1.5]';
    switch (id) {
      case 'premium-products':
        return <Gem className={cls} />;
      case 'expert-care':
        return <Award className={cls} />;
      case 'modern-experience':
        return <Zap className={cls} />;
      default:
        return <ShieldCheck className={cls} />;
    }
  };

  // Route matching for dedicated full pages (zero popups!)
  const renderPage = () => {
    if (route === '/store-tour') {
      return <StoreExperiencePage onNavigateRoute={navigateRoute} />;
    }
    if (route.startsWith('/stores/')) {
      const storeId = route.replace('/stores/', '');
      return (
        <StoreExperiencePage
          storeId={storeId}
          onNavigateRoute={navigateRoute}
        />
      );
    }
    if (route === '/range' || route.startsWith('/range/')) {
      const productId = route.replace('/range/', '').replace('/range', '');
      return (
        <ProductRangePage
          productId={productId || 'tyres'}
          onNavigateRoute={navigateRoute}
        />
      );
    }
    if (route === '/services' || route.startsWith('/services/')) {
      const serviceId = route.replace('/services/', '').replace('/services', '');
      return (
        <ServicesPage
          serviceId={serviceId || 'wheel-alignment'}
          onNavigateRoute={navigateRoute}
        />
      );
    }
    if (route === '/watch' || route.startsWith('/watch/')) {
      const videoId = route.replace('/watch/', '').replace('/watch', '');
      return (
        <WatchPage
          videoId={videoId || BRAND_FILM.id}
          onNavigateRoute={navigateRoute}
        />
      );
    }
    if (route === '/search') {
      return <SearchPage onNavigateRoute={navigateRoute} />;
    }
    if (route === '/menu') {
      return <DirectoryPage onNavigateRoute={navigateRoute} />;
    }

    // ==================== HOME PAGE ====================
    return (
      <>
        {/* ==================== 1. HERO SECTION ==================== */}
        <section
          id="hero"
          className="relative min-h-[100svh] sm:min-h-[680px] lg:min-h-[760px] lg:h-[94vh] lg:max-h-[860px] flex items-center bg-[#0A0B0D] overflow-hidden"
        >
          <div className="absolute inset-0 pointer-events-none">
            <img
              src={HERO_IMAGE}
              alt="Matte black luxury sports car forged alloy wheel and yellow brake caliper"
              referrerPolicy="no-referrer"
              className="hero-bg gsap-parallax w-full h-full object-cover object-[76%_center] lg:object-right"
            />
            <div
              className="absolute inset-0 hidden lg:block"
              style={{
                background:
                  'linear-gradient(90deg, rgba(10,11,13,0.92) 0%, rgba(10,11,13,0.74) 34%, rgba(10,11,13,0.22) 64%, rgba(10,11,13,0.12) 100%)',
              }}
            />
            <div
              className="absolute inset-0 lg:hidden"
              style={{
                background:
                  'linear-gradient(180deg, rgba(10,11,13,0.76) 0%, rgba(10,11,13,0.58) 45%, rgba(10,11,13,0.92) 100%)',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D] via-transparent to-black/35" />
          </div>

          <div className="relative z-10 max-w-[1280px] mx-auto w-full px-5 sm:px-6 md:px-10 pt-24 pb-24">
            <div className="max-w-[540px] mx-auto lg:mx-0 text-center lg:text-left">
              <p className="hero-stagger text-[11px] sm:text-[12px] font-bold tracking-[0.22em] uppercase text-[#F5C400]">
                THE PREMIUM TYRE STORES
              </p>

              <h1 className="hero-stagger font-display text-[38px] sm:text-[56px] lg:text-[66px] font-bold leading-[1.05] tracking-[-0.03em] text-white mt-3.5">
                Every drive
                <br />
                deserves better.
              </h1>

              <p className="hero-stagger text-[15px] sm:text-[17px] text-white/82 font-normal mt-4 tracking-[0.005em]">
                Tyres. Batteries. Alloys. Auto care.
              </p>

              <div className="hero-stagger mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <motion.button
                  type="button"
                  whileHover={{ y: -2, scale: 1.015 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => navigateRoute('/store-tour')}
                  className="w-full max-w-[260px] sm:w-auto px-6 py-3.5 sm:py-3 rounded-full bg-[#F5C400] hover:bg-[#E0B200] text-[#0A0B0D] text-[14px] font-bold inline-flex items-center justify-center gap-2 shadow-[0_8px_30px_rgba(245,196,0,0.22)] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Explore Motozee</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => navigateRoute(`/watch/${BRAND_FILM.id}`)}
                  className="w-full max-w-[260px] sm:w-auto px-6 py-3.5 sm:py-3 rounded-full bg-black/45 hover:bg-white/12 text-white text-[14px] font-medium border border-white/35 backdrop-blur-md inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400]"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>Watch the film</span>
                </motion.button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection('explore')}
            className="hero-scroll-cue absolute bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-white/75 hover:text-[#F5C400] transition-colors cursor-pointer px-3 py-1.5 rounded-full whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400]"
          >
            <span>Scroll to discover</span>
            <motion.span
              animate={{ y: [0, 3.5, 0] }}
              transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex"
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </motion.span>
          </button>
        </section>

        {/* ==================== 2. OUR RANGE ==================== */}
        <section
          id="explore"
          className="bg-[#F5F5F5] text-[#0E1013] py-14 sm:py-16 lg:py-20"
        >
          <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-3 gsap-reveal-group text-center lg:text-left">
                <p className="gsap-reveal-item text-[11px] font-bold tracking-[0.18em] uppercase text-[#14161A]">
                  OUR RANGE
                </p>
                <h2 className="gsap-reveal-item font-display text-[32px] sm:text-[40px] font-bold leading-[1.06] tracking-[-0.03em] text-[#0E1013] mt-2.5">
                  Meet your
                  <br />
                  next upgrade.
                </h2>
                <p className="gsap-reveal-item text-[14px] text-[#5B5F66] leading-[1.55] mt-3.5 max-w-[260px] mx-auto lg:mx-0">
                  Premium products for performance, safety and a smoother drive.
                </p>
              </div>

              <div className="lg:col-span-9 flex flex-col lg:flex-row items-center gap-6 lg:gap-5">
                <div className="gsap-card-grid grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 w-full max-w-[360px] sm:max-w-none mx-auto flex-1 sm:px-1">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {visibleProducts.map((product) => (
                      <motion.button
                        key={product.id}
                        layout
                        type="button"
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -24 }}
                        transition={{
                          duration: 0.36,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        whileHover={{ y: -5 }}
                        onClick={() => navigateRoute(`/range/${product.id}`)}
                        className="gsap-card group relative text-left cursor-pointer focus-visible:outline-none"
                      >
                        <div className="range-card-slant rounded-[20px] bg-gradient-to-b from-[#EDEDED] to-[#E6E6E6] border border-black/[0.04] group-hover:border-black/15 group-hover:shadow-[0_18px_36px_rgba(14,16,19,0.08)] transition-all duration-300 px-5 pt-4 pb-5 overflow-hidden">
                          <div className="range-card-unslant flex flex-col">
                            <div className="h-[175px] sm:h-[185px] flex items-center justify-center overflow-hidden">
                              <img
                                src={product.image}
                                alt={product.name}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-contain mix-blend-multiply scale-105 group-hover:scale-112 transition-transform duration-500 ease-out"
                              />
                            </div>
                            <div className="mt-2 pt-1 flex items-center justify-between">
                              <span className="font-display text-[17px] font-bold text-[#0E1013]">
                                {product.name}
                              </span>
                              <ArrowRight className="w-4 h-4 text-[#0E1013]/75 group-hover:text-[#0E1013] group-hover:translate-x-1 transition-all duration-200" />
                            </div>
                          </div>
                        </div>
                      </motion.button>
                    ))}
                  </AnimatePresence>
                </div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={handleCycleRange}
                  aria-label="Show more products in our range"
                  className="w-11 h-11 rounded-full bg-white hover:bg-[#0E1013] text-[#0E1013] hover:text-[#F5C400] border border-black/10 shadow-[0_6px_20px_rgba(0,0,0,0.08)] flex items-center justify-center shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E1013]"
                >
                  <ArrowRight className="w-4 h-4 stroke-[2]" />
                </motion.button>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 3. ENGINEERED FOR EVERY ROAD ==================== */}
        <section
          id="engineered"
          className="relative bg-[#0A0B0D] overflow-hidden min-h-[420px] lg:min-h-[470px] flex items-center"
        >
          <div className="absolute inset-0 pointer-events-none">
            <img
              src={WET_TYRE_IMAGE}
              alt="Macro detail of wet high-performance rubber tyre tread with water droplets"
              referrerPolicy="no-referrer"
              className="gsap-parallax w-full h-full object-cover object-left"
            />
            <div
              className="absolute inset-0 hidden lg:block"
              style={{
                background:
                  'linear-gradient(90deg, rgba(10,11,13,0.12) 0%, rgba(10,11,13,0.28) 38%, rgba(10,11,13,0.92) 56%, #0A0B0D 70%)',
              }}
            />
            <div className="absolute inset-0 bg-[#0A0B0D]/72 lg:hidden" />
          </div>

          <div className="relative z-10 max-w-[1280px] mx-auto w-full px-5 sm:px-6 md:px-10 py-14 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-start-7 lg:col-span-6 gsap-reveal-group text-center lg:text-left">
                <p className="gsap-reveal-item text-[11px] font-bold tracking-[0.2em] uppercase text-[#F5C400]">
                  ENGINEERED FOR EVERY ROAD
                </p>
                <h2 className="gsap-reveal-item font-display text-[34px] sm:text-[46px] font-bold leading-[1.06] tracking-[-0.03em] text-white mt-2.5">
                  Grip, comfort
                  <br />
                  and control.
                </h2>
                <p className="gsap-reveal-item text-[15px] text-white/78 leading-[1.6] mt-3.5 max-w-[400px] mx-auto lg:mx-0">
                  High-performance tyres that keep you confident in every
                  condition.
                </p>

                <div className="gsap-reveal-item mt-8 grid grid-cols-3 divide-x divide-white/15 max-w-[460px] mx-auto lg:mx-0">
                  <div className="px-2 sm:pr-4 sm:pl-0 flex flex-col items-center text-center">
                    <SaferDrivesIcon className="w-6 h-6 sm:w-7 sm:h-7 text-white/90" />
                    <span className="mt-2.5 text-[11.5px] sm:text-[12.5px] font-medium text-white/85">
                      Safer Drives
                    </span>
                  </div>
                  <div className="px-2 sm:px-4 flex flex-col items-center text-center">
                    <SmootherRidesIcon className="w-7 h-6 sm:w-8 sm:h-7 text-white/90" />
                    <span className="mt-2.5 text-[11.5px] sm:text-[12.5px] font-medium text-white/85">
                      Smoother Rides
                    </span>
                  </div>
                  <div className="px-2 sm:pl-4 sm:pr-0 flex flex-col items-center text-center">
                    <LongerLifeIcon className="w-6 h-6 sm:w-7 sm:h-7 text-white/90" />
                    <span className="mt-2.5 text-[11.5px] sm:text-[12.5px] font-medium text-white/85">
                      Longer Life
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 4. THE MOTOZEE EXPERIENCE ==================== */}
        <section
          id="experience"
          className="relative bg-[#0A0B0D] overflow-hidden min-h-[420px] lg:min-h-[470px] flex items-center border-t border-white/10"
        >
          <div className="absolute inset-0 pointer-events-none">
            <img
              src={EXPERIENCE_STORE_IMAGE}
              alt="Motozee modern black-and-glass flagship tyre store exterior illuminated at dusk"
              referrerPolicy="no-referrer"
              className="gsap-parallax w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0 hidden lg:block"
              style={{
                background:
                  'linear-gradient(90deg, rgba(10,11,13,0.94) 0%, rgba(10,11,13,0.78) 32%, rgba(10,11,13,0.28) 58%, rgba(10,11,13,0.12) 100%)',
              }}
            />
            <div className="absolute inset-0 bg-[#0A0B0D]/70 lg:hidden" />
          </div>

          <div className="relative z-10 max-w-[1280px] mx-auto w-full px-5 sm:px-6 md:px-10 py-14 sm:py-16 lg:py-20">
            <div className="max-w-[400px] mx-auto lg:mx-0 text-center lg:text-left gsap-reveal-group">
              <p className="gsap-reveal-item text-[11px] font-bold tracking-[0.2em] uppercase text-[#F5C400]">
                THE MOTOZEE EXPERIENCE
              </p>
              <h2 className="gsap-reveal-item font-display text-[34px] sm:text-[46px] font-bold leading-[1.06] tracking-[-0.03em] text-white mt-2.5">
                More than a
                <br />
                tyre store.
              </h2>
              <p className="gsap-reveal-item text-[15px] text-white/80 leading-[1.6] mt-3.5 max-w-[330px] mx-auto lg:mx-0">
                A modern, professional space for all your auto care needs.
              </p>

              <div className="gsap-reveal-item mt-7 flex justify-center lg:justify-start">
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  onClick={() => navigateRoute('/store-tour')}
                  className="px-6 py-2.5 rounded-full border border-white/45 bg-black/45 hover:bg-[#F5C400] hover:border-[#F5C400] hover:text-[#0A0B0D] text-white text-[13.5px] font-medium backdrop-blur-md inline-flex items-center gap-2.5 transition-all duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400]"
                >
                  <span>Take a store tour</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 5. OUR SERVICES ==================== */}
        <section
          id="services"
          className="relative bg-[#0B0C0E] overflow-hidden min-h-[420px] lg:min-h-[470px] flex items-center border-t border-white/10"
        >
          <div className="absolute inset-0 pointer-events-none">
            <div className="relative w-full lg:w-[66%] h-full overflow-hidden">
              <img
                src={ALIGNMENT_SERVICE_IMAGE}
                alt="3D optical laser wheel alignment target plate mounted to a black sports car alloy wheel"
                referrerPolicy="no-referrer"
                className="gsap-parallax w-full h-full object-cover object-left"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(11,12,14,0.12) 0%, rgba(11,12,14,0.16) 52%, rgba(11,12,14,0.88) 70%, #0B0C0E 84%)',
                }}
              />
            </div>
            <div className="absolute inset-0 bg-[#0B0C0E]/74 lg:hidden" />
          </div>

          <div className="relative z-10 max-w-[1280px] mx-auto w-full px-5 sm:px-6 md:px-10 py-14 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-start-7 lg:col-span-6 gsap-reveal-group text-center lg:text-left">
                <p className="gsap-reveal-item text-[11px] font-bold tracking-[0.2em] uppercase text-[#F5C400]">
                  OUR SERVICES
                </p>
                <h2 className="gsap-reveal-item font-display text-[34px] sm:text-[46px] font-bold leading-[1.06] tracking-[-0.03em] text-white mt-2.5">
                  Precision in
                  <br />
                  every detail.
                </h2>
                <p className="gsap-reveal-item text-[15px] text-white/78 leading-[1.6] mt-3.5 max-w-[430px] mx-auto lg:mx-0">
                  From wheel alignment to balancing and fitting, we keep your
                  drive at its best.
                </p>

                <div className="gsap-reveal-item mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-0 sm:divide-x divide-white/15 max-w-[500px] mx-auto lg:mx-0">
                  {SERVICES.map((service) => (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => navigateRoute(`/services/${service.id}`)}
                      className="group px-3 py-3 sm:py-1.5 rounded-xl sm:rounded-none bg-white/[0.05] sm:bg-transparent border border-white/10 sm:border-0 flex flex-col items-center text-center text-white/85 hover:text-[#F5C400] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400]"
                    >
                      <span className="transition-transform duration-200 group-hover:-translate-y-0.5">
                        {renderServiceIcon(service.id)}
                      </span>
                      <span className="mt-2.5 text-[12px] leading-[1.3] font-medium">
                        {service.shortLines[0]}
                        <br />
                        {service.shortLines[1]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 6. OUR STORES ==================== */}
        <section
          id="stores"
          className="bg-[#F5F5F5] text-[#0E1013] py-14 sm:py-16 lg:py-20"
        >
          <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-3 gsap-reveal-group text-center lg:text-left">
                <p className="gsap-reveal-item text-[11px] font-bold tracking-[0.18em] uppercase text-[#14161A]">
                  OUR STORES
                </p>
                <h2 className="gsap-reveal-item font-display text-[32px] sm:text-[40px] font-bold leading-[1.06] tracking-[-0.03em] text-[#0E1013] mt-2.5">
                  Discover your
                  <br />
                  nearest Motozee.
                </h2>
                <p className="gsap-reveal-item text-[14px] text-[#5B5F66] leading-[1.55] mt-3.5 max-w-[260px] mx-auto lg:mx-0">
                  Visit our premium stores in Gurugram, Badshahpur and
                  Bengaluru.
                </p>
              </div>

              <div className="lg:col-span-9 gsap-card-grid grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-[440px] sm:max-w-none mx-auto w-full">
                {STORES.map((store) => (
                  <motion.button
                    key={store.id}
                    type="button"
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    onClick={() => navigateRoute(`/stores/${store.id}`)}
                    className="gsap-card group relative rounded-2xl overflow-hidden aspect-[16/11] text-left bg-[#121417] shadow-[0_12px_30px_rgba(14,16,19,0.1)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400]"
                  >
                    <img
                      src={store.image}
                      alt={`Motozee ${store.city} ${store.area} store`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-107 transition-transform duration-600 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/28 to-transparent" />

                    <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
                      <div>
                        <h3 className="font-display text-[19px] font-bold text-white leading-tight">
                          {store.city}
                        </h3>
                        <p className="text-[12.5px] text-white/75 mt-0.5">
                          {store.area}
                        </p>
                      </div>
                      <span className="w-8 h-8 rounded-full border border-white/45 group-hover:border-[#F5C400] group-hover:bg-[#F5C400] text-white group-hover:text-[#0A0B0D] flex items-center justify-center shrink-0 transition-all duration-200">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 7. CUSTOMER REVIEWS ==================== */}
        <section
          id="reviews"
          className="relative bg-[#0D0E10] overflow-hidden py-14 sm:py-16 lg:py-22"
        >
          <div className="absolute inset-0 pointer-events-none">
            <img
              src={SCENIC_ROAD_IMAGE}
              alt="Golden hour winding mountain highway"
              referrerPolicy="no-referrer"
              className="gsap-parallax w-full h-full object-cover object-right"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, #0D0E10 0%, rgba(13,14,16,0.95) 28%, rgba(13,14,16,0.68) 64%, rgba(13,14,16,0.45) 100%)',
              }}
            />
          </div>

          <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-3 gsap-reveal-group text-center lg:text-left">
                <p className="gsap-reveal-item text-[11px] font-bold tracking-[0.2em] uppercase text-[#F5C400]">
                  CUSTOMER REVIEWS
                </p>
                <h2 className="gsap-reveal-item font-display text-[32px] sm:text-[42px] font-bold leading-[1.06] tracking-[-0.03em] text-white mt-2.5">
                  Loved by
                  <br />
                  drivers like you.
                </h2>
                <p className="gsap-reveal-item text-[14px] text-white/75 leading-[1.55] mt-3.5 max-w-[240px] mx-auto lg:mx-0">
                  Real experiences from our customers.
                </p>
              </div>

              <div className="lg:col-span-9 gsap-card-grid grid grid-cols-1 md:grid-cols-3 gap-5 max-w-[440px] md:max-w-none mx-auto w-full">
                {REVIEWS.map((review) => (
                  <motion.article
                    key={review.id}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="gsap-card rounded-2xl bg-[#16181D]/78 backdrop-blur-md border border-white/12 p-6 flex flex-col justify-between min-h-[210px] sm:min-h-[225px]"
                  >
                    <div>
                      <div
                        className="flex items-center gap-1"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="w-3.5 h-3.5 fill-[#F5C400] text-[#F5C400]"
                          />
                        ))}
                      </div>
                      <p className="mt-4 text-[14px] text-white/90 leading-[1.6]">
                        {review.quote}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-3">
                      <img
                        src={review.avatar}
                        alt={review.name}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-full object-cover border border-white/20 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-[13.5px] font-semibold text-white truncate">
                          {review.name}
                        </div>
                        <div className="text-[12px] text-white/55 truncate">
                          {review.city}
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 8. WATCH MOTOZEE IN ACTION ==================== */}
        <section
          id="watch"
          className="bg-[#F5F5F5] text-[#0E1013] py-14 sm:py-16 lg:py-20"
        >
          <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-3 gsap-reveal-group text-center lg:text-left">
                <p className="gsap-reveal-item text-[11px] font-bold tracking-[0.18em] uppercase text-[#C89B00]">
                  WATCH MOTOZEE IN ACTION
                </p>
                <h2 className="gsap-reveal-item font-display text-[32px] sm:text-[42px] font-bold leading-[1.06] tracking-[-0.03em] text-[#0E1013] mt-2.5">
                  Latest from
                  <br />
                  Motozee.
                </h2>
                <p className="gsap-reveal-item text-[14px] text-[#5B5F66] leading-[1.55] mt-3.5 max-w-[250px] mx-auto lg:mx-0">
                  Tips, stories and behind-the-scenes from our world.
                </p>

                <div className="gsap-reveal-item mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => navigateRoute(`/watch/${VIDEOS[0].id}`)}
                    className="px-4 py-2 rounded-full bg-white hover:bg-[#0E1013] text-[#0E1013] hover:text-white border border-black/10 text-[13px] font-semibold inline-flex items-center gap-2 shadow-xs transition-colors duration-200 cursor-pointer whitespace-nowrap"
                  >
                    <YouTubeBadge className="w-5 h-3.5" />
                    <span>YouTube</span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-70" />
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => navigateRoute(`/watch/${VIDEOS[2].id}`)}
                    className="px-4 py-2 rounded-full bg-white hover:bg-[#0E1013] text-[#0E1013] hover:text-white border border-black/10 text-[13px] font-semibold inline-flex items-center gap-2 shadow-xs transition-colors duration-200 cursor-pointer whitespace-nowrap"
                  >
                    <InstagramBadge className="w-4 h-4" />
                    <span>Instagram</span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-70" />
                  </motion.button>
                </div>
              </div>

              <div className="lg:col-span-9 gsap-card-grid grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-[440px] sm:max-w-none mx-auto w-full">
                {VIDEOS.map((video) => (
                  <motion.button
                    key={video.id}
                    type="button"
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    onClick={() => navigateRoute(`/watch/${video.id}`)}
                    className="gsap-card group relative rounded-2xl overflow-hidden aspect-[16/11] text-left bg-[#121417] shadow-[0_12px_28px_rgba(14,16,19,0.1)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400]"
                  >
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-107 transition-transform duration-600 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/22 to-black/15" />

                    <div className="absolute top-3.5 right-3.5">
                      {video.platform === 'youtube' ? (
                        <YouTubeBadge className="w-7 h-5 drop-shadow" />
                      ) : (
                        <InstagramBadge className="w-6 h-6 drop-shadow" />
                      )}
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full bg-black/45 group-hover:bg-[#F5C400] backdrop-blur-md border border-white/70 group-hover:border-[#F5C400] text-white group-hover:text-[#0A0B0D] flex items-center justify-center group-hover:scale-110 transition-all duration-250">
                        <Play className="w-4 h-4 ml-0.5 fill-current" />
                      </span>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 px-4 py-3.5 flex items-end justify-between gap-2">
                      <span className="text-[13px] font-semibold text-white leading-snug line-clamp-2">
                        {video.title}
                      </span>
                      <span className="text-[12px] font-semibold text-white/85 tabular-nums shrink-0">
                        {video.duration}
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 9. WHY MOTOZEE ==================== */}
        <section
          id="why-motozee"
          className="bg-[#F5F5F5] text-[#0E1013] border-t border-black/8 py-14 lg:py-16"
        >
          <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-3 gsap-reveal-group text-center lg:text-left">
                <p className="gsap-reveal-item text-[11px] font-bold tracking-[0.18em] uppercase text-[#C89B00]">
                  WHY MOTOZEE
                </p>
                <h2 className="gsap-reveal-item font-display text-[28px] sm:text-[32px] font-bold leading-[1.12] tracking-[-0.03em] text-[#0E1013] mt-2">
                  The smarter
                  <br />
                  choice for your drive.
                </h2>
              </div>

              <div className="lg:col-span-9 gsap-card-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-black/10">
                {WHY_MOTOZEE.map((pillar, index) => (
                  <div
                    key={pillar.id}
                    className={`gsap-card py-5 lg:py-1 text-center lg:text-left ${
                      index === 0
                        ? 'lg:pr-6'
                        : index === WHY_MOTOZEE.length - 1
                        ? 'lg:pl-6'
                        : 'lg:px-6'
                    }`}
                  >
                    <div className="mb-3 flex justify-center lg:justify-start">
                      {renderWhyIcon(pillar.id)}
                    </div>
                    <h3 className="font-display text-[14.5px] font-bold text-[#0E1013]">
                      {pillar.title}
                    </h3>
                    <p className="text-[12.5px] text-[#5B5F66] mt-1 leading-snug max-w-[240px] mx-auto lg:mx-0">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </>
    );
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-[#0A0B0D] text-white overflow-x-clip">
      <Navbar
        currentRoute={route}
        onNavigateRoute={navigateRoute}
        onNavigateHomeSection={navigateHomeSection}
        scrollProgress={scrollProgress}
      />

      <main>{renderPage()}</main>

      {/* ==================== 10. FOOTER ==================== */}
      <footer className="bg-[#0A0B0D] text-white border-t border-white/10 py-8">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              navigateRoute('/');
            }}
            aria-label="Back to home"
          >
            <MotozeeLogo size="sm" />
          </a>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[13.5px] text-white/75"
          >
            <a
              href="#/range/tyres"
              onClick={(e) => {
                e.preventDefault();
                navigateRoute('/range/tyres');
              }}
              className="hover:text-[#F5C400] transition-colors whitespace-nowrap"
            >
              Explore
            </a>
            <a
              href="#/services/wheel-alignment"
              onClick={(e) => {
                e.preventDefault();
                navigateRoute('/services/wheel-alignment');
              }}
              className="hover:text-[#F5C400] transition-colors whitespace-nowrap"
            >
              Services
            </a>
            <a
              href="#/store-tour"
              onClick={(e) => {
                e.preventDefault();
                navigateRoute('/store-tour');
              }}
              className="hover:text-[#F5C400] transition-colors whitespace-nowrap"
            >
              Our Stores
            </a>
            <a
              href="#why-motozee"
              onClick={(e) => {
                e.preventDefault();
                navigateHomeSection('why-motozee');
              }}
              className="hover:text-[#F5C400] transition-colors whitespace-nowrap"
            >
              Why Motozee
            </a>
            <a
              href="#/store-tour"
              onClick={(e) => {
                e.preventDefault();
                navigateRoute('/store-tour');
              }}
              className="hover:text-[#F5C400] transition-colors whitespace-nowrap"
            >
              About
            </a>
          </nav>

          <div className="flex items-center gap-4 text-white/80">
            <button
              type="button"
              onClick={() => navigateRoute(`/watch/${VIDEOS[2].id}`)}
              aria-label="Watch Motozee on Instagram"
              className="w-9 h-9 rounded-full hover:bg-white/10 hover:text-[#F5C400] flex items-center justify-center transition-colors cursor-pointer"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-[18px] h-[18px]"
                aria-hidden="true"
              >
                <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => navigateRoute(`/watch/${VIDEOS[0].id}`)}
              aria-label="Watch Motozee on YouTube"
              className="w-9 h-9 rounded-full hover:bg-white/10 hover:text-[#F5C400] flex items-center justify-center transition-colors cursor-pointer"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-[20px] h-[20px]"
                aria-hidden="true"
              >
                <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM10 15.2V8.8L15.6 12 10 15.2Z" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => navigateRoute('/store-tour')}
              aria-label="Motozee Store Tour & Flagships"
              className="w-9 h-9 rounded-full hover:bg-white/10 hover:text-[#F5C400] flex items-center justify-center transition-colors cursor-pointer"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-[18px] h-[18px]"
                aria-hidden="true"
              >
                <path d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0-.02-5ZM3 9.75h4v11.25H3V9.75Zm6.75 0h3.83v1.54h.05c.53-1.01 1.84-2.08 3.79-2.08 4.05 0 4.8 2.67 4.8 6.13V21h-4v-5.02c0-1.2-.02-2.74-1.67-2.74-1.67 0-1.93 1.3-1.93 2.65V21h-4V9.75Z" />
              </svg>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
