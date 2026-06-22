import React from 'react';
import { motion } from 'motion/react';
import { Phone, AlertCircle, Shield, Check, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export default function Hero() {
  const cleanEmergencyPhone = BUSINESS_INFO.emergencyPhone.replace(/\s+/g, '');
  const cleanOfficePhone = BUSINESS_INFO.officePhone.replace(/\s+/g, '');

  return (
    <section 
      id="hero" 
      className="relative min-h-screen pt-36 pb-20 flex items-center justify-center overflow-hidden bg-dark-bg subtle-grain"
    >
      {/* Cinematic Floating Glow Orbs */}
      <div className="absolute top-1/4 left-1/3 w-[25vw] h-[25vw] rounded-full bg-sky-500/15 blur-[120px] pointer-events-none animate-pulse duration-3000"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[20vw] h-[20vw] rounded-full bg-sky-400/10 blur-[100px] pointer-events-none animate-pulse duration-2000"></div>
      <div className="absolute top-1/3 right-1/3 w-[15vw] h-[15vw] rounded-full bg-sky-600/10 blur-[80px] pointer-events-none"></div>

      {/* Modern Pipeline Grid Vector Graphics */}
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none select-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#0ea5e9" strokeWidth="1.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
          {/* Wave paths resembling plumbing pipelines */}
          <path d="M-100,200 C300,100 500,400 900,200 C1300,100 1500,300 2000,150" fill="none" stroke="#0ea5e9" strokeWidth="4" />
          <path d="M-100,500 C300,400 600,700 1100,500 C1600,300 1700,600 2000,450" fill="none" stroke="#0ea5e9" strokeWidth="2" />
        </svg>
      </div>

      {/* Frame Cover Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-dark-bg/60 pointer-events-none"></div>

      {/* Hero Body Content */}
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 flex flex-col items-center">
        
        {/* Urgent Live Alert Label */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/20 text-sky-400 text-xs font-semibold tracking-wider uppercase mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-400"></span>
          </span>
          {BUSINESS_INFO.hours} • Leeds Family Run
        </motion.div>

        {/* Main Headline (Display Font Match) */}
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl sm:text-7xl md:text-8xl font-display font-black tracking-tight text-white leading-none uppercase max-w-4xl text-glow"
        >
          Leeds' <span className="text-[#0EA5E9]">#1</span> <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-sky-300 to-white drop-shadow-[0_2px_15px_rgba(14,165,233,0.3)]">
            Emergency Plumber
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 text-lg sm:text-2xl text-gray-300 max-w-2xl font-sans font-medium tracking-wide leading-relaxed"
        >
          We Arrive <span className="text-white font-bold bg-sky-500/20 px-2 py-0.5 rounded border border-sky-500/30">Within 60 Minutes</span> — {BUSINESS_INFO.hours}
        </motion.p>

        {/* Inline Trust Badges */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 px-6 py-3 rounded-xl border border-white/5 bg-white/[0.02] backdrop-blur-md text-xs sm:text-sm font-sans tracking-wide text-gray-300"
        >
          <div className="flex items-center gap-1.5 text-sky-400 font-bold">
            <Star className="w-4.5 h-4.5 fill-sky-400 text-sky-400" />
            <span>{BUSINESS_INFO.rating} Google Rating</span>
          </div>
          <span className="text-gray-700 hidden sm:inline">•</span>
          <div className="flex items-center gap-1">
            <Check className="w-4 h-4 text-sky-400" />
            <span>{BUSINESS_INFO.reviewsCount} Reviews</span>
          </div>
          <span className="text-gray-700 hidden sm:inline">•</span>
          <div className="flex items-center gap-1">
            <Shield className="w-4 h-4 text-sky-400" />
            <span>£2M Public Liability Cover</span>
          </div>
          <span className="text-gray-700 hidden sm:inline">•</span>
          <div className="flex items-center gap-1 font-bold text-white">
            <Check className="w-4 h-4 text-sky-400" />
            <span>Fixed Prices</span>
          </div>
        </motion.div>

        {/* CTA Button Block */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          {/* Emergency CTA */}
          <a
            href={`tel:${cleanEmergencyPhone}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white font-sans font-extrabold uppercase tracking-widest text-sm px-8 py-5 rounded shadow-[0_4px_30px_rgba(14,165,233,0.35)] hover:shadow-[0_4px_45px_rgba(14,165,233,0.5)] scale-100 hover:scale-[1.03] active:scale-[0.98] transition-all relative overflow-hidden group border border-sky-400/30"
          >
            <span className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out"></span>
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
            </span>
            Call Dave 24/7: {BUSINESS_INFO.emergencyPhone}
          </a>

          {/* Standard Office CTA */}
          <a
            href={`tel:${cleanOfficePhone}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-dark-card/80 hover:bg-dark-card border border-white/10 hover:border-sky-500/45 text-gray-300 hover:text-white font-sans font-bold uppercase tracking-wider text-xs sm:text-sm px-8 py-5 rounded backdrop-blur-md transition-all active:scale-[0.98]"
          >
            <Phone className="w-4 h-4 text-sky-400" />
            Office Line: {BUSINESS_INFO.officePhone}
          </a>
        </motion.div>

        {/* Live Dave Quote preview card */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-16 max-w-sm glass-card border border-sky-500/10 rounded-xl p-4 text-left relative flex gap-3 shadow-md"
        >
          <div className="absolute -top-3 -right-3 px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/20 text-[9px] tracking-widest uppercase font-mono text-sky-400">
            Available
          </div>
          <div className="w-10 h-10 rounded-lg bg-sky-500/10 flex items-center justify-center shrink-0 border border-sky-500/25">
            <span className="font-display text-xl font-bold text-sky-400">D</span>
          </div>
          <div>
            <p className="text-xs italic text-gray-300">
              "Fully insured, Leeds-born local. No automated centers, you speak to me directly."
            </p>
            <p className="text-[10px] font-sans font-bold text-sky-400 uppercase tracking-widest mt-1.5">
              — Dave, Owner
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
