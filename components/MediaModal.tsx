'use client';

import React from 'react';
import { X, Play, Music, ExternalLink } from 'lucide-react';

interface MediaModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  url: string;
  type: 'trailer' | 'music';
}

export const MediaModal: React.FC<MediaModalProps> = ({
  isOpen,
  onClose,
  title,
  url,
  type,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-3xl bg-[#121212] p-6 sm:p-8 rounded-3xl border border-neutral-800 shadow-2xl text-white">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-2xl bg-[#E50914] text-white">
              {type === 'trailer' ? <Play className="w-5 h-5 fill-white" /> : <Music className="w-5 h-5" />}
            </div>
            <div>
              <span className="text-xs text-[#E50914] font-bold uppercase tracking-wider block">
                {type === 'trailer' ? 'Official Trailer' : 'Official Music Track'}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white mt-0.5">{title}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-neutral-900 text-neutral-400 hover:text-white hover:bg-[#E50914] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body Player */}
        <div className="my-6 aspect-video bg-black rounded-2xl border border-neutral-800 flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#E50914] text-white flex items-center justify-center mx-auto shadow-xl shadow-red-900/40 animate-pulse">
              {type === 'trailer' ? <Play className="w-8 h-8 fill-white ml-1" /> : <Music className="w-8 h-8" />}
            </div>
            <h4 className="text-xl font-bold text-white">
              Watch {title} {type === 'trailer' ? 'Trailer' : 'Track'}
            </h4>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-2xl bg-white text-black hover:bg-[#E50914] hover:text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg"
            >
              <span>Play on YouTube</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="pt-4 border-t border-neutral-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-3 rounded-xl bg-neutral-900 text-white text-xs font-bold hover:bg-neutral-800 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
