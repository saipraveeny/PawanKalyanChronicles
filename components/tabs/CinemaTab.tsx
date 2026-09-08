'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CINEMA_NODES, AWARDS_DATASET } from '@/lib/archive-data';
import { CinemaNode, DomainTab } from '@/lib/types';
import { Film, Play, Music, Award, ArrowUpRight, ChevronDown, ChevronUp, Search, Info } from 'lucide-react';

interface CinemaTabProps {
  onSelectNode: (domain: DomainTab, nodeId: string) => void;
  onOpenMedia: (title: string, url: string, type: 'trailer' | 'music') => void;
  highlightedNodeId: string | null;
}

export const CinemaTab: React.FC<CinemaTabProps> = ({
  onSelectNode,
  onOpenMedia,
  highlightedNodeId,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEra, setFilterEra] = useState<string>('all');
  const [expandedDetailsId, setExpandedDetailsId] = useState<string | null>(null);

  const toggleDetails = (id: string) => {
    setExpandedDetailsId(expandedDetailsId === id ? null : id);
  };

  const filteredFilms = CINEMA_NODES.filter((film) => {
    const matchesSearch =
      film.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      film.characterName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      film.releaseYear.toString().includes(searchTerm);

    if (filterEra === '1996-2000') return matchesSearch && film.releaseYear <= 2000;
    if (filterEra === '2001-2010') return matchesSearch && film.releaseYear >= 2001 && film.releaseYear <= 2010;
    if (filterEra === '2011-2020') return matchesSearch && film.releaseYear >= 2011 && film.releaseYear <= 2020;
    if (filterEra === '2021-present') return matchesSearch && film.releaseYear >= 2021;
    return matchesSearch;
  });

  return (
    <div className="space-y-12 py-6">
      {/* Registry Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-6">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-mono font-bold text-slate-900 mb-2">
            <Film className="w-4 h-4 text-amber-600" />
            <span>01 // CINEMA METRIC REGISTRY</span>
          </div>
          <h2 className="font-sans text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            30 Filmography Index (1996 — 2026)
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl font-light">
            Complete structural breakdown from debut martial arts action to pan-Indian historic epics and blockbusters.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search 30 films, roles, years..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-slate-50 border border-slate-300 text-xs font-mono text-slate-900 placeholder-slate-400 rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-slate-900 w-full sm:w-64"
            />
          </div>

          <div className="flex flex-wrap items-center bg-slate-100 rounded-xl p-1 border border-slate-200 text-xs font-mono">
            {[
              { id: 'all', label: 'ALL (30)' },
              { id: '1996-2000', label: '1996–2000' },
              { id: '2001-2010', label: '2001–2010' },
              { id: '2011-2020', label: '2011–2020' },
              { id: '2021-present', label: '2021–PRES' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilterEra(tab.id)}
                className={`px-3 py-1.5 rounded-lg transition-colors font-bold ${
                  filterEra === tab.id
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Awards & Honours Dedicated Panel */}
      <div className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-250">
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-2.5 rounded-xl bg-slate-900 text-white">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-sans text-xl sm:text-2xl font-bold text-slate-900">
              AWARDS & HONOURS REGISTRY
            </h3>
            <span className="font-mono text-xs text-slate-500">
              National Film Awards, Nandi Statuettes, Filmfare Honors & SIIMA Recognition
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {AWARDS_DATASET.map((award) => (
            <div
              key={award.id}
              className="bg-white p-4 rounded-2xl border border-slate-200 hover:border-slate-900 transition-colors shadow-sm"
            >
              <span className="font-mono text-[10px] uppercase text-amber-600 font-bold block mb-1">
                {award.institution} // {award.year}
              </span>
              <h4 className="font-sans text-base font-bold text-slate-900">
                {award.name}
              </h4>
              <p className="text-xs text-slate-600 mt-1">{award.category}</p>
              <div className="mt-3 pt-2 border-t border-slate-100 text-[11px] font-mono text-slate-500 italic">
                {award.filmOrEvent}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Spaced Filmography Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredFilms.map((film, index) => {
          const isHighlighted = highlightedNodeId === film.id;
          const isExpanded = expandedDetailsId === film.id;

          return (
            <motion.div
              id={film.id}
              key={film.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`group rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 ${
                isHighlighted
                  ? 'anchor-highlight border-2 border-slate-900 bg-slate-50'
                  : 'glass-panel-card hover:border-slate-900'
              }`}
            >
              {/* Media Image Frame */}
              <div>
                <div className="relative aspect-16/9 bg-slate-100 overflow-hidden">
                  <img
                    src={film.coverImage}
                    alt={film.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter contrast-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-white/95 text-slate-900 shadow-md">
                      {film.releaseYear}
                    </span>
                    {film.sociopoliticalFlag && (
                      <span className="font-mono text-[10px] font-bold px-2.5 py-1 rounded-full bg-saffron-600 text-white shadow-md">
                        POLITICAL LINK
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Title & Primary Content */}
                <div className="p-6 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-sans text-2xl font-bold text-slate-900 tracking-tight group-hover:text-amber-600 transition-colors">
                        {film.title}
                      </h3>
                      <span className="font-mono text-xs text-slate-500 font-semibold block mt-0.5">
                        ROLE: {film.characterName}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
                    {film.summary}
                  </p>
                </div>
              </div>

              {/* Action Buttons & Expandable Accordion Drawer */}
              <div className="p-6 pt-0 space-y-3">
                {/* 3 Explicit Functional Action Pointers */}
                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-200 font-mono text-[11px] font-bold">
                  <button
                    onClick={() => film.musicUrl && onOpenMedia(film.title, film.musicUrl, 'music')}
                    className="inline-flex items-center justify-center space-x-1 py-2 rounded-xl bg-slate-100 text-slate-900 hover:bg-slate-900 hover:text-white transition-colors"
                  >
                    <Music className="w-3.5 h-3.5" />
                    <span>PLAY MUSIC</span>
                  </button>

                  <button
                    onClick={() => film.trailerUrl && onOpenMedia(film.title, film.trailerUrl, 'trailer')}
                    className="inline-flex items-center justify-center space-x-1 py-2 rounded-xl bg-slate-100 text-slate-900 hover:bg-slate-900 hover:text-white transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>TRAILER</span>
                  </button>

                  <button
                    onClick={() => toggleDetails(film.id)}
                    className={`inline-flex items-center justify-center space-x-1 py-2 rounded-xl transition-colors ${
                      isExpanded
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-900 hover:bg-slate-900 hover:text-white'
                    }`}
                  >
                    <Info className="w-3.5 h-3.5" />
                    <span>DETAILS</span>
                    {isExpanded ? <ChevronUp className="w-3 h-3 ml-0.5" /> : <ChevronDown className="w-3 h-3 ml-0.5" />}
                  </button>
                </div>

                {/* Inner Expandable Accordion Drawer */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden bg-white p-4 rounded-2xl border border-slate-200 text-xs space-y-3 font-mono"
                    >
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <span className="text-slate-500">DIRECTOR:</span>
                        <span className="text-slate-900 font-bold">{film.director}</span>
                      </div>
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <span className="text-slate-500">CHARACTER NAME:</span>
                        <span className="text-slate-900 font-bold">{film.characterName}</span>
                      </div>
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <span className="text-slate-500">BOX OFFICE METRIC:</span>
                        <span className="text-amber-600 font-bold">{film.boxOfficeImpact}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">CULTURAL RESONANCE:</span>
                        <span className="text-slate-900 font-bold">{film.culturalMetric}</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Cross-Linking Node Indicators */}
                {film.crossLinks.length > 0 && (
                  <div className="pt-2">
                    {film.crossLinks.map((link) => (
                      <button
                        key={link.id}
                        onClick={() => onSelectNode(link.targetDomain, link.targetNodeId)}
                        className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 text-left transition-colors group/link mt-2 font-mono"
                      >
                        <div>
                          <span className="text-[10px] uppercase text-amber-400 font-bold block">
                            JUMP TO {link.targetDomain.toUpperCase()}
                          </span>
                          <span className="text-xs font-semibold">{link.label}</span>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-amber-400 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
