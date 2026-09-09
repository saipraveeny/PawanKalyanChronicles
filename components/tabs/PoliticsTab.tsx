'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { POLITICAL_NODES } from '@/lib/archive-data';
import { DomainTab } from '@/lib/types';
import {
  Flag,
  ArrowUpRight,
  CheckCircle2,
  Building2,
  Zap,
  Shield,
  ChevronDown,
  ChevronUp,
  Vote,
  Landmark,
} from 'lucide-react';

interface PoliticsTabProps {
  onSelectNode: (domain: DomainTab, nodeId: string) => void;
  highlightedNodeId: string | null;
}

const MILESTONE_CONFIG: Record<string, { color: string; glow: string; icon: React.ElementType; label: string }> = {
  foundation:   { color: '#f97316', glow: 'rgba(249,115,22,0.5)',  icon: Flag,    label: 'FOUNDATION' },
  protest:      { color: '#ef4444', glow: 'rgba(239,68,68,0.5)',   icon: Zap,     label: 'PROTEST' },
  advocacy:     { color: '#a78bfa', glow: 'rgba(167,139,250,0.5)', icon: Shield,  label: 'ADVOCACY' },
  election:     { color: '#34d399', glow: 'rgba(52,211,153,0.5)',  icon: Vote,    label: 'ELECTION' },
  alliance:     { color: '#38bdf8', glow: 'rgba(56,189,248,0.5)', icon: Building2, label: 'ALLIANCE' },
  victory:      { color: '#fbbf24', glow: 'rgba(251,191,36,0.5)', icon: Landmark, label: 'VICTORY' },
  appointment:  { color: '#fbbf24', glow: 'rgba(251,191,36,0.5)', icon: Landmark, label: 'CABINET' },
};

function getMilestoneConfig(type: string) {
  return MILESTONE_CONFIG[type] || MILESTONE_CONFIG['foundation'];
}

export const PoliticsTab: React.FC<PoliticsTabProps> = ({ onSelectNode, highlightedNodeId }) => {
  const [expandedId, setExpandedId] = useState<string | null>(POLITICAL_NODES[0]?.id ?? null);

  return (
    <div
      className="relative min-h-screen"
      style={{
        background: 'linear-gradient(160deg, #030508 0%, #060c16 50%, #080f1e 100%)',
      }}
    >
      {/* Ambient grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(249,115,22,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.4) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Top glow */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(249,115,22,0.8), transparent)',
          boxShadow: '0 0 30px rgba(249,115,22,0.4)',
        }}
      />

      <div className="relative z-10 px-4 sm:px-8 py-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(249,115,22,0.15)', border: '1px solid rgba(249,115,22,0.3)' }}
              >
                <Flag className="w-4 h-4 text-orange-400" />
              </div>
              <span className="text-[11px] font-mono text-white/30 tracking-[0.25em]">
                02 // JANA SENA POLITICAL COMMAND
              </span>
            </div>
            <h2
              className="text-3xl sm:text-4xl font-black text-white tracking-tight"
              style={{
                fontFamily: "'Playfair Display', serif",
                textShadow: '0 0 40px rgba(249,115,22,0.2)',
              }}
            >
              Jana Sena Movement & State Leadership
            </h2>
            <p className="text-sm text-white/40 mt-1.5 max-w-xl font-light">
              From 2014 foundation to historic 2024 landslide — the complete political chronicle.
            </p>
          </div>

          {/* Live stats card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="flex-shrink-0 p-5 rounded-2xl"
            style={{
              background: 'linear-gradient(135deg, rgba(249,115,22,0.15), rgba(251,191,36,0.08))',
              border: '1px solid rgba(249,115,22,0.3)',
              boxShadow: '0 0 40px rgba(249,115,22,0.1)',
            }}
          >
            <div className="text-[10px] font-mono text-orange-400/70 tracking-widest mb-1">2024 MANDATE</div>
            <div className="text-2xl font-black text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
              21 / 21
            </div>
            <div className="text-xs font-mono text-orange-400 font-bold">SEATS — 100% STRIKE RATE</div>
          </motion.div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-4 sm:left-8 top-0 bottom-0 w-px"
            style={{
              background:
                'linear-gradient(to bottom, transparent, rgba(249,115,22,0.5), rgba(251,191,36,0.5), rgba(56,189,248,0.5), transparent)',
            }}
          />

          <div className="space-y-5 pl-16 sm:pl-24">
            {POLITICAL_NODES.map((node, idx) => {
              const cfg = getMilestoneConfig(node.milestoneType);
              const Icon = cfg.icon;
              const isExpanded = expandedId === node.id;
              const isHighlighted = highlightedNodeId === node.id;

              return (
                <motion.div
                  id={node.id}
                  key={node.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Node marker on line */}
                  <div
                    className="absolute flex items-center justify-center"
                    style={{
                      left: idx % 2 === 0 ? '8px' : '8px',
                      transform: 'translateX(-50%)',
                      width: '32px',
                      height: '32px',
                    }}
                  >
                    <motion.div
                      animate={
                        isHighlighted
                          ? { boxShadow: [`0 0 15px ${cfg.glow}`, `0 0 35px ${cfg.glow}`, `0 0 15px ${cfg.glow}`] }
                          : {}
                      }
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="w-8 h-8 rounded-full flex items-center justify-center"
                      style={{
                        background: isExpanded ? cfg.color : `${cfg.color}20`,
                        border: `2px solid ${cfg.color}`,
                        boxShadow: isExpanded ? `0 0 20px ${cfg.glow}` : 'none',
                      }}
                    >
                      <Icon className="w-3.5 h-3.5" style={{ color: isExpanded ? '#000' : cfg.color }} />
                    </motion.div>
                  </div>

                  {/* Card */}
                  <div
                    className="rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer"
                    style={{
                      background: isExpanded
                        ? 'rgba(15,20,35,0.98)'
                        : 'rgba(8,12,24,0.7)',
                      border: isExpanded
                        ? `1px solid ${cfg.color}50`
                        : '1px solid rgba(255,255,255,0.07)',
                      boxShadow: isExpanded ? `0 0 40px ${cfg.glow}15` : 'none',
                    }}
                    onClick={() => setExpandedId(isExpanded ? null : node.id)}
                  >
                    {/* Card header */}
                    <div className="flex items-center justify-between px-5 py-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full flex-shrink-0"
                          style={{
                            color: cfg.color,
                            background: `${cfg.color}15`,
                            border: `1px solid ${cfg.color}40`,
                          }}
                        >
                          {node.eraYear}
                        </span>
                        <span
                          className="text-[9px] font-mono font-bold px-2 py-0.5 rounded tracking-wider flex-shrink-0"
                          style={{ color: cfg.color, background: `${cfg.color}10` }}
                        >
                          {cfg.label}
                        </span>
                        <h3 className="font-bold text-white text-sm truncate">{node.title}</h3>
                      </div>
                      <div className="flex-shrink-0 ml-3">
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 text-white/40" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-white/40" />
                        )}
                      </div>
                    </div>

                    {/* Expanded content */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 space-y-5">
                            {/* Divider */}
                            <div className="h-px" style={{ background: `${cfg.color}25` }} />

                            {/* Summary */}
                            <p className="text-sm text-white/60 leading-relaxed font-light">{node.summary}</p>

                            {/* Hero quote */}
                            <div
                              className="p-4 rounded-xl relative overflow-hidden"
                              style={{
                                background: `${cfg.color}08`,
                                borderLeft: `3px solid ${cfg.color}`,
                              }}
                            >
                              {/* Animated accent */}
                              <motion.div
                                className="absolute top-0 left-0 bottom-0 w-px"
                                style={{ background: cfg.color, boxShadow: `0 0 8px ${cfg.glow}` }}
                                animate={{ opacity: [0.5, 1, 0.5] }}
                                transition={{ duration: 2, repeat: Infinity }}
                              />
                              <p
                                className="text-sm sm:text-base italic text-white/80 font-light leading-relaxed pl-2"
                                style={{ fontFamily: "'Playfair Display', serif" }}
                              >
                                &ldquo;{node.heroQuote}&rdquo;
                              </p>
                              <span className="text-[11px] font-mono mt-2 block pl-2" style={{ color: cfg.color }}>
                                — Pawan Kalyan, {node.date}
                              </span>
                            </div>

                            {/* Key takeaways */}
                            <div>
                              <span className="text-[10px] font-mono text-white/25 tracking-widest block mb-2.5">
                                KEY TAKEAWAYS
                              </span>
                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                                {node.keyTakeaways.map((t, ti) => (
                                  <motion.div
                                    key={ti}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: ti * 0.06 }}
                                    className="flex items-start gap-2.5 p-3 rounded-xl"
                                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                                  >
                                    <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: cfg.color }} />
                                    <span className="text-xs text-white/60 font-light leading-relaxed">{t}</span>
                                  </motion.div>
                                ))}
                              </div>
                            </div>

                            {/* Assembly stats */}
                            {node.assemblyStats && (
                              <div
                                className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl"
                                style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}
                              >
                                {[
                                  { label: 'CONTESTED', value: node.assemblyStats.seatsContested },
                                  { label: 'SEATS WON', value: node.assemblyStats.seatsWon },
                                  { label: 'VOTE SHARE', value: node.assemblyStats.voteShare },
                                  { label: 'ROLE', value: node.assemblyStats.role },
                                ].filter(({ value }) => value !== undefined && value !== '').map(({ label, value }) => (
                                  <div key={label}>
                                    <span className="text-[9px] font-mono text-white/25 tracking-widest block mb-0.5">{label}</span>
                                    <span
                                      className="text-sm font-bold"
                                      style={{ color: label === 'SEATS WON' || label === 'ROLE' ? cfg.color : 'rgba(255,255,255,0.8)' }}
                                    >
                                      {String(value)}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* Cross links */}
                            {node.crossLinks.length > 0 && (
                              <div>
                                <span className="text-[10px] font-mono text-white/25 tracking-widest block mb-2">
                                  CROSS-DOMAIN LINKS
                                </span>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                  {node.crossLinks.map((link) => (
                                    <motion.button
                                      key={link.id}
                                      whileHover={{ scale: 1.02, x: 3 }}
                                      whileTap={{ scale: 0.98 }}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        onSelectNode(link.targetDomain, link.targetNodeId);
                                      }}
                                      className="flex items-center justify-between p-3.5 rounded-xl text-left group"
                                      style={{
                                        background: 'rgba(255,255,255,0.03)',
                                        border: '1px solid rgba(255,255,255,0.08)',
                                      }}
                                    >
                                      <div>
                                        <span
                                          className="text-[9px] font-mono font-bold block mb-1 tracking-wider"
                                          style={{
                                            color: link.targetDomain === 'cinema' ? '#34d399' : '#a78bfa',
                                          }}
                                        >
                                          → {link.targetDomain.toUpperCase()}
                                        </span>
                                        <span className="text-xs text-white/70 font-medium block">{link.label}</span>
                                        <span className="text-[11px] text-white/30 font-light line-clamp-1 mt-0.5">{link.contextSnippet}</span>
                                      </div>
                                      <ArrowUpRight className="w-4 h-4 text-white/20 group-hover:text-white/60 transition-colors flex-shrink-0 ml-2" />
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
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
