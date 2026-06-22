import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Clock, Star, Users, ShieldCheck } from 'lucide-react';
import { STATS } from '../data';

// Smooth performance-optimized frame-based count animator
function AnimateCounter({ target, isFloat = false, duration = 1500 }: { target: number; isFloat?: boolean; duration?: number }) {
  const [value, setValue] = useState(0);
  const [hasTriggered, setHasTriggered] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasTriggered) {
          setHasTriggered(true);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);
    return () => {
      observer.unobserve(element);
    };
  }, [hasTriggered]);

  useEffect(() => {
    if (!hasTriggered) return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const currentVal = progress * target;
      
      setValue(currentVal);
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setValue(target);
      }
    };
    window.requestAnimationFrame(step);
  }, [hasTriggered, target, duration]);

  return (
    <span ref={elementRef}>
      {isFloat ? value.toFixed(1) : Math.floor(value)}
    </span>
  );
}

export default function StatsSection() {
  const iconMap = [Clock, Star, Users, ShieldCheck];

  return (
    <section id="why-us" className="py-24 bg-dark-card/40 relative border-y border-white/5 overflow-hidden">
      {/* Background orbs */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-sky-500/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold font-sans tracking-widest text-sky-400 uppercase bg-sky-500/10 px-3 py-1 rounded-full border border-sky-400/20">
            Backed by Factual Insurance &amp; Feedback
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white uppercase mt-4">
            Why Leeds Residents Choose Dave
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-300 font-sans">
            No distant nationwide call centers. You get direct support from Dave, an accredited emergency plumber, operating local fixed prices around the clock.
          </p>
        </div>

        {/* 4 Stats Bento Box layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, idx) => {
            const Icon = iconMap[idx] || ShieldCheck;
            const isRating = stat.id === 'stat-rating';
            const isLiability = stat.id === 'stat-insurance';

            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="relative overflow-hidden p-8 rounded-2xl border border-sky-500/10 bg-dark-card/90 hover:border-sky-500/30 transition-all duration-300 shadow-xl text-center group flex flex-col items-center justify-center min-h-[220px]"
              >
                {/* Glowing radial back-plate */}
                <div className="absolute -inset-10 bg-gradient-to-br from-sky-400/10 to-transparent blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Stat Icon */}
                <div className="mb-4 text-sky-400 p-3 bg-sky-500/5 rounded-full border border-sky-500/10 group-hover:bg-sky-500 group-hover:text-white group-hover:border-sky-500 transition-all duration-300">
                  <Icon className="w-6 h-6" />
                </div>

                {/* Display Value Tag */}
                <div className="text-4xl sm:text-5xl font-display font-black text-white tracking-tight leading-none">
                  {isLiability ? "£" : ""}
                  <AnimateCounter 
                    target={stat.numericValue} 
                    isFloat={isRating} 
                  />
                  {stat.suffix}
                </div>

                {/* Display Label Description */}
                <p className="mt-2 text-xs sm:text-sm font-sans font-semibold tracking-wide text-gray-300 uppercase">
                  {stat.label}
                </p>

                {/* Helper bottom detail lines to maximize conversion trust */}
                <p className="mt-1.5 text-[11px] text-gray-500 font-sans font-medium">
                  {stat.id === 'stat-response' && 'Or we pay the delay surcharge'}
                  {stat.id === 'stat-rating' && 'Verified on Google Local Maps'}
                  {stat.id === 'stat-customers' && 'Active residential callouts'}
                  {stat.id === 'stat-insurance' && 'Providing full peace of mind'}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
