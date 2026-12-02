'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { POLITICAL_NODES } from '@/lib/archive-data';
import { DomainTab, PoliticalNode } from '@/lib/types';
import { Search, Calendar, ChevronDown, CheckCircle2, ExternalLink } from 'lucide-react';

interface PoliticsTabProps {
  onSelectNode?: (domain: DomainTab, nodeId: string) => void;
  highlightedNodeId?: string | null;
}

/* Official emblems (downloaded from Wikimedia Commons / Election Commission of India artwork) */
const EMBLEMS = {
  jspFlag: '/images/politics/official/jana-sena-flag.png',
  jspSymbol: '/images/politics/official/jana-sena-glass-tumbler.svg',
  apEmblem: '/images/politics/official/govt-ap-emblem.svg',
  ndaLogo: '/images/politics/official/nda-logo.svg',
  portrait: '/images/politics/official/pawan-kalyan-official.jpg',
};

const TYPE_LABELS: Record<PoliticalNode['milestoneType'], string> = {
  foundation: 'Foundation',
  manifesto: 'Manifesto',
  campaign: 'Campaign',
  victory: 'Victory',
  speech: 'Speech',
  governance: 'Governance',
  initiative: 'Govt. Programme',
  protest: 'Protest',
  advocacy: 'Movement',
  election: 'Election',
  alliance: 'Alliance',
  appointment: 'Oath of Office',
};

const CATEGORIES: { id: string; label: string; match: (n: PoliticalNode) => boolean }[] = [
  { id: 'all', label: 'All Milestones', match: () => true },
  { id: 'party', label: 'Jana Sena Movements', match: (n) => n.origin !== 'government' },
  { id: 'government', label: 'Deputy CM Programmes', match: (n) => n.origin === 'government' },
  { id: 'advocacy', label: 'Advocacy & Protests', match: (n) => n.milestoneType === 'advocacy' || n.milestoneType === 'protest' },
  { id: 'campaign', label: 'Campaigns & Yatras', match: (n) => n.milestoneType === 'campaign' || n.milestoneType === 'alliance' },
  { id: 'election', label: 'Elections & Victory', match: (n) => n.milestoneType === 'election' || n.milestoneType === 'victory' },
];

const originEmblem = (node: PoliticalNode) =>
  node.origin === 'government' ? EMBLEMS.apEmblem : node.milestoneType === 'alliance' ? EMBLEMS.ndaLogo : EMBLEMS.jspFlag;

const originLabel = (node: PoliticalNode) =>
  node.origin === 'government' ? 'Government of Andhra Pradesh' : 'Jana Sena Party';

/* Premium programme header shown when a milestone has no photograph */
const EmblemHeader: React.FC<{ node: PoliticalNode }> = ({ node }) => {
  const isGov = node.origin === 'government';
  return (
    <div
      className={`relative h-52 sm:h-60 overflow-hidden flex items-center ${
        isGov
          ? 'bg-[radial-gradient(ellipse_at_top_left,#1d2a44_0%,#0f1420_55%,#0a0a0a_100%)]'
          : 'bg-[radial-gradient(ellipse_at_top_left,#3a0a0e_0%,#1a0b0c_55%,#0a0a0a_100%)]'
      }`}
    >
      {/* Watermark emblem */}
      <img
        src={originEmblem(node)}
        alt=""
        aria-hidden
        className="absolute -right-10 -bottom-10 w-72 h-72 object-contain opacity-[0.07] pointer-events-none select-none"
      />
      <div className="relative z-10 flex items-center gap-5 px-6 sm:px-8 w-full">
        <div
          className={`flex-shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl p-2.5 flex items-center justify-center shadow-2xl ring-1 ${
            isGov ? 'bg-white ring-amber-300/60' : 'bg-white ring-[#E50914]/50'
          }`}
        >
          <img src={originEmblem(node)} alt={originLabel(node)} className="max-w-full max-h-full object-contain" />
        </div>
        <div className="min-w-0">
          <span className={`text-[10px] font-bold uppercase tracking-[0.2em] ${isGov ? 'text-amber-300' : 'text-[#ff4d55]'}`}>
            {originLabel(node)}
          </span>
          {node.programName && (
            <h4 className="font-heading text-2xl sm:text-3xl text-white leading-tight mt-1 truncate">{node.programName}</h4>
          )}
          {node.programNameTelugu && (
            <p className="text-lg sm:text-xl text-neutral-200 mt-0.5 font-semibold">{node.programNameTelugu}</p>
          )}
        </div>
      </div>
      <div className="absolute bottom-3 right-5">
        <span className={`font-heading text-4xl sm:text-5xl drop-shadow-md ${isGov ? 'text-amber-300/90' : 'text-[#E50914]'}`}>
          {node.eraYear}
        </span>
      </div>
    </div>
  );
};

export const PoliticsTab: React.FC<PoliticsTabProps> = ({ onSelectNode, highlightedNodeId }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredNodes = useMemo(() => {
    const category = CATEGORIES.find((c) => c.id === activeFilter) ?? CATEGORIES[0];
    const q = searchQuery.trim().toLowerCase();
    return POLITICAL_NODES.filter((node) => {
      const matchesSearch =
        q === '' ||
        node.title.toLowerCase().includes(q) ||
        node.summary.toLowerCase().includes(q) ||
        (node.programName ?? '').toLowerCase().includes(q) ||
        (node.programNameTelugu ?? '').includes(searchQuery.trim()) ||
        node.eraYear.includes(q) ||
        node.heroQuote.toLowerCase().includes(q);
      return category.match(node) && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  // Unique years for the quick navigator (first milestone of each year)
  const yearAnchors = useMemo(() => {
    const seen = new Map<string, string>();
    POLITICAL_NODES.forEach((n) => {
      const y = n.eraYear.slice(0, 4);
      if (!seen.has(y)) seen.set(y, n.id);
    });
    return Array.from(seen.entries());
  }, []);

  const handleScrollToNode = (id: string) => {
    setActiveFilter('all');
    setSearchQuery('');
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setExpandedId(id);
      }
    });
  };

  return (
    <div className="w-full bg-[#0A0A0A] text-white min-h-screen">
      {/* 1. Politics Hero Header */}
      <section className="w-full py-16 px-6 sm:px-12 lg:px-16 border-b border-neutral-900 bg-gradient-to-b from-[#181010] via-[#0A0A0A] to-[#0A0A0A] relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full bg-[#E50914]/5 rounded-full blur-3xl pointer-events-none" />
        <img
          src={EMBLEMS.jspFlag}
          alt=""
          aria-hidden
          className="hidden lg:block absolute right-10 top-10 w-80 opacity-[0.06] pointer-events-none select-none"
        />

        <div className="w-full max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <div className="inline-flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-full bg-[#E50914]/15 border border-[#E50914]/40 text-[#E50914] text-xs font-bold uppercase tracking-widest mb-4">
                <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center overflow-hidden">
                  <img src={EMBLEMS.jspSymbol} alt="Jana Sena glass tumbler symbol" className="w-4 h-4 object-contain" />
                </span>
                <span>JANA SENA PARTY · 2014 – PRESENT</span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-heading text-4xl sm:text-7xl text-white tracking-tight leading-none"
              >
                THE POLITICAL JOURNEY
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mt-4 text-neutral-400 text-base sm:text-xl max-w-3xl leading-relaxed"
              >
                From Mana Nudi – Mana Nadi and Koulu Rythu Bharosa to Palle Panduga and Mana Ooru – Maata Manti — every movement
                Jana Senani launched, and every programme he leads as Deputy Chief Minister.
              </motion.p>
            </div>

            {/* Quick Year Navigator Pills */}
            <div className="flex flex-wrap items-center gap-2 md:max-w-sm">
              <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider block w-full mb-1">Jump to Year:</span>
              {yearAnchors.map(([year, id]) => (
                <button
                  key={year}
                  onClick={() => handleScrollToNode(id)}
                  className="px-3 py-1.5 bg-neutral-900 border border-neutral-800 hover:border-[#E50914] hover:text-[#E50914] rounded-lg text-xs font-bold transition-all"
                >
                  {year}
                </button>
              ))}
            </div>
          </div>

          {/* Key Stats Banner — official emblems instead of generic icons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 w-full"
          >
            {[
              { val: '21 / 21', label: 'Assembly Seats Won (2024)', logo: EMBLEMS.jspSymbol, alt: 'Glass tumbler symbol' },
              { val: '2 / 2', label: 'Lok Sabha Seats Won', logo: EMBLEMS.ndaLogo, alt: 'NDA logo' },
              { val: 'Deputy CM', label: 'Government of Andhra Pradesh', logo: EMBLEMS.apEmblem, alt: 'Emblem of Andhra Pradesh' },
              { val: '2014', label: 'Jana Sena Founded', logo: EMBLEMS.jspFlag, alt: 'Jana Sena flag' },
            ].map((s) => (
              <div
                key={s.label}
                className="p-5 bg-[#121212] border border-neutral-800 rounded-2xl flex items-center justify-between gap-3 group hover:border-[#E50914]/40 transition-colors"
              >
                <div className="min-w-0">
                  <span className="text-2xl sm:text-3xl font-heading text-[#E50914] block">{s.val}</span>
                  <span className="text-xs text-neutral-400 font-semibold mt-1 block">{s.label}</span>
                </div>
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center shadow-lg ring-1 ring-white/10 group-hover:scale-105 transition-transform">
                  <img src={s.logo} alt={s.alt} className="max-w-full max-h-full object-contain" />
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 2. Controls & Search Filter Bar */}
      <section className="w-full py-6 px-6 sm:px-12 lg:px-16 border-b border-neutral-900 bg-[#0E0E10] sticky top-16 z-30 backdrop-blur-xl bg-opacity-95">
        <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-300 ${
                  activeFilter === cat.id
                    ? 'bg-[#E50914] text-white shadow-[0_0_15px_rgba(229,9,20,0.4)]'
                    : 'bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
            <input
              type="text"
              placeholder="Search programmes, e.g. Palle Panduga…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-neutral-900 border border-neutral-800 rounded-full text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#E50914] transition-colors"
            />
          </div>
        </div>
      </section>

      {/* 3. Alternating Timeline */}
      <section className="w-full py-16 px-4 sm:px-12 lg:px-16">
        <div className="w-full max-w-7xl mx-auto relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-1 bg-gradient-to-b from-[#E50914] via-neutral-800 to-[#E50914] rounded-full" />

          {filteredNodes.length === 0 && (
            <p className="text-center text-neutral-500 py-20">No milestones match your search.</p>
          )}

          <div className="space-y-12 md:space-y-16">
            {filteredNodes.map((node, index) => {
              const isEven = index % 2 === 0;
              const isExpanded = expandedId === node.id;
              const isHighlighted = highlightedNodeId === node.id;
              const isGov = node.origin === 'government';

              return (
                <motion.div
                  id={node.id}
                  key={node.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: Math.min(index, 6) * 0.04 }}
                  className={`relative w-full ${isHighlighted ? 'ring-2 ring-[#E50914] rounded-3xl p-2' : ''}`}
                >
                  {/* Spine marker with official emblem */}
                  <div
                    className={`hidden md:flex absolute left-1/2 top-10 -translate-x-1/2 z-20 items-center justify-center w-11 h-11 rounded-full bg-white p-1.5 border-2 ${
                      isGov ? 'border-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.6)]' : 'border-[#E50914] shadow-[0_0_15px_#E50914]'
                    }`}
                    title={originLabel(node)}
                  >
                    <img src={originEmblem(node)} alt="" className="max-w-full max-h-full object-contain" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                    <div className={`${isEven ? 'md:pr-12' : 'md:col-start-2 md:pl-12'} order-1`}>
                      <div
                        onClick={() => setExpandedId(isExpanded ? null : node.id)}
                        className={`group bg-[#121212] border rounded-3xl overflow-hidden cursor-pointer transition-all duration-300 text-left ${
                          isExpanded
                            ? 'border-[#E50914] shadow-[0_10px_40px_rgba(229,9,20,0.25)]'
                            : 'border-neutral-800 hover:border-neutral-600 hover:shadow-xl'
                        }`}
                      >
                        {/* Media Header */}
                        {node.mediaUrl ? (
                          <div className="relative h-52 sm:h-64 overflow-hidden">
                            <img
                              src={node.mediaUrl}
                              alt={node.title}
                              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/40 to-transparent" />
                            <div className="absolute bottom-4 left-6">
                              <span className="text-[#E50914] font-heading text-4xl sm:text-5xl drop-shadow-md">{node.eraYear}</span>
                            </div>
                          </div>
                        ) : (
                          <EmblemHeader node={node} />
                        )}

                        {/* Card Body */}
                        <div className="p-6 sm:p-8">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <div className="flex flex-wrap items-center gap-2 mb-2">
                                <span
                                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                                    isGov
                                      ? 'bg-amber-400/10 border-amber-400/40 text-amber-300'
                                      : 'bg-[#E50914]/10 border-[#E50914]/40 text-[#ff4d55]'
                                  }`}
                                >
                                  {TYPE_LABELS[node.milestoneType]}
                                </span>
                              </div>
                              <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight group-hover:text-[#E50914] transition-colors">
                                {node.title}
                              </h3>
                              {node.date && (
                                <span className="text-xs text-neutral-400 font-medium mt-1.5 flex items-center gap-1.5">
                                  <Calendar className="w-3.5 h-3.5 text-[#E50914]" />
                                  {node.date}
                                </span>
                              )}
                            </div>

                            <motion.div
                              animate={{ rotate: isExpanded ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                              className="flex-shrink-0 text-neutral-400 p-2.5 bg-neutral-900 rounded-full border border-neutral-800 group-hover:border-[#E50914] group-hover:text-white transition-colors"
                            >
                              <ChevronDown className="w-5 h-5" />
                            </motion.div>
                          </div>

                          {!isExpanded && (
                            <p className="text-sm sm:text-base text-neutral-300 mt-4 leading-relaxed line-clamp-3">{node.summary}</p>
                          )}

                          <div className="mt-5 p-4 bg-[#1A1A1E] border-l-4 border-[#E50914] rounded-r-2xl">
                            <p className="text-xs sm:text-sm italic text-neutral-200 line-clamp-2">&ldquo;{node.heroQuote}&rdquo;</p>
                          </div>

                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.35 }}
                                className="overflow-hidden"
                              >
                                <div className="mt-6 space-y-6 pt-6 border-t border-neutral-800">
                                  <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">{node.summary}</p>

                                  <div>
                                    <span className="text-xs text-neutral-400 font-bold uppercase tracking-wider block mb-3">
                                      Key Milestones & Impact
                                    </span>
                                    <div className="space-y-2.5">
                                      {node.keyTakeaways.map((t, ti) => (
                                        <div key={ti} className="flex items-start gap-3 p-3.5 bg-neutral-900 rounded-xl border border-neutral-800">
                                          <CheckCircle2 className="w-4 h-4 text-[#E50914] flex-shrink-0 mt-0.5" />
                                          <span className="text-sm text-neutral-200 leading-relaxed">{t}</span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>

                                  {node.assemblyStats && (
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                                      {[
                                        { label: 'Contested', val: node.assemblyStats.seatsContested },
                                        { label: 'Won', val: node.assemblyStats.seatsWon },
                                        { label: 'Vote Share', val: node.assemblyStats.voteShare },
                                        { label: 'Constituency', val: node.assemblyStats.constituency },
                                        { label: 'Role', val: node.assemblyStats.role },
                                      ]
                                        .filter((x) => x.val !== undefined && x.val !== '')
                                        .map(({ label, val }) => (
                                          <div key={label} className="p-4 bg-neutral-900 border border-neutral-800 rounded-xl text-center">
                                            <span className="text-base font-bold text-[#E50914] block leading-snug">{String(val)}</span>
                                            <span className="text-[11px] text-neutral-400 font-semibold uppercase">{label}</span>
                                          </div>
                                        ))}
                                    </div>
                                  )}

                                  {node.crossLinks && node.crossLinks.length > 0 && (
                                    <div className="pt-4 border-t border-neutral-800">
                                      <span className="text-xs text-neutral-400 font-bold uppercase tracking-wider block mb-3">
                                        Connected Cinema & Philosophy
                                      </span>
                                      <div className="space-y-2">
                                        {node.crossLinks.map((link) => (
                                          <button
                                            key={link.id}
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              if (onSelectNode) onSelectNode(link.targetDomain, link.targetNodeId);
                                            }}
                                            className="w-full flex items-center justify-between p-4 bg-neutral-900 border border-neutral-800 rounded-2xl hover:border-[#E50914] transition-colors text-left group/link"
                                          >
                                            <div>
                                              <span className="text-[10px] font-bold uppercase tracking-wider text-[#E50914] block">
                                                {link.targetDomain}
                                              </span>
                                              <span className="text-sm font-bold text-white group-hover/link:text-[#E50914] transition-colors">
                                                {link.label}
                                              </span>
                                            </div>
                                            <ExternalLink className="w-4 h-4 text-neutral-500 group-hover/link:text-[#E50914] transition-colors" />
                                          </button>
                                        ))}
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
