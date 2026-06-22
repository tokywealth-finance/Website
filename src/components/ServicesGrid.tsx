import React from 'react';
import { motion } from 'motion/react';
import { 
  Shield, 
  Droplet, 
  AlertTriangle, 
  Activity, 
  Wrench, 
  Workflow, 
  Settings, 
  CheckCircle, 
  TrendingDown, 
  Hammer, 
  Sparkles 
} from 'lucide-react';
import { SERVICES, BUSINESS_INFO } from '../data';
import copperPipesBg from '../assets/images/copper_pipes_dark_bg_1782125429056.jpg';

// Strictly typed icon component mapping
const ICON_MAP = {
  Shield,
  Droplet,
  AlertTriangle,
  Activity,
  Wrench,
  Workflow,
  Settings,
  CheckCircle,
  TrendingDown,
  Hammer,
  Sparkles,
};

export default function ServicesGrid() {
  const cleanPhone = BUSINESS_INFO.emergencyPhone.replace(/\s+/g, '');

  return (
    <section id="services" className="py-24 bg-dark-bg relative overflow-hidden">
      {/* Premium Cinematic Background Image Overlay */}
      <div className="absolute inset-0 z-0 opacity-15 mix-blend-lighten pointer-events-none">
        <img 
          src={copperPipesBg} 
          alt="" 
          loading="lazy"
          className="w-full h-full object-cover object-center filter grayscale brightness-50 contrast-[1.10]"
          referrerPolicy="no-referrer"
        />
      </div>
      {/* Dark gradient to ensure high readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-dark-bg/90 to-dark-bg z-0 pointer-events-none" />

      {/* Background glow orbs */}
      <div className="absolute right-0 top-1/4 w-[30rem] h-[30rem] rounded-full bg-sky-500/5 blur-[150px] pointer-events-none"></div>
      <div className="absolute left-10 bottom-10 w-[20rem] h-[20rem] rounded-full bg-sky-400/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold font-sans tracking-widest text-sky-400 uppercase bg-sky-500/10 px-3 py-1 rounded-full border border-sky-400/20">
            Emergency &amp; Scheduled Callouts
          </span>
          <h2 className="text-4xl sm:text-6xl font-display font-black tracking-tight text-white uppercase mt-4">
            Professional Plumbing Services
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-300 font-sans">
            Whether you have a bursting midnight water pipe leak, a severely blocked toilet drains layout, or simply need custom home plumbing installs — Dave handles it professionally with transparent fixed pricing.
          </p>
        </div>

        {/* 3x4 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => {
            const IconComponent = ICON_MAP[service.iconName as keyof typeof ICON_MAP] || Wrench;
            
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="relative p-6 rounded-2xl glass-card transition-all duration-300 group hover:border-sky-500/40 hover:shadow-[0_15px_35px_rgba(14,165,233,0.15)] flex flex-col justify-between h-[210px] sm:h-[190px]"
              >
                {/* Accent Hover Radial Aura */}
                <div className="absolute inset-0 bg-gradient-to-br from-sky-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  {/* Icon Block */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 group-hover:bg-sky-500 group-hover:text-white transition-all duration-300">
                      <IconComponent className="w-5.5 h-5.5" />
                    </div>
                    {service.id.includes('emergency') && (
                      <span className="text-[9px] font-bold font-sans tracking-widest text-red-400 uppercase bg-red-500/10 border border-red-500/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping"></span>
                        24/7 FAST
                      </span>
                    )}
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg sm:text-xl font-display font-bold text-white uppercase tracking-wider group-hover:text-sky-300 transition-colors">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-gray-400 leading-relaxed font-sans line-clamp-2 sm:line-clamp-3">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Action helper bar for quick click-to-action conversion */}
        <div className="mt-16 text-center border-t border-sky-500/10 pt-10">
          <p className="text-sm sm:text-base text-gray-400 font-sans">
            Don't see your specific trouble listed? Dave solves 
            <span className="text-white font-semibold"> any plumbing or drainage emergency</span> in Leeds.
          </p>
          <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`tel:${cleanPhone}`}
              className="px-6 py-3 rounded-lg text-xs sm:text-sm font-sans font-bold uppercase tracking-wider text-white bg-sky-500 hover:bg-sky-600 transition-all glow-blue"
            >
              Ask Dave directly: {BUSINESS_INFO.emergencyPhone}
            </a>
            <span className="text-gray-600 hidden sm:inline">or</span>
            <a
              href="#contact"
              className="text-xs sm:text-sm text-gray-300 hover:text-white font-sans font-semibold underline underline-offset-4 hover:decoration-sky-400 transition-all"
            >
              Send an Instant Online Message
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
