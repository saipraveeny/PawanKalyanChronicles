'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CINEMA_NODES, AWARDS_DATASET } from '@/lib/archive-data';
import { CinemaNode, DomainTab } from '@/lib/types';
import { AwardLogo } from '@/components/AwardLogo';

interface CinemaTabProps {
  onSelectNode: (domain: DomainTab, nodeId: string) => void;
  onOpenMedia: (title: string, url: string, type: 'trailer' | 'music') => void;
  highlightedNodeId: string | null;
}

/* ─── Film Detail Modal (Black / Crimson Red / White) ─── */
const FilmDetailModal: React.FC<{
  film: CinemaNode;
  onClose: () => void;
  onOpenMedia: (title: string, url: string, type: 'trailer' | 'music') => void;
  onSelectNode: (domain: DomainTab, nodeId: string) => void;
}> = ({ film, onClose, onOpenMedia, onSelectNode }) => (
  <motion.div
    className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={onClose}
  >
    <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

    <motion.div
      className="relative z-10 w-full max-w-4xl max-h-[90vh] bg-[#121212] border border-neutral-800 rounded-3xl shadow-2xl overflow-hidden text-white"
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Poster Header */}
      <div className="relative h-64 sm:h-80 overflow-hidden">
        <img
          src={film.coverImage}
          alt={film.title}
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[#E50914] font-bold text-sm sm:text-base px-3 py-1 bg-[#E50914]/20 border border-[#E50914]/40 rounded-full backdrop-blur-sm">
              {film.releaseYear}
            </span>
            <span className="text-neutral-400 text-xs font-semibold uppercase tracking-wider">
              Director: {film.director}
            </span>
          </div>
          {film.titleLogo ? (
            <img src={film.titleLogo} alt={film.title} className="h-16 sm:h-24 object-contain object-left drop-shadow-[0_4px_15px_rgba(0,0,0,0.8)] filter brightness-110 mb-2" />
          ) : (
            <h2 className="font-heading text-4xl sm:text-6xl text-white leading-none drop-shadow-md">
              {film.title}
            </h2>
          )}
          <p className="text-neutral-300 text-sm sm:text-base mt-2">
            Character: <span className="text-white font-semibold">{film.characterName}</span>
          </p>
        </div>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white border border-white/20 hover:bg-[#E50914] transition-all"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>

      {/* Modal Content Body */}
      <div className="p-6 sm:p-8 overflow-y-auto space-y-6" style={{ maxHeight: 'calc(90vh - 320px)' }}>
        {/* Summary */}
        <p className="text-neutral-300 leading-relaxed text-sm sm:text-base font-normal">
          {film.summary}
        </p>

        {/* Info Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 bg-neutral-900 border border-neutral-800 rounded-2xl">
            <span className="text-xs text-neutral-500 font-semibold uppercase tracking-wider block mb-1">Director</span>
            <span className="text-sm font-bold text-white">{film.director}</span>
          </div>
          <div className="p-4 bg-neutral-900 border border-neutral-800 rounded-2xl">
            <span className="text-xs text-neutral-500 font-semibold uppercase tracking-wider block mb-1">Box Office</span>
            <span className="text-sm font-bold text-[#E50914]">{film.boxOfficeImpact}</span>
          </div>
          <div className="p-4 bg-neutral-900 border border-neutral-800 rounded-2xl">
            <span className="text-xs text-neutral-500 font-semibold uppercase tracking-wider block mb-1">Character</span>
            <span className="text-sm font-bold text-white">{film.characterName}</span>
          </div>
          <div className="p-4 bg-neutral-900 border border-neutral-800 rounded-2xl">
            <span className="text-xs text-neutral-500 font-semibold uppercase tracking-wider block mb-1">Impact</span>
            <span className="text-sm font-bold text-white">{film.culturalMetric}</span>
          </div>
        </div>

        {/* Socio-political context */}
        {film.sociopoliticalFlag && film.sociopoliticalContext && (
          <div className="p-5 bg-red-950/40 border border-[#E50914]/30 rounded-2xl">
            <span className="text-xs text-[#E50914] font-bold uppercase tracking-wider block mb-2">
              Political & Social Connection
            </span>
            <p className="text-sm text-neutral-200 leading-relaxed">
              {film.sociopoliticalContext}
            </p>
          </div>
        )}

        {/* Awards */}
        {film.awards && film.awards.length > 0 && (
          <div>
            <span className="text-xs text-neutral-400 font-bold uppercase tracking-wider block mb-3">
              Awards & Recognition
            </span>
            <div className="flex flex-wrap gap-3">
              {film.awards.map((a) => (
                <div key={a.id} className="flex items-center gap-3 pl-2 pr-4 py-2 bg-neutral-900 border border-neutral-800 rounded-xl">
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

        {/* Media Buttons */}
        <div className="flex gap-4 pt-2">
          {film.trailerUrl && (
            <button
              onClick={() => onOpenMedia(film.title, film.trailerUrl!, 'trailer')}
              className="flex-1 flex items-center justify-center gap-2 py-4 bg-[#E50914] text-white rounded-2xl text-sm font-bold hover:bg-[#DC2626] transition-all shadow-[0_4px_20px_rgba(229,9,20,0.4)]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
              Watch Trailer
            </button>
          )}
          {film.musicUrl && (
            <button
              onClick={() => onOpenMedia(film.title, film.musicUrl!, 'music')}
              className="flex-1 flex items-center justify-center gap-2 py-4 bg-white/10 text-white rounded-2xl text-sm font-bold border border-white/20 hover:bg-white hover:text-black transition-all"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
              Listen Songs
            </button>
          )}
        </div>

        {/* Connected Cross-Links */}
        {film.crossLinks.length > 0 && (
          <div className="pt-4 border-t border-neutral-800">
            <span className="text-xs text-neutral-400 font-bold uppercase tracking-wider block mb-3">
              Connected Political & Philosophical Topics
            </span>
            <div className="space-y-3">
              {film.crossLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => { onSelectNode(link.targetDomain, link.targetNodeId); onClose(); }}
                  className="w-full flex items-center justify-between p-4 bg-neutral-900 border border-neutral-800 rounded-2xl hover:border-[#E50914] transition-all text-left group"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#E50914] block mb-0.5">
                      {link.targetDomain}
                    </span>
                    <span className="text-sm font-bold text-white">{link.label}</span>
                    <span className="text-xs text-neutral-400 block mt-1 leading-relaxed">{link.contextSnippet}</span>
                  </div>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-neutral-500 group-hover:text-[#E50914] transition-colors"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7,7 17,7 17,17"/></svg>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  </motion.div>
);

export const CinemaTab: React.FC<CinemaTabProps> = ({ onSelectNode, onOpenMedia, highlightedNodeId }) => {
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

  const navigate = (dir: 'prev' | 'next') => {
    const newIdx = dir === 'prev'
      ? Math.max(0, activeIndex - 1)
      : Math.min(CINEMA_NODES.length - 1, activeIndex + 1);
    setActiveIndex(newIdx);
    scrollToNode(newIdx);
  };

  useEffect(() => {
    if (highlightedNodeId) {
      const idx = CINEMA_NODES.findIndex(f => f.id === highlightedNodeId);
      if (idx >= 0) {
        setActiveIndex(idx);
        scrollToNode(idx);
      }
    }
  }, [highlightedNodeId, scrollToNode]);

  return (
    <div className="w-full bg-[#0A0A0A] text-white min-h-screen">
      {/* View Toggle Controller Header */}
      <div className="w-full px-6 sm:px-12 lg:px-16 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-neutral-900">
        <div>
          <span className="text-[#E50914] text-xs font-bold uppercase tracking-widest block mb-1">
            FILMOGRAPHY ARCHIVE · 1996–2026
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl text-white">
            {CINEMA_NODES.length} LANDMARK FILMS
          </h2>
        </div>

        {/* View Mode Toggle: Slider vs Grid */}
        <div className="flex items-center p-1 bg-neutral-900 rounded-full border border-neutral-800">
          <button
            onClick={() => setViewMode('slider')}
            className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
              viewMode === 'slider'
                ? 'bg-[#E50914] text-white shadow-lg'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Showcase View
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
              viewMode === 'grid'
                ? 'bg-[#E50914] text-white shadow-lg'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Grid Gallery View
          </button>
        </div>
      </div>

      {/* ═══ MODE 1: SHOWCASE VIEW (Full Screen Slider & Timeline) ═══ */}
      {viewMode === 'slider' && (
        <section className="relative w-full h-[85vh] min-h-[600px] overflow-hidden bg-[#0A0A0A]">
          {/* Full-bleed Backdrop Image */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilm.id}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0"
            >
              <img
                src={activeFilm.coverImage}
                alt=""
                aria-hidden
                className="w-full h-full object-cover object-top opacity-60 scale-110 blur-md"
                style={{ filter: 'contrast(1.05)' }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/70 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/40" />
            </motion.div>
          </AnimatePresence>

          {/* Official poster card (desktop) */}
          <AnimatePresence mode="wait">
            <motion.button
              key={`poster-${activeFilm.id}`}
              onClick={() => setSelectedFilm(activeFilm)}
              initial={{ opacity: 0, x: 40, rotate: 2 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="hidden lg:block absolute right-24 xl:right-32 top-1/2 -translate-y-[58%] z-10 w-[clamp(220px,22vw,340px)] aspect-[2/3] rounded-3xl overflow-hidden border border-white/15 shadow-[0_30px_80px_rgba(0,0,0,0.8),0_0_40px_rgba(229,9,20,0.25)] hover:scale-[1.02] transition-transform"
            >
              <img src={activeFilm.coverImage} alt={`${activeFilm.title} official poster`} className="w-full h-full object-cover" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-3xl" />
            </motion.button>
          </AnimatePresence>

          {/* Left Hero Details Overlay */}
          <div className="relative z-10 flex flex-col justify-end h-full px-6 sm:px-12 lg:px-16 pb-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFilm.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="max-w-2xl"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[#E50914] font-heading text-4xl sm:text-5xl drop-shadow-lg">
                    {activeFilm.releaseYear}
                  </span>
                  {activeFilm.sociopoliticalFlag && (
                    <span className="px-3 py-1 bg-[#E50914]/20 border border-[#E50914]/50 rounded-full text-[#FF0033] text-xs font-bold backdrop-blur-sm">
                      Political Link
                    </span>
                  )}
                </div>

                {activeFilm.titleLogo ? (
                  <div className="mb-4 relative w-full max-w-[85vw] sm:max-w-md md:max-w-xl lg:max-w-2xl min-h-[140px] sm:min-h-[180px] lg:min-h-[220px]">
                    <img
                      src={activeFilm.titleLogo}
                      alt={activeFilm.title}
                      className="absolute bottom-0 left-0 max-h-full w-auto object-contain object-left-bottom drop-shadow-[0_10px_25px_rgba(0,0,0,0.9)] filter contrast-110 brightness-110"
                    />
                  </div>
                ) : (
                  <h2 className="font-heading text-5xl sm:text-7xl lg:text-8xl text-white leading-none tracking-tight drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)]">
                    {activeFilm.title}
                  </h2>
                )}

                <p className="text-neutral-300 text-base sm:text-lg mt-3">
                  as <span className="text-white font-bold">{activeFilm.characterName}</span>
                  <span className="mx-2 text-neutral-600">·</span>
                  Dir. {activeFilm.director}
                </p>

                <p className="text-neutral-400 text-sm sm:text-base mt-3 line-clamp-3 leading-relaxed max-w-xl">
                  {activeFilm.summary}
                </p>

                <div className="mt-4 inline-block px-4 py-2 bg-neutral-900/80 backdrop-blur-md rounded-xl border border-neutral-800">
                  <span className="text-[#E50914] text-xs font-bold uppercase tracking-wider">
                    {activeFilm.boxOfficeImpact}
                  </span>
                </div>

                <div className="flex flex-wrap gap-4 mt-6">
                  <button
                    onClick={() => setSelectedFilm(activeFilm)}
                    className="px-8 py-4 bg-[#E50914] hover:bg-[#DC2626] text-white text-sm font-bold rounded-full shadow-[0_0_25px_rgba(229,9,20,0.4)] transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    View Full Details
                  </button>
                  {activeFilm.trailerUrl && (
                    <button
                      onClick={() => onOpenMedia(activeFilm.title, activeFilm.trailerUrl!, 'trailer')}
                      className="px-8 py-4 bg-white/10 backdrop-blur-md text-white text-sm font-bold rounded-full border border-white/20 hover:bg-white hover:text-black transition-all flex items-center gap-2"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
                      Watch Trailer
                    </button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Prev/Next Navigation Controls */}
          <div className="absolute left-6 top-1/2 -translate-y-1/2 z-20 hidden sm:block">
            <button
              onClick={() => navigate('prev')}
              disabled={activeIndex === 0}
              className="w-14 h-14 rounded-full bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center text-white hover:bg-[#E50914] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15,18 9,12 15,6"/></svg>
            </button>
          </div>
          <div className="absolute right-6 top-1/2 -translate-y-1/2 z-20 hidden sm:block">
            <button
              onClick={() => navigate('next')}
              disabled={activeIndex === CINEMA_NODES.length - 1}
              className="w-14 h-14 rounded-full bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center text-white hover:bg-[#E50914] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9,18 15,12 9,6"/></svg>
            </button>
          </div>

          {/* Film Count Counter */}
          <div className="absolute top-6 right-6 sm:right-12 z-20 text-neutral-400 text-sm font-bold tracking-widest">
            <span className="text-[#E50914] text-lg font-bold">{String(activeIndex + 1).padStart(2, '0')}</span>
            <span className="mx-1.5">/</span>
            <span>{String(CINEMA_NODES.length).padStart(2, '0')}</span>
          </div>

          {/* Continuous Bottom Timeline Selector Strip */}
          <div className="absolute bottom-0 left-0 right-0 z-20 border-t border-neutral-800 bg-black/80 backdrop-blur-md">
            <div
              ref={timelineRef}
              className="flex items-stretch overflow-x-auto hide-scrollbar"
            >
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
                    className={`flex-shrink-0 px-6 py-4 text-center transition-all duration-300 border-t-2 ${
                      isActive
                        ? 'bg-[#E50914] text-white border-[#FF0033]'
                        : 'text-neutral-400 border-transparent hover:bg-neutral-900 hover:text-white'
                    }`}
                    style={{ minWidth: '110px' }}
                  >
                    <span className={`text-sm font-bold block ${isActive ? 'text-white' : 'text-neutral-300'}`}>
                      {film.releaseYear}
                    </span>
                    <span className="text-xs block mt-0.5 truncate max-w-[90px] font-normal">
                      {film.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ═══ MODE 2: GRID GALLERY VIEW (Only shown when user switches view mode) ═══ */}
      {viewMode === 'grid' && (
        <section className="w-full px-6 sm:px-12 lg:px-16 py-12 bg-[#0A0A0A]">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {CINEMA_NODES.map((film, i) => (
              <motion.button
                key={film.id}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: (i % 6) * 0.05, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8, scale: 1.02 }}
                onClick={() => setSelectedFilm(film)}
                className="text-left group relative"
              >
                <div className="relative aspect-[2/3] rounded-3xl overflow-hidden bg-[#121212] mb-3 border border-neutral-800 group-hover:border-[#E50914] transition-all duration-500 shadow-xl group-hover:shadow-[0_15px_35px_rgba(229,9,20,0.25)]">
                  <img
                    src={film.coverImage}
                    alt={film.title}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-out filter contrast-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                  
                  {film.titleLogo && (
                    <div className="absolute inset-0 flex items-center justify-center p-4 z-10 opacity-90 group-hover:opacity-100 transition-opacity">
                      <img
                        src={film.titleLogo}
                        alt={film.title}
                        className="max-h-[35%] w-full object-contain filter drop-shadow-[0_5px_15px_rgba(0,0,0,0.9)] group-hover:scale-110 transition-transform duration-500 ease-out brightness-110"
                      />
                    </div>
                  )}

                  <div className="absolute bottom-4 left-4 right-4 z-10">
                    <span className="text-[10px] font-bold text-[#E50914] bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-full inline-block mb-1.5 border border-[#E50914]/40 tracking-wider">
                      {film.releaseYear}
                    </span>
                    {!film.titleLogo && (
                      <span className="text-sm font-bold text-white truncate block drop-shadow-md">
                        {film.title}
                      </span>
                    )}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </section>
      )}

      {/* ═══ AWARDS SECTION ═══ */}
      <section className="w-full px-6 sm:px-12 lg:px-16 py-16 bg-[#050505] border-t border-neutral-900">
        <div className="w-full">
          <div className="mb-10">
            <span className="text-[#E50914] text-xs font-bold uppercase tracking-widest block mb-2">
              RECOGNITION & HONOURS
            </span>
            <h3 className="font-heading text-3xl sm:text-5xl text-white">
              AWARDS & MILESTONES
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {AWARDS_DATASET.map((award, i) => (
              <motion.div
                key={award.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="p-6 bg-[#121212] border border-neutral-800 rounded-3xl hover:border-[#E50914] transition-all group"
              >
                <div className="relative w-full h-28 mb-4 rounded-2xl overflow-hidden border border-neutral-800">
                  <AwardLogo award={award} />
                </div>
                <span className="text-xs text-[#E50914] font-bold uppercase tracking-wider block">
                  {award.institution} · {award.year}
                </span>
                <h4 className="text-lg font-bold text-white mt-1">{award.name}</h4>
                <p className="text-xs text-neutral-400 mt-1">{award.category}</p>
                <div className="mt-4 pt-3 border-t border-neutral-800 text-xs text-neutral-500 italic">
                  {award.filmOrEvent}
                </div>
              </motion.div>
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
