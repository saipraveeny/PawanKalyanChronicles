'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { DomainTab } from '@/lib/types';
import { Film, Flag, BookOpen, ChevronDown, BarChart2, Sparkles, ArrowRight } from 'lucide-react';

interface HeroFrameProps {
  activeTab: DomainTab;
  onTabChange: (tab: DomainTab) => void;
  onToggleAnalytics: () => void;
  isAnalyticsOpen: boolean;
}

export const HeroFrame: React.FC<HeroFrameProps> = ({
  activeTab,
  onTabChange,
  onToggleAnalytics,
  isAnalyticsOpen,
}) => {
  return (
    <header className="relative bg-white text-slate-900 border-b border-slate-200 px-4 sm:px-8 lg:px-16 pt-8 pb-12 overflow-hidden">
      {/* Top Gallery Metadata Bar */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-5 mb-10 font-mono text-xs text-slate-500 uppercase tracking-widest">
        <div className="flex items-center space-x-3">
          <span className="w-2 h-2 rounded-full bg-slate-900 animate-ping" />
          <span className="font-bold text-slate-900">PK CHRONICLES // DIGITAL ARCHIVE</span>
        </div>
        <div className="hidden sm:flex items-center space-x-6">
          <span>HISTORICAL BASELINE: 1996 — 2026</span>
          <span>ESTATE: ANDHRA PRADESH</span>
          <span className="px-2.5 py-1 rounded bg-slate-100 text-slate-900 border border-slate-200 font-bold">
            MINIMALIST GALLERY ARCHITECTURE
          </span>
        </div>
      </div>

      {/* Main Title Hero Section */}
      <div className="max-w-6xl py-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-mono text-slate-700 mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-slate-900" />
          <span>EDITORIAL ARCHIVAL EXHIBIT & CROSS-LINK REGISTRY</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-sans text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight text-slate-900 leading-[1.05]"
        >
          PAWAN KALYAN. <br />
          <span className="text-slate-400 font-normal italic">
            CINEMA. POLITICS. PHILOSOPHY.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-lg sm:text-2xl text-slate-600 max-w-4xl font-sans font-light leading-relaxed"
        >
          An interactive, high-contrast digital museum mapping 30 landmark films, the landmark emergence of the{' '}
          <strong className="text-saffron-600 font-bold">Jana Sena Party (JSP)</strong>, and the literary and agrarian foundations of a leader.
        </motion.p>

        {/* Action Bar & Deferred Analytics Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <button
            onClick={onToggleAnalytics}
            className={`inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl font-mono text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
              isAnalyticsOpen
                ? 'bg-slate-900 text-white shadow-lg'
                : 'bg-white text-slate-900 border-2 border-slate-900 hover:bg-slate-900 hover:text-white'
            }`}
          >
            <BarChart2 className="w-4 h-4" />
            <span>{isAnalyticsOpen ? 'HIDE ANALYTICS DASHBOARD' : 'VIEW ANALYTICS DASHBOARD'}</span>
          </button>
        </motion.div>
      </div>

      {/* Domain Navigation Anchors */}
      <div className="mt-12 pt-8 border-t border-slate-200">
        <span className="font-mono text-xs uppercase tracking-widest text-slate-400 block mb-4">
          SELECT ARCHIVAL DOMAIN REGISTRY
        </span>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Cinema Tab */}
          <button
            onClick={() => onTabChange('cinema')}
            className={`group text-left p-6 rounded-2xl transition-all duration-300 relative border ${
              activeTab === 'cinema'
                ? 'bg-slate-900 text-white border-slate-900 shadow-xl'
                : 'bg-slate-50 text-slate-900 border-slate-200 hover:border-slate-400 hover:bg-white'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className={`font-mono text-xs font-bold ${activeTab === 'cinema' ? 'text-amber-400' : 'text-slate-500'}`}>
                01 // CINEMA REGISTRY
              </span>
              <Film className="w-5 h-5" />
            </div>
            <h3 className="font-sans text-2xl font-bold tracking-tight">30 Filmography Index</h3>
            <p className={`text-xs mt-2 font-light ${activeTab === 'cinema' ? 'text-slate-300' : 'text-slate-500'}`}>
              Expandable card drawers, music links, trailers, and National/Nandi award metrics.
            </p>
            {activeTab === 'cinema' && (
              <motion.div
                layoutId="activeHeroIndicator"
                className="absolute bottom-0 left-0 right-0 h-1.5 bg-amber-400 rounded-b-2xl"
              />
            )}
          </button>

          {/* Politics Tab */}
          <button
            onClick={() => onTabChange('politics')}
            className={`group text-left p-6 rounded-2xl transition-all duration-300 relative border ${
              activeTab === 'politics'
                ? 'bg-saffron-600 text-white border-saffron-600 shadow-xl'
                : 'bg-slate-50 text-slate-900 border-slate-200 hover:border-saffron-600 hover:bg-white'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className={`font-mono text-xs font-bold ${activeTab === 'politics' ? 'text-white' : 'text-saffron-600'}`}>
                02 // POLITICS & JSP
              </span>
              <Flag className="w-5 h-5" />
            </div>
            <h3 className="font-sans text-2xl font-bold tracking-tight">Jana Sena Movement</h3>
            <p className={`text-xs mt-2 font-light ${activeTab === 'politics' ? 'text-white/80' : 'text-slate-500'}`}>
              2014 foundation, Varahi Yatra, 100% Assembly victory, and Deputy CM governance.
            </p>
            {activeTab === 'politics' && (
              <motion.div
                layoutId="activeHeroIndicator"
                className="absolute bottom-0 left-0 right-0 h-1.5 bg-white rounded-b-2xl"
              />
            )}
          </button>

          {/* Philosophy Tab */}
          <button
            onClick={() => onTabChange('philosophy')}
            className={`group text-left p-6 rounded-2xl transition-all duration-300 relative border ${
              activeTab === 'philosophy'
                ? 'bg-slate-900 text-white border-slate-900 shadow-xl'
                : 'bg-slate-50 text-slate-900 border-slate-200 hover:border-slate-400 hover:bg-white'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className={`font-mono text-xs font-bold ${activeTab === 'philosophy' ? 'text-amber-400' : 'text-slate-500'}`}>
                03 // PERSONAL PHILOSOPHY
              </span>
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="font-sans text-2xl font-bold tracking-tight">Reading Room & Ecology</h3>
            <p className={`text-xs mt-2 font-light ${activeTab === 'philosophy' ? 'text-slate-300' : 'text-slate-500'}`}>
              Seshendra & Sri Sri literature, Shotokan Karate, and Zero-Budget Natural Farming.
            </p>
            {activeTab === 'philosophy' && (
              <motion.div
                layoutId="activeHeroIndicator"
                className="absolute bottom-0 left-0 right-0 h-1.5 bg-amber-400 rounded-b-2xl"
              />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
