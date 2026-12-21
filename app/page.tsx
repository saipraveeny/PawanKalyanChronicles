'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { DomainTab } from '@/lib/types';
import { HeroFrame } from '@/components/HeroFrame';
import { TributeStudio } from '@/components/remotion/TributeStudio';
import { CinemaTab } from '@/components/tabs/CinemaTab';
import { ScrollReveal, SpotlightCard } from '@/components/MotionPrimitives';
import { Film, Flag, BookOpen, Trophy, ChevronUp, ArrowUpRight } from 'lucide-react';

// Lazy-load heavy non-initial components (Highcharts, secondary tabs, modal)
const HarmonizedCareerSpline = dynamic(
  () => import('@/components/charts/HarmonizedCareerSpline').then((m) => m.HarmonizedCareerSpline),
  { ssr: false }
);
const PoliticsTab = dynamic(
  () => import('@/components/tabs/PoliticsTab').then((m) => m.PoliticsTab),
  { ssr: false }
);
const PhilosophyTab = dynamic(
  () => import('@/components/tabs/PhilosophyTab').then((m) => m.PhilosophyTab),
  { ssr: false }
);
const AwardsTab = dynamic(
  () => import('@/components/tabs/AwardsTab').then((m) => m.AwardsTab),
  { ssr: false }
);
const MediaModal = dynamic(
  () => import('@/components/MediaModal').then((m) => m.MediaModal),
  { ssr: false }
);

const HUB_CARDS = [
  {
    href: '/cinema',
    eyebrow: '31 LANDMARK FILMS',
    title: 'CINEMA',
    description:
      'Explore three decades of box office blockbusters, authentic martial arts choreography, and cultural phenomena.',
    image: '/images/cinema/posters/2025-they-call-him-og.jpg',
    icon: Film,
    accent: 'rgba(229, 9, 20, 0.28)',
    isGold: false,
  },
  {
    href: '/politics',
    eyebrow: 'JANA SENA · DEPUTY CM',
    title: 'POLITICS',
    description:
      'From the 2014 HICC foundation speech and Varahi Yatra to the historic 100% election strike rate & governance.',
    image: '/images/politics/official/pawan-kalyan-official.jpg',
    icon: Flag,
    accent: 'rgba(229, 9, 20, 0.28)',
    isGold: false,
  },
  {
    href: '/philosophy',
    eyebrow: 'IDEOLOGY & ROOTS',
    title: 'PHILOSOPHY',
    description:
      'Seshendra Sharma poetry, Sri Sri progressive fire, Shotokan Karate discipline, and zero-budget natural farming.',
    image: '/images/philosophy/seshendra-poetry.jpg',
    icon: BookOpen,
    accent: 'rgba(229, 9, 20, 0.28)',
    isGold: false,
  },
  {
    href: '/awards',
    eyebrow: 'HONOURS & ACCOLADES',
    title: 'AWARDS',
    description:
      'National Film Award, Nandi Gold, Filmfare Best Actor, SIIMA, and international public service recognitions.',
    image: '/images/awards/official/nandi-awards.jpg',
    icon: Trophy,
    accent: 'rgba(245, 158, 11, 0.30)',
    isGold: true,
  },
];

const STICKY_TABS: { id: DomainTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'cinema', label: 'Cinema', icon: Film },
  { id: 'politics', label: 'Politics', icon: Flag },
  { id: 'philosophy', label: 'Philosophy', icon: BookOpen },
  { id: 'awards', label: 'Awards', icon: Trophy },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<DomainTab>('cinema');
  const [highlightedNodeId, setHighlightedNodeId] = useState<string | null>(null);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState<boolean>(false);

  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    title: string;
    url: string;
    type: 'trailer' | 'music';
  }>({
    isOpen: false,
    title: '',
    url: '',
    type: 'trailer',
  });

  const handleSelectNode = (targetDomain: DomainTab, targetNodeId: string) => {
    setActiveTab(targetDomain);
    setHighlightedNodeId(targetNodeId);

    setTimeout(() => {
      const element = document.getElementById(targetNodeId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 180);

    setTimeout(() => {
      setHighlightedNodeId(null);
    }, 6000);
  };

  const handleOpenMedia = (title: string, url: string, type: 'trailer' | 'music') => {
    setModalState({
      isOpen: true,
      title,
      url,
      type,
    });
  };

  return (
    <main className="min-h-screen w-full bg-[#060607] text-white selection:bg-[#E50914] selection:text-white">
      {/* 1. Full-Screen Parallax Hero Viewport */}
      <HeroFrame
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onToggleAnalytics={() => setIsAnalyticsOpen(!isAnalyticsOpen)}
        isAnalyticsOpen={isAnalyticsOpen}
      />

      {/* Main Full-Bleed Container */}
      <div className="w-full">
        {/* 2. On-Demand Harmonized Career Spline Chart */}
        <AnimatePresence>
          {isAnalyticsOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden bg-[#0B0B0D] border-y border-white/10"
            >
              <div className="w-full px-4 sm:px-12 py-8">
                <HarmonizedCareerSpline
                  onSelectNode={handleSelectNode}
                  onClose={() => setIsAnalyticsOpen(false)}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 3. Signature Eras Showcase */}
        <div className="w-full px-4 sm:px-12 lg:px-16 py-6">
          <TributeStudio onSelectNode={handleSelectNode} />
        </div>

        {/* 4. Dedicated Exploration Hubs */}
        <section className="w-full px-4 sm:px-12 lg:px-16 py-14">
          <ScrollReveal className="text-center mb-12">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#E50914] mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E50914]" />
              DEDICATED EXPLORATION HUBS
            </span>
            <h2 className="font-heading text-4xl sm:text-6xl text-white tracking-tight">
              EXPLORE THE CHRONICLE
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {HUB_CARDS.map((card, i) => {
              const Icon = card.icon;
              return (
                <ScrollReveal key={card.href} delay={i * 0.06}>
                  <Link href={card.href} className="block h-full">
                    <SpotlightCard
                      spotlightColor={card.accent}
                      whileHover={{ y: -6 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                      className={`group h-[380px] rounded-[28px] border bg-[#0E0E11] flex flex-col justify-end p-6 transition-all duration-300 ${
                        card.isGold
                          ? 'border-white/10 hover:border-amber-400/60 hover:shadow-[0_20px_50px_rgba(245,158,11,0.2)]'
                          : 'border-white/10 hover:border-[#E50914]/70 hover:shadow-[0_20px_50px_rgba(229,9,20,0.2)]'
                      }`}
                    >
                      {/* Full-bleed Background Image */}
                      <div className="absolute inset-0 z-0 overflow-hidden rounded-[28px]">
                        <img
                          src={card.image}
                          alt={card.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-top opacity-55 group-hover:opacity-75 group-hover:scale-105 transition-all duration-500 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#060607] via-[#060607]/75 to-transparent" />
                      </div>

                      {/* Top Icon & Arrow */}
                      <div className="absolute top-5 left-5 right-5 z-20 flex items-center justify-between">
                        <div
                          className={`w-11 h-11 rounded-2xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${
                            card.isGold
                              ? 'bg-amber-400/15 border-amber-400/40 text-amber-400'
                              : 'bg-[#E50914]/15 border-[#E50914]/40 text-[#E50914]'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="w-9 h-9 rounded-full bg-black/55 border border-white/15 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all duration-300">
                          <ArrowUpRight className="w-4 h-4" />
                        </div>
                      </div>

                      {/* Bottom Content */}
                      <div className="relative z-20">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-[0.2em] block mb-1.5 ${
                            card.isGold ? 'text-amber-400' : 'text-[#FF3B47]'
                          }`}
                        >
                          {card.eyebrow}
                        </span>
                        <h3 className="font-heading text-3xl text-white tracking-wide leading-none">
                          {card.title}
                        </h3>
                        <p className="text-xs text-neutral-300 mt-2.5 leading-relaxed line-clamp-3">
                          {card.description}
                        </p>
                      </div>
                    </SpotlightCard>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* 5. Sticky Glass Domain Switcher */}
        <div className="sticky top-0 z-40 w-full bg-[#060607]/90 backdrop-blur-md border-y border-white/[0.08] py-3.5 px-4 sm:px-12 lg:px-16">
          <div className="w-full flex items-center justify-center md:justify-between">
            <div className="flex items-center gap-1.5 p-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] w-full md:w-auto overflow-x-auto hide-scrollbar">
              {STICKY_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                const isAwards = tab.id === 'awards';

                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex-1 md:flex-initial inline-flex items-center justify-center space-x-2 px-5 sm:px-8 py-2.5 rounded-full text-xs sm:text-sm font-bold tracking-wider uppercase transition-colors whitespace-nowrap ${
                      isActive
                        ? isAwards
                          ? 'text-black'
                          : 'text-white'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="home-sticky-tab-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className={`absolute inset-0 rounded-full -z-10 ${
                          isAwards
                            ? 'bg-gradient-to-r from-amber-400 to-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.45)]'
                            : 'bg-gradient-to-r from-[#E50914] to-[#C80711] shadow-[0_0_20px_rgba(229,9,20,0.45)]'
                        }`}
                      />
                    )}
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 6. Domain Views */}
        <div className="w-full min-h-[60vh]">
          <AnimatePresence mode="wait">
            {activeTab === 'cinema' && (
              <motion.div
                key="cinema-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <CinemaTab
                  onSelectNode={handleSelectNode}
                  onOpenMedia={handleOpenMedia}
                  highlightedNodeId={highlightedNodeId}
                />
              </motion.div>
            )}

            {activeTab === 'politics' && (
              <motion.div
                key="politics-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <PoliticsTab
                  onSelectNode={handleSelectNode}
                  highlightedNodeId={highlightedNodeId}
                />
              </motion.div>
            )}

            {activeTab === 'philosophy' && (
              <motion.div
                key="philosophy-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <PhilosophyTab
                  onSelectNode={handleSelectNode}
                  highlightedNodeId={highlightedNodeId}
                />
              </motion.div>
            )}

            {activeTab === 'awards' && (
              <motion.div
                key="awards-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <AwardsTab />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 7. Official YouTube Media Modal */}
      {modalState.isOpen && (
        <MediaModal
          isOpen={modalState.isOpen}
          onClose={() => setModalState((prev) => ({ ...prev, isOpen: false }))}
          title={modalState.title}
          url={modalState.url}
          type={modalState.type}
        />
      )}

      {/* 8. Footer */}
      <footer className="border-t border-white/10 bg-[#040405] py-14 px-6 sm:px-12 lg:px-16 mt-12">
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center space-x-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E50914]" />
              <span className="font-heading text-2xl tracking-[0.14em] text-white">
                PK CHRONICLES
              </span>
            </div>
            <p className="text-xs text-neutral-400 mt-2">
              The complete archival chronicle of Pawan Kalyan — Cinema, Politics, Philosophy &amp; Awards.
            </p>
          </div>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-white/[0.05] hover:bg-[#E50914] border border-white/10 hover:border-[#E50914] text-xs font-bold tracking-wider uppercase text-white transition-all"
          >
            <span>Back to Top</span>
            <ChevronUp className="w-4 h-4 text-[#E50914] group-hover:text-white group-hover:-translate-y-0.5 transition-all" />
          </button>
        </div>
      </footer>
    </main>
  );
}
