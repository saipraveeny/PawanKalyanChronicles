'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PHILOSOPHY_NODES } from '@/lib/archive-data';
import { DomainTab } from '@/lib/types';
import { BookOpen, ArrowUpRight, Quote, Bookmark, Feather, ChevronRight } from 'lucide-react';
import { ScrollReveal, SpotlightCard } from '@/components/MotionPrimitives';

interface PhilosophyTabProps {
  onSelectNode: (domain: DomainTab, nodeId: string) => void;
  highlightedNodeId: string | null;
}

export const PhilosophyTab: React.FC<PhilosophyTabProps> = ({ onSelectNode, highlightedNodeId }) => {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="w-full bg-[#060607] text-white min-h-screen">
      {/* Header Section */}
      <section className="w-full py-16 px-6 sm:px-12 lg:px-16 border-b border-white/[0.08] bg-gradient-to-b from-[#130D0E] via-[#060607] to-[#060607] relative overflow-hidden">
        <div className="absolute -right-24 -top-24 w-96 h-96 bg-[#E50914]/10 rounded-full blur-[130px] pointer-events-none" />
        <ScrollReveal className="w-full max-w-5xl relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-xl bg-[#E50914]/20 border border-[#E50914]/40 flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-[#E50914]" />
            </div>
            <span className="text-xs font-bold text-[#FF3B47] tracking-[0.22em] uppercase">
              PHILOSOPHICAL LIBRARY &amp; IDEOLOGICAL ROOTS
            </span>
          </div>
          <h2 className="font-heading text-5xl sm:text-7xl text-white tracking-tight leading-none">
            IDEOLOGY &amp; PHILOSOPHY
          </h2>
          <p className="text-neutral-300 text-base sm:text-xl mt-4 max-w-2xl leading-relaxed">
            Literary influences, martial philosophy, and agrarian ethics that define Pawan Kalyan&apos;s worldview.
          </p>

          <div className="mt-8 inline-flex items-center gap-3.5 p-4 glass-surface border border-[#E50914]/40 rounded-2xl">
            <div className="w-10 h-10 rounded-xl bg-[#E50914]/15 flex items-center justify-center">
              <Feather className="w-5 h-5 text-[#E50914]" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-[#FF3B47] tracking-[0.2em] uppercase block">CORE DOCTRINE</span>
              <span className="text-sm font-bold text-white">Prashninchadam (The Right to Question)</span>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Main Philosophy Cards Grid */}
      <section className="w-full py-16 px-6 sm:px-12 lg:px-16">
        <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8">
          {PHILOSOPHY_NODES.map((node, idx) => {
            const isOpen = openId === node.id;
            const isHighlighted = highlightedNodeId === node.id;

            return (
              <ScrollReveal key={node.id} delay={idx * 0.07} className="h-fit">
                <div id={node.id}>
                  <SpotlightCard
                    spotlightColor="rgba(229, 9, 20, 0.25)"
                    whileHover={{ y: -6 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                    className={`glass-surface border rounded-[28px] overflow-hidden transition-all duration-500 ${
                      isHighlighted
                        ? 'border-[#E50914] anchor-highlight shadow-[0_0_45px_rgba(229,9,20,0.35)]'
                        : isOpen
                        ? 'border-[#E50914]/80 shadow-[0_24px_60px_rgba(229,9,20,0.22)]'
                        : 'border-white/10 hover:border-white/25'
                    }`}
                  >
                    {/* Bespoke 4K Editorial Cover Image */}
                    <div
                      onClick={() => setOpenId(isOpen ? null : node.id)}
                      className="cursor-pointer relative h-56 sm:h-64 overflow-hidden group"
                    >
                      <img
                        src={node.coverImage}
                        alt={node.title}
                        className="w-full h-full object-cover opacity-80 filter contrast-[1.08] group-hover:scale-110 group-hover:opacity-95 transition-all duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D10] via-[#0D0D10]/35 to-transparent" />

                      <div className="absolute top-4 left-4 z-10">
                        <span className="px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-[#E50914] text-white shadow-[0_6px_20px_rgba(229,9,20,0.5)]">
                          {node.category}
                        </span>
                      </div>

                      <div className="absolute bottom-3 left-5 right-5 z-10">
                        <span className="text-xs text-neutral-200 font-semibold tracking-wide drop-shadow">
                          {node.authorOrSource}
                        </span>
                      </div>
                    </div>

                    {/* Body Content */}
                    <div className="relative z-20 p-6 sm:p-7">
                      <button
                        className="w-full flex items-center justify-between gap-3 text-left group"
                        onClick={() => setOpenId(isOpen ? null : node.id)}
                      >
                        <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#FF3B47] transition-colors leading-snug">
                          {node.title}
                        </h3>
                        <motion.div
                          animate={{ rotate: isOpen ? 90 : 0 }}
                          transition={{ duration: 0.25 }}
                          className="flex-shrink-0 p-2 bg-white/[0.06] border border-white/10 rounded-full text-neutral-300 group-hover:border-[#E50914] group-hover:text-white transition-colors"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </motion.div>
                      </button>

                      {!isOpen && (
                        <p className="text-sm text-neutral-400 mt-3 line-clamp-2 leading-relaxed">
                          {node.overview}
                        </p>
                      )}

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="mt-6 space-y-5 pt-5 border-t border-white/10">
                              <p className="text-sm text-neutral-300 leading-relaxed font-normal">
                                {node.overview}
                              </p>

                              <div className="p-5 rounded-2xl bg-[#E50914]/10 border-l-4 border-[#E50914]">
                                <Quote className="w-4 h-4 mb-2 text-[#E50914]" />
                                <p className="text-base italic text-white leading-relaxed">
                                  &ldquo;{node.quote}&rdquo;
                                </p>
                              </div>

                              <div>
                                <span className="text-xs text-neutral-400 font-bold uppercase tracking-widest block mb-3">
                                  CORE PRINCIPLES
                                </span>
                                <ul className="space-y-2.5">
                                  {node.corePrinciples.map((p, pi) => (
                                    <li
                                      key={pi}
                                      className="flex items-start gap-3 text-xs sm:text-sm text-neutral-200 leading-relaxed p-3 rounded-xl bg-white/[0.03] border border-white/[0.07]"
                                    >
                                      <Bookmark className="w-4 h-4 mt-0.5 text-[#E50914] flex-shrink-0" />
                                      <span>{p}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              {node.crossLinks.length > 0 && (
                                <div className="pt-3 border-t border-white/10">
                                  <span className="text-xs text-neutral-400 font-bold uppercase tracking-widest block mb-3">
                                    CONNECTED TOPICS
                                  </span>
                                  <div className="space-y-2">
                                    {node.crossLinks.map((link) => (
                                      <button
                                        key={link.id}
                                        onClick={() => onSelectNode(link.targetDomain, link.targetNodeId)}
                                        className="w-full flex items-center justify-between p-3.5 bg-white/[0.04] border border-white/10 rounded-xl hover:border-[#E50914] transition-all text-left group"
                                      >
                                        <div>
                                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF3B47] block">
                                            → {link.targetDomain}
                                          </span>
                                          <span className="text-xs font-bold text-white">{link.label}</span>
                                        </div>
                                        <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#E50914] transition-colors" />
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
              </ScrollReveal>
            );
          })}
        </div>
      </section>
    </div>
  );
};
