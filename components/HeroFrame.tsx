'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { DomainTab } from '@/lib/types';
import { Film, Flag, BookOpen, Trophy } from 'lucide-react';

interface HeroFrameProps {
  activeTab?: DomainTab;
  onTabChange?: (tab: DomainTab) => void;
  onToggleAnalytics?: () => void;
  isAnalyticsOpen?: boolean;
}

const tabs = [
  { id: 'cinema', label: 'Cinema', href: '/cinema', subtitle: '30 Films · 1996–2026', icon: '🎬' },
  { id: 'politics', label: 'Politics', href: '/politics', subtitle: 'Jana Sena · 2014–Present', icon: '🚩' },
  { id: 'philosophy', label: 'Philosophy', href: '/philosophy', subtitle: 'Roots & Ideology', icon: '📖' },
  { id: 'awards', label: 'Awards', href: '/awards', subtitle: 'Honours & Recognition', icon: '🏆' },
];

export const HeroFrame: React.FC<HeroFrameProps> = ({
  activeTab = 'cinema',
  onToggleAnalytics,
  isAnalyticsOpen,
}) => {
  const router = useRouter();

  return (
    <header className="relative w-full h-screen min-h-[700px] flex flex-col justify-between overflow-hidden bg-[#0A0A0A] text-white select-none">
      {/* Background Hero Image & Dark Gradient Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-bg.jpg"
          alt="Pawan Kalyan"
          className="w-full h-full object-cover object-[70%_top] opacity-90 filter contrast-[1.08] saturate-[1.05]"
        />
        
        {/* Left deep dark vignette overlay for typography legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to right, rgba(10,10,10,0.98) 0%, rgba(10,10,10,0.85) 40%, rgba(10,10,10,0.4) 65%, transparent 85%)',
          }}
        />

        {/* Top gradient for nav bar */}
        <div
          className="absolute top-0 left-0 right-0 h-32"
          style={{
            background: 'linear-gradient(to bottom, rgba(10,10,10,0.9) 0%, transparent 100%)',
          }}
        />

        {/* Bottom smooth gradient blend into page seamlessly with NO white gap */}
        <div
          className="absolute bottom-0 left-0 right-0 h-44"
          style={{
            background: 'linear-gradient(to top, rgba(10,10,10,1) 0%, rgba(10,10,10,0.7) 60%, transparent 100%)',
          }}
        />

        {/* Red subtle ambient light glow */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#E50914]/15 rounded-full filter blur-[120px] pointer-events-none" />
      </div>

      {/* Top Header Navigation Bar */}
      <div className="relative z-10 w-full px-6 sm:px-12 lg:px-16 py-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-3 h-3 rounded-full bg-[#E50914] shadow-[0_0_12px_#E50914] group-hover:scale-125 transition-transform" />
          <span className="font-heading text-xl sm:text-2xl tracking-widest text-white group-hover:text-[#E50914] transition-colors">
            PK CHRONICLES
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {tabs.map((tab) => (
            <Link
              key={tab.id}
              href={tab.href}
              className="text-sm font-semibold tracking-wide text-gray-300 hover:text-[#E50914] transition-colors"
            >
              {tab.label}
            </Link>
          ))}
          {onToggleAnalytics && (
            <button
              onClick={onToggleAnalytics}
              className="text-sm font-semibold px-4 py-2 rounded-full border border-red-600/40 bg-red-600/10 text-white hover:bg-[#E50914] transition-all"
            >
              {isAnalyticsOpen ? 'Hide Analytics' : 'Career Analytics'}
            </button>
          )}
        </nav>
      </div>

      {/* Hero Content Center Left */}
      <div className="relative z-10 w-full px-6 sm:px-12 lg:px-16 my-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Accent Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E50914]/20 border border-[#E50914]/40 text-[#FF0033] text-xs font-bold uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E50914] animate-pulse" />
            CINEMA · POLITICS · PHILOSOPHY · HONOURS
          </div>

          {/* Hero Main Title */}
          <h1 className="font-heading text-6xl sm:text-8xl lg:text-9xl tracking-tight text-white leading-[0.9] drop-shadow-2xl">
            PAWAN
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-400">
              KALYAN
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-base sm:text-xl text-gray-300 max-w-xl leading-relaxed font-normal">
            Three decades of cinematic revolution. A formidable people&apos;s movement.
            And the core philosophy that defines his legacy.
          </p>

          {/* CTAs with Direct Page Redirection */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={() => router.push('/cinema')}
              className="px-8 py-4 bg-[#E50914] hover:bg-[#DC2626] text-white text-sm font-bold rounded-full shadow-[0_10px_30px_rgba(229,9,20,0.4)] transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
            >
              <span>Explore Filmography</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/></svg>
            </button>
            <button
              onClick={() => router.push('/politics')}
              className="px-8 py-4 bg-white/10 hover:bg-white hover:text-black border border-white/20 text-white text-sm font-bold rounded-full transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Political Journey
            </button>
            <button
              onClick={() => router.push('/awards')}
              className="px-6 py-4 bg-amber-500/20 hover:bg-amber-500 hover:text-black border border-amber-500/40 text-amber-400 text-sm font-bold rounded-full transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
            >
              <Trophy className="w-4 h-4" />
              <span>Awards</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Tabs Bar pointing to dedicated pages */}
      <div className="relative z-10 w-full px-6 sm:px-12 lg:px-16 pb-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl">
          {tabs.map((tab) => {
            return (
              <motion.button
                key={tab.id}
                onClick={() => router.push(tab.href)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                className="p-4 rounded-2xl text-left transition-all duration-300 border bg-[#121212]/80 backdrop-blur-md border-white/10 text-gray-300 hover:border-[#E50914] hover:text-white hover:shadow-[0_0_20px_rgba(229,9,20,0.3)]"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[#E50914] text-xs font-bold tracking-wider uppercase">
                    {tab.label}
                  </span>
                  <span className="text-base">{tab.icon}</span>
                </div>
                <span className="text-xs text-gray-400 block font-normal">
                  {tab.subtitle}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
