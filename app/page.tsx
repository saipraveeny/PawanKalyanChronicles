'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { DomainTab } from '@/lib/types';
import { HeroFrame } from '@/components/HeroFrame';
import { HarmonizedCareerSpline } from '@/components/charts/HarmonizedCareerSpline';
import { TributeStudio } from '@/components/remotion/TributeStudio';
import { CinemaTab } from '@/components/tabs/CinemaTab';
import { PoliticsTab } from '@/components/tabs/PoliticsTab';
import { PhilosophyTab } from '@/components/tabs/PhilosophyTab';
import { AwardsTab } from '@/components/tabs/AwardsTab';
import { MediaModal } from '@/components/MediaModal';
import { Film, Flag, BookOpen, Trophy, ChevronUp, ArrowRight } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<DomainTab>('cinema');
  const [highlightedNodeId, setHighlightedNodeId] = useState<string | null>(null);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState<boolean>(false);

  // Modal State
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
    }, 150);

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
    <main className="min-h-screen w-full bg-[#0A0A0A] text-white selection:bg-[#E50914] selection:text-white">
      {/* 1. Full-Screen Hero Viewport */}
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
              className="overflow-hidden bg-[#121212] border-y border-neutral-800"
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

        {/* 3. Tribute Video Studio */}
        <div className="w-full px-4 sm:px-12 lg:px-16 py-8">
          <TributeStudio onSelectNode={handleSelectNode} />
        </div>

        {/* 4. Dedicated Pages Redirection Cards Section */}
        <div className="w-full px-4 sm:px-12 lg:px-16 py-8">
          <div className="text-center mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E50914] block mb-2">
              DEDICATED EXPLORATION HUBS
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl text-white">CHOOSE A CATEGORY PAGE</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            <Link
              href="/cinema"
              className="group bg-[#121212] border border-neutral-800 hover:border-[#E50914] rounded-3xl p-6 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(229,9,20,0.2)]"
            >
              <Film className="w-8 h-8 text-[#E50914] mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-heading text-2xl text-white group-hover:text-[#E50914] transition-colors">
                CINEMA PAGE
              </h3>
              <p className="text-xs text-neutral-400 mt-2">
                Explore 30 years of box office blockbusters, martial arts choreography, and directorial opuses.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs font-bold text-[#E50914]">
                <span>Open Dedicated Cinema Page</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link
              href="/politics"
              className="group bg-[#121212] border border-neutral-800 hover:border-[#E50914] rounded-3xl p-6 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(229,9,20,0.2)]"
            >
              <Flag className="w-8 h-8 text-[#E50914] mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-heading text-2xl text-white group-hover:text-[#E50914] transition-colors">
                POLITICS PAGE
              </h3>
              <p className="text-xs text-neutral-400 mt-2">
                Creative dual-column timeline of Jana Sena Party foundation, Varahi Yatra, and 100% election win.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs font-bold text-[#E50914]">
                <span>Open Dedicated Politics Page</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link
              href="/philosophy"
              className="group bg-[#121212] border border-neutral-800 hover:border-[#E50914] rounded-3xl p-6 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(229,9,20,0.2)]"
            >
              <BookOpen className="w-8 h-8 text-[#E50914] mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-heading text-2xl text-white group-hover:text-[#E50914] transition-colors">
                PHILOSOPHY PAGE
              </h3>
              <p className="text-xs text-neutral-400 mt-2">
                Deep dive into Seshendra Sharma poetry, Che Guevara revolution, martial arts, and organic farming.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs font-bold text-[#E50914]">
                <span>Open Dedicated Philosophy Page</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link
              href="/awards"
              className="group bg-[#121212] border border-neutral-800 hover:border-amber-500 rounded-3xl p-6 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(245,158,11,0.2)]"
            >
              <Trophy className="w-8 h-8 text-amber-400 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-heading text-2xl text-white group-hover:text-amber-400 transition-colors">
                AWARDS PAGE
              </h3>
              <p className="text-xs text-neutral-400 mt-2">
                Honours, National Awards, Nandi Awards, Filmfare, SIIMA, and public service recognitions.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs font-bold text-amber-400">
                <span>Open Dedicated Awards Page</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
        </div>

        {/* 5. Sticky Navigation Bar */}
        <div className="sticky top-0 z-40 w-full bg-[#0A0A0A]/90 backdrop-blur-xl border-y border-neutral-800 py-3 px-4 sm:px-12 lg:px-16">
          <div className="w-full flex items-center justify-between">
            <div className="flex items-center space-x-2 sm:space-x-4 w-full md:w-auto">
              <button
                onClick={() => setActiveTab('cinema')}
                className={`relative flex-1 md:flex-initial inline-flex items-center justify-center space-x-2 px-5 sm:px-8 py-3 rounded-full text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300 ${
                  activeTab === 'cinema'
                    ? 'text-white bg-[#E50914] shadow-[0_0_20px_rgba(229,9,20,0.4)]'
                    : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                }`}
              >
                <Film className="w-4 h-4" />
                <span>Cinema</span>
              </button>

              <button
                onClick={() => setActiveTab('politics')}
                className={`relative flex-1 md:flex-initial inline-flex items-center justify-center space-x-2 px-5 sm:px-8 py-3 rounded-full text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300 ${
                  activeTab === 'politics'
                    ? 'text-white bg-[#E50914] shadow-[0_0_20px_rgba(229,9,20,0.4)]'
                    : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                }`}
              >
                <Flag className="w-4 h-4" />
                <span>Politics</span>
              </button>

              <button
                onClick={() => setActiveTab('philosophy')}
                className={`relative flex-1 md:flex-initial inline-flex items-center justify-center space-x-2 px-5 sm:px-8 py-3 rounded-full text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300 ${
                  activeTab === 'philosophy'
                    ? 'text-white bg-[#E50914] shadow-[0_0_20px_rgba(229,9,20,0.4)]'
                    : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Philosophy</span>
              </button>

              <button
                onClick={() => setActiveTab('awards')}
                className={`relative flex-1 md:flex-initial inline-flex items-center justify-center space-x-2 px-5 sm:px-8 py-3 rounded-full text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300 ${
                  activeTab === 'awards'
                    ? 'text-black bg-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.5)]'
                    : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                }`}
              >
                <Trophy className="w-4 h-4" />
                <span>Awards</span>
              </button>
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
                transition={{ duration: 0.3 }}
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
                transition={{ duration: 0.3 }}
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
                transition={{ duration: 0.3 }}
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
                transition={{ duration: 0.3 }}
              >
                <AwardsTab />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 7. Media Modal */}
      <MediaModal
        isOpen={modalState.isOpen}
        onClose={() => setModalState((prev) => ({ ...prev, isOpen: false }))}
        title={modalState.title}
        url={modalState.url}
        type={modalState.type}
      />

      {/* 8. Footer */}
      <footer className="border-t border-neutral-800 bg-[#050505] py-12 px-6 sm:px-12 lg:px-16 mt-16">
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center space-x-3">
              <span className="w-3 h-3 rounded-full bg-[#E50914]" />
              <span className="font-heading text-xl font-bold tracking-wider text-white">
                PK CHRONICLES
              </span>
            </div>
            <p className="text-xs text-neutral-400 mt-2">
              The complete archival chronicle of Pawan Kalyan — Cinema, Politics, Philosophy & Awards.
            </p>
          </div>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center space-x-2 text-xs font-bold text-white hover:text-[#E50914] transition-colors"
          >
            <span>BACK TO TOP</span>
            <ChevronUp className="w-4 h-4 text-[#E50914]" />
          </button>
        </div>
      </footer>
    </main>
  );
}
