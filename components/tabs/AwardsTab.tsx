'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AWARDS_DATASET } from '@/lib/archive-data';
import { AwardLogo } from '@/components/AwardLogo';
import { Film } from 'lucide-react';

const LOGOS = {
  national: { imagePath: '/images/awards/official/national-film-awards.png', logoBackground: 'light' as const, name: 'National Film Awards' },
  nandi: { imagePath: '/images/awards/official/nandi-awards.jpg', logoBackground: 'cover' as const, name: 'Nandi Awards' },
  filmfare: { imagePath: '/images/awards/official/filmfare-awards-south.png', logoBackground: 'light' as const, name: 'Filmfare Awards South' },
  siima: { imagePath: '/images/awards/official/siima.png', logoBackground: 'dark' as const, name: 'SIIMA' },
  cinemaa: { imagePath: '/images/awards/crest/cinemaa-crest.svg', logoBackground: 'dark' as const, name: 'CineMAA Awards' },
  iebf: { imagePath: '/images/awards/crest/iebf-crest.svg', logoBackground: 'dark' as const, name: 'IEBF' },
};

export const AwardsTab: React.FC = () => {
  const [selectedInstitution, setSelectedInstitution] = useState<string>('all');

  const institutions = [
    { id: 'all', label: 'All Honours', logo: null },
    { id: 'National Film Awards', label: 'National Award', logo: LOGOS.national },
    { id: 'Nandi Awards', label: 'Nandi Awards', logo: LOGOS.nandi },
    { id: 'Filmfare Awards South', label: 'Filmfare', logo: LOGOS.filmfare },
    { id: 'SIIMA', label: 'SIIMA', logo: LOGOS.siima },
    { id: 'CineMAA Awards', label: 'CineMAA', logo: LOGOS.cinemaa },
    { id: 'State Recognition', label: 'Public Service', logo: LOGOS.iebf },
  ];

  const filteredAwards =
    selectedInstitution === 'all' ? AWARDS_DATASET : AWARDS_DATASET.filter((a) => a.institution === selectedInstitution);

  return (
    <div className="w-full bg-[#0A0A0A] text-white min-h-screen">
      {/* Awards Hero Banner */}
      <section className="w-full py-16 px-6 sm:px-12 lg:px-16 border-b border-neutral-900 bg-gradient-to-b from-[#18181B] via-[#0A0A0A] to-[#0A0A0A] relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="w-full max-w-6xl relative z-10">
          <div className="inline-flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest mb-4">
            <span className="w-6 h-6 rounded-full bg-white overflow-hidden flex items-center justify-center">
              <img src={LOGOS.national.imagePath} alt="" className="w-5 h-5 object-contain" />
            </span>
            <span>HONOURS & ACCOLADES</span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl sm:text-7xl text-white tracking-tight"
          >
            AWARDS & RECOGNITIONS
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-neutral-400 text-base sm:text-xl max-w-3xl leading-relaxed"
          >
            Celebrating excellence across cinematic achievements and international public service honours.
          </motion.p>

          {/* Quick Stats with official marks */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl">
            {[
              { val: '1998', label: 'National Award (Tholi Prema)', logo: LOGOS.national },
              { val: '2012', label: 'Filmfare Best Actor – Telugu', logo: LOGOS.filmfare },
              { val: 'SIIMA', label: 'Best Actor – Telugu', logo: LOGOS.siima },
              { val: 'Nandi', label: 'State Gold Recognition', logo: LOGOS.nandi },
            ].map((stat) => (
              <div key={stat.label} className="p-5 bg-[#121212] border border-amber-500/20 rounded-2xl flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-2xl sm:text-3xl font-heading text-amber-400 block">{stat.val}</span>
                  <span className="text-xs text-neutral-400 font-semibold mt-1 block">{stat.label}</span>
                </div>
                <AwardLogo award={stat.logo} size="chip" className="w-12 h-12" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="w-full py-8 px-6 sm:px-12 lg:px-16 border-b border-neutral-900 bg-[#0D0D0D]">
        <div className="w-full max-w-6xl flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {institutions.map((inst) => (
            <button
              key={inst.id}
              onClick={() => setSelectedInstitution(inst.id)}
              className={`flex items-center gap-2 pl-2 pr-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-300 ${
                selectedInstitution === inst.id
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-black shadow-[0_0_20px_rgba(245,158,11,0.4)]'
                  : 'bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700'
              } ${inst.logo ? '' : 'pl-5'}`}
            >
              {inst.logo && <AwardLogo award={inst.logo} size="chip" className="!w-7 !h-7 !rounded-full" />}
              {inst.label}
            </button>
          ))}
        </div>
      </section>

      {/* Awards Cards Grid */}
      <section className="w-full py-16 px-6 sm:px-12 lg:px-16">
        <div className="w-full max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredAwards.map((award, idx) => (
                <motion.div
                  key={award.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="group bg-[#121212] border border-neutral-800 hover:border-amber-500/50 rounded-3xl p-6 relative flex flex-col justify-between transition-all duration-300 hover:shadow-[0_10px_30px_rgba(245,158,11,0.15)]"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold rounded-full uppercase tracking-wider">
                      {award.year}
                    </span>
                    <span className="text-xs text-neutral-400 font-semibold">{award.institution}</span>
                  </div>

                  {/* Official logo frame */}
                  <div className="relative w-full h-48 mb-6 rounded-2xl border border-neutral-800 overflow-hidden group-hover:border-amber-500/40 transition-colors shadow-inner">
                    <AwardLogo award={award} />
                    <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-amber-300/10 pointer-events-none" />
                  </div>

                  <div>
                    <h3 className="font-heading text-2xl text-white group-hover:text-amber-400 transition-colors">{award.name}</h3>
                    <p className="text-sm text-neutral-300 font-medium mt-1">{award.category}</p>

                    <div className="mt-4 pt-4 border-t border-neutral-800 flex items-center space-x-2">
                      <Film className="w-4 h-4 text-amber-500 flex-shrink-0" />
                      <span className="text-xs text-neutral-400 font-semibold">{award.filmOrEvent}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
};
