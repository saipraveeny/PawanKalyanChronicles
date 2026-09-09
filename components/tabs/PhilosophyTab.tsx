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

const CATEGORY_COLORS: Record<string, { primary: string; glow: string; bg: string }> = {
  literature:  { primary: '#c084fc', glow: 'rgba(192,132,252,0.5)', bg: 'rgba(192,132,252,0.08)' },
  poetry:      { primary: '#f472b6', glow: 'rgba(244,114,182,0.5)', bg: 'rgba(244,114,182,0.08)' },
  philosophy:  { primary: '#67e8f9', glow: 'rgba(103,232,249,0.5)', bg: 'rgba(103,232,249,0.08)' },
  martial:     { primary: '#4ade80', glow: 'rgba(74,222,128,0.5)',  bg: 'rgba(74,222,128,0.08)' },
  agriculture: { primary: '#86efac', glow: 'rgba(134,239,172,0.5)', bg: 'rgba(134,239,172,0.08)' },
  revolution:  { primary: '#fb923c', glow: 'rgba(251,146,60,0.5)',  bg: 'rgba(251,146,60,0.08)' },
};

function getCategoryStyle(category: string) {
  const key = Object.keys(CATEGORY_COLORS).find((k) => category.toLowerCase().includes(k));
  return CATEGORY_COLORS[key ?? 'philosophy'];
}

export const PhilosophyTab: React.FC<PhilosophyTabProps> = ({ onSelectNode, highlightedNodeId }) => {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div
      className="relative min-h-screen"
      style={{
        background: 'linear-gradient(160deg, #04050a 0%, #070818 50%, #060a16 100%)',
      }}
    >
      {/* Ink splatter ambient effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${200 + i * 80}px`,
              height: `${200 + i * 80}px`,
              left: `${(i * 17) % 90}%`,
              top: `${(i * 23) % 80}%`,
              background: `radial-gradient(circle, ${
                ['rgba(192,132,252,0.03)', 'rgba(103,232,249,0.02)', 'rgba(244,114,182,0.02)',
                 'rgba(74,222,128,0.02)', 'rgba(251,146,60,0.02)', 'rgba(192,132,252,0.02)'][i]
              } 0%, transparent 70%)`,
              transform: 'translate(-50%, -50%)',
            }}
            animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 6 + i * 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(192,132,252,0.8), rgba(103,232,249,0.6), transparent)',
          boxShadow: '0 0 30px rgba(192,132,252,0.3)',
        }}
      />

      <div className="relative z-10 px-4 sm:px-8 py-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(192,132,252,0.15)', border: '1px solid rgba(192,132,252,0.3)' }}
              >
                <BookOpen className="w-4 h-4 text-purple-400" />
              </div>
              <span className="text-[11px] font-mono text-white/30 tracking-[0.25em]">
                03 // PHILOSOPHICAL LIBRARY & IDEOLOGICAL ROOTS
              </span>
            </div>
            <h2
              className="text-3xl sm:text-4xl font-black text-white tracking-tight"
              style={{
                fontFamily: "'Playfair Display', serif",
                textShadow: '0 0 40px rgba(192,132,252,0.15)',
              }}
            >
              Private Library & Ideological Roots
            </h2>
            <p className="text-sm text-white/40 mt-1.5 max-w-xl font-light">
              Literary influences, martial philosophy, and agrarian ethics that shaped the man.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3 p-4 rounded-2xl flex-shrink-0"
            style={{
              background: 'rgba(192,132,252,0.08)',
              border: '1px solid rgba(192,132,252,0.2)',
            }}
          >
            <Feather className="w-5 h-5 text-purple-400" />
            <div>
              <span className="text-[10px] font-mono text-purple-400/70 tracking-widest block">DOCTRINE</span>
              <span className="text-sm font-bold text-white">Prashninchadam</span>
            </div>
          </motion.div>
        </div>

        {/* Masonry-style grid of philosophy cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PHILOSOPHY_NODES.map((node, idx) => {
            const style = getCategoryStyle(node.category);
            const isOpen = openId === node.id;
            const isHighlighted = highlightedNodeId === node.id;

            return (
              <motion.div
                id={node.id}
                key={node.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <div
                  className="rounded-2xl overflow-hidden transition-all duration-300"
                  style={{
                    background: isOpen
                      ? 'rgba(12,14,26,0.99)'
                      : 'rgba(7,9,18,0.8)',
                    border: isHighlighted
                      ? `2px solid ${style.primary}`
                      : isOpen
                      ? `1px solid ${style.primary}50`
                      : '1px solid rgba(255,255,255,0.06)',
                    boxShadow: isOpen ? `0 0 50px ${style.glow}15` : 'none',
                  }}
                >
                  {/* Card cover image strip */}
                  <div
                    className="relative overflow-hidden"
                    style={{ height: isOpen ? '140px' : '100px', transition: 'height 0.4s ease' }}
                  >
                    <img
                      src={node.coverImage}
                      alt={node.title}
                      className="w-full h-full object-cover"
                      style={{ filter: 'brightness(0.4) saturate(0.7)', objectPosition: 'center top' }}
                    />
                    {/* Color overlay */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(to right, ${style.bg}, transparent), linear-gradient(to top, rgba(7,9,18,0.9) 0%, transparent 60%)`,
                      }}
                    />
                    {/* Category badge */}
                    <div className="absolute top-3 left-4">
                      <span
                        className="text-[10px] font-mono font-bold px-3 py-1 rounded-full"
                        style={{
                          color: style.primary,
                          background: `${style.primary}15`,
                          border: `1px solid ${style.primary}40`,
                          backdropFilter: 'blur(8px)',
                        }}
                      >
                        {node.category.toUpperCase()}
                      </span>
                    </div>
                    {/* Author */}
                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                      <span className="text-[11px] font-mono text-white/50">{node.authorOrSource}</span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5">
                    {/* Title row */}
                    <button
                      className="w-full flex items-center justify-between gap-3 text-left group"
                      onClick={() => setOpenId(isOpen ? null : node.id)}
                    >
                      <h3
                        className="text-lg font-bold text-white/90 group-hover:text-white transition-colors"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {node.title}
                      </h3>
                      <motion.div
                        animate={{ rotate: isOpen ? 90 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronRight className="w-4 h-4 text-white/30" />
                      </motion.div>
                    </button>

                    {/* Always visible overview snippet */}
                    <p className="text-xs text-white/40 font-light mt-2 line-clamp-2 leading-relaxed">
                      {node.overview}
                    </p>

                    {/* Expandable section */}
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 space-y-4">
                            {/* Full overview */}
                            <p className="text-sm text-white/60 font-light leading-relaxed">{node.overview}</p>

                            {/* Quote block */}
                            <div
                              className="p-4 rounded-xl relative"
                              style={{
                                background: style.bg,
                                borderLeft: `3px solid ${style.primary}`,
                              }}
                            >
                              <Quote className="w-4 h-4 mb-2" style={{ color: style.primary }} />
                              <p
                                className="text-sm italic text-white/75 leading-relaxed"
                                style={{ fontFamily: "'Playfair Display', serif" }}
                              >
                                &ldquo;{node.quote}&rdquo;
                              </p>
                            </div>

                            {/* Core principles */}
                            <div>
                              <span className="text-[10px] font-mono text-white/25 tracking-widest block mb-2">
                                CORE PRINCIPLES
                              </span>
                              <ul className="space-y-2">
                                {node.corePrinciples.map((p, pi) => (
                                  <motion.li
                                    key={pi}
                                    initial={{ opacity: 0, x: -8 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: pi * 0.05 }}
                                    className="flex items-start gap-2.5 text-xs text-white/55 font-light leading-relaxed"
                                  >
                                    <Bookmark className="w-3 h-3 mt-0.5 flex-shrink-0" style={{ color: style.primary }} />
                                    {p}
                                  </motion.li>
                                ))}
                              </ul>
                            </div>

                            {/* Cross links */}
                            {node.crossLinks.length > 0 && (
                              <div>
                                <span className="text-[10px] font-mono text-white/25 tracking-widest block mb-2">
                                  CROSS-DOMAIN LINKS
                                </span>
                                <div className="space-y-2">
                                  {node.crossLinks.map((link) => (
                                    <motion.button
                                      key={link.id}
                                      whileHover={{ scale: 1.02, x: 3 }}
                                      whileTap={{ scale: 0.98 }}
                                      onClick={() => onSelectNode(link.targetDomain, link.targetNodeId)}
                                      className="w-full flex items-center justify-between p-3 rounded-xl text-left group"
                                      style={{
                                        background: 'rgba(255,255,255,0.03)',
                                        border: '1px solid rgba(255,255,255,0.07)',
                                      }}
                                    >
                                      <div>
                                        <span
                                          className="text-[9px] font-mono font-bold tracking-wider block mb-0.5"
                                          style={{
                                            color:
                                              link.targetDomain === 'cinema'
                                                ? '#34d399'
                                                : link.targetDomain === 'politics'
                                                ? '#fb923c'
                                                : '#c084fc',
                                          }}
                                        >
                                          → {link.targetDomain.toUpperCase()}
                                        </span>
                                        <span className="text-xs text-white/65 font-medium">{link.label}</span>
                                      </div>
                                      <ArrowUpRight className="w-3.5 h-3.5 text-white/20 group-hover:text-white/60 transition-colors" />
                                    </motion.button>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Bottom glow accent */}
                  {isOpen && (
                    <div
                      className="h-px mx-5 mb-1"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${style.primary}60, transparent)`,
                      }}
                    />
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
