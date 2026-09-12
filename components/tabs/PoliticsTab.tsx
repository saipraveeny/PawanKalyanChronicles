'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { POLITICAL_NODES } from '@/lib/archive-data';
import { DomainTab, PoliticalNode } from '@/lib/types';
import { Flag, Search, Calendar, ChevronDown, CheckCircle2, Quote, ExternalLink, Vote, Award, Shield, Sparkles } from 'lucide-react';

interface PoliticsTabProps {
  onSelectNode?: (domain: DomainTab, nodeId: string) => void;
  highlightedNodeId?: string | null;
}

export const PoliticsTab: React.FC<PoliticsTabProps> = ({ onSelectNode, highlightedNodeId }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Milestone categories
  const categories = [
    { id: 'all', label: 'All Milestones' },
    { id: 'foundation', label: 'Foundation & Ism' },
    { id: 'manifesto', label: 'Advocacy & Reforms' },
    { id: 'campaign', label: 'Campaigns & Yatra' },
    { id: 'victory', label: '100% Electoral Victory' },
    { id: 'governance', label: 'Deputy CM Governance' },
  ];

  // Filtered & Searched Political Nodes (Driven by POLITICAL_NODES array!)
  const filteredNodes = useMemo(() => {
    return POLITICAL_NODES.filter((node) => {
      const matchesFilter = activeFilter === 'all' || node.milestoneType === activeFilter;
      const matchesSearch =
        searchQuery === '' ||
        node.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        node.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        node.eraYear.includes(searchQuery) ||
        node.heroQuote.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  // Handle smooth scroll to node
  const handleScrollToNode = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setExpandedId(id);
    }
  };

  return (
    <div className="w-full bg-[#0A0A0A] text-white min-h-screen">
      {/* 1. Politics Hero Header */}
      <section className="w-full py-16 px-6 sm:px-12 lg:px-16 border-b border-neutral-900 bg-gradient-to-b from-[#181010] via-[#0A0A0A] to-[#0A0A0A] relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full bg-[#E50914]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="w-full max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E50914]/15 border border-[#E50914]/40 text-[#E50914] text-xs font-bold uppercase tracking-widest mb-4">
                <Flag className="w-3.5 h-3.5" />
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
                From launching a grassroots movement to architecting a historic 100% election triumph — explore Jana Senani&apos;s political evolution.
              </motion.p>
            </div>

            {/* Quick Year Navigator Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider block w-full md:w-auto mb-1 md:mb-0">
                Jump to Era:
              </span>
              {POLITICAL_NODES.map((n) => (
                <button
                  key={n.id}
                  onClick={() => handleScrollToNode(n.id)}
                  className="px-3 py-1.5 bg-neutral-900 border border-neutral-800 hover:border-[#E50914] hover:text-[#E50914] rounded-lg text-xs font-bold transition-all"
                >
                  {n.eraYear}
                </button>
              ))}
            </div>
          </div>

          {/* Key Stats Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 w-full"
          >
            {[
              { val: '21 / 21', label: 'Assembly Seats Won (100%)', icon: Vote },
              { val: '100%', label: 'Contested Strike Rate', icon: Award },
              { val: 'Deputy CM', label: 'Andhra Pradesh Executive', icon: Shield },
              { val: '2014', label: 'Party Foundation Year', icon: Calendar },
            ].map((s, idx) => {
              const Icon = s.icon;
              return (
                <div key={idx} className="p-5 bg-[#121212] border border-neutral-800 rounded-2xl flex items-center justify-between group hover:border-[#E50914]/40 transition-colors">
                  <div>
                    <span className="text-2xl sm:text-3xl font-heading text-[#E50914] block">{s.val}</span>
                    <span className="text-xs text-neutral-400 font-semibold mt-1 block">{s.label}</span>
                  </div>
                  <Icon className="w-6 h-6 text-neutral-600 group-hover:text-[#E50914] transition-colors" />
                </div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 2. Controls & Search Filter Bar */}
      <section className="w-full py-6 px-6 sm:px-12 lg:px-16 border-b border-neutral-900 bg-[#0E0E10] sticky top-16 z-30 backdrop-blur-xl bg-opacity-95">
        <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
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

          {/* Search Input Box */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
            <input
              type="text"
              placeholder="Search political events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-neutral-900 border border-neutral-800 rounded-full text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#E50914] transition-colors"
            />
          </div>
        </div>
      </section>

      {/* 3. CREATIVE FULL-BLEED DUAL-COLUMN ALTERNATING TIMELINE */}
      <section className="w-full py-16 px-4 sm:px-12 lg:px-16">
        <div className="w-full max-w-7xl mx-auto relative">
          {/* Central Crimson Progress Spine (Desktop Only) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-1 bg-gradient-to-b from-[#E50914] via-neutral-800 to-[#E50914] rounded-full" />

          {/* Dynamic Render of Timeline Array */}
          <div className="space-y-12 md:space-y-16">
            {filteredNodes.map((node, index) => {
              const isEven = index % 2 === 0;
              const isExpanded = expandedId === node.id;
              const isHighlighted = highlightedNodeId === node.id;

              return (
                <motion.div
                  id={node.id}
                  key={node.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className={`relative w-full ${isHighlighted ? 'ring-2 ring-[#E50914] rounded-3xl p-2' : ''}`}
                >
                  {/* Center Node Badge Marker on Spine (Desktop) */}
                  <div className="hidden md:flex absolute left-1/2 top-10 -translate-x-1/2 z-20 items-center justify-center w-10 h-10 rounded-full bg-[#0A0A0A] border-2 border-[#E50914] shadow-[0_0_15px_#E50914] text-xs font-bold text-white">
                    {node.eraYear.slice(-2)}
                  </div>

                  {/* Grid Container taking FULL 100% screen real estate across Left & Right */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                    {/* Left Slot */}
                    <div className={`${isEven ? 'md:pr-12 md:text-right' : 'md:col-start-2 md:pl-12 md:text-left'} order-1`}>
                      {/* Interactive Milestone Card */}
                      <div
                        onClick={() => setExpandedId(isExpanded ? null : node.id)}
                        className={`group bg-[#121212] border rounded-3xl overflow-hidden cursor-pointer transition-all duration-300 text-left ${
                          isExpanded
                            ? 'border-[#E50914] shadow-[0_10px_40px_rgba(229,9,20,0.25)]'
                            : 'border-neutral-800 hover:border-neutral-600 hover:shadow-xl'
                        }`}
                      >
                        {/* Media Header Slot */}
                        {node.mediaUrl && (
                          <div className="relative h-52 sm:h-64 overflow-hidden">
                            <img
                              src={node.mediaUrl}
                              alt={node.title}
                              onError={(e) => {
                                // Fallback placeholder image if URL fails
                                (e.target as HTMLImageElement).src = '/hero-bg.jpg';
                              }}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/40 to-transparent" />
                            <div className="absolute bottom-4 left-6">
                              <span className="text-[#E50914] font-heading text-4xl sm:text-5xl drop-shadow-md">
                                {node.eraYear}
                              </span>
                            </div>
                            <div className="absolute top-4 right-4">
                              <span className="px-3 py-1 bg-[#E50914]/90 border border-white/20 rounded-full text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                                {node.milestoneType}
                              </span>
                            </div>
                          </div>
                        )}

                        {/* Card Content Body */}
                        <div className="p-6 sm:p-8">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              {!node.mediaUrl && (
                                <div className="flex items-center gap-3 mb-2">
                                  <span className="text-[#E50914] font-heading text-3xl">{node.eraYear}</span>
                                  <span className="text-xs text-neutral-400 font-bold uppercase px-3 py-1 bg-neutral-800 rounded-full">
                                    {node.milestoneType}
                                  </span>
                                </div>
                              )}
                              <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight group-hover:text-[#E50914] transition-colors">
                                {node.title}
                              </h3>
                              {node.date && (
                                <span className="text-xs text-neutral-400 font-medium mt-1 flex items-center gap-1.5">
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

                          <p className="text-sm sm:text-base text-neutral-300 mt-4 leading-relaxed line-clamp-3">
                            {node.summary}
                          </p>

                          {/* Hero Quote Preview Callout */}
                          <div className="mt-5 p-4 bg-[#1A1A1E] border-l-4 border-[#E50914] rounded-r-2xl">
                            <p className="text-xs sm:text-sm italic text-neutral-200 line-clamp-2">
                              &ldquo;{node.heroQuote}&rdquo;
                            </p>
                          </div>

                          {/* Expandable Details Drawer */}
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
                                  <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                                    {node.summary}
                                  </p>

                                  {/* Key Takeaways */}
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

                                  {/* Assembly Election Stats */}
                                  {node.assemblyStats && (
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                                      {[
                                        { label: 'Contested', val: node.assemblyStats.seatsContested },
                                        { label: 'Won', val: node.assemblyStats.seatsWon },
                                        { label: 'Vote Share', val: node.assemblyStats.voteShare },
                                        { label: 'Role', val: node.assemblyStats.role },
                                      ].filter(x => x.val !== undefined && x.val !== '').map(({ label, val }) => (
                                        <div key={label} className="p-4 bg-neutral-900 border border-neutral-800 rounded-xl text-center">
                                          <span className="text-lg font-bold text-[#E50914] block">{String(val)}</span>
                                          <span className="text-[11px] text-neutral-400 font-semibold uppercase">{label}</span>
                                        </div>
                                      ))}
                                    </div>
                                  )}

                                  {/* Connected Domain Cross-Links */}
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

      {/* 4. Developer Dynamic Array Guide Banner */}
      <section className="w-full py-12 px-6 sm:px-12 lg:px-16 border-t border-neutral-900 bg-[#0E0E10]">
        <div className="w-full max-w-4xl mx-auto p-8 bg-[#141417] border border-neutral-800 rounded-3xl text-center">
          <Sparkles className="w-8 h-8 text-[#E50914] mx-auto mb-3" />
          <h4 className="text-xl font-bold text-white">Dynamic Timeline Array System</h4>
          <p className="text-sm text-neutral-400 mt-2 max-w-xl mx-auto leading-relaxed">
            To add new political milestones, simply append a new object to the <code className="text-[#E50914] bg-black px-2 py-0.5 rounded font-mono">POLITICAL_NODES</code> array in <code className="text-white bg-black px-2 py-0.5 rounded font-mono">lib/archive-data.ts</code>. The timeline automatically renders new entries across the alternating creative layout!
          </p>
        </div>
      </section>
    </div>
  );
};
