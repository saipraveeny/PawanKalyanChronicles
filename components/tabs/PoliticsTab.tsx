'use client';

import React, { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { POLITICAL_NODES } from '@/lib/archive-data';
import { DomainTab, PoliticalNode } from '@/lib/types';
import { Search, Calendar, ChevronDown, CheckCircle2, ExternalLink, Sparkles, ShieldCheck, Landmark, Users } from 'lucide-react';
import { ScrollReveal, SpotlightCard } from '@/components/MotionPrimitives';

interface PoliticsTabProps {
  onSelectNode?: (domain: DomainTab, nodeId: string) => void;
  highlightedNodeId?: string | null;
}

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
  victory: 'Historic Victory',
  speech: 'Keynote Speech',
  governance: 'Governance',
  initiative: 'Govt. Programme',
  protest: 'Public Protest',
  advocacy: 'People’s Movement',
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

const GOVERNANCE_PILLARS = [
  {
    stat: '100%',
    title: 'Historic 2024 Strike Rate',
    detail: '21 / 21 Assembly & 2 / 2 Lok Sabha seats — an unprecedented democratic sweep in Indian electoral history.',
    logo: EMBLEMS.jspSymbol,
    accent: 'from-[#E50914]/25 via-[#E50914]/5 to-transparent',
    border: 'border-[#E50914]/35',
    textAccent: 'text-[#FF3B47]',
  },
  {
    stat: 'DEPUTY CM',
    title: '5 Core State Portfolios',
    detail: 'Leading Panchayat Raj, Rural Development, Rural Water Supply, Environment, Forests & Science & Technology.',
    logo: EMBLEMS.apEmblem,
    accent: 'from-amber-500/20 via-amber-500/5 to-transparent',
    border: 'border-amber-400/35',
    textAccent: 'text-amber-300',
  },
  {
    stat: '13,326',
    title: 'World-Record Grama Sabhas',
    detail: 'Conducted in a single day across Andhra Pradesh, empowering villages directly through ₹4,500 Cr Palle Panduga.',
    logo: EMBLEMS.apEmblem,
    accent: 'from-sky-500/20 via-sky-500/5 to-transparent',
    border: 'border-sky-400/30',
    textAccent: 'text-sky-300',
  },
  {
    stat: '2014',
    title: 'Jana Sena Movement Born',
    detail: 'Founded on the doctrine of Prashninchadam (The Right to Question) — standing with farmers, youth & tribals.',
    logo: EMBLEMS.jspFlag,
    accent: 'from-[#E50914]/25 via-[#E50914]/5 to-transparent',
    border: 'border-[#E50914]/35',
    textAccent: 'text-[#FF3B47]',
  },
];

const originEmblem = (node: PoliticalNode) =>
  node.origin === 'government' ? EMBLEMS.apEmblem : node.milestoneType === 'alliance' ? EMBLEMS.ndaLogo : EMBLEMS.jspFlag;

const originLabel = (node: PoliticalNode) =>
  node.origin === 'government' ? 'Government of Andhra Pradesh' : 'Jana Sena Party';

/* Sculpted Editorial Card Header for Programmes & Movements */
const EmblemHeader: React.FC<{ node: PoliticalNode }> = ({ node }) => {
  const isGov = node.origin === 'government';
  return (
    <div
      className={`relative px-5 sm:px-7 py-6 sm:py-7 overflow-hidden flex items-center justify-between gap-4 border-b border-white/[0.06] ${
        isGov
          ? 'bg-[radial-gradient(ellipse_at_top_left,#1e3054_0%,#0d1424_58%,#09090c_100%)]'
          : 'bg-[radial-gradient(ellipse_at_top_left,#4a0c12_0%,#1b090b_58%,#09090c_100%)]'
      }`}
    >
      {/* Oversized Architectural Year Watermark */}
      <span
        aria-hidden
        className={`pointer-events-none select-none absolute -right-2 -bottom-5 font-heading text-[5.5rem] sm:text-[7rem] leading-none opacity-[0.09] ${
          isGov ? 'text-amber-300' : 'text-[#E50914]'
        }`}
      >
        {node.eraYear}
      </span>

      <div className="relative z-10 flex items-center gap-4 min-w-0">
        <div
          className={`flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl p-2 flex items-center justify-center shadow-xl ring-1 bg-white ${
            isGov ? 'ring-amber-300/60' : 'ring-[#E50914]/50'
          }`}
        >
          <img
            src={originEmblem(node)}
            alt={originLabel(node)}
            loading="lazy"
            decoding="async"
            className="max-w-full max-h-full object-contain"
          />
        </div>
        <div className="min-w-0">
          <span
            className={`text-[10px] font-bold uppercase tracking-[0.2em] block ${
              isGov ? 'text-amber-300' : 'text-[#FF4D55]'
            }`}
          >
            {originLabel(node)}
          </span>
          {node.programName && (
            <h4 className="font-heading text-xl sm:text-2xl text-white leading-tight mt-0.5 truncate">
              {node.programName}
            </h4>
          )}
          {node.programNameTelugu && (
            <p className="text-sm sm:text-base text-neutral-200 mt-0.5 font-semibold truncate">
              {node.programNameTelugu}
            </p>
          )}
        </div>
      </div>

      <div className="relative z-10 flex-shrink-0 text-right">
        <span
          className={`font-heading text-3xl sm:text-4xl leading-none block ${
            isGov ? 'text-amber-300' : 'text-[#E50914]'
          }`}
        >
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
  const timelineContainerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineContainerRef,
    offset: ['start 75%', 'end 85%'],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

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
    <div className="w-full bg-[#060607] text-white min-h-screen">
      {/* 1. Flagship Editorial Split Hero */}
      <section className="w-full py-10 sm:py-16 lg:py-20 px-5 sm:px-12 lg:px-16 border-b border-white/[0.08] bg-[radial-gradient(ellipse_at_top_right,#290a0d_0%,#0c0708_45%,#060607_100%)] relative overflow-hidden">
        <div className="w-full max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Manifesto & Context */}
            <ScrollReveal className="lg:col-span-7 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-[#E50914]/15 border border-[#E50914]/45 text-[#FF3B47] text-[11px] font-bold uppercase tracking-[0.2em] mb-4">
                <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center overflow-hidden flex-shrink-0">
                  <img src={EMBLEMS.jspSymbol} alt="Jana Sena glass tumbler" className="w-4 h-4 object-contain" />
                </span>
                <span>JANA SENA PARTY · 2014 – PRESENT</span>
              </div>

              <h1 className="font-heading text-5xl sm:text-7xl lg:text-[5.5rem] text-white tracking-tight leading-[0.92]">
                THE POLITICAL
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#FF3B47] via-white to-amber-300">
                  JOURNEY
                </span>
              </h1>

              <p className="mt-4 sm:mt-5 text-neutral-300 text-sm sm:text-lg max-w-2xl leading-relaxed">
                From the 2014 HICC declaration of <strong className="text-white">Prashninchadam</strong> to a historic
                100% electoral sweep and transformational rural governance as Deputy Chief Minister of Andhra Pradesh.
              </p>

              {/* Highlighted Mandate Strip */}
              <div className="mt-6 p-4 sm:p-5 rounded-2xl glass-surface border border-[#E50914]/35 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E50914]/20 border border-[#E50914]/40 flex items-center justify-center text-[#FF3B47]">
                    <Landmark className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-300 block">
                      SWORN IN JUNE 12, 2024
                    </span>
                    <span className="text-sm sm:text-base font-bold text-white">
                      Deputy Chief Minister · Pithapuram MLA
                    </span>
                  </div>
                </div>
                <span className="px-3.5 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
                  21/21 MLA · 2/2 MP
                </span>
              </div>

              {/* Quick Year Navigator Pills */}
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em] mr-1">
                  Jump to Year:
                </span>
                {yearAnchors.map(([year, id]) => (
                  <button
                    key={year}
                    onClick={() => handleScrollToNode(id)}
                    className="px-3 py-1.5 bg-white/[0.05] border border-white/10 hover:border-[#E50914] hover:bg-[#E50914]/20 hover:text-white rounded-full text-xs font-bold transition-all"
                  >
                    {year}
                  </button>
                ))}
              </div>
            </ScrollReveal>

            {/* Right Framed Official Portrait Card */}
            <ScrollReveal delay={0.1} className="lg:col-span-5 order-1 lg:order-2">
              <div className="relative rounded-[28px] overflow-hidden border border-white/15 bg-[#0D0D10] shadow-[0_30px_80px_rgba(229,9,20,0.2)] aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5] max-h-[460px] mx-auto w-full">
                <img
                  src={EMBLEMS.portrait}
                  alt="Pawan Kalyan — Deputy Chief Minister of Andhra Pradesh"
                  className="w-full h-full object-cover object-top filter contrast-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060607] via-[#060607]/25 to-transparent" />

                {/* Floating Official Crests */}
                <div className="absolute top-4 right-4 flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-white p-1.5 shadow-lg">
                    <img src={EMBLEMS.apEmblem} alt="AP Govt Emblem" className="w-full h-full object-contain" />
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-white p-1.5 shadow-lg">
                    <img src={EMBLEMS.jspFlag} alt="Jana Sena Flag" className="w-full h-full object-contain" />
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-black/75 border border-white/12">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300 block">
                    KONIDELA PAWAN KALYAN
                  </span>
                  <p className="text-xs sm:text-sm text-neutral-200 italic mt-1">
                    &ldquo;I did not enter politics for power; I came to stand with the voiceless and question injustice.&rdquo;
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* 4 Elevated Governance & Movement Pillar Cards */}
          <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {GOVERNANCE_PILLARS.map((pillar, idx) => (
              <ScrollReveal key={pillar.title} delay={idx * 0.06}>
                <SpotlightCard
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  className={`h-full p-5 sm:p-6 rounded-[24px] bg-gradient-to-br ${pillar.accent} bg-[#0D0D11] border ${pillar.border} flex flex-col justify-between gap-4`}
                >
                  <div className="relative z-20 flex items-start justify-between gap-3">
                    <span className={`font-heading text-3xl sm:text-4xl leading-none ${pillar.textAccent}`}>
                      {pillar.stat}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-white p-1.5 flex items-center justify-center shadow-md flex-shrink-0">
                      <img src={pillar.logo} alt="" className="max-w-full max-h-full object-contain" />
                    </div>
                  </div>
                  <div className="relative z-20">
                    <h3 className="text-sm sm:text-base font-bold text-white">{pillar.title}</h3>
                    <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">{pillar.detail}</p>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Sticky Filter & Search Bar */}
      <section className="w-full py-4 sm:py-5 px-4 sm:px-12 lg:px-16 border-b border-white/[0.08] bg-[#070709]/95 sticky top-14 sm:top-16 z-30 backdrop-blur-md">
        <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto hide-scrollbar pb-0.5">
            {CATEGORIES.map((cat) => {
              const isActive = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveFilter(cat.id)}
                  className={`relative px-3.5 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
                    isActive ? 'text-white' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="politics-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 bg-[#E50914] rounded-full -z-10 shadow-[0_0_18px_rgba(229,9,20,0.45)]"
                    />
                  )}
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              placeholder="Search programmes, e.g. Palle Panduga…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white/[0.05] border border-white/10 rounded-full text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#E50914] transition-colors"
            />
          </div>
        </div>
      </section>

      {/* 3. Chronological Timeline (Mobile Left Spine + Desktop Dual-Column Scroll Spine) */}
      <section className="w-full py-12 sm:py-16 px-4 sm:px-12 lg:px-16">
        <div ref={timelineContainerRef} className="w-full max-w-7xl mx-auto relative">
          {/* Mobile Left Vertical Rail */}
          <div className="md:hidden absolute left-4 top-0 bottom-0 w-[2px] bg-white/10 rounded-full" />
          <motion.div
            style={{ scaleY: spineScaleY }}
            className="md:hidden absolute left-4 top-0 bottom-0 w-[2px] origin-top bg-gradient-to-b from-[#E50914] via-[#FF3B47] to-amber-400 rounded-full"
          />

          {/* Desktop Center Vertical Rail */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[2px] bg-white/10 rounded-full" />
          <motion.div
            style={{ scaleY: spineScaleY }}
            className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[3px] origin-top bg-gradient-to-b from-[#E50914] via-[#FF3B47] to-amber-400 rounded-full shadow-[0_0_16px_rgba(229,9,20,0.7)]"
          />

          {filteredNodes.length === 0 && (
            <p className="text-center text-neutral-500 py-20">No milestones match your search.</p>
          )}

          <div className="space-y-8 sm:space-y-12 md:space-y-16">
            {filteredNodes.map((node, index) => {
              const isEven = index % 2 === 0;
              const isExpanded = expandedId === node.id;
              const isHighlighted = highlightedNodeId === node.id;
              const isGov = node.origin === 'government';

              return (
                <motion.div
                  id={node.id}
                  key={node.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative w-full pl-11 md:pl-0 ${isHighlighted ? 'ring-2 ring-[#E50914] rounded-3xl p-2' : ''}`}
                >
                  {/* Mobile Left Spine Node */}
                  <div
                    className={`md:hidden absolute left-4 top-6 -translate-x-1/2 z-20 flex items-center justify-center w-8 h-8 rounded-full bg-white p-1 border-2 ${
                      isGov ? 'border-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.6)]' : 'border-[#E50914] shadow-[0_0_12px_rgba(229,9,20,0.7)]'
                    }`}
                  >
                    <img src={originEmblem(node)} alt="" className="max-w-full max-h-full object-contain" />
                  </div>

                  {/* Desktop Center Spine Node */}
                  <div
                    className={`hidden md:flex absolute left-1/2 top-10 -translate-x-1/2 z-20 items-center justify-center w-12 h-12 rounded-full bg-white p-1.5 border-2 ${
                      isGov
                        ? 'border-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.65)]'
                        : 'border-[#E50914] shadow-[0_0_20px_rgba(229,9,20,0.75)]'
                    }`}
                    title={originLabel(node)}
                  >
                    <img src={originEmblem(node)} alt="" className="max-w-full max-h-full object-contain" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                    <div className={`${isEven ? 'md:pr-12' : 'md:col-start-2 md:pl-12'} order-1`}>
                      <SpotlightCard
                        spotlightColor={isGov ? 'rgba(245, 158, 11, 0.22)' : 'rgba(229, 9, 20, 0.24)'}
                        whileHover={{ y: -4 }}
                        onClick={() => setExpandedId(isExpanded ? null : node.id)}
                        className={`group glass-surface border rounded-[24px] sm:rounded-[28px] overflow-hidden cursor-pointer transition-all duration-300 text-left ${
                          isExpanded
                            ? 'border-[#E50914] shadow-[0_20px_50px_rgba(229,9,20,0.25)]'
                            : isGov
                            ? 'border-amber-400/20 hover:border-amber-400/50'
                            : 'border-white/10 hover:border-[#E50914]/50'
                        }`}
                      >
                        {node.mediaUrl ? (
                          <div className="relative h-52 sm:h-64 overflow-hidden">
                            <img
                              src={node.mediaUrl}
                              alt={node.title}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D10] via-[#0D0D10]/35 to-transparent" />
                            <div className="absolute bottom-4 left-5 sm:left-6">
                              <span className="text-[#E50914] font-heading text-4xl sm:text-5xl drop-shadow-md">
                                {node.eraYear}
                              </span>
                            </div>
                          </div>
                        ) : (
                          <EmblemHeader node={node} />
                        )}

                        <div className="relative z-20 p-5 sm:p-7">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className="flex flex-wrap items-center gap-2 mb-2">
                                <span
                                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest border ${
                                    isGov
                                      ? 'bg-amber-400/15 border-amber-400/40 text-amber-300'
                                      : 'bg-[#E50914]/15 border-[#E50914]/40 text-[#FF4D55]'
                                  }`}
                                >
                                  {TYPE_LABELS[node.milestoneType]}
                                </span>
                                {node.date && (
                                  <span className="text-[11px] text-neutral-400 font-medium inline-flex items-center gap-1">
                                    <Calendar className="w-3 h-3 text-[#E50914]" />
                                    {node.date}
                                  </span>
                                )}
                              </div>
                              <h3 className="text-lg sm:text-2xl font-bold text-white leading-snug group-hover:text-[#FF3B47] transition-colors">
                                {node.title}
                              </h3>
                            </div>

                            <motion.div
                              animate={{ rotate: isExpanded ? 180 : 0 }}
                              transition={{ duration: 0.25 }}
                              className="flex-shrink-0 text-neutral-300 p-2 bg-white/[0.06] rounded-full border border-white/10 group-hover:border-[#E50914] group-hover:text-white transition-colors"
                            >
                              <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5" />
                            </motion.div>
                          </div>

                          {!isExpanded && (
                            <p className="text-xs sm:text-base text-neutral-300 mt-3 leading-relaxed line-clamp-3">
                              {node.summary}
                            </p>
                          )}

                          <div
                            className={`mt-4 p-3.5 sm:p-4 bg-white/[0.04] border-l-4 rounded-r-2xl ${
                              isGov ? 'border-amber-400' : 'border-[#E50914]'
                            }`}
                          >
                            <p className="text-xs sm:text-sm italic text-neutral-200 line-clamp-2">
                              &ldquo;{node.heroQuote}&rdquo;
                            </p>
                          </div>

                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                                className="overflow-hidden"
                              >
                                <div className="mt-5 space-y-5 pt-5 border-t border-white/10">
                                  <p className="text-xs sm:text-base text-neutral-300 leading-relaxed">{node.summary}</p>

                                  <div>
                                    <span className="text-[11px] text-neutral-400 font-bold uppercase tracking-wider block mb-2.5">
                                      Key Milestones &amp; Impact
                                    </span>
                                    <div className="space-y-2">
                                      {node.keyTakeaways.map((t, ti) => (
                                        <div
                                          key={ti}
                                          className="flex items-start gap-2.5 p-3 bg-white/[0.04] rounded-xl border border-white/10"
                                        >
                                          <CheckCircle2 className={`w-4 h-4 flex-shrink-0 mt-0.5 ${isGov ? 'text-amber-400' : 'text-[#E50914]'}`} />
                                          <span className="text-xs sm:text-sm text-neutral-200 leading-relaxed">{t}</span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>

                                  {node.assemblyStats && (
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                                      {[
                                        { label: 'Contested', val: node.assemblyStats.seatsContested },
                                        { label: 'Won', val: node.assemblyStats.seatsWon },
                                        { label: 'Vote Share', val: node.assemblyStats.voteShare },
                                        { label: 'Constituency', val: node.assemblyStats.constituency },
                                        { label: 'Role', val: node.assemblyStats.role },
                                      ]
                                        .filter((x) => x.val !== undefined && x.val !== '')
                                        .map(({ label, val }) => (
                                          <div
                                            key={label}
                                            className="p-3 bg-white/[0.04] border border-white/10 rounded-xl text-center"
                                          >
                                            <span className="text-sm sm:text-base font-bold text-[#FF3B47] block leading-snug">
                                              {String(val)}
                                            </span>
                                            <span className="text-[10px] text-neutral-400 font-semibold uppercase">
                                              {label}
                                            </span>
                                          </div>
                                        ))}
                                    </div>
                                  )}

                                  {node.crossLinks && node.crossLinks.length > 0 && (
                                    <div className="pt-4 border-t border-white/10">
                                      <span className="text-[11px] text-neutral-400 font-bold uppercase tracking-wider block mb-2.5">
                                        Connected Cinema &amp; Philosophy
                                      </span>
                                      <div className="space-y-2">
                                        {node.crossLinks.map((link) => (
                                          <button
                                            key={link.id}
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              if (onSelectNode) onSelectNode(link.targetDomain, link.targetNodeId);
                                            }}
                                            className="w-full flex items-center justify-between p-3.5 bg-white/[0.04] border border-white/10 rounded-2xl hover:border-[#E50914] transition-colors text-left group/link"
                                          >
                                            <div>
                                              <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF3B47] block">
                                                {link.targetDomain}
                                              </span>
                                              <span className="text-xs sm:text-sm font-bold text-white group-hover/link:text-[#FF3B47] transition-colors">
                                                {link.label}
                                              </span>
                                            </div>
                                            <ExternalLink className="w-4 h-4 text-neutral-400 group-hover/link:text-[#E50914] transition-colors" />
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
                      </SpotlightCard>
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
