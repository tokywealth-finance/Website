import React from 'react';

const ITEMS = [
  "4.9 Stars on Google",
  "219 Reviews",
  "60 Min Response",
  "Fixed Prices",
  "£2M Insured",
  "24/7/365 On Call",
  "Leeds Family Business",
  "Dave Handles All Calls"
];

export default function TrustMarquee() {
  // Multiply items to fill width cleanly and loop
  const marqueeItems = [...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS];

  return (
    <div className="w-full bg-dark-card/90 border-y border-white/5 py-4 overflow-hidden relative select-none">
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-dark-bg to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-dark-bg to-transparent z-10 pointer-events-none"></div>
      
      <div className="flex whitespace-nowrap min-w-full relative.">
        <div className="flex gap-12 text-xs sm:text-sm font-sans font-bold uppercase tracking-widest text-[#F8FAFC]/80 animate-marquee shrink-0">
          {marqueeItems.map((item, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <span>{item}</span>
              <span className="text-sky-500 text-lg">✦</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
