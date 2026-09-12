'use client';

import React, { useState } from 'react';
import { Player } from '@remotion/player';
import { TributeComposition } from './TributeComposition';
import { TRIBUTE_CLIPS } from '@/lib/archive-data';
import { DomainTab } from '@/lib/types';
import { Play, ExternalLink } from 'lucide-react';

interface TributeStudioProps {
  onSelectNode: (domain: DomainTab, nodeId: string) => void;
}

export const TributeStudio: React.FC<TributeStudioProps> = ({ onSelectNode }) => {
  const [selectedClipIndex, setSelectedClipIndex] = useState(0);
  const currentClip = TRIBUTE_CLIPS[selectedClipIndex];

  return (
    <div id="remotion-studio" className="w-full bg-[#121212] p-6 sm:p-10 rounded-3xl border border-neutral-800 my-8 text-white">
      {/* Studio Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-neutral-800">
        <div>
          <span className="text-[#E50914] text-xs font-bold uppercase tracking-widest block mb-1">
            ARCHIVAL HIGHLIGHT MONTAGE
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl text-white">
            60 FPS Archival Tribute Canvas
          </h2>
          <p className="text-sm text-neutral-400 mt-1">
            Seamless frame-by-frame archival video playback showcasing key moments.
          </p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Remotion Player */}
        <div className="lg:col-span-2 relative rounded-2xl overflow-hidden border border-neutral-800 bg-black shadow-2xl">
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
              themeColor: '#E50914',
            }}
            controls
            loop
          />
        </div>

        {/* Clip List & Controls */}
        <div className="flex flex-col justify-between space-y-6">
          <div>
            <span className="text-xs text-neutral-400 font-bold uppercase tracking-wider block mb-4">
              Select Montage Segment
            </span>
            <div className="space-y-3">
              {TRIBUTE_CLIPS.map((clip, idx) => {
                const isSelected = idx === selectedClipIndex;
                return (
                  <button
                    key={clip.id}
                    onClick={() => setSelectedClipIndex(idx)}
                    className={`w-full text-left p-4 rounded-2xl transition-all duration-200 border ${
                      isSelected
                        ? 'bg-[#E50914] text-white border-[#E50914] shadow-lg shadow-red-900/30'
                        : 'bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-neutral-800 text-neutral-400'
                      }`}>
                        {clip.era}
                      </span>
                      {isSelected && (
                        <span className="flex items-center text-[10px] font-bold text-white">
                          <Play className="w-3 h-3 mr-1 fill-white" /> ACTIVE
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-bold mt-1">
                      {clip.title}
                    </h4>
                    <p className={`text-xs mt-1 line-clamp-1 ${
                      isSelected ? 'text-white/80' : 'text-neutral-500'
                    }`}>
                      {clip.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Deep Link Button */}
          <div className="pt-4 border-t border-neutral-800">
            <button
              onClick={() => onSelectNode(currentClip.domain, currentClip.targetNodeId)}
              className="w-full inline-flex items-center justify-center space-x-2 px-6 py-4 rounded-2xl bg-white text-black hover:bg-[#E50914] hover:text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg"
            >
              <span>View Related Entry</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
