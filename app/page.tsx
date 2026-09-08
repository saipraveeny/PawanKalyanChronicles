'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DomainTab } from '@/lib/types';
import { HeroFrame } from '@/components/HeroFrame';
import { HarmonizedCareerSpline } from '@/components/charts/HarmonizedCareerSpline';
import { TributeStudio } from '@/components/remotion/TributeStudio';
import { CinemaTab } from '@/components/tabs/CinemaTab';
import { PoliticsTab } from '@/components/tabs/PoliticsTab';
import { PhilosophyTab } from '@/components/tabs/PhilosophyTab';
import { MediaModal } from '@/components/MediaModal';
import { Film, Flag, BookOpen, ChevronUp, Compass, BarChart2 } from 'lucide-react';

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

  // Cross-Linking Router Navigation Handler
  const handleSelectNode = (targetDomain: DomainTab, targetNodeId: string) => {
    // 1. Switch Active Domain Tab State
    setActiveTab(targetDomain);
    setHighlightedNodeId(targetNodeId);

    // 2. Delay slightly for DOM tab transition to render, then scroll to target node anchor
    setTimeout(() => {
      const element = document.getElementById(targetNodeId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 150);

    // 3. Clear highlight pulse ring after 6 seconds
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
    <main className="min-h-screen bg-white text-slate-900 selection:bg-slate-900 selection:text-white">
      {/* 1. Gallery Hero Entrance Viewport & Domain Controller */}
      <HeroFrame
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onToggleAnalytics={() => setIsAnalyticsOpen(!isAnalyticsOpen)}
        isAnalyticsOpen={isAnalyticsOpen}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-12">
        {/* 2. On-Demand Deferred Highcharts Harmonized Career Spline Chart */}
        <AnimatePresence>
          {isAnalyticsOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <HarmonizedCareerSpline
                onSelectNode={handleSelectNode}
                onClose={() => setIsAnalyticsOpen(false)}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* 3. Streamlined Client-Side Remotion Tribute Studio */}
        <TributeStudio onSelectNode={handleSelectNode} />

        {/* 4. Sticky Segmented Tab Switcher Controller Bar */}
        <div className="sticky top-4 z-40 my-8">
          <div className="bg-white/90 backdrop-blur-md p-2 rounded-2xl border border-slate-200 shadow-xl flex items-center justify-between">
            <div className="flex items-center space-x-1 sm:space-x-2 w-full md:w-auto">
              {/* Cinema Tab */}
              <button
                onClick={() => setActiveTab('cinema')}
                className={`relative flex-1 md:flex-initial inline-flex items-center justify-center space-x-2 px-4 sm:px-6 py-3 rounded-xl font-mono text-xs sm:text-sm font-bold transition-all duration-300 ${
                  activeTab === 'cinema'
                    ? 'text-white'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {activeTab === 'cinema' && (
                  <motion.div
                    layoutId="activeSegmentPill"
                    className="absolute inset-0 rounded-xl bg-slate-900 shadow-md"
                    transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                  />
                )}
                <Film className="w-4 h-4 z-10" />
                <span className="z-10 tracking-wider">[01 // CINEMA]</span>
              </button>

              {/* Politics Tab */}
              <button
                onClick={() => setActiveTab('politics')}
                className={`relative flex-1 md:flex-initial inline-flex items-center justify-center space-x-2 px-4 sm:px-6 py-3 rounded-xl font-mono text-xs sm:text-sm font-bold transition-all duration-300 ${
                  activeTab === 'politics'
                    ? 'text-white'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {activeTab === 'politics' && (
                  <motion.div
                    layoutId="activeSegmentPill"
                    className="absolute inset-0 rounded-xl bg-saffron-600 shadow-md"
                    transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                  />
                )}
                <Flag className="w-4 h-4 z-10" />
                <span className="z-10 tracking-wider">[02 // POLITICS]</span>
              </button>

              {/* Philosophy Tab */}
              <button
                onClick={() => setActiveTab('philosophy')}
                className={`relative flex-1 md:flex-initial inline-flex items-center justify-center space-x-2 px-4 sm:px-6 py-3 rounded-xl font-mono text-xs sm:text-sm font-bold transition-all duration-300 ${
                  activeTab === 'philosophy'
                    ? 'text-white'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {activeTab === 'philosophy' && (
                  <motion.div
                    layoutId="activeSegmentPill"
                    className="absolute inset-0 rounded-xl bg-slate-900 shadow-md"
                    transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                  />
                )}
                <BookOpen className="w-4 h-4 z-10" />
                <span className="z-10 tracking-wider">[03 // PHILOSOPHY]</span>
              </button>
            </div>

            <div className="hidden lg:flex items-center space-x-3 text-xs font-mono text-slate-500 px-4 font-bold">
              <Compass className="w-4 h-4 text-saffron-600" />
              <span>CROSS-LINKED ROUTER ACTIVE</span>
            </div>
          </div>
        </div>

        {/* 5. Fluid Tab View Micro-Fade Orchestration */}
        <div className="min-h-[60vh]">
          <AnimatePresence mode="wait">
            {activeTab === 'cinema' && (
              <motion.div
                key="cinema-view"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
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
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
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
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <PhilosophyTab
                  onSelectNode={handleSelectNode}
                  highlightedNodeId={highlightedNodeId}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 6. Media Player Modal */}
      <MediaModal
        isOpen={modalState.isOpen}
        onClose={() => setModalState((prev) => ({ ...prev, isOpen: false }))}
        title={modalState.title}
        url={modalState.url}
        type={modalState.type}
      />

      {/* 7. Gallery Museum Footer */}
      <footer className="border-t border-slate-200 bg-white py-12 px-4 sm:px-8 mt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-900" />
              <span className="font-sans text-lg font-bold text-slate-900 tracking-tight">
                PK CHRONICLES ARCHIVE
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1 font-mono">
              Designed as a crisp, high-contrast gallery archive. Autonomous contextual cross-linking engine.
            </p>
          </div>

          <div className="flex items-center space-x-6 text-xs font-mono text-slate-600">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center space-x-1 text-slate-900 hover:text-saffron-600 transition-colors font-bold"
            >
              <span>RETURN TO TOP</span>
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </footer>
    </main>
  );
}
