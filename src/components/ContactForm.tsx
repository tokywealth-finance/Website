import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, PhoneCall, MapPin, Send, Mail, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    issueType: 'Emergency Leak / Burst Pipe',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phoneNumber.trim()) return;

    const subject = encodeURIComponent(`Website enquiry — ${formData.issueType}`);
    const body = encodeURIComponent([
      `Name: ${formData.fullName}`,
      `Callback number: ${formData.phoneNumber}`,
      `Service: ${formData.issueType}`,
      `Details: ${formData.message.trim() || 'Not provided'}`,
    ].join('\\n'));

    setIsSubmitting(true);
    setIsSuccess(true);
    // This opens a draft in the visitor's email app; the visitor must press Send.
    window.location.href = `mailto:sales@tps247.co.uk?subject=${subject}&body=${body}`;
  };

  const cleanEmergencyPhone = BUSINESS_INFO.emergencyPhone.replace(/\s+/g, '');
  const cleanOfficePhone = BUSINESS_INFO.officePhone.replace(/\s+/g, '');

  return (
    <section id="contact" className="py-24 bg-dark-bg relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-sky-500/5 blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold font-sans tracking-widest text-sky-400 uppercase bg-sky-500/10 px-3 py-1 rounded-full border border-sky-400/20">
            Get an Actionable Fixed Quote
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white uppercase mt-4">
            Contact Dave Directly
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-300 font-sans">
            Need non-emergency maintenance or a quote? Prepare an email enquiry below. Your email app will open with the details; you must press Send to deliver it. For urgent help, call directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Details (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-6">
              
              <h3 className="text-2xl font-display font-bold uppercase tracking-wider text-white">
                TPS Plumbing Headquarters
              </h3>

              {/* Emergency Hotline Block */}
              <div className="p-5 rounded-xl border border-red-500/20 bg-red-500/[0.02] flex gap-4 items-start shadow-sm hover:border-red-500/40 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500 shrink-0 mt-0.5">
                  <PhoneCall className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-xs font-sans font-bold text-gray-400 uppercase tracking-widest leading-none">
                    24HR Emergency Dispatch Line
                  </h4>
                  <a 
                    href={`tel:${cleanEmergencyPhone}`}
                    className="text-xl sm:text-2xl font-display font-black text-white hover:text-sky-400 transition-colors mt-1 block"
                  >
                    {BUSINESS_INFO.emergencyPhone}
                  </a>
                  <p className="text-[11px] text-gray-500 font-sans mt-1">
                    Advertised emergency service. Call to confirm availability and expected arrival.
                  </p>
                </div>
              </div>

              {/* Standard Office Hotline Block */}
              <div className="p-5 rounded-xl border border-sky-500/10 bg-sky-500/[0.01] flex gap-4 items-start shadow-sm hover:border-sky-500/30 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-sans font-bold text-gray-400 uppercase tracking-widest leading-none">
                    Leeds Local Office Number
                  </h4>
                  <a 
                    href={`tel:${cleanOfficePhone}`}
                    className="text-xl sm:text-2xl font-display font-black text-white hover:text-sky-400 transition-colors mt-1 block"
                  >
                    {BUSINESS_INFO.officePhone}
                  </a>
                  <p className="text-[11px] text-gray-500 font-sans mt-1">
                    Bookings, quotes, and appliance installation services.
                  </p>
                </div>
              </div>

              {/* Registered Location Block */}
              <div className="p-5 rounded-xl border border-white/5 bg-white/[0.01] flex gap-4 items-start shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-gray-500/10 border border-white/10 flex items-center justify-center text-gray-400 shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-sans font-bold text-gray-400 uppercase tracking-widest leading-none">
                    Business Address
                  </h4>
                  <p className="text-sm font-sans font-semibold text-white mt-1.5 leading-relaxed">
                    {BUSINESS_INFO.address}
                  </p>
                  <p className="text-[11px] text-sky-400 font-sans mt-1 font-bold">
                    ✓ LS6 Base • Local Family Operations
                  </p>
                </div>
              </div>

            </div>

            {/* Structured Location Pin Map Graphic Card / Live Google Map */}
            <div className="rounded-xl overflow-hidden border border-white/5 bg-[#0D0D1A]/60 flex flex-col items-stretch group hover:border-sky-500/20 transition-all">
              <div className="p-4 bg-sky-500/5 border-b border-white/5 flex items-center justify-between">
                <span className="text-xs font-sans font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping"></span>
                  Dave's Head Office Location
                </span>
                <span className="text-[10px] font-mono text-sky-400 uppercase font-bold">LS6 1LS</span>
              </div>
              
              {/* Maps live interactive Google Map Embed - Lazy Loaded */}
              <div className="aspect-[16/9] bg-[#08080E] relative overflow-hidden">
                <iframe
                  title="TPS Plumbing Head Office Location"
                  src="https://maps.google.com/maps?q=7%20Tagore%20House,%20Brudenell%20Road,%20Leeds%20LS6%201LS&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  className="border-0 w-full h-full grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 invert-[0.88] hue-rotate-[180deg] brightness-[0.9] contrast-[1.2] group-hover:invert-0 group-hover:hue-rotate-0 group-hover:brightness-100 group-hover:contrast-100"
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

          </div>

          {/* Contact Request Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-2xl glass-card border border-white/5 shadow-2xl relative">
              
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form 
                    key="form"
                    onSubmit={handleSubmit} 
                    className="flex flex-col gap-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div>
                      <h3 className="text-xl font-display font-black text-white uppercase tracking-wider">
                        Send an Priority Message
                      </h3>
                      <p className="text-xs text-gray-400 font-sans mt-1">
                        This form prepares an email to the published TPS contact address. No message is sent until you press Send in your email app.
                      </p>
                    </div>

                    {/* Name input */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs text-gray-300 font-sans font-bold uppercase tracking-wider">
                        Full Name <span className="text-sky-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="e.g. Jasmine Gill"
                        className="w-full bg-[#08080E] border border-white/10 focus:border-sky-500 rounded-lg py-3 px-4 text-sm font-sans placeholder-gray-600 text-white focus:outline-none transition-all"
                      />
                    </div>

                    {/* Phone input */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs text-gray-300 font-sans font-bold uppercase tracking-wider">
                        Contact Phone Number <span className="text-sky-400">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phoneNumber}
                        onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                        placeholder="e.g. 07757 777 051"
                        className="w-full bg-[#08080E] border border-white/10 focus:border-sky-500 rounded-lg py-3 px-4 text-sm font-sans placeholder-gray-600 text-white focus:outline-none transition-all"
                      />
                    </div>

                    {/* Plumbing Issue Select dropdown */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs text-gray-300 font-sans font-bold uppercase tracking-wider">
                        Select Plumbing Issue / Service
                      </label>
                      <select
                        value={formData.issueType}
                        onChange={(e) => setFormData({ ...formData, issueType: e.target.value })}
                        className="w-full bg-[#08080E] border border-white/10 focus:border-sky-500 rounded-lg py-3.5 px-4 text-sm font-sans text-white focus:outline-none transition-all appearance-none cursor-pointer"
                      >
                        <option value="Emergency Leak / Burst Pipe">Emergency Leak / Burst Pipe (24/7)</option>
                        <option value="Blocked Toilet / Drain Clearance">Blocked Toilet / Drain Clearance (Leeds)</option>
                        <option value="Tap Repairs or Replacements">Tap Repairs or Basin Issues</option>
                        <option value="Lead Pipe Repairs">Lead Pipe Upgrades &amp; Patch repairs</option>
                        <option value="Dishwasher / Washing Machine Hookup">Dishwasher New Appliance Installation</option>
                        <option value="General Maintenance Plumbing">General Pre-Planned Plumbing Checkups</option>
                      </select>
                    </div>

                    {/* Optional message input */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs text-gray-300 font-sans font-bold uppercase tracking-wider">
                        Describe the plumbing issue (Optional)
                      </label>
                      <textarea
                        rows={3.5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Please explain any leak, block or installation demands..."
                        className="w-full bg-[#08080E] border border-white/10 focus:border-sky-500 rounded-lg py-3 px-4 text-sm font-sans placeholder-gray-600 text-white focus:outline-none transition-all resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-sky-500 hover:bg-sky-600 disabled:bg-sky-800 text-white font-sans font-extrabold uppercase tracking-widest text-sm py-4 rounded-lg shadow-lg hover:shadow-sky-500/20 active:scale-[0.99] flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Transmitting to Dave...
                        </>
                      ) : (
                        <>
                          <Send className="w-4.5 h-4.5" />
                          Prepare Email Enquiry
                        </>
                      )}
                    </button>
                    
                    <div className="text-center">
                      <span className="text-[10px] text-gray-500 font-sans font-medium tracking-wide">
                        Your email app handles the sending. Please include only the information needed to respond to your enquiry.
                      </span>
                    </div>

                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    className="flex flex-col items-center justify-center py-12 text-center"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <div className="w-16 h-16 rounded-full bg-sky-500/10 border-2 border-sky-400/30 flex items-center justify-center text-sky-400 mb-6 shadow-md shadow-sky-500/10">
                      <CheckCircle2 className="w-10 h-10 animate-bounce" />
                    </div>
                    <h3 className="text-3xl font-display font-black text-white uppercase tracking-wider">
                      Your email draft is ready
                    </h3>
                    <p className="mt-3 text-sm text-gray-300 font-sans max-w-md leading-relaxed px-4">
                      Your email app should open with the enquiry details. Review the message and press <strong>Send</strong> to deliver it to TPS Plumbing &amp; Drainage. This page cannot confirm delivery.
                    </p>

                    <div className="mt-8 p-4 rounded-xl border border-sky-500/10 bg-sky-500/5 max-w-sm">
                      <p className="text-[11px] font-sans text-gray-400">
                        Need water turned off immediately or can't wait?
                      </p>
                      <a
                        href={`tel:${cleanEmergencyPhone}`}
                        className="text-white hover:text-sky-300 transition-colors font-display text-xl font-bold block mt-1"
                      >
                        Call Dave directly: {BUSINESS_INFO.emergencyPhone}
                      </a>
                    </div>

                    <button
                      onClick={() => setIsSuccess(false)}
                      className="mt-8 text-xs text-gray-400 hover:text-white underline font-sans"
                    >
                      ← Submit another inquiry
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
