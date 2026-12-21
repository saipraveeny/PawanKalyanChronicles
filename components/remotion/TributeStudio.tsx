'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TRIBUTE_CLIPS } from '@/lib/archive-data';
import { DomainTab } from '@/lib/types';
import { ArrowUpRight, Pause, Play, Quote } from 'lucide-react';
import { ScrollReveal, SpotlightCard } from '@/components/MotionPrimitives';

interface TributeStudioProps {
  onSelectNode: (domain: DomainTab, nodeId: string) => void;
}

const CHAPTER_BACKDROPS: Record<string, { image: string; position: string }> = {
  'clip-1': {
    image: '/images/cinema/posters/2001-khushi.jpg',
    position: 'object-top',
  },
  'clip-2': {
    image: '/hero-bg.jpg',
    position: 'object-[70%_15%]',
  },
  'clip-3': {
    image: '/images/philosophy/agrarian-farming.jpg',
    position: 'object-center',
  },
  'clip-4': {
    image: '/images/politics/official/pawan-kalyan-official.jpg',
    position: 'object-[50%_18%]',
  },
};

const AUTO_ADVANCE_MS = 7000;

export const TributeStudio: React.FC<TributeStudioProps> = ({ onSelectNode }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentChapter = TRIBUTE_CLIPS[selectedIndex];
  const backdrop = CHAPTER_BACKDROPS[currentChapter.id] ?? {
    image: '/hero-bg.jpg',
    position: 'object-top',
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setSelectedIndex((prev) => (prev + 1) % TRIBUTE_CLIPS.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <ScrollReveal className="w-full my-6 sm:my-8">
      <section
        id="defining-chapters"
        className="w-full glass-surface rounded-[24px] sm:rounded-[32px] p-5 sm:p-10 lg:p-12 text-white relative overflow-hidden"
      >
        {/* Clean Editorial Header */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8 pb-5 sm:pb-6 border-b border-white/10">
          <div>
            <span className="inline-flex items-center gap-2 text-[#E50914] text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] mb-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E50914]" />
              DEFINING CHAPTERS
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl text-white tracking-tight leading-none">
              SIGNATURE ERAS OF A LEGACY
            </h2>
          </div>

          <button
            onClick={() => setIsPaused((p) => !p)}
            className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-neutral-300 hover:text-white transition-all"
          >
            {isPaused ? <Play className="w-3.5 h-3.5 text-[#E50914]" /> : <Pause className="w-3.5 h-3.5 text-[#E50914]" />}
            <span>{isPaused ? 'Resume Autoplay' : 'Auto-Cycling'}</span>
          </button>
        </div>

        {/* Main Stage + Chapter Selector */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Cinematic Visual Stage: Stacked cleanly on mobile (unobstructed face!), overlaid on desktop */}
          <div className="lg:col-span-8 relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 bg-[#08080A] shadow-[0_24px_60px_rgba(0,0,0,0.7)] flex flex-col lg:justify-end lg:min-h-[480px]">
            {/* Image Container */}
            <div className="relative h-[240px] sm:h-[310px] lg:absolute lg:inset-0 lg:h-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentChapter.id}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <img
                    src={backdrop.image}
                    alt={currentChapter.title}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover ${backdrop.position} animate-ken-burns filter contrast-[1.06] saturate-[1.05]`}
                  />
                  {/* Mobile bottom fade into solid obsidian content panel */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-[#08080A]/25 to-transparent lg:via-[#08080A]/60" />
                  {/* Desktop left editorial scrim */}
                  <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#08080A]/92 via-[#08080A]/40 to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* Floating Era Tag on Mobile top-left */}
              <div className="lg:hidden absolute top-4 left-4 z-10">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-black/70 border border-[#E50914]/50 text-[#FF3B47] text-[10px] font-bold uppercase tracking-[0.18em]">
                  {currentChapter.era}
                </span>
              </div>
            </div>

            {/* Chapter Content */}
            <div className="relative z-10 p-5 sm:p-7 lg:p-10 lg:max-w-2xl bg-[#08080A] lg:bg-transparent">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`text-${currentChapter.id}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="hidden lg:inline-flex items-center px-3 py-1 rounded-full bg-[#E50914]/20 border border-[#E50914]/45 text-[#FF3B47] text-[11px] font-bold uppercase tracking-[0.18em] mb-3">
                    {currentChapter.era}
                  </span>

                  <h3 className="font-heading text-2xl sm:text-4xl lg:text-5xl text-white leading-[1.02]">
                    {currentChapter.title}
                  </h3>

                  <p className="text-neutral-300 text-xs sm:text-base mt-2.5 leading-relaxed">
                    {currentChapter.subtitle}
                  </p>

                  {/* Quote Callout */}
                  <div className="mt-4 sm:mt-6 p-4 sm:p-5 rounded-2xl bg-white/[0.04] lg:bg-black/60 border border-white/10 border-l-4 border-l-[#E50914]">
                    <Quote className="w-4 h-4 text-[#E50914] mb-1.5 opacity-90" />
                    <p className="text-xs sm:text-base italic text-white/95 leading-relaxed font-medium">
                      &ldquo;{currentChapter.quoteText}&rdquo;
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Sleek Bottom Progress Bar */}
            {!isPaused && (
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/10 z-20">
                <motion.div
                  key={`progress-${selectedIndex}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: 'linear' }}
                  className="h-full bg-gradient-to-r from-[#E50914] to-amber-400 origin-left"
                />
              </div>
            )}
          </div>

          {/* Chapter Navigation Rail: Horizontal pill tabs on mobile, vertical cards on desktop */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-4">
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3">
              {TRIBUTE_CLIPS.map((chapter, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <SpotlightCard
                    key={chapter.id}
                    spotlightColor={isSelected ? 'rgba(229,9,20,0.3)' : 'rgba(255,255,255,0.08)'}
                    onClick={() => setSelectedIndex(idx)}
                    whileTap={{ scale: 0.99 }}
                    className={`cursor-pointer w-full text-left p-3.5 sm:p-4 lg:p-5 rounded-2xl transition-all duration-300 border ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#E50914]/25 via-[#E50914]/10 to-transparent border-[#E50914]/70 shadow-[0_10px_28px_rgba(229,9,20,0.2)]'
                        : 'bg-white/[0.03] border-white/[0.07] hover:border-white/20'
                    }`}
                  >
                    <div className="relative z-20 flex items-center justify-between mb-1">
                      <span
                        className={`text-[9px] sm:text-[10px] uppercase font-bold tracking-[0.14em] px-2 py-0.5 rounded-full truncate max-w-[80%] ${
                          isSelected
                            ? 'bg-[#E50914] text-white'
                            : 'bg-white/10 text-neutral-400'
                        }`}
                      >
                        {chapter.era}
                      </span>
                      <span className={`font-heading text-xs sm:text-sm ${isSelected ? 'text-[#E50914]' : 'text-neutral-600'}`}>
                        0{idx + 1}
                      </span>
                    </div>
                    <h4 className={`relative z-20 text-xs sm:text-sm lg:text-base font-bold mt-1 line-clamp-2 lg:line-clamp-1 transition-colors ${isSelected ? 'text-white' : 'text-neutral-300'}`}>
                      {chapter.title}
                    </h4>
                    <p className="hidden lg:block relative z-20 text-xs mt-1 line-clamp-1 text-neutral-400">
                      {chapter.subtitle}
                    </p>
                  </SpotlightCard>
                );
              })}
            </div>

            <button
              onClick={() => onSelectNode(currentChapter.domain, currentChapter.targetNodeId)}
              className="group w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 sm:py-4 rounded-2xl bg-white text-black hover:bg-[#E50914] hover:text-white font-bold text-xs uppercase tracking-[0.16em] transition-all duration-300 shadow-lg"
            >
              <span>Explore This Chapter</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
};
