import React from 'react';
import { PhoneCall } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export default function StickyTopBar() {
  return (
    <div 
      id="emergency-sticky-bar" 
      className="bg-red-600 text-white py-2 px-4 sticky top-0 z-50 text-center font-sans font-semibold text-xs sm:text-sm tracking-wide shadow-md flex items-center justify-center gap-2 transition-all duration-300"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
      </span>
      <span className="uppercase text-[10px] sm:text-xs tracking-widest font-extrabold bg-black/30 px-2 py-0.5 rounded mr-1">
        Urgent Emergency
      </span>
      <span>
        Call Dave directly 24/7/365:
      </span>
      <a 
        href={`tel:${BUSINESS_INFO.emergencyPhone.replace(/\s+/g, '')}`} 
        className="font-black hover:underline inline-flex items-center gap-1 hover:text-sky-100 transition-colors"
      >
        <PhoneCall className="w-3.5 h-3.5 animate-bounce" />
        {BUSINESS_INFO.emergencyPhone}
      </a>
    </div>
  );
}
