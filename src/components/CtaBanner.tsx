import React from 'react';
import { PhoneCall, AlertTriangle } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export default function CtaBanner() {
  const cleanPhone = BUSINESS_INFO.emergencyPhone.replace(/\s+/g, '');

  return (
    <section 
      id="emergency-cta-banner" 
      className="py-20 relative overflow-hidden bg-gradient-to-r from-slate-950 via-[#0D0D1A] to-slate-950 text-white text-center border-y border-sky-500/20 shadow-[0_0_50px_rgba(14,165,233,0.15)]"
    >
      {/* Background Glows */}
      <div className="absolute inset-0 bg-gradient-to-r from-sky-500/10 via-transparent to-sky-500/10 pointer-events-none"></div>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-sky-500/15 blur-[100px] pointer-events-none animate-pulse"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">
        
        {/* Urgent Icon */}
        <div className="w-14 h-14 rounded-full bg-red-600/15 border border-red-500/30 flex items-center justify-center text-red-500 mb-6 animate-pulse">
          <AlertTriangle className="w-7 h-7" />
        </div>

        {/* Message */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-black tracking-tight uppercase leading-none text-white max-w-3xl">
          Pipe Burst? Drain Blocked? <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-sky-300 drop-shadow-[0_2px_10px_rgba(14,165,233,0.4)]">
            Call Dave Now.
          </span>
        </h2>

        <p className="mt-4 text-xs sm:text-sm text-gray-400 font-sans max-w-md tracking-wide">
          Do not let standing water flood your home. Speak directly with Dave for rapid 60-minute dispatch anywhere in Leeds.
        </p>

        {/* Giant Number CTA */}
        <div className="mt-8 relative group">
          <div className="absolute -inset-1.5 bg-gradient-to-r from-sky-500 to-sky-400 rounded-2xl blur-lg opacity-60 group-hover:opacity-80 transition duration-300 animate-pulse"></div>
          
          <a
            href={`tel:${cleanPhone}`}
            className="relative block bg-dark-card border border-sky-500/30 hover:border-sky-400 hover:scale-[1.01] active:scale-[0.98] transition-all duration-300 rounded-xl px-8 sm:px-12 py-6 sm:py-8 shadow-2xl text-center cursor-pointer"
          >
            <span className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-sky-400 font-bold block mb-2">
              ★ Direct 24HR Emergency Line ★
            </span>
            <span className="font-display text-4xl sm:text-6xl font-black text-white hover:text-sky-300 transition-colors flex items-center gap-3 sm:gap-4 justify-center">
              <PhoneCall className="w-8 h-8 sm:w-11 sm:h-11 text-sky-400 animate-bounce" />
              {BUSINESS_INFO.emergencyPhone}
            </span>
            <span className="text-[10px] sm:text-xs tracking-wider text-gray-400 font-sans mt-2 block">
              ✓ Fixed Price Callout • {BUSINESS_INFO.responseTime}
            </span>
          </a>
        </div>

      </div>
    </section>
  );
}
