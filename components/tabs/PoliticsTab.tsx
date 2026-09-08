'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { POLITICAL_NODES } from '@/lib/archive-data';
import { DomainTab } from '@/lib/types';
import { Flag, ArrowUpRight, CheckCircle2, Building2 } from 'lucide-react';

interface PoliticsTabProps {
  onSelectNode: (domain: DomainTab, nodeId: string) => void;
  highlightedNodeId: string | null;
}

export const PoliticsTab: React.FC<PoliticsTabProps> = ({
  onSelectNode,
  highlightedNodeId,
}) => {
  return (
    <div className="space-y-12 py-6">
      {/* Politics Tab Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-6">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-mono font-bold text-saffron-600 mb-2">
            <Flag className="w-4 h-4" />
            <span>02 // POLITICS & SOCIAL ACTION (JANA SENA)</span>
          </div>
          <h2 className="font-sans text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Jana Sena Movement & State Leadership
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl font-light">
            From the 2014 foundation address at HICC Hyderabad to the historic 2024 Assembly victory (100% Strike Rate) and Deputy Chief Minister cabinet portfolio.
          </p>
        </div>

        {/* JSP Emblem Stats Card */}
        <div className="bg-saffron-600 text-white p-5 rounded-3xl flex items-center space-x-4 shadow-xl">
          <div className="w-12 h-12 rounded-2xl bg-white text-saffron-600 font-sans text-xl font-extrabold flex items-center justify-center">
            JSP
          </div>
          <div>
            <span className="font-mono text-xs uppercase tracking-wider block opacity-90">
              2024 ASSEMBLY MANDATE
            </span>
            <span className="font-sans text-xl font-bold">
              21 / 21 SEATS WON (100%)
            </span>
          </div>
        </div>
      </div>

      {/* Chronological Political Timeline Stream */}
      <div className="relative border-l-2 border-slate-300 ml-4 sm:ml-8 space-y-12 pl-6 sm:pl-10">
        {POLITICAL_NODES.map((node, idx) => {
          const isHighlighted = highlightedNodeId === node.id;

          return (
            <motion.div
              id={node.id}
              key={node.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`relative rounded-3xl p-6 sm:p-8 transition-all duration-300 ${
                isHighlighted
                  ? 'anchor-highlight bg-slate-100 border-2 border-slate-900 shadow-2xl'
                  : 'glass-panel-card hover:border-slate-900'
              }`}
            >
              {/* Timeline Marker Circle */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-8 w-5 h-5 rounded-full bg-white border-4 border-saffron-600 shadow-md" />

              {/* Node Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div className="flex items-center space-x-3">
                  <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-saffron-600 text-white">
                    {node.eraYear} {node.date ? `// ${node.date}` : ''}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 font-bold px-2 py-0.5 rounded bg-slate-200">
                    {node.milestoneType}
                  </span>
                </div>
                {node.assemblyStats && node.assemblyStats.constituency && (
                  <span className="font-mono text-xs text-slate-900 font-bold flex items-center space-x-1">
                    <Building2 className="w-3.5 h-3.5 text-saffron-600" />
                    <span>CONSTITUENCY: {node.assemblyStats.constituency}</span>
                  </span>
                )}
              </div>

              {/* Title & Summary */}
              <h3 className="font-sans text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {node.title}
              </h3>
              <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed font-light">
                {node.summary}
              </p>

              {/* Typography Hero Quote Block */}
              <div className="my-6 p-5 rounded-2xl bg-white border-l-4 border-saffron-600 shadow-sm">
                <p className="font-serif italic text-base sm:text-lg text-slate-900">
                  "{node.heroQuote}"
                </p>
                <span className="font-mono text-xs text-slate-500 mt-2 block font-bold">
                  — Pawan Kalyan (Jana Senani)
                </span>
              </div>

              {/* Key Takeaways Grid */}
              <div className="space-y-2 mb-6">
                <span className="font-mono text-xs uppercase text-slate-400 font-bold block mb-2">
                  KEY MANIFESTO & STRATEGIC TAKEAWAYS:
                </span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {node.keyTakeaways.map((takeaway, tIdx) => (
                    <div
                      key={tIdx}
                      className="bg-white p-3.5 rounded-xl border border-slate-200 flex items-start space-x-2 text-xs text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-saffron-600 shrink-0 mt-0.5" />
                      <span>{takeaway}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Assembly Stats Panel */}
              {node.assemblyStats && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-white border border-slate-200 mb-6 font-mono text-xs">
                  {node.assemblyStats.seatsContested !== undefined && (
                    <div>
                      <span className="text-slate-400 text-[10px] block font-bold">CONTESTED</span>
                      <span className="text-slate-900 font-bold">{node.assemblyStats.seatsContested}</span>
                    </div>
                  )}
                  {node.assemblyStats.seatsWon !== undefined && (
                    <div>
                      <span className="text-slate-400 text-[10px] block font-bold">SEATS WON</span>
                      <span className="text-saffron-600 font-bold">{node.assemblyStats.seatsWon}</span>
                    </div>
                  )}
                  {node.assemblyStats.voteShare && (
                    <div>
                      <span className="text-slate-400 text-[10px] block font-bold">VOTE SHARE</span>
                      <span className="text-slate-900 font-bold">{node.assemblyStats.voteShare}</span>
                    </div>
                  )}
                  {node.assemblyStats.role && (
                    <div>
                      <span className="text-slate-400 text-[10px] block font-bold">EXECUTIVE ROLE</span>
                      <span className="text-amber-600 font-bold">{node.assemblyStats.role}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Cross-Linking Node Badges */}
              {node.crossLinks.length > 0 && (
                <div className="pt-4 border-t border-slate-200">
                  <span className="text-[10px] font-mono uppercase text-slate-400 tracking-wider block mb-2 font-bold">
                    CROSS-LINKED CINEMA & PHILOSOPHY ANCHORS:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {node.crossLinks.map((link) => (
                      <button
                        key={link.id}
                        onClick={() => onSelectNode(link.targetDomain, link.targetNodeId)}
                        className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 text-left transition-colors group/link font-mono"
                      >
                        <div>
                          <span className="text-[10px] uppercase text-amber-400 font-bold block">
                            TARGET: {link.targetDomain.toUpperCase()}
                          </span>
                          <span className="text-xs font-semibold">{link.label}</span>
                          <p className="text-[11px] text-slate-400 font-light mt-0.5 line-clamp-1">
                            {link.contextSnippet}
                          </p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-amber-400 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
