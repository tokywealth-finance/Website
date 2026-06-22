import React, { useState, useEffect } from 'react';
import { Menu, X, PhoneCall } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      // Offset for sticky menu and header bar
      const offset = 110; 
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <nav
        id="main-navbar"
        className={`w-full z-40 transition-all duration-300 ${
          isScrolled
            ? 'glass-card fixed top-10 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)] border-b border-sky-500/10'
            : 'absolute top-10 py-5 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo / Title */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="flex flex-col cursor-pointer group"
          >
            <div className="flex items-center gap-2">
              <span className="text-xl sm:text-2xl font-display font-black tracking-tight text-white group-hover:text-sky-400 transition-colors">
                TPS <span className="text-sky-400">PLUMBING</span>
              </span>
              <span className="text-[10px] sm:text-xs font-mono px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
                24/7 Response
              </span>
            </div>
            <span className="text-[10px] sm:text-xs tracking-widest uppercase font-sans text-gray-400">
              &amp; Drainage Leeds
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => handleLinkClick('services')}
              className="text-sm font-sans tracking-wide text-gray-300 hover:text-sky-400 transition-colors font-medium cursor-pointer"
            >
              Services
            </button>
            <button
              onClick={() => handleLinkClick('why-us')}
              className="text-sm font-sans tracking-wide text-gray-300 hover:text-sky-400 transition-colors font-medium cursor-pointer"
            >
              Why Us
            </button>
            <button
              onClick={() => handleLinkClick('reviews')}
              className="text-sm font-sans tracking-wide text-gray-300 hover:text-sky-400 transition-colors font-medium cursor-pointer"
            >
              Reviews
            </button>
            <button
              onClick={() => handleLinkClick('about')}
              className="text-sm font-sans tracking-wide text-gray-300 hover:text-sky-400 transition-colors font-medium cursor-pointer"
            >
              About Dave
            </button>
            <button
              onClick={() => handleLinkClick('coverage')}
              className="text-sm font-sans tracking-wide text-gray-300 hover:text-sky-400 transition-colors font-medium cursor-pointer"
            >
              Coverage
            </button>
            <button
              onClick={() => handleLinkClick('contact')}
              className="text-sm font-sans tracking-wide text-gray-300 hover:text-sky-400 transition-colors font-medium cursor-pointer"
            >
              Contact
            </button>
          </div>

          {/* Desktop CTA Button */}
          <div className="hidden md:block">
            <a
              href={`tel:${BUSINESS_INFO.emergencyPhone.replace(/\s+/g, '')}`}
              className="relative inline-flex items-center gap-2 text-xs md:text-sm font-sans font-bold uppercase tracking-wider text-white bg-sky-500 hover:bg-sky-600 px-5 py-2.5 rounded shadow-lg glow-blue hover:scale-[1.03] active:scale-[0.98] transition-all"
            >
              <PhoneCall className="w-4 h-4" />
              Call Dave Now
            </a>
          </div>

          {/* Mobile Burger Trigger */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={`tel:${BUSINESS_INFO.emergencyPhone.replace(/\s+/g, '')}`}
              className="p-2 rounded bg-sky-500/10 text-sky-400 hover:bg-sky-500/20 transition-all"
              aria-label="Call Dave Now"
            >
              <PhoneCall className="w-5 h-5" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1 px-2 rounded border border-gray-700 bg-[#0D0D1A]/50 text-gray-400 hover:text-white hover:border-gray-500 transition-all"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-[#08080E]/95 z-30 pt-24 px-6 md:hidden flex flex-col gap-6 animate-fade-in transition-all">
          <div className="flex flex-col gap-5 text-center mt-6">
            <button
              onClick={() => handleLinkClick('services')}
              className="text-xl font-display uppercase tracking-widest text-gray-200 hover:text-sky-400 py-2 border-b border-gray-800"
            >
              Our Plumbing Services
            </button>
            <button
              onClick={() => handleLinkClick('why-us')}
              className="text-xl font-display uppercase tracking-widest text-gray-200 hover:text-sky-400 py-2 border-b border-gray-800"
            >
              Why Choose Dave
            </button>
            <button
              onClick={() => handleLinkClick('reviews')}
              className="text-xl font-display uppercase tracking-widest text-gray-200 hover:text-sky-400 py-2 border-b border-gray-800"
            >
              Google Reviews (4.9★)
            </button>
            <button
              onClick={() => handleLinkClick('about')}
              className="text-xl font-display uppercase tracking-widest text-gray-200 hover:text-sky-400 py-2 border-b border-gray-800"
            >
              About TPS
            </button>
            <button
              onClick={() => handleLinkClick('coverage')}
              className="text-xl font-display uppercase tracking-widest text-gray-200 hover:text-sky-400 py-2 border-b border-gray-800"
            >
              Leeds Coverage Area
            </button>
            <button
              onClick={() => handleLinkClick('contact')}
              className="text-xl font-display uppercase tracking-widest text-gray-200 hover:text-sky-400 py-2 border-b border-gray-800"
            >
              Urgent Message
            </button>
          </div>

          <div className="mt-8 flex flex-col gap-4 text-center">
            <a
              href={`tel:${BUSINESS_INFO.emergencyPhone.replace(/\s+/g, '')}`}
              className="w-full flex items-center justify-center gap-3 bg-sky-500 text-white font-sans font-bold uppercase tracking-widest py-4 rounded shadow-lg glow-blue text-sm"
            >
              <PhoneCall className="w-5 h-5 animate-bounce" />
              Emergency: {BUSINESS_INFO.emergencyPhone}
            </a>
            <a
              href={`tel:${BUSINESS_INFO.officePhone.replace(/\s+/g, '')}`}
              className="w-full flex items-center justify-center gap-3 bg-gray-900 border border-gray-700 text-gray-300 font-sans font-semibold py-3.5 rounded text-xs"
            >
              Office Line: {BUSINESS_INFO.officePhone}
            </a>
            <div className="text-[11px] text-gray-500 font-sans tracking-wide">
              {BUSINESS_INFO.hours} • Leeds Family Run Business
            </div>
          </div>
        </div>
      )}
    </>
  );
}
