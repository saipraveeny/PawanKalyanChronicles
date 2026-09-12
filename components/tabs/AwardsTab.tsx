'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AWARDS_DATASET } from '@/lib/archive-data';
import { AwardItem } from '@/lib/types';
import { Trophy, Award, Star, ShieldCheck, Film, ExternalLink } from 'lucide-react';

export const AwardsTab: React.FC = () => {
  const [selectedInstitution, setSelectedInstitution] = useState<string>('all');

  const institutions = [
    { id: 'all', label: 'All Honours' },
    { id: 'National Film Awards', label: 'National Award' },
    { id: 'Nandi Awards', label: 'Nandi Awards' },
    { id: 'Filmfare Awards South', label: 'Filmfare' },
    { id: 'SIIMA', label: 'SIIMA' },
    { id: 'State Recognition', label: 'Public Service & State' },
  ];

  const filteredAwards = selectedInstitution === 'all'
    ? AWARDS_DATASET
    : AWARDS_DATASET.filter((a) => a.institution === selectedInstitution);

  return (
    <div className="w-full bg-[#0A0A0A] text-white min-h-screen">
      {/* Awards Hero Banner */}
      <section className="w-full py-16 px-6 sm:px-12 lg:px-16 border-b border-neutral-900 bg-gradient-to-b from-[#18181B] via-[#0A0A0A] to-[#0A0A0A] relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="w-full max-w-6xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest mb-4">
            <Trophy className="w-4 h-4 text-amber-400" />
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
            Celebrating excellence across cinematic achievements and international public service honors.
          </motion.p>

          {/* Quick Stats Grid */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl">
            {[
              { val: '1998', label: 'National Award (Tholi Prema)' },
              { val: 'Multiple', label: 'Filmfare & SIIMA Wins' },
              { val: '2017', label: 'IEBF Global Public Service' },
              { val: 'Nandi', label: 'State Gold Recognition' },
            ].map((stat, i) => (
              <div key={i} className="p-5 bg-[#121212] border border-amber-500/20 rounded-2xl">
                <span className="text-2xl sm:text-3xl font-heading text-amber-400 block">{stat.val}</span>
                <span className="text-xs text-neutral-400 font-semibold mt-1 block">{stat.label}</span>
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
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-300 ${
                selectedInstitution === inst.id
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-black shadow-[0_0_20px_rgba(245,158,11,0.4)]'
                  : 'bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700'
              }`}
            >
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
              {filteredAwards.map((award, idx) => {
                const svgFallback = award.imagePath
                  ? award.imagePath.replace('.png', '.svg')
                  : '/images/awards/national.svg';

                return (
                  <motion.div
                    key={award.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className="group bg-[#121212] border border-neutral-800 hover:border-amber-500/50 rounded-3xl p-6 relative flex flex-col justify-between transition-all duration-300 hover:shadow-[0_10px_30px_rgba(245,158,11,0.15)]"
                  >
                    {/* Header Badge */}
                    <div className="flex items-center justify-between mb-6">
                      <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold rounded-full uppercase tracking-wider">
                        {award.year}
                      </span>
                      <span className="text-xs text-neutral-400 font-semibold">
                        {award.institution}
                      </span>
                    </div>

                    {/* Trophy PNG/SVG Display Frame */}
                    <div className="relative w-full h-48 mb-6 rounded-2xl bg-neutral-900/60 border border-neutral-800 flex items-center justify-center p-4 overflow-hidden group-hover:border-amber-500/30 transition-colors">
                      <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent opacity-60" />

                      {/* Display Award PNG or SVG fallback */}
                      <img
                        src={award.imagePath || svgFallback}
                        alt={award.name}
                        onError={(e) => {
                          // Fallback to SVG if PNG is not present yet
                          (e.target as HTMLImageElement).src = svgFallback;
                        }}
                        className="max-h-36 max-w-[140px] object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)] group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>

                    {/* Content */}
                    <div>
                      <h3 className="font-heading text-2xl text-white group-hover:text-amber-400 transition-colors">
                        {award.name}
                      </h3>
                      <p className="text-sm text-neutral-300 font-medium mt-1">
                        {award.category}
                      </p>

                      <div className="mt-4 pt-4 border-t border-neutral-800 flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Film className="w-4 h-4 text-amber-500" />
                          <span className="text-xs text-neutral-400 font-semibold">
                            {award.filmOrEvent}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* User Placeholder Guidance Notice */}
          <div className="mt-16 p-8 bg-[#151518] border border-neutral-800 rounded-3xl text-center max-w-3xl mx-auto">
            <Trophy className="w-8 h-8 text-amber-400 mx-auto mb-3" />
            <h4 className="text-lg font-bold text-white">Award PNG Image Placeholder Folder Ready</h4>
            <p className="text-sm text-neutral-400 mt-2 leading-relaxed">
              Place your transparent award PNG files (e.g. <code className="text-amber-400 bg-neutral-900 px-2 py-0.5 rounded">national.png</code>, <code className="text-amber-400 bg-neutral-900 px-2 py-0.5 rounded">nandi.png</code>, <code className="text-amber-400 bg-neutral-900 px-2 py-0.5 rounded">filmfare.png</code>, <code className="text-amber-400 bg-neutral-900 px-2 py-0.5 rounded">siima.png</code>) into <code className="text-[#E50914] bg-neutral-900 px-2 py-0.5 rounded">public/images/awards/</code> to replace the vector placeholders automatically!
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
