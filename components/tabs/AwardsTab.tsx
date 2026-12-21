'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AWARDS_DATASET } from '@/lib/archive-data';
import { AwardLogo } from '@/components/AwardLogo';
import { Film } from 'lucide-react';
import { ScrollReveal, SpotlightCard } from '@/components/MotionPrimitives';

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
    <div className="w-full bg-[#060607] text-white min-h-screen">
      {/* Awards Hero Banner */}
      <section className="w-full py-16 px-6 sm:px-12 lg:px-16 border-b border-white/[0.08] bg-gradient-to-b from-[#17130C] via-[#060607] to-[#060607] relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-[420px] h-[420px] bg-amber-500/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="w-full max-w-6xl relative z-10">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 text-xs font-bold uppercase tracking-[0.2em] mb-4">
              <span className="w-6 h-6 rounded-full bg-white overflow-hidden flex items-center justify-center">
                <img src={LOGOS.national.imagePath} alt="" className="w-5 h-5 object-contain" />
              </span>
              <span>HONOURS &amp; ACCOLADES</span>
            </div>

            <h1 className="font-heading text-5xl sm:text-7xl text-white tracking-tight leading-none">
              AWARDS &amp; RECOGNITIONS
            </h1>

            <p className="mt-4 text-neutral-300 text-base sm:text-xl max-w-3xl leading-relaxed">
              Celebrating excellence across cinematic achievements and international public service honours.
            </p>
          </ScrollReveal>

          {/* Quick Stats */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl">
            {[
              { val: '1998', label: 'National Award (Tholi Prema)', logo: LOGOS.national },
              { val: '2012', label: 'Filmfare Best Actor – Telugu', logo: LOGOS.filmfare },
              { val: 'SIIMA', label: 'Best Actor – Telugu', logo: LOGOS.siima },
              { val: 'Nandi', label: 'State Gold Recognition', logo: LOGOS.nandi },
            ].map((stat, idx) => (
              <ScrollReveal key={stat.label} delay={idx * 0.06}>
                <SpotlightCard
                  spotlightColor="rgba(245, 158, 11, 0.28)"
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  className="p-5 glass-surface border border-amber-400/20 hover:border-amber-400/50 rounded-2xl flex items-center justify-between gap-3"
                >
                  <div className="relative z-20 min-w-0">
                    <span className="text-2xl sm:text-3xl font-heading text-amber-400 block">{stat.val}</span>
                    <span className="text-xs text-neutral-300 font-semibold mt-1 block">{stat.label}</span>
                  </div>
                  <AwardLogo award={stat.logo} size="chip" className="relative z-20 w-12 h-12" />
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Animated Filter Tabs */}
      <section className="w-full py-6 px-6 sm:px-12 lg:px-16 border-b border-white/[0.08] bg-[#08080A]/90 backdrop-blur-2xl">
        <div className="w-full max-w-6xl flex items-center gap-2 overflow-x-auto pb-1 hide-scrollbar">
          {institutions.map((inst) => {
            const isSelected = selectedInstitution === inst.id;
            return (
              <button
                key={inst.id}
                onClick={() => setSelectedInstitution(inst.id)}
                className={`relative flex items-center gap-2 pl-2 pr-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
                  isSelected ? 'text-black' : 'text-neutral-400 hover:text-white'
                } ${inst.logo ? '' : 'pl-5'}`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="awards-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full -z-10 shadow-[0_0_24px_rgba(245,158,11,0.45)]"
                  />
                )}
                {inst.logo && <AwardLogo award={inst.logo} size="chip" className="!w-7 !h-7 !rounded-full" />}
                {inst.label}
              </button>
            );
          })}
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
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                >
                  <SpotlightCard
                    spotlightColor="rgba(245, 158, 11, 0.28)"
                    whileHover={{ y: -8 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                    className="h-full group glass-surface border border-white/10 hover:border-amber-400/55 rounded-[28px] p-6 relative flex flex-col justify-between transition-colors hover:shadow-[0_24px_60px_rgba(245,158,11,0.2)]"
                  >
                    <div className="relative z-20 flex items-center justify-between mb-6">
                      <span className="px-3.5 py-1 bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-bold rounded-full uppercase tracking-wider">
                        {award.year}
                      </span>
                      <span className="text-xs text-neutral-300 font-semibold">{award.institution}</span>
                    </div>

                    <div className="relative z-20 w-full h-48 mb-6 rounded-2xl border border-white/10 overflow-hidden group-hover:border-amber-400/45 transition-colors shadow-inner">
                      <AwardLogo award={award} />
                      <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-amber-300/10 pointer-events-none" />
                    </div>

                    <div className="relative z-20">
                      <h3 className="font-heading text-2xl text-white group-hover:text-amber-300 transition-colors">
                        {award.name}
                      </h3>
                      <p className="text-sm text-neutral-300 font-medium mt-1">{award.category}</p>

                      <div className="mt-4 pt-4 border-t border-white/10 flex items-center space-x-2">
                        <Film className="w-4 h-4 text-amber-400 flex-shrink-0" />
                        <span className="text-xs text-neutral-300 font-semibold">{award.filmOrEvent}</span>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
};
