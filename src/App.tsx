import React, { useState, useEffect } from 'react';
import StickyTopBar from './components/StickyTopBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustMarquee from './components/TrustMarquee';
import ServicesGrid from './components/ServicesGrid';
import StatsSection from './components/StatsSection';
import HowItWorks from './components/HowItWorks';
import ReviewsSection from './components/ReviewsSection';
import CoverageMap from './components/CoverageMap';
import AboutDave from './components/AboutDave';
import CtaBanner from './components/CtaBanner';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import ScrollProgressBar from './components/ScrollProgressBar';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isHoveringClickable, setIsHoveringClickable] = useState(false);

  // Smooth custom mouse cursor follower for desktop
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target &&
        (target.tagName === 'A' ||
          target.tagName === 'BUTTON' ||
          target.closest('a') ||
          target.closest('button') ||
          target.classList.contains('cursor-pointer') ||
          target.closest('.cursor-pointer'))
      ) {
        setIsHoveringClickable(true);
      } else {
        setIsHoveringClickable(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Global touchstart delegated handler for immediate glow & tilt visual state feedback on touch screens
  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      const target = e.target as HTMLElement;
      const clickable = target.closest('button, a, [role="button"], .cursor-pointer');
      if (clickable) {
        clickable.classList.add('mobile-touch-active');
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const target = e.target as HTMLElement;
      const clickable = target.closest('button, a, [role="button"], .cursor-pointer');
      if (clickable) {
        clickable.classList.remove('mobile-touch-active');
      }
    };

    const handleTouchCancel = (e: TouchEvent) => {
      const target = e.target as HTMLElement;
      const clickable = target.closest('button, a, [role="button"], .cursor-pointer');
      if (clickable) {
        clickable.classList.remove('mobile-touch-active');
      }
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('touchcancel', handleTouchCancel, { passive: true });

    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchCancel);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-dark-bg text-[#F8FAFC] font-sans antialiased overflow-x-hidden">
      
      {/* Dynamic Cinematic Grain Overlay */}
      <div className="absolute inset-0 bg-grain pointer-events-none z-0" />
      
      {/* Sleek Custom Trailing Cursor (Desktop Only) */}
      <div
        className="hidden lg:block fixed pointer-events-none z-50 rounded-full transition-transform duration-100 ease-out -translate-x-1/2 -translate-y-1/2 border border-sky-400/40 bg-sky-500/5 mix-blend-screen"
        style={{
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
          width: isHoveringClickable ? '50px' : '20px',
          height: isHoveringClickable ? '50px' : '20px',
        }}
      />
      {/* Core Dot Cursor */}
      <div
        className="hidden lg:block fixed pointer-events-none z-50 rounded-full w-2 h-2 bg-sky-400 -translate-x-1/2 -translate-y-1/2 shadow-[0_0_8px_rgba(14,165,233,0.8)]"
        style={{
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
        }}
      />

      {/* [1] STICKY TOP BAR */}
      <StickyTopBar />

      {/* Scroll Progress Bar at the top (below StickyTopBar) */}
      <ScrollProgressBar />

      {/* [2] NAVBAR */}
      <Navbar />

      {/* [3] HERO SECTION */}
      <Hero />

      {/* [4] TRUST STRIP MARQUEE */}
      <TrustMarquee />

      {/* [5] SERVICES GRID */}
      <ServicesGrid />

      {/* [6] WHY CHOOSE DAVE — STATS */}
      <StatsSection />

      {/* [7] HOW IT WORKS */}
      <HowItWorks />

      {/* [8] REVIEWS SECTION */}
      <ReviewsSection />

      {/* [9] COVERAGE AREA */}
      <CoverageMap />

      {/* [10] ABOUT DAVE */}
      <AboutDave />

      {/* [11] CTA BANNER */}
      <CtaBanner />

      {/* [12] CONTACT SECTION */}
      <ContactForm />

      {/* [13] FOOTER */}
      <Footer />

      {/* Floating Action Buttons */}
      <WhatsAppButton />

    </div>
  );
}
