'use client';

import React, { useState } from 'react';
import { Player } from '@remotion/player';
import { TributeComposition } from './TributeComposition';
import { TRIBUTE_CLIPS } from '@/lib/archive-data';
import { DomainTab } from '@/lib/types';
import { Play, Video, Sparkles, ExternalLink } from 'lucide-react';

interface TributeStudioProps {
  onSelectNode: (domain: DomainTab, nodeId: string) => void;
}

export const TributeStudio: React.FC<TributeStudioProps> = ({ onSelectNode }) => {
  const [selectedClipIndex, setSelectedClipIndex] = useState(0);
  const currentClip = TRIBUTE_CLIPS[selectedClipIndex];

  const getThemeColor = (domain: DomainTab) => {
    switch (domain) {
      case 'cinema':
        return '#0F172A';
      case 'politics':
        return '#E63946';
      case 'philosophy':
        return '#D97706';
      default:
        return '#0F172A';
    }
  };

  return (
    <div id="remotion-studio" className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm my-8">
      {/* Studio Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-mono font-bold text-slate-900 mb-1">
            <Video className="w-4 h-4 text-saffron-600" />
            <span>CLIENT-SIDE REMOTION TRIBUTE ENGINE</span>
          </div>
          <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-slate-900">
            60 FPS Video Timeline Scrubbing Canvas
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 font-light">
            Programmatic video renderer powered by Remotion for frame-by-frame scrubbing without micro-stutters.
          </p>
        </div>
        <div className="flex items-center space-x-2 text-xs font-mono bg-slate-100 px-3.5 py-2 rounded-xl border border-slate-200 text-slate-900 font-bold">
          <Sparkles className="w-4 h-4 text-saffron-600" />
          <span>REMOTION PLAYER V4.0</span>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Remotion Player Canvas Container */}
        <div className="lg:col-span-2 relative rounded-2xl overflow-hidden border-2 border-slate-900 bg-slate-950 shadow-2xl">
          <Player
            component={TributeComposition}
            durationInFrames={180}
            compositionWidth={1280}
            compositionHeight={720}
            fps={30}
            acknowledgeRemotionLicense
            style={{
              width: '100%',
              aspectRatio: '16/9',
            }}
            inputProps={{
              title: currentClip.title,
              era: currentClip.era,
              quoteText: currentClip.quoteText,
              subtitle: currentClip.subtitle,
              videoSrc: currentClip.videoSrc,
              themeColor: getThemeColor(currentClip.domain),
            }}
            controls
            loop
          />
        </div>

        {/* Studio Clip Selector & Controls */}
        <div className="flex flex-col justify-between space-y-4">
          <div>
            <span className="font-mono text-xs text-slate-400 font-bold uppercase tracking-widest block mb-3">
              SELECT ARCHIVAL MONTAGE SEGMENT
            </span>
            <div className="space-y-3 font-mono">
              {TRIBUTE_CLIPS.map((clip, idx) => {
                const isSelected = idx === selectedClipIndex;
                return (
                  <button
                    key={clip.id}
                    onClick={() => setSelectedClipIndex(idx)}
                    className={`w-full text-left p-4 rounded-2xl transition-all duration-200 border ${
                      isSelected
                        ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                        : 'bg-slate-50 text-slate-900 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
                      }`}>
                        {clip.era}
                      </span>
                      {isSelected && (
                        <span className="flex items-center text-[10px] font-bold text-amber-400">
                          <Play className="w-3 h-3 mr-1 fill-amber-400" /> ACTIVE
                        </span>
                      )}
                    </div>
                    <h4 className="font-sans text-sm font-bold mt-1">
                      {clip.title}
                    </h4>
                    <p className={`text-xs mt-1 font-light line-clamp-1 ${
                      isSelected ? 'text-slate-300' : 'text-slate-500'
                    }`}>
                      {clip.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Jump to Deep Node Button */}
          <div className="pt-4 border-t border-slate-200">
            <button
              onClick={() => onSelectNode(currentClip.domain, currentClip.targetNodeId)}
              className="w-full inline-flex items-center justify-center space-x-2 px-4 py-3.5 rounded-xl bg-slate-900 text-white font-bold text-xs uppercase font-mono tracking-wider hover:bg-slate-800 transition-colors shadow-lg"
            >
              <span>DEEP LINK TO ARCHIVAL ENTRY</span>
              <ExternalLink className="w-4 h-4 text-amber-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
