import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export default function WhatsAppButton() {
  // Format Dave's emergency number to international format: +44 7757 777051 -> 447757777051
  const formattedNumber = "447757777051";
  const defaultMessage = encodeURIComponent("Hi Dave, I have a plumbing emergency/inquiry in Leeds, can you assist?");
  const whatsappUrl = `https://wa.me/${formattedNumber}?text=${defaultMessage}`;

  return (
    <motion.div
      id="whatsapp-floating-trigger"
      className="fixed bottom-6 right-6 z-50 select-none md:bottom-8 md:right-8"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
    >
      {/* Radiant Infinite Pulsing Glow Ring */}
      <span className="absolute inset-0 rounded-full bg-sky-500/30 blur-md pointer-events-none animate-ping" />
      
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Dave on WhatsApp"
        className="relative flex items-center justify-center w-14 h-14 bg-gradient-to-tr from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 rounded-full shadow-[0_4px_25px_rgba(14,165,233,0.5)] hover:shadow-[0_4px_35px_rgba(14,165,233,0.8)] border border-sky-400/20 active:scale-95 transition-all duration-300 group cursor-pointer"
      >
        {/* Hover Tooltip Indicator */}
        <span className="absolute right-16 bg-dark-card border border-sky-500/30 text-white font-sans text-xs font-bold px-3.5 py-2 rounded-lg opacity-0 shrink-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-xl">
          💬 Chat with Dave on WhatsApp
        </span>
        
        {/* Icon */}
        <MessageCircle className="w-7 h-7 text-white stroke-[2.2px] group-hover:rotate-12 transition-transform duration-300" />
      </a>
    </motion.div>
  );
}
