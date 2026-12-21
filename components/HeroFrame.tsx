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
  { id: 'politics', label: 'Politics', href: '/politics', subtitle: 'Jana Sena · 2014–Present', icon: Flag, accent: 'rgba(229,9,20,0.25)' },
  { id: 'philosophy', label: 'Philosophy', href: '/philosophy', subtitle: 'Roots & Ideology', icon: BookOpen, accent: 'rgba(229,9,20,0.25)' },
  { id: 'awards', label: 'Awards', href: '/awards', subtitle: 'Honours & Recognition', icon: Trophy, accent: 'rgba(245,158,11,0.25)' },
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

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.14]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <header
      ref={heroRef}
      className="relative w-full h-screen min-h-[720px] flex flex-col justify-between overflow-hidden bg-[#060607] text-white select-none"
    >
      {/* Parallax Background Hero Image & Multi-Layer Cinematic Vignette */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <img
          src="/hero-bg.jpg"
          alt="Pawan Kalyan"
          className="w-full h-full object-cover object-[70%_top] opacity-90 filter contrast-[1.08] saturate-[1.08]"
        />

        {/* Deep left editorial gradient for crisp typography */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(100deg, rgba(6,6,7,0.97) 0%, rgba(6,6,7,0.82) 38%, rgba(6,6,7,0.32) 66%, rgba(6,6,7,0.12) 100%)',
          }}
        />

        {/* Top gradient for header */}
        <div
          className="absolute top-0 left-0 right-0 h-36"
          style={{
            background: 'linear-gradient(to bottom, rgba(6,6,7,0.92) 0%, transparent 100%)',
          }}
        />

        {/* Seamless bottom blend */}
        <div
          className="absolute bottom-0 left-0 right-0 h-52"
          style={{
            background: 'linear-gradient(to top, rgba(6,6,7,1) 0%, rgba(6,6,7,0.72) 55%, transparent 100%)',
          }}
        />

        {/* Ambient breathing crimson rim light */}
        <motion.div
          animate={{ opacity: [0.14, 0.24, 0.14], scale: [1, 1.08, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-[18%] w-[460px] h-[460px] bg-[#E50914] rounded-full filter blur-[150px] pointer-events-none"
        />
      </motion.div>

      {/* Top Navigation Bar */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 w-full px-6 sm:px-12 lg:px-16 py-6 flex items-center justify-between"
      >
        <Link href="/" className="flex items-center gap-3 group">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E50914] opacity-60" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#E50914] shadow-[0_0_14px_#E50914]" />
          </span>
          <span className="font-heading text-xl sm:text-2xl tracking-[0.14em] text-white group-hover:text-[#E50914] transition-colors">
            PK CHRONICLES
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-2 bg-black/40 backdrop-blur-xl border border-white/10 rounded-full px-2.5 py-1.5">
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
                  ? 'bg-[#E50914] border-[#E50914] text-white shadow-[0_0_20px_rgba(229,9,20,0.5)]'
                  : 'border-[#E50914]/50 bg-[#E50914]/15 text-white hover:bg-[#E50914]'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>{isAnalyticsOpen ? 'Hide Analytics' : 'Career Analytics'}</span>
            </button>
          )}
        </nav>
      </motion.div>

      {/* Hero Center-Left Editorial Block */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 w-full px-6 sm:px-12 lg:px-16 my-auto max-w-4xl"
      >
        {/* Eyebrow Pill */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/15 text-neutral-200 text-[11px] font-bold uppercase tracking-[0.2em] mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#E50914] shadow-[0_0_8px_#E50914]" />
          <span>CINEMA · POLITICS · PHILOSOPHY · HONOURS</span>
        </motion.div>

        {/* Kinetic Masked Headline */}
        <h1 className="font-heading text-6xl sm:text-8xl lg:text-[9.5rem] tracking-tight text-white leading-[0.88] drop-shadow-[0_18px_40px_rgba(0,0,0,0.85)]">
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              PAWAN
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-100 to-neutral-400"
            >
              KALYAN
            </motion.span>
          </span>
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-base sm:text-xl text-neutral-300 max-w-xl leading-relaxed font-normal"
        >
          Three decades of cinematic revolution. A historic people&apos;s movement.
          And the fearless philosophy that defines his legacy.
        </motion.p>

        {/* Magnetic Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.54, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <MagneticButton
            onClick={() => router.push('/cinema')}
            className="group px-8 py-4 bg-gradient-to-r from-[#E50914] to-[#B91C1C] hover:from-[#FF1824] hover:to-[#DC2626] text-white text-sm font-bold rounded-full shadow-[0_12px_35px_rgba(229,9,20,0.45)] transition-all flex items-center gap-2.5"
          >
            <span>Explore Filmography</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </MagneticButton>

          <MagneticButton
            onClick={() => router.push('/politics')}
            className="px-8 py-4 bg-white/[0.08] hover:bg-white hover:text-black backdrop-blur-md border border-white/20 text-white text-sm font-bold rounded-full transition-colors"
          >
            Political Journey
          </MagneticButton>

          <MagneticButton
            onClick={() => router.push('/awards')}
            className="px-6 py-4 bg-amber-500/15 hover:bg-amber-400 hover:text-black backdrop-blur-md border border-amber-400/35 text-amber-300 text-sm font-bold rounded-full transition-colors flex items-center gap-2"
          >
            <Trophy className="w-4 h-4" />
            <span>Awards</span>
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Bottom Interactive Glass Dock + Scroll Cue */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full px-6 sm:px-12 lg:px-16 pb-8 flex items-end justify-between gap-6"
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 w-full max-w-4xl">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <SpotlightCard
                key={tab.id}
                spotlightColor={tab.accent}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => router.push(tab.href)}
                className="group cursor-pointer p-4 rounded-2xl text-left transition-all duration-300 border bg-[#0E0E11]/75 backdrop-blur-xl border-white/10 hover:border-white/25"
              >
                <div className="relative z-20 flex items-center justify-between mb-1.5">
                  <span className={`text-xs font-bold tracking-widest uppercase ${tab.id === 'awards' ? 'text-amber-400' : 'text-[#E50914]'}`}>
                    {tab.label}
                  </span>
                  <Icon className={`w-4 h-4 transition-transform duration-300 group-hover:scale-110 ${tab.id === 'awards' ? 'text-amber-400/80' : 'text-neutral-400 group-hover:text-white'}`} />
                </div>
                <span className="relative z-20 text-xs text-neutral-400 group-hover:text-neutral-200 block font-medium transition-colors">
                  {tab.subtitle}
                </span>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Subtle Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden xl:flex flex-col items-center gap-1.5 text-neutral-400 pb-2"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] [writing-mode:vertical-rl]">
            Scroll
          </span>
          <ChevronDown className="w-4 h-4 text-[#E50914]" />
        </motion.div>
      </motion.div>
    </header>
  );
};
