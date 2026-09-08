'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { PHILOSOPHY_NODES } from '@/lib/archive-data';
import { DomainTab } from '@/lib/types';
import { BookOpen, ArrowUpRight, Quote, Bookmark, Feather } from 'lucide-react';

interface PhilosophyTabProps {
  onSelectNode: (domain: DomainTab, nodeId: string) => void;
  highlightedNodeId: string | null;
}

export const PhilosophyTab: React.FC<PhilosophyTabProps> = ({
  onSelectNode,
  highlightedNodeId,
}) => {
  return (
    <div className="space-y-12 py-6">
      {/* Philosophy Tab Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-6">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-mono font-bold text-slate-900 mb-2">
            <BookOpen className="w-4 h-4 text-amber-600" />
            <span>03 // PERSONAL PHILOSOPHY & READING ROOM</span>
          </div>
          <h2 className="font-sans text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Private Library & Ideological Roots
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl font-light">
            Spacious digital reading room detailing literary influences (Gunturu Seshendra Sharma, Sri Sri, Shaheed Bhagat Singh, Che Guevara), Shotokan martial arts background, and zero-budget organic agriculture.
          </p>
        </div>

        <div className="bg-slate-900 text-white p-5 rounded-3xl flex items-center space-x-3 shadow-xl">
          <Feather className="w-6 h-6 text-amber-400" />
          <div>
            <span className="font-mono text-xs font-bold text-amber-400 block uppercase">
              PRASHNINCHADAM DOCTRINE
            </span>
            <span className="font-sans text-sm font-semibold">
              Rooted in Progressive Literary Courage
            </span>
          </div>
        </div>
      </div>

      {/* Editorial Reading Room Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PHILOSOPHY_NODES.map((node, idx) => {
          const isHighlighted = highlightedNodeId === node.id;

          return (
            <motion.div
              id={node.id}
              key={node.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 ${
                isHighlighted
                  ? 'anchor-highlight bg-slate-50 border-2 border-slate-900 shadow-2xl'
                  : 'glass-panel-card hover:border-slate-900'
              }`}
            >
              {/* Card Cover Image */}
              <div className="relative h-48 sm:h-56 overflow-hidden bg-slate-100">
                <img
                  src={node.coverImage}
                  alt={node.title}
                  className="w-full h-full object-cover filter contrast-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="font-mono text-[10px] uppercase font-bold px-3 py-1 rounded-full bg-white/95 text-slate-900 shadow-md">
                    {node.category.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Body Content */}
              <div className="p-6 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs text-slate-500">
                      AUTHOR / SOURCE: <strong className="text-slate-900 font-bold">{node.authorOrSource}</strong>
                    </span>
                  </div>
                  <h3 className="font-sans text-2xl font-bold text-slate-900 tracking-tight">
                    {node.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-light mt-3 leading-relaxed">
                    {node.overview}
                  </p>

                  {/* Curated Quote */}
                  <div className="my-6 p-4 rounded-2xl bg-white border-l-4 border-slate-900 shadow-sm flex items-start space-x-3">
                    <Quote className="w-5 h-5 text-slate-900 shrink-0 mt-1 opacity-70" />
                    <p className="font-serif italic text-xs sm:text-sm text-slate-900 leading-normal">
                      "{node.quote}"
                    </p>
                  </div>

                  {/* Core Principles */}
                  <div className="space-y-2">
                    <span className="font-mono text-[10px] uppercase text-slate-400 tracking-wider block font-bold">
                      CORE IDEOLOGICAL PRINCIPLES:
                    </span>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {node.corePrinciples.map((p, pIdx) => (
                        <li key={pIdx} className="flex items-center space-x-2">
                          <Bookmark className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Cross-Linking Node Buttons */}
                {node.crossLinks.length > 0 && (
                  <div className="pt-4 border-t border-slate-200 space-y-2 font-mono">
                    <span className="text-[10px] uppercase text-slate-400 tracking-wider block font-bold">
                      DEEP-LINKED DOMAIN NODES:
                    </span>
                    {node.crossLinks.map((link) => (
                      <button
                        key={link.id}
                        onClick={() => onSelectNode(link.targetDomain, link.targetNodeId)}
                        className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-900 text-white hover:bg-slate-800 text-left transition-colors group/link"
                      >
                        <div>
                          <span className="text-[10px] uppercase text-amber-400 font-bold block">
                            JUMP TO {link.targetDomain.toUpperCase()}
                          </span>
                          <span className="text-xs font-semibold">{link.label}</span>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-amber-400 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
