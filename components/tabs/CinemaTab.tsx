'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CINEMA_NODES, AWARDS_DATASET } from '@/lib/archive-data';
import { CinemaNode, DomainTab } from '@/lib/types';
import { AwardLogo } from '@/components/AwardLogo';
import { ScrollReveal, SpotlightCard, MagneticButton } from '@/components/MotionPrimitives';
import { Play, Music, ChevronLeft, ChevronRight, ArrowUpRight, Film } from 'lucide-react';

interface CinemaTabProps {
  onSelectNode: (domain: DomainTab, nodeId: string) => void;
  onOpenMedia: (title: string, url: string, type: 'trailer' | 'music') => void;
  highlightedNodeId: string | null;
}

/* ─── Film Detail Modal ─── */
const FilmDetailModal: React.FC<{
  film: CinemaNode;
  onClose: () => void;
  onOpenMedia: (title: string, url: string, type: 'trailer' | 'music') => void;
  onSelectNode: (domain: DomainTab, nodeId: string) => void;
}> = ({ film, onClose, onOpenMedia, onSelectNode }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/85 backdrop-blur-md" />

      <motion.div
        className="relative z-10 w-full max-w-4xl max-h-[92vh] glass-surface rounded-[26px] sm:rounded-[30px] shadow-[0_35px_120px_rgba(0,0,0,0.9)] overflow-hidden text-white"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Poster Header */}
        <div className="relative h-56 sm:h-80 overflow-hidden">
          <img
            src={film.coverImage}
            alt={film.title}
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D10] via-[#0D0D10]/45 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
            <div className="flex flex-wrap items-center gap-2.5 mb-2">
              <span className="text-[#FF3B47] font-bold text-xs sm:text-sm px-3 py-1 bg-[#E50914]/20 border border-[#E50914]/45 rounded-full">
                {film.releaseYear}
              </span>
              <span className="text-neutral-300 text-xs font-semibold uppercase tracking-wider">
                Dir. {film.director}
              </span>
            </div>
            {film.titleLogo ? (
              <img
                src={film.titleLogo}
                alt={film.title}
                className="h-14 sm:h-24 object-contain object-left drop-shadow-[0_6px_20px_rgba(0,0,0,0.9)] filter brightness-110 mb-1.5"
              />
            ) : (
              <h2 className="font-heading text-3xl sm:text-6xl text-white leading-none drop-shadow-md">
                {film.title}
              </h2>
            )}
            <p className="text-neutral-300 text-xs sm:text-base mt-1.5">
              Character: <span className="text-white font-semibold">{film.characterName}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close details"
            className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-black/70 flex items-center justify-center text-white border border-white/20 hover:bg-[#E50914] transition-all"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Modal Content Body */}
        <div className="p-5 sm:p-8 overflow-y-auto space-y-5 sm:space-y-6" style={{ maxHeight: 'calc(92vh - 260px)' }}>
          <p className="text-neutral-300 leading-relaxed text-sm sm:text-base font-normal">
            {film.summary}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 sm:p-4 bg-white/[0.04] border border-white/10 rounded-2xl">
              <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest block mb-1">Director</span>
              <span className="text-xs sm:text-sm font-bold text-white">{film.director}</span>
            </div>
            <div className="p-3.5 sm:p-4 bg-white/[0.04] border border-white/10 rounded-2xl">
              <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest block mb-1">Box Office</span>
              <span className="text-xs sm:text-sm font-bold text-[#FF3B47]">{film.boxOfficeImpact}</span>
            </div>
            <div className="p-3.5 sm:p-4 bg-white/[0.04] border border-white/10 rounded-2xl">
              <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest block mb-1">Character</span>
              <span className="text-xs sm:text-sm font-bold text-white">{film.characterName}</span>
            </div>
            <div className="p-3.5 sm:p-4 bg-white/[0.04] border border-white/10 rounded-2xl">
              <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest block mb-1">Impact</span>
              <span className="text-xs sm:text-sm font-bold text-white">{film.culturalMetric}</span>
            </div>
          </div>

          {film.sociopoliticalFlag && film.sociopoliticalContext && (
            <div className="p-4 sm:p-5 bg-[#E50914]/10 border border-[#E50914]/35 rounded-2xl">
              <span className="text-xs text-[#FF3B47] font-bold uppercase tracking-wider block mb-1.5">
                Political &amp; Social Connection
              </span>
              <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed">
                {film.sociopoliticalContext}
              </p>
            </div>
          )}

          {film.awards && film.awards.length > 0 && (
            <div>
              <span className="text-xs text-neutral-400 font-bold uppercase tracking-wider block mb-3">
                Awards &amp; Recognition
              </span>
              <div className="flex flex-wrap gap-3">
                {film.awards.map((a) => (
                  <div key={a.id} className="flex items-center gap-3 pl-2 pr-4 py-2 bg-white/[0.04] border border-white/10 rounded-xl">
                    <AwardLogo award={a} size="chip" />
                    <div>
                      <span className="text-xs font-bold text-white block">{a.name}</span>
                      <span className="text-xs text-neutral-400 block">{a.category} ({a.year})</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            {film.trailerUrl && (
              <button
                onClick={() => onOpenMedia(film.title, film.trailerUrl!, 'trailer')}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 sm:py-4 bg-gradient-to-r from-[#E50914] to-[#B91C1C] hover:from-[#FF1E2D] hover:to-[#DC2626] text-white rounded-2xl text-sm font-bold transition-all shadow-[0_8px_28px_rgba(229,9,20,0.4)]"
              >
                <Play className="w-4 h-4 fill-white" />
                Watch Official Trailer
              </button>
            )}
            {film.musicUrl && (
              <button
                onClick={() => onOpenMedia(film.title, film.musicUrl!, 'music')}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 sm:py-4 bg-white/[0.08] text-white rounded-2xl text-sm font-bold border border-white/15 hover:bg-white hover:text-black transition-all"
              >
                <Music className="w-4 h-4" />
                Listen Official Songs
              </button>
            )}
          </div>

          {film.crossLinks.length > 0 && (
            <div className="pt-4 border-t border-white/10">
              <span className="text-xs text-neutral-400 font-bold uppercase tracking-wider block mb-3">
                Connected Political &amp; Philosophical Topics
              </span>
              <div className="space-y-2.5">
                {film.crossLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => {
                      onSelectNode(link.targetDomain, link.targetNodeId);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between p-4 bg-white/[0.04] border border-white/10 rounded-2xl hover:border-[#E50914]/70 transition-all text-left group"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF3B47] block mb-0.5">
                        {link.targetDomain}
                      </span>
                      <span className="text-sm font-bold text-white">{link.label}</span>
                      <span className="text-xs text-neutral-400 block mt-1 leading-relaxed">
                        {link.contextSnippet}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-neutral-500 group-hover:text-[#E50914] transition-colors flex-shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export const CinemaTab: React.FC<CinemaTabProps> = ({
  onSelectNode,
  onOpenMedia,
  highlightedNodeId,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedFilm, setSelectedFilm] = useState<CinemaNode | null>(null);
  const [viewMode, setViewMode] = useState<'slider' | 'grid'>('slider');
  const timelineRef = useRef<HTMLDivElement>(null);

  const activeFilm = CINEMA_NODES[activeIndex];

  const scrollToNode = useCallback((idx: number) => {
    const container = timelineRef.current;
    if (!container) return;
    const buttons = container.querySelectorAll('[data-year-btn]');
    const btn = buttons[idx] as HTMLElement;
    if (btn) {
      btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, []);

  const navigate = useCallback(
    (dir: 'prev' | 'next') => {
      setActiveIndex((curr) => {
        const nextIdx =
          dir === 'prev'
            ? Math.max(0, curr - 1)
            : Math.min(CINEMA_NODES.length - 1, curr + 1);
        scrollToNode(nextIdx);
        return nextIdx;
      });
    },
    [scrollToNode]
  );

  useEffect(() => {
    if (viewMode !== 'slider' || selectedFilm) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') navigate('next');
      if (e.key === 'ArrowLeft') navigate('prev');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [viewMode, selectedFilm, navigate]);

  useEffect(() => {
    if (highlightedNodeId) {
      const idx = CINEMA_NODES.findIndex((f) => f.id === highlightedNodeId);
      if (idx >= 0) {
        setActiveIndex(idx);
        scrollToNode(idx);
      }
    }
  }, [highlightedNodeId, scrollToNode]);

  return (
    <div className="w-full bg-[#060607] text-white min-h-screen">
      {/* View Toggle Controller Header */}
      <div className="w-full px-5 sm:px-12 lg:px-16 py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08]">
        <div>
          <span className="inline-flex items-center gap-2 text-[#E50914] text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] mb-1">
            <Film className="w-3.5 h-3.5" />
            FILMOGRAPHY ARCHIVE · 1996–2026
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl text-white">
            {CINEMA_NODES.length} LANDMARK FILMS
          </h2>
        </div>

        {/* Animated View Mode Switcher */}
        <div className="flex items-center p-1 bg-white/[0.05] rounded-full border border-white/10 self-start sm:self-auto">
          {(['slider', 'grid'] as const).map((mode) => {
            const isActive = viewMode === mode;
            return (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`relative px-4 sm:px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-colors ${
                  isActive ? 'text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="cinema-view-mode-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-[#E50914] rounded-full -z-10 shadow-[0_0_20px_rgba(229,9,20,0.45)]"
                  />
                )}
                {mode === 'slider' ? 'Showcase View' : 'Grid Gallery'}
              </button>
            );
          })}
        </div>
      </div>

      {/* ═══ MODE 1: CINEMA SHOWCASE (Clean Stacked Mobile Card + Full-Bleed Desktop Hero) ═══ */}
      {viewMode === 'slider' && (
        <section className="relative w-full md:h-[86vh] md:min-h-[640px] overflow-hidden bg-[#060607] flex flex-col justify-between">
          {/* Desktop Full-Bleed Backdrop */}
          <div className="hidden md:block absolute inset-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFilm.id}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <img
                  src={activeFilm.coverImage}
                  alt={activeFilm.title}
                  className="w-full h-full object-cover object-[72%_18%] animate-ken-burns filter contrast-[1.07] saturate-[1.06]"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(95deg, rgba(6,6,7,0.97) 0%, rgba(6,6,7,0.86) 36%, rgba(6,6,7,0.35) 64%, rgba(6,6,7,0.08) 100%)',
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(6,6,7,1) 0%, rgba(6,6,7,0.65) 20%, transparent 52%, rgba(6,6,7,0.5) 100%)',
                  }}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Mobile Unobstructed Poster Stage (Clean separation — zero badge overlap!) */}
          <div className="md:hidden relative w-full aspect-[16/11] bg-[#0B0B0D] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={`mob-${activeFilm.id}`}
                src={activeFilm.coverImage}
                alt={activeFilm.title}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
                className="w-full h-full object-cover object-top"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-[#060607] via-transparent to-black/45" />

            {/* Mobile Top Bar: Year & Counter cleanly separated */}
            <div className="absolute top-3.5 left-4 right-4 z-10 flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-[#E50914] text-white font-heading text-base tracking-wider shadow-lg">
                {activeFilm.releaseYear}
              </span>
              <span className="px-3 py-1 rounded-full bg-black/70 border border-white/15 text-neutral-300 text-xs font-bold tracking-widest">
                <span className="text-[#E50914] font-heading text-sm">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>
                <span className="mx-1">/</span>
                <span>{String(CINEMA_NODES.length).padStart(2, '0')}</span>
              </span>
            </div>

            {/* Mobile Prev/Next Touch Controls */}
            <button
              onClick={() => navigate('prev')}
              disabled={activeIndex === 0}
              aria-label="Previous film"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/65 border border-white/15 flex items-center justify-center text-white disabled:opacity-25"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => navigate('next')}
              disabled={activeIndex === CINEMA_NODES.length - 1}
              aria-label="Next film"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/65 border border-white/15 flex items-center justify-center text-white disabled:opacity-25"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Editorial Film Details (Below poster on mobile, Left overlay on desktop) */}
          <div className="relative z-10 flex flex-col justify-end md:h-full px-5 sm:px-14 lg:px-20 pt-2 pb-6 md:pt-0 md:pb-32">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFilm.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-2xl"
              >
                <div className="flex flex-wrap items-center gap-2.5 mb-2.5 sm:mb-3">
                  <span className="hidden md:inline-block text-[#E50914] font-heading text-5xl drop-shadow-[0_4px_18px_rgba(229,9,20,0.45)] leading-none">
                    {activeFilm.releaseYear}
                  </span>
                  <span className="px-3 py-1 bg-white/[0.08] border border-white/15 rounded-full text-neutral-200 text-[10px] sm:text-[11px] font-bold uppercase tracking-widest">
                    {activeFilm.culturalMetric}
                  </span>
                  {activeFilm.sociopoliticalFlag && (
                    <span className="px-3 py-1 bg-[#E50914]/20 border border-[#E50914]/50 rounded-full text-[#FF3B47] text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">
                      Political Link
                    </span>
                  )}
                </div>

                {activeFilm.titleLogo ? (
                  <div className="mb-3 relative w-full max-w-[260px] sm:max-w-md md:max-w-xl h-[78px] sm:h-[130px] lg:h-[185px]">
                    <img
                      src={activeFilm.titleLogo}
                      alt={activeFilm.title}
                      className="h-full w-auto object-contain object-left-bottom drop-shadow-[0_10px_24px_rgba(0,0,0,0.95)] filter contrast-110 brightness-110"
                    />
                  </div>
                ) : (
                  <h2 className="font-heading text-4xl sm:text-7xl lg:text-8xl text-white leading-[0.94] tracking-tight drop-shadow-[0_8px_24px_rgba(0,0,0,0.9)]">
                    {activeFilm.title}
                  </h2>
                )}

                <p className="text-neutral-200 text-sm sm:text-lg mt-2.5">
                  <span className="text-white font-bold">{activeFilm.characterName}</span>
                  <span className="mx-2 text-neutral-500">·</span>
                  <span className="text-neutral-300">Dir. {activeFilm.director}</span>
                </p>

                <p className="text-neutral-400 text-xs sm:text-base mt-2.5 line-clamp-3 leading-relaxed max-w-xl">
                  {activeFilm.summary}
                </p>

                <div className="mt-3.5 inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/[0.05] rounded-full border border-white/12">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E50914] flex-shrink-0" />
                  <span className="text-[#FF3B47] text-[11px] sm:text-xs font-bold uppercase tracking-wider">
                    {activeFilm.boxOfficeImpact}
                  </span>
                </div>

                {/* Balanced Action Buttons */}
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3 mt-5 sm:mt-6">
                  <MagneticButton
                    onClick={() => setSelectedFilm(activeFilm)}
                    className="col-span-2 sm:col-span-1 justify-center px-7 py-3.5 bg-gradient-to-r from-[#E50914] to-[#B91C1C] hover:from-[#FF1E2D] hover:to-[#DC2626] text-white text-sm font-bold rounded-full shadow-[0_10px_28px_rgba(229,9,20,0.4)] transition-all flex items-center"
                  >
                    View Full Details
                  </MagneticButton>
                  {activeFilm.trailerUrl && (
                    <MagneticButton
                      onClick={() => onOpenMedia(activeFilm.title, activeFilm.trailerUrl!, 'trailer')}
                      className="justify-center px-5 sm:px-7 py-3.5 bg-white/10 text-white text-xs sm:text-sm font-bold rounded-full border border-white/20 hover:bg-white hover:text-black transition-all flex items-center gap-2"
                    >
                      <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" />
                      <span>Watch Trailer</span>
                    </MagneticButton>
                  )}
                  {activeFilm.musicUrl && (
                    <MagneticButton
                      onClick={() => onOpenMedia(activeFilm.title, activeFilm.musicUrl!, 'music')}
                      className="justify-center px-5 sm:px-6 py-3.5 bg-white/[0.06] text-neutral-200 text-xs sm:text-sm font-bold rounded-full border border-white/15 hover:bg-white hover:text-black transition-all flex items-center gap-2"
                    >
                      <Music className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      <span>Songs</span>
                    </MagneticButton>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Desktop Prev/Next Navigation Controls */}
          <div className="absolute left-5 top-1/2 -translate-y-1/2 z-20 hidden md:block">
            <button
              onClick={() => navigate('prev')}
              disabled={activeIndex === 0}
              aria-label="Previous film"
              className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center text-white hover:bg-[#E50914] hover:border-[#E50914] hover:scale-105 transition-all disabled:opacity-25 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          </div>
          <div className="absolute right-5 top-1/2 -translate-y-1/2 z-20 hidden md:block">
            <button
              onClick={() => navigate('next')}
              disabled={activeIndex === CINEMA_NODES.length - 1}
              aria-label="Next film"
              className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center text-white hover:bg-[#E50914] hover:border-[#E50914] hover:scale-105 transition-all disabled:opacity-25 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Desktop Film Counter */}
          <div className="hidden md:block absolute top-6 right-12 z-20 px-4 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-neutral-400 text-xs font-bold tracking-widest">
            <span className="text-[#E50914] text-base font-heading">
              {String(activeIndex + 1).padStart(2, '0')}
            </span>
            <span className="mx-1.5">/</span>
            <span>{String(CINEMA_NODES.length).padStart(2, '0')}</span>
          </div>

          {/* Continuous Bottom Timeline Selector Strip */}
          <div className="relative md:absolute md:bottom-0 left-0 right-0 z-20 border-t border-white/10 bg-[#060607]/95 backdrop-blur-md">
            <div ref={timelineRef} className="flex items-stretch overflow-x-auto hide-scrollbar">
              {CINEMA_NODES.map((film, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={film.id}
                    data-year-btn
                    onClick={() => {
                      setActiveIndex(idx);
                      scrollToNode(idx);
                    }}
                    className={`relative flex-shrink-0 px-4 sm:px-5 py-3.5 sm:py-4 text-center transition-all duration-300 ${
                      isActive ? 'text-white' : 'text-neutral-400 hover:text-white hover:bg-white/[0.04]'
                    }`}
                    style={{ minWidth: '104px' }}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="cinema-timeline-active"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 bg-gradient-to-t from-[#E50914]/25 to-[#E50914]/80 border-t-2 border-[#FF3B47] -z-10"
                      />
                    )}
                    <span className={`text-sm font-bold block ${isActive ? 'text-white' : 'text-neutral-300'}`}>
                      {film.releaseYear}
                    </span>
                    <span className="text-[11px] block mt-0.5 truncate max-w-[88px] font-medium">
                      {film.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ═══ MODE 2: PREMIUM GRID GALLERY VIEW ═══ */}
      {viewMode === 'grid' && (
        <section className="w-full px-4 sm:px-12 lg:px-16 py-10 sm:py-14 bg-[#060607]">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
            {CINEMA_NODES.map((film, i) => (
              <motion.div
                key={film.id}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: (i % 6) * 0.04, ease: [0.16, 1, 0.3, 1] }}
              >
                <SpotlightCard
                  spotlightColor="rgba(229, 9, 20, 0.32)"
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  onClick={() => setSelectedFilm(film)}
                  className="cursor-pointer group relative aspect-[2/3] rounded-[20px] sm:rounded-[24px] overflow-hidden bg-[#0E0E11] border border-white/10 hover:border-[#E50914]/70 transition-colors shadow-[0_18px_40px_rgba(0,0,0,0.65)]"
                >
                  <img
                    src={film.coverImage}
                    alt={film.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent opacity-85" />

                  {film.titleLogo && (
                    <div className="absolute inset-0 flex items-center justify-center p-4 z-10">
                      <img
                        src={film.titleLogo}
                        alt={film.title}
                        loading="lazy"
                        decoding="async"
                        className="max-h-[34%] w-full object-contain filter drop-shadow-[0_6px_16px_rgba(0,0,0,0.95)] brightness-110"
                      />
                    </div>
                  )}

                  <div className="absolute bottom-3.5 left-3.5 right-3.5 z-20">
                    <span className="text-[10px] font-bold text-[#FF3B47] bg-black/75 px-2.5 py-0.5 rounded-full inline-block mb-1 border border-[#E50914]/45 tracking-wider">
                      {film.releaseYear}
                    </span>
                    {!film.titleLogo && (
                      <span className="text-xs sm:text-sm font-bold text-white truncate block drop-shadow-md">
                        {film.title}
                      </span>
                    )}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* ═══ PREMIUM AWARDS & MILESTONES SHOWCASE ═══ */}
      <section className="w-full px-5 sm:px-12 lg:px-16 py-14 sm:py-20 bg-[#050506] border-t border-white/[0.08]">
        <div className="w-full">
          <ScrollReveal className="mb-8 sm:mb-12">
            <span className="inline-flex items-center gap-2 text-amber-400 text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              RECOGNITION &amp; HONOURS
            </span>
            <h3 className="font-heading text-3xl sm:text-5xl text-white">
              AWARDS &amp; MILESTONES
            </h3>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {AWARDS_DATASET.map((award, i) => (
              <ScrollReveal key={award.id} delay={i * 0.05}>
                <SpotlightCard
                  spotlightColor="rgba(245, 158, 11, 0.25)"
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  className="h-full p-5 sm:p-6 glass-surface rounded-[24px] border border-white/10 hover:border-amber-400/50 transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="relative w-full h-28 sm:h-32 mb-4 sm:mb-5 rounded-2xl overflow-hidden border border-white/10 group-hover:border-amber-400/40 transition-colors">
                      <AwardLogo award={award} />
                    </div>
                    <span className="text-[11px] text-amber-400 font-bold uppercase tracking-[0.16em] block">
                      {award.institution} · {award.year}
                    </span>
                    <h4 className="font-heading text-xl text-white mt-1.5 group-hover:text-amber-300 transition-colors">
                      {award.name}
                    </h4>
                    <p className="text-xs text-neutral-300 mt-1.5 leading-relaxed">
                      {award.category}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/10 text-xs text-neutral-400 font-medium">
                    {award.filmOrEvent}
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selectedFilm && (
          <FilmDetailModal
            film={selectedFilm}
            onClose={() => setSelectedFilm(null)}
            onOpenMedia={onOpenMedia}
            onSelectNode={onSelectNode}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
