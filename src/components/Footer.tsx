import React from 'react';
import { Star, Phone, PhoneCall, MapPin, ExternalLink, Calendar, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data';

export default function Footer() {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 110;
      const position = element.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({
        top: position,
        behavior: 'smooth',
      });
    }
  };

  const cleanEmergencyPhone = BUSINESS_INFO.emergencyPhone.replace(/\s+/g, '');
  const cleanOfficePhone = BUSINESS_INFO.officePhone.replace(/\s+/g, '');

  return (
    <footer className="bg-[#08080E] text-gray-400 border-t border-white/5 font-sans relative overflow-hidden">
      
      {/* Decorative Footer bottom glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] h-48 bg-sky-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
          
          {/* Col 1 Brand Summary (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <span className="text-xl sm:text-2xl font-display font-black text-white hover:text-sky-300 transition-colors uppercase">
                TPS <span className="text-sky-400">PLUMBING</span>
              </span>
            </div>
            
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-sm">
              Leeds' most trusted emergency family plumbing &amp; drainage service company. Available 24 hours a day, 365 days a year to diagnose and fix critical household blockages and active leaks.
            </p>

            <div className="flex items-center gap-1.5 bg-white/[0.02] border border-white/5 px-3.5 py-2 rounded-lg self-start">
              <span className="font-display font-black text-white text-sm">{BUSINESS_INFO.rating}</span>
              <div className="flex text-sky-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-sky-400 text-sky-400" />
                ))}
              </div>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                — {BUSINESS_INFO.reviewsCount} Google Reviews
              </span>
            </div>

            <div className="text-[10px] text-gray-500 font-medium flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-sky-400" />
              <span>Full £2M Public Liability Insurance Cover</span>
            </div>
          </div>

          {/* Col 2 Quick Links (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4 border-b border-white/5 pb-2">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs sm:text-sm">
              <li>
                <button onClick={() => handleScrollTo('services')} className="hover:text-sky-400 hover:underline transition-colors cursor-pointer">
                  Plumbing Services
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollTo('why-us')} className="hover:text-sky-400 hover:underline transition-colors cursor-pointer">
                  Why Choose Dave
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollTo('reviews')} className="hover:text-sky-400 hover:underline transition-colors cursor-pointer">
                  Google Reviews
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollTo('about')} className="hover:text-sky-400 hover:underline transition-colors cursor-pointer">
                  About Dave
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollTo('coverage')} className="hover:text-sky-400 hover:underline transition-colors cursor-pointer">
                  Coverage Postcodes
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollTo('contact')} className="hover:text-sky-400 hover:underline transition-colors cursor-pointer">
                  Emergency Booking
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3 Services list (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4 border-b border-white/5 pb-2">
              Our Services
            </h4>
            <ul className="grid grid-cols-1 gap-2 text-xs">
              {SERVICES.map((srv) => (
                <li key={srv.id} className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors">
                  <span className="w-1 h-1 bg-sky-500 rounded-full"></span>
                  <span className="truncate">{srv.name}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 Contact Details (3 cols) */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4 border-b border-white/5 pb-2">
              Contact Dave
            </h4>
            
            <div className="flex flex-col gap-3 text-xs">
              <div className="flex gap-2">
                <PhoneCall className="w-4.5 h-4.5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[9px] uppercase tracking-widest text-red-500 font-bold">24HR Emergency</span>
                  <a href={`tel:${cleanEmergencyPhone}`} className="text-white hover:text-sky-400 transition-colors font-bold font-sans">
                    {BUSINESS_INFO.emergencyPhone}
                  </a>
                </div>
              </div>

              <div className="flex gap-2">
                <Phone className="w-4.5 h-4.5 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[9px] uppercase tracking-widest text-gray-500">Leeds Office</span>
                  <a href={`tel:${cleanOfficePhone}`} className="text-white hover:text-sky-400 transition-colors font-bold font-sans">
                    {BUSINESS_INFO.officePhone}
                  </a>
                </div>
              </div>

              <div className="flex gap-2">
                <MapPin className="w-4.5 h-4.5 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[9px] uppercase tracking-widest text-gray-500">Business Base</span>
                  <span className="text-white">
                    {BUSINESS_INFO.address}
                  </span>
                </div>
              </div>

              <div className="flex gap-2">
                <Calendar className="w-4.5 h-4.5 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[9px] uppercase tracking-widest text-gray-500">Business Hours</span>
                  <span className="text-white">{BUSINESS_INFO.hours}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Closing Copyright & Credits Block */}
        <div className="border-t border-white/5 pt-8 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Copyright Line */}
          <p className="text-xs text-gray-500 font-sans">
            © 2026 {BUSINESS_INFO.name}. All rights reserved throughout Leeds LS6, LS9, LS16. Fully insured.
          </p>
          
          {/* Dynamic Linkable Credit to Absar Ahmed — Toky Digital Hub */}
          <div className="text-xs font-sans tracking-wide">
            Designed &amp; Built by{' '}
            <a
              href="https://tokywealth.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-extrabold uppercase bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-sky-300 to-sky-400 hover:from-sky-300 hover:to-white transition-all tracking-wider drop-shadow-sm inline-flex items-center gap-1 hover:underline underline-offset-4"
            >
              Absar Ahmed — Toky Digital Hub
              <ExternalLink className="w-3 h-3 text-sky-400 stroke-[2.5px]" />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}
