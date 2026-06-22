import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Search, CheckCircle, AlertTriangle } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export default function CoverageMap() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResult, setSearchResult] = useState<{
    searched: boolean;
    covered: boolean;
    message: string;
  } | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanQuery = searchQuery.trim().toUpperCase().replace(/\s+/g, '');
    
    if (!cleanQuery) return;

    // Check if the query matches any of the postcodes or standard Leeds postcodes
    // E.g. starts with LS followed by a number
    const isLeedsPostcode = /^LS\d+/.test(cleanQuery);
    
    if (isLeedsPostcode) {
      // Find exact matches or general Leeds postcodes
      const matchingPostcode = BUSINESS_INFO.coverage.some(p => {
        const cleanP = p.replace('Leeds ', '').toUpperCase();
        return cleanQuery.startsWith(cleanP);
      }) || cleanQuery.startsWith('LS');

      if (matchingPostcode) {
        setSearchResult({
          searched: true,
          covered: true,
          message: `Active Line! Dave is operating in ${cleanQuery.substring(0, 4)} right now. Arrives within 60 minutes!`,
        });
      } else {
        setSearchResult({
          searched: true,
          covered: true, // we cover all of Leeds anyway
          message: `Confirm coverage! Dave can arrive at ${cleanQuery} within 60 to 90 minutes.`,
        });
      }
    } else {
      setSearchResult({
        searched: true,
        covered: false,
        message: `Direct emergency coverage is mostly in Leeds (LS postcodes). Call 07757 777 051 to check nearby border areas.`,
      });
    }
  };

  return (
    <section id="coverage" className="py-24 bg-dark-bg relative overflow-hidden text-white border-b border-white/5">
      {/* Background Orbs */}
      <div className="absolute right-10 bottom-10 w-[24rem] h-[24rem] rounded-full bg-sky-500/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold font-sans tracking-widest text-sky-400 uppercase bg-sky-500/10 px-3 py-1 rounded-full border border-sky-400/20">
            Local Emergency Response Areas
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight uppercase mt-4">
            We Cover All of Leeds
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-300 font-sans">
            Dave operates fully across <span className="text-white font-bold underline decoration-sky-400">Leeds LS6, LS9, LS16</span> and all surrounding neighborhoods. In 90% of emergencies, he stands ready at your door in under an hour.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Postcode Search & List (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            
            {/* Interactive Postcode Validator */}
            <div className="p-8 rounded-2xl glass-card border border-sky-500/10 shadow-[0_10px_35px_rgba(0,0,0,0.5)]">
              <h3 className="text-xl font-display font-bold uppercase tracking-wider mb-2">
                Check Instant Dispatch Availability
              </h3>
              <p className="text-xs text-gray-400 font-sans mb-6">
                Type your postal prefix (e.g. LS6, LS16, LS9) to see Dave's real-time emergency coverage.
              </p>

              <form onSubmit={handleSearch} className="flex gap-2">
                <div className="relative flex-1">
                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-sky-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Enter postcode (e.g. LS6)"
                    className="w-full bg-[#08080E] border border-white/10 focus:border-sky-500 rounded-lg py-4 pl-12 pr-4 text-sm font-sans placeholder-gray-500 tracking-wider text-white uppercase focus:outline-none transition-all"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-sky-500 hover:bg-sky-600 px-6 rounded-lg text-white font-sans font-bold uppercase text-xs tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  Verify
                </button>
              </form>

              {searchResult && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-6 p-4 rounded-lg flex gap-3 items-start border ${
                    searchResult.covered
                      ? 'bg-sky-500/10 border-sky-500/20 text-sky-300'
                      : 'bg-red-500/10 border-red-500/20 text-red-300'
                  }`}
                >
                  {searchResult.covered ? (
                    <CheckCircle className="w-5.5 h-5.5 shrink-0 text-sky-400 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-5.5 h-5.5 shrink-0 text-red-400 mt-0.5" />
                  )}
                  <div>
                    <p className="text-xs sm:text-sm font-sans font-semibold leading-relaxed">
                      {searchResult.message}
                    </p>
                    {searchResult.covered && (
                      <a
                        href={`tel:${BUSINESS_INFO.emergencyPhone.replace(/\s+/g, '')}`}
                        className="inline-flex items-center gap-1.5 font-sans font-extrabold text-xs tracking-wider uppercase text-white bg-sky-500 hover:bg-sky-600 px-3 py-1.5 rounded mt-3 shadow transition-colors"
                      >
                        Call Dave Now
                      </a>
                    )}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Postcode Area Grid Tag List */}
            <div>
              <h3 className="text-xs font-bold font-sans tracking-widest text-sky-400 uppercase mb-4">
                Full Leeds Emergency Coverage Postcodes:
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {BUSINESS_INFO.coverage.map((postcode) => (
                  <div
                    key={postcode}
                    className="px-3 py-1.5 rounded-lg border border-white/5 bg-dark-card text-xs text-gray-300 font-sans tracking-wide hover:border-sky-500/20 transition-all flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
                    <span>{postcode}</span>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-gray-500 font-sans mt-3">
                Covering student quarters, commercial units, and private residential estates across all Leeds sectors.
              </p>
            </div>

          </div>

          {/* Graphical Map Representation (5 cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[340px] aspect-square rounded-2xl border border-sky-500/10 bg-dark-card/60 p-6 flex items-center justify-center overflow-hidden group">
              {/* Radial backdrop */}
              <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/5 to-transparent"></div>
              
              {/* Fake Interactive map graphical nodes matching Leeds LS zones */}
              <div className="w-full h-full relative border border-white/5 bg-[#08080E] rounded-xl flex items-center justify-center select-none p-4">
                <svg viewBox="0 0 100 100" className="w-full h-full text-slate-800">
                  {/* Grid background */}
                  <line x1="0" y1="20" x2="100" y2="20" stroke="rgba(255,255,255,0.02)" />
                  <line x1="0" y1="40" x2="100" y2="40" stroke="rgba(255,255,255,0.02)" />
                  <line x1="0" y1="60" x2="100" y2="60" stroke="rgba(255,255,255,0.02)" />
                  <line x1="0" y1="80" x2="100" y2="80" stroke="rgba(255,255,255,0.02)" />
                  <line x1="20" y1="0" x2="20" y2="100" stroke="rgba(255,255,255,0.02)" />
                  <line x1="40" y1="0" x2="40" y2="100" stroke="rgba(255,255,255,0.02)" />
                  <line x1="60" y1="0" x2="60" y2="100" stroke="rgba(255,255,255,0.02)" />
                  <line x1="80" y1="0" x2="80" y2="100" stroke="rgba(255,255,255,0.02)" />
                  
                  {/* Abstract polygon regions of Leeds */}
                  <polygon points="10,10 40,15 35,45 15,35" className="fill-sky-500/5 stroke-sky-500/20 stroke-1 group-hover:fill-sky-500/10 transition-colors" />
                  <polygon points="40,15 75,10 80,45 50,48" className="fill-sky-500/10 stroke-sky-500/20 stroke-1" />
                  <polygon points="35,45 80,45 70,85 45,75" className="fill-sky-500/5 stroke-sky-500/30 stroke-1 group-hover:stroke-sky-400 transition-colors" />
                  <polygon points="15,35 45,75 20,80" className="fill-sky-500/10 stroke-sky-500/20 stroke-1" />

                  {/* Highlighted Core Node - Dave's base (LS6) */}
                  <circle cx="45" cy="42" r="5" className="fill-sky-500" />
                  <circle cx="45" cy="42" r="12" className="fill-transparent stroke-sky-400/40 stroke-1 animate-ping" style={{ transformOrigin: '45px 42px' }} />
                  <text x="45" y="32" textAnchor="middle" className="text-[6px] fill-sky-400 font-mono tracking-widest uppercase">LS6 BASE</text>

                  {/* Other connected hubs */}
                  <circle cx="75" cy="25" r="3" className="fill-sky-400/50" />
                  <text x="75" y="19" textAnchor="middle" className="text-[5px] fill-gray-500 font-sans font-bold">LS9</text>

                  <circle cx="25" cy="65" r="3" className="fill-sky-400/50" />
                  <text x="25" y="59" textAnchor="middle" className="text-[5px] fill-gray-500 font-sans font-bold">LS16</text>
                </svg>

                <div className="absolute bottom-3 left-3 right-3 bg-dark-card/90 border border-white/5 py-1.5 px-3 rounded text-center text-[10px] font-mono tracking-wide text-gray-400">
                  Authorized 24 Hour Servicing Region
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
