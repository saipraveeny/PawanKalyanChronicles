'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { DomainTab } from '@/lib/types';
import { Film, Flag, BookOpen, Trophy, ArrowRight, BarChart3, ChevronDown } from 'lucide-react';
import { MagneticButton, SpotlightCard } from '@/components/MotionPrimitives';

interface HeroFrameProps {
  activeTab?: DomainTab;
  onTabChange?: (tab: DomainTab) => void;
  onToggleAnalytics?: () => void;
  isAnalyticsOpen?: boolean;
}

const tabs = [
  { id: 'cinema', label: 'Cinema', href: '/cinema', subtitle: '31 Films · 1996–2026', icon: Film, accent: 'rgba(229,9,20,0.25)' },
  { id: 'politics', label: 'Politics', href: '/politics', subtitle: 'Jana Sena · 2014–Now', icon: Flag, accent: 'rgba(229,9,20,0.25)' },
  { id: 'philosophy', label: 'Philosophy', href: '/philosophy', subtitle: 'Roots & Ideology', icon: BookOpen, accent: 'rgba(229,9,20,0.25)' },
  { id: 'awards', label: 'Awards', href: '/awards', subtitle: 'Honours & Accolades', icon: Trophy, accent: 'rgba(245,158,11,0.25)' },
];

export const HeroFrame: React.FC<HeroFrameProps> = ({
  onToggleAnalytics,
  isAnalyticsOpen,
}) => {
  const router = useRouter();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <header
      ref={heroRef}
      className="relative w-full min-h-[100svh] md:h-screen md:min-h-[720px] flex flex-col justify-between overflow-hidden bg-[#060607] text-white select-none"
    >
      {/* Desktop Full-Bleed Parallax Background */}
      <motion.div
        style={{ y: bgY }}
        className="hidden md:block absolute inset-0 z-0 will-change-transform"
      >
        <img
          src="/hero-bg.jpg"
          alt="Pawan Kalyan"
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-[70%_top] opacity-90 filter contrast-[1.06] saturate-[1.06]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(100deg, rgba(6,6,7,0.97) 0%, rgba(6,6,7,0.82) 38%, rgba(6,6,7,0.3) 66%, rgba(6,6,7,0.12) 100%)',
          }}
        />
        <div
          className="absolute top-0 left-0 right-0 h-32"
          style={{ background: 'linear-gradient(to bottom, rgba(6,6,7,0.9) 0%, transparent 100%)' }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-48"
          style={{ background: 'linear-gradient(to top, rgba(6,6,7,1) 0%, rgba(6,6,7,0.72) 55%, transparent 100%)' }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(600px circle at 24% 38%, rgba(229, 9, 20, 0.16), transparent 70%)',
          }}
        />
      </motion.div>

      {/* Mobile Art-Directed Portrait Backdrop (Clean upper frame so face is NEVER covered by text) */}
      <div className="md:hidden absolute top-0 left-0 right-0 h-[58vh] min-h-[380px] z-0 overflow-hidden">
        <img
          src="/hero-bg.jpg"
          alt="Pawan Kalyan"
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-[66%_12%] opacity-95 filter contrast-[1.06] saturate-[1.08]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(6,6,7,0.75) 0%, rgba(6,6,7,0.1) 28%, rgba(6,6,7,0.65) 75%, rgba(6,6,7,1) 100%)',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(320px circle at 20% 25%, rgba(229, 9, 20, 0.2), transparent 70%)',
          }}
        />
      </div>

      {/* Top Navigation Bar */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 w-full px-5 sm:px-12 lg:px-16 py-5 md:py-6 flex items-center justify-between"
      >
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="inline-flex rounded-full h-2.5 w-2.5 bg-[#E50914] shadow-[0_0_12px_#E50914]" />
          <span className="font-heading text-xl sm:text-2xl tracking-[0.14em] text-white group-hover:text-[#E50914] transition-colors">
            PK CHRONICLES
          </span>
        </Link>

        {/* Mobile compact Analytics pill */}
        {onToggleAnalytics && (
          <button
            onClick={onToggleAnalytics}
            className={`md:hidden inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full border backdrop-blur-md transition-all ${
              isAnalyticsOpen
                ? 'bg-[#E50914] border-[#E50914] text-white'
                : 'border-white/15 bg-black/55 text-neutral-200'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5 text-[#E50914]" />
            <span>{isAnalyticsOpen ? 'Hide' : 'Analytics'}</span>
          </button>
        )}

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-2 bg-black/55 backdrop-blur-md border border-white/10 rounded-full px-2.5 py-1.5">
          {tabs.map((tab) => (
            <Link
              key={tab.id}
              href={tab.href}
              className="px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-neutral-300 hover:text-white hover:bg-white/10 transition-all"
            >
              {tab.label}
            </Link>
          ))}
          {onToggleAnalytics && (
            <button
              onClick={onToggleAnalytics}
              className={`ml-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full border transition-all ${
                isAnalyticsOpen
                  ? 'bg-[#E50914] border-[#E50914] text-white'
                  : 'border-[#E50914]/50 bg-[#E50914]/15 text-white hover:bg-[#E50914]'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>{isAnalyticsOpen ? 'Hide Analytics' : 'Career Analytics'}</span>
            </button>
          )}
        </nav>
      </motion.div>

      {/* Hero Editorial Content — pushed cleanly below portrait on mobile */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 w-full px-5 sm:px-12 lg:px-16 pt-[28vh] md:pt-0 md:my-auto max-w-4xl"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.07] border border-white/15 text-neutral-200 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] mb-4 sm:mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#E50914] flex-shrink-0" />
          <span className="whitespace-nowrap">CINEMA · POLITICS · PHILOSOPHY · HONOURS</span>
        </motion.div>

        <h1 className="font-heading text-[3.75rem] sm:text-8xl lg:text-[9.5rem] tracking-tight text-white leading-[0.88] drop-shadow-[0_14px_32px_rgba(0,0,0,0.9)]">
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              PAWAN
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-100 to-neutral-400"
            >
              KALYAN
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 sm:mt-6 text-sm sm:text-xl text-neutral-300 max-w-xl leading-relaxed font-normal"
        >
          Three decades of cinematic revolution. A historic people&apos;s movement.
          And the fearless philosophy that defines his legacy.
        </motion.p>

        {/* Clean Responsive CTAs — full-width primary + balanced 2-col row on mobile */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 sm:mt-9 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 sm:gap-4"
        >
          <MagneticButton
            onClick={() => router.push('/cinema')}
            className="col-span-2 sm:col-span-1 justify-center group px-7 py-3.5 sm:px-8 sm:py-4 bg-gradient-to-r from-[#E50914] to-[#B91C1C] hover:from-[#FF1824] hover:to-[#DC2626] text-white text-sm font-bold rounded-full shadow-[0_10px_30px_rgba(229,9,20,0.4)] transition-all flex items-center gap-2.5"
          >
            <span>Explore Filmography</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </MagneticButton>

          <MagneticButton
            onClick={() => router.push('/politics')}
            className="justify-center px-5 py-3.5 sm:px-8 sm:py-4 bg-white/[0.08] hover:bg-white hover:text-black border border-white/15 text-white text-xs sm:text-sm font-bold rounded-full transition-colors flex items-center"
          >
            Political Journey
          </MagneticButton>

          <MagneticButton
            onClick={() => router.push('/awards')}
            className="justify-center px-5 py-3.5 sm:px-6 sm:py-4 bg-amber-500/15 hover:bg-amber-400 hover:text-black border border-amber-400/35 text-amber-300 text-xs sm:text-sm font-bold rounded-full transition-colors flex items-center gap-2"
          >
            <Trophy className="w-4 h-4" />
            <span>Awards</span>
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Bottom Interactive Dock */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full px-5 sm:px-12 lg:px-16 pt-8 pb-7 sm:pb-8 flex items-end justify-between gap-6"
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5 w-full max-w-4xl">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <SpotlightCard
                key={tab.id}
                spotlightColor={tab.accent}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => router.push(tab.href)}
                className="group cursor-pointer p-3.5 sm:p-4 rounded-2xl text-left transition-all duration-300 border bg-[#0E0E12]/90 border-white/10 hover:border-white/25"
              >
                <div className="relative z-20 flex items-center justify-between mb-1">
                  <span className={`text-[11px] sm:text-xs font-bold tracking-widest uppercase ${tab.id === 'awards' ? 'text-amber-400' : 'text-[#E50914]'}`}>
                    {tab.label}
                  </span>
                  <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:scale-110 ${tab.id === 'awards' ? 'text-amber-400/80' : 'text-neutral-400 group-hover:text-white'}`} />
                </div>
                <span className="relative z-20 text-[11px] sm:text-xs text-neutral-400 group-hover:text-neutral-200 block font-medium truncate transition-colors">
                  {tab.subtitle}
                </span>
              </SpotlightCard>
            );
          })}
        </div>

        <div className="hidden xl:flex flex-col items-center gap-1.5 text-neutral-400 pb-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] [writing-mode:vertical-rl]">
            Scroll
          </span>
          <ChevronDown className="w-4 h-4 text-[#E50914]" />
        </div>
      </motion.div>
    </header>
  );
};
