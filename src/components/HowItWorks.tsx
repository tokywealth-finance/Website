import React from 'react';
import { motion } from 'motion/react';
import { Phone, Navigation, CheckCircle2 } from 'lucide-react';
import { STEPS } from '../data';

export default function HowItWorks() {
  const iconSeq = [Phone, Navigation, CheckCircle2];

  return (
    <section id="how-it-works" className="py-24 bg-dark-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs font-bold font-sans tracking-widest text-sky-400 uppercase bg-sky-500/10 px-3 py-1 rounded-full border border-sky-400/20">
            No Hassle, Direct Process
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white uppercase mt-4">
            How It Works in 3 Quick Steps
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-400 font-sans">
            We keep emergency plumbing fast and transparent. Here is exactly what happens when you pick up the phone:
          </p>
        </div>

        {/* Steps Layout */}
        <div className="relative mt-8">
          
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-sky-500/20 via-sky-400 to-sky-500/20 transform -translate-y-12"></div>

          {/* Steps Horizontal Flex */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-10">
            {STEPS.map((step, idx) => {
              const StepIcon = iconSeq[idx] || CheckCircle2;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  className="flex flex-col items-center text-center px-4 group"
                >
                  {/* Circle Step Number Indicator */}
                  <div className="relative flex items-center justify-center">
                    {/* Ring pulsing backdrop */}
                    <div className="absolute -inset-2 bg-sky-500/10 rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                    <div className="w-20 h-20 rounded-full bg-dark-card border-2 border-sky-500/30 text-sky-400 flex items-center justify-center font-display text-2xl font-black group-hover:border-sky-400 group-hover:text-white group-hover:bg-sky-500 transition-all duration-300 relative">
                      <StepIcon className="w-8 h-8" />
                      <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-sky-500 text-white text-[11px] font-sans font-bold flex items-center justify-center border border-dark-bg">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  {/* Title & Desc */}
                  <h3 className="mt-6 text-xl sm:text-2xl font-display font-bold text-white uppercase tracking-wider group-hover:text-sky-300 transition-colors">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-gray-400 leading-relaxed max-w-xs font-sans">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
