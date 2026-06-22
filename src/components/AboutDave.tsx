import React from 'react';
import { motion } from 'motion/react';
import { Quote, Sparkles, Shield, BadgeCheck, PhoneCall } from 'lucide-react';
import { BUSINESS_INFO } from '../data';
import plumbingToolsBg from '../assets/images/plumbing_tools_dark_bg_1782125454932.jpg';

export default function AboutDave() {
  const cleanPhone = BUSINESS_INFO.emergencyPhone.replace(/\s+/g, '');

  return (
    <section id="about" className="py-24 bg-dark-card/30 relative border-t border-white/5 overflow-hidden">
      {/* Premium Cinematic Background Image Overlay */}
      <div className="absolute inset-0 z-0 opacity-[0.12] mix-blend-lighten pointer-events-none">
        <img 
          src={plumbingToolsBg} 
          alt="" 
          loading="lazy"
          className="w-full h-full object-cover object-center filter grayscale brightness-50 contrast-[1.10]"
          referrerPolicy="no-referrer"
        />
      </div>
      {/* Dark gradient to ensure high readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-bg/40 via-dark-bg/95 to-dark-bg z-0 pointer-events-none" />

      {/* Background orbs */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-sky-500/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          
          {/* David's Branding Block (5 cols) */}
          <div className="md:col-span-5 flex flex-col items-center md:items-start text-center md:text-left">
            <span className="text-xs font-bold font-sans tracking-widest text-sky-400 uppercase bg-sky-500/10 px-3 py-1 rounded-full border border-sky-400/20 mb-4 inline-block">
              Meet Your Plumber
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white uppercase leading-none">
              A Family Business <br />
              <span className="text-sky-400">Built on Trust</span>
            </h2>
            
            {/* Real local badges below */}
            <div className="mt-8 flex flex-col gap-4 w-full">
              <div className="flex items-center gap-3 bg-[#08080E]/60 p-4 border border-white/5 rounded-xl">
                <Shield className="w-5 h-5 text-sky-400 shrink-0" />
                <div className="text-left">
                  <h4 className="text-xs sm:text-sm font-sans font-bold text-white">£2Million Insured</h4>
                  <p className="text-[11px] text-gray-500 font-sans">Full Public Liability insurance package</p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-[#08080E]/60 p-4 border border-white/5 rounded-xl">
                <BadgeCheck className="w-5 h-5 text-sky-400 shrink-0" />
                <div className="text-left">
                  <h4 className="text-xs sm:text-sm font-sans font-bold text-white">Direct-to-Dave Calls</h4>
                  <p className="text-[11px] text-gray-500 font-sans">No subcontractors, Dave answers every ring</p>
                </div>
              </div>
            </div>
          </div>

          {/* Description & Pull Quote block (7 cols) */}
          <div className="md:col-span-12 lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-sans">
              Founded on honest service and straightforward British craftsmanship, <strong>{BUSINESS_INFO.name}</strong> stands as Leeds' go-to solution for critical plumbing blockages and leakage emergencies. Operating a 24-hour service means you are never left alone when a crisis hits.
            </p>
            
            <p className="mt-4 text-sm sm:text-base text-gray-300 leading-relaxed font-sans">
              Unlike national sub-contract networks who levy massive hourly callout surcharges and obscure booking fees, Dave provides transparent <strong>fixed quotes</strong>. We live here, we work here, and we serve our local Leeds neighbors with absolute integrity.
            </p>

            {/* Dave Pull Quote */}
            <div className="mt-8 p-8 rounded-2xl bg-sky-500/[0.03] border-l-4 border-sky-500 relative mt-6 font-sans">
              <Quote className="absolute top-4 right-4 w-12 h-12 text-sky-500/10 pointer-events-none" />
              <p className="text-stone-300 italic text-base sm:text-lg leading-relaxed relative z-10">
                "I've been serving Leeds for years. When you're in an emergency, you need someone reliable who will protect your home from flooding &amp; damage. That's exactly what I'm here for."
              </p>
              <div className="mt-4 flex items-center gap-3 relative z-10">
                <div className="w-8 h-8 rounded-md bg-sky-500 text-white font-display font-black text-sm flex items-center justify-center shadow">
                  D
                </div>
                <div>
                  <h4 className="text-sm font-sans font-bold text-white">Dave</h4>
                  <p className="text-[10px] font-sans font-medium text-sky-400 uppercase tracking-widest">
                    Owner, {BUSINESS_INFO.name}
                  </p>
                </div>
              </div>
            </div>

            {/* Micro Conversion Element */}
            <div className="mt-8 flex items-center gap-4 justify-start">
              <a
                href={`tel:${cleanPhone}`}
                className="inline-flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-wider text-white bg-sky-500 hover:bg-sky-600 px-5 py-3 rounded shadow transition-all hover:scale-[1.02]"
              >
                <PhoneCall className="w-4 h-4" />
                Speak To Dave: 07757 777 051
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
