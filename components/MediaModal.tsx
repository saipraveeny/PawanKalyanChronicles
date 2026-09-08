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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
      <div className="relative w-full max-w-3xl bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-slate-900 text-white">
              {type === 'trailer' ? <Play className="w-5 h-5 fill-white" /> : <Music className="w-5 h-5" />}
            </div>
            <div>
              <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest font-bold block">
                {type === 'trailer' ? 'CINEMATIC TRAILER PREVIEW' : 'OFFICIAL SOUNDTRACK STREAM'}
              </span>
              <h3 className="font-sans text-xl font-bold text-slate-900">{title}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body Stream Player */}
        <div className="my-6 aspect-video bg-slate-950 rounded-2xl border border-slate-900 flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <div className="w-16 h-16 rounded-full bg-white text-slate-900 flex items-center justify-center mx-auto shadow-xl animate-pulse">
              {type === 'trailer' ? <Play className="w-8 h-8 fill-slate-900 ml-1" /> : <Music className="w-8 h-8" />}
            </div>
            <h4 className="font-sans text-2xl font-bold text-white">
              Streaming Archival {type.toUpperCase()} Data
            </h4>
            <p className="text-xs font-mono text-slate-400 max-w-md mx-auto">
              Source URL: <span className="text-amber-400">{url}</span>
            </p>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-white text-slate-900 font-mono text-xs font-bold uppercase tracking-wider hover:bg-slate-100 transition-colors shadow-lg"
            >
              <span>OPEN EXTERNAL MEDIA PLAYER</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="pt-4 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-mono text-xs font-bold hover:bg-slate-800 transition-colors"
          >
            CLOSE PREVIEW
          </button>
        </div>
      </div>
    </div>
  );
};
