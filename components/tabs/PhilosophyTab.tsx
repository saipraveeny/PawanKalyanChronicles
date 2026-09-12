'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PHILOSOPHY_NODES } from '@/lib/archive-data';
import { DomainTab } from '@/lib/types';
import { BookOpen, ArrowUpRight, Quote, Bookmark, Feather, ChevronRight } from 'lucide-react';

interface PhilosophyTabProps {
  onSelectNode: (domain: DomainTab, nodeId: string) => void;
  highlightedNodeId: string | null;
}

export const PhilosophyTab: React.FC<PhilosophyTabProps> = ({ onSelectNode, highlightedNodeId }) => {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="w-full bg-[#0A0A0A] text-white min-h-screen">
      {/* Header Section */}
      <section className="w-full py-16 px-6 sm:px-12 lg:px-16 border-b border-neutral-900 bg-gradient-to-b from-[#121212] to-[#0A0A0A]">
        <div className="w-full max-w-5xl">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-xl bg-[#E50914]/20 border border-[#E50914]/40 flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-[#E50914]" />
            </div>
            <span className="text-xs font-bold text-[#E50914] tracking-widest uppercase">
              PHILOSOPHICAL LIBRARY & IDEOLOGICAL ROOTS
            </span>
          </div>
          <h2 className="font-heading text-4xl sm:text-7xl text-white tracking-tight">
            IDEOLOGY & PHILOSOPHY
          </h2>
          <p className="text-neutral-400 text-base sm:text-xl mt-3 max-w-2xl leading-relaxed">
            Literary influences, martial philosophy, and agrarian ethics that define Pawan Kalyan&apos;s worldview.
          </p>

          <div className="mt-8 inline-flex items-center gap-3 p-4 bg-[#121212] border border-[#E50914]/40 rounded-2xl">
            <Feather className="w-5 h-5 text-[#E50914]" />
            <div>
              <span className="text-[10px] font-bold text-[#E50914] tracking-widest uppercase block">CORE DOCTRINE</span>
              <span className="text-sm font-bold text-white">Prashninchadam (The Right to Question)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Philosophy Cards Grid */}
      <section className="w-full py-16 px-6 sm:px-12 lg:px-16">
        <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8">
          {PHILOSOPHY_NODES.map((node, idx) => {
            const isOpen = openId === node.id;
            const isHighlighted = highlightedNodeId === node.id;

            return (
              <motion.div
                id={node.id}
                key={node.id}
                initial={{ opacity: 0, y: 30, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                className="h-fit"
              >
                <div
                  className={`bg-[#121212]/80 backdrop-blur-xl border rounded-3xl overflow-hidden transition-all duration-500 ${
                    isHighlighted
                      ? 'border-[#E50914] anchor-highlight shadow-[0_0_40px_rgba(229,9,20,0.3)]'
                      : isOpen
                      ? 'border-[#E50914] shadow-[0_15px_40px_rgba(229,9,20,0.2)]'
                      : 'border-neutral-800 hover:border-neutral-700 hover:shadow-2xl hover:shadow-black/50'
                  }`}
                >
                  {/* Card Cover Image Header */}
                  <div className="relative h-48 sm:h-56 overflow-hidden group">
                    <img
                      src={node.coverImage}
                      alt={node.title}
                      className="w-full h-full object-cover opacity-60 filter contrast-110 group-hover:scale-105 group-hover:opacity-75 transition-all duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/30 to-transparent" />
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-[#E50914] text-white shadow-md">
                        {node.category}
                      </span>
                    </div>

                    {/* Author/Source */}
                    <div className="absolute bottom-3 left-4 right-4">
                      <span className="text-xs text-neutral-400 font-semibold">{node.authorOrSource}</span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6">
                    {/* Title */}
                    <button
                      className="w-full flex items-center justify-between gap-3 text-left group"
                      onClick={() => setOpenId(isOpen ? null : node.id)}
                    >
                      <h3 className="text-xl font-bold text-white group-hover:text-[#E50914] transition-colors">
                        {node.title}
                      </h3>
                      <motion.div
                        animate={{ rotate: isOpen ? 90 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="p-1.5 bg-neutral-900 rounded-full text-neutral-400 group-hover:text-white"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </motion.div>
                    </button>

                    {/* Short Overview */}
                    <p className="text-sm text-neutral-400 mt-3 line-clamp-2 leading-relaxed">
                      {node.overview}
                    </p>

                    {/* Expandable Body */}
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.35 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-6 space-y-5 pt-5 border-t border-neutral-800">
                            {/* Full Overview */}
                            <p className="text-sm text-neutral-300 leading-relaxed font-normal">
                              {node.overview}
                            </p>

                            {/* Quote Block */}
                            <div className="p-5 rounded-2xl bg-red-950/20 border-l-4 border-[#E50914]">
                              <Quote className="w-4 h-4 mb-2 text-[#E50914]" />
                              <p className="text-base italic text-white leading-relaxed">
                                &ldquo;{node.quote}&rdquo;
                              </p>
                            </div>

                            {/* Core Principles */}
                            <div>
                              <span className="text-xs text-neutral-400 font-bold uppercase tracking-wider block mb-3">
                                CORE PRINCIPLES
                              </span>
                              <ul className="space-y-2.5">
                                {node.corePrinciples.map((p, pi) => (
                                  <li key={pi} className="flex items-start gap-3 text-xs sm:text-sm text-neutral-300 leading-relaxed">
                                    <Bookmark className="w-4 h-4 mt-0.5 text-[#E50914] flex-shrink-0" />
                                    <span>{p}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Cross Links */}
                            {node.crossLinks.length > 0 && (
                              <div className="pt-3 border-t border-neutral-800">
                                <span className="text-xs text-neutral-400 font-bold uppercase tracking-wider block mb-3">
                                  CONNECTED TOPICS
                                </span>
                                <div className="space-y-2">
                                  {node.crossLinks.map((link) => (
                                    <button
                                      key={link.id}
                                      onClick={() => onSelectNode(link.targetDomain, link.targetNodeId)}
                                      className="w-full flex items-center justify-between p-3.5 bg-neutral-900 border border-neutral-800 rounded-xl hover:border-[#E50914] transition-all text-left group"
                                    >
                                      <div>
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#E50914] block">
                                          → {link.targetDomain}
                                        </span>
                                        <span className="text-xs font-bold text-white">{link.label}</span>
                                      </div>
                                      <ArrowUpRight className="w-4 h-4 text-neutral-500 group-hover:text-[#E50914] transition-colors" />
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
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
