'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Music, ExternalLink } from 'lucide-react';

interface MediaModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  url: string;
  type: 'trailer' | 'music';
}

function extractYouTubeId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) {
      return parsed.pathname.slice(1) || null;
    }
    const v = parsed.searchParams.get('v');
    if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
    const embedMatch = parsed.pathname.match(/\/embed\/([a-zA-Z0-9_-]{11})/);
    if (embedMatch) return embedMatch[1];
  } catch {
    return null;
  }
  return null;
}

export const MediaModal: React.FC<MediaModalProps> = ({
  isOpen,
  onClose,
  title,
  url,
  type,
}) => {
  const videoId = extractYouTubeId(url);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl glass-surface p-5 sm:p-7 rounded-[28px] text-white shadow-[0_30px_100px_rgba(0,0,0,0.9)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center space-x-3.5">
                <div className="p-3 rounded-2xl bg-gradient-to-br from-[#E50914] to-[#991B1B] text-white shadow-[0_8px_20px_rgba(229,9,20,0.4)]">
                  {type === 'trailer' ? (
                    <Play className="w-5 h-5 fill-white" />
                  ) : (
                    <Music className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <span className="text-[11px] text-[#E50914] font-bold uppercase tracking-[0.2em] block">
                    {type === 'trailer' ? 'Official Trailer' : 'Official Soundtrack & Jukebox'}
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl text-white tracking-wide leading-tight mt-0.5">
                    {title}
                  </h3>
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Close modal"
                className="p-2.5 rounded-full bg-white/[0.06] border border-white/10 text-neutral-300 hover:text-white hover:bg-[#E50914] hover:border-[#E50914] transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Embedded Official YouTube Player */}
            <div className="my-5 aspect-video bg-black rounded-2xl border border-white/10 overflow-hidden relative shadow-2xl">
              {videoId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
                  title={`${title} ${type === 'trailer' ? 'Official Trailer' : 'Official Music'}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#E50914] text-white flex items-center justify-center shadow-xl shadow-red-900/40">
                    {type === 'trailer' ? (
                      <Play className="w-8 h-8 fill-white ml-1" />
                    ) : (
                      <Music className="w-8 h-8" />
                    )}
                  </div>
                  <h4 className="text-xl font-bold text-white">
                    Open {title} {type === 'trailer' ? 'Official Trailer' : 'Official Soundtrack'}
                  </h4>
                </div>
              )}
            </div>

            {/* Footer with Direct Official YouTube Link */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-white text-black hover:bg-[#E50914] hover:text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg"
              >
                <span>Open Official Video on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-white/[0.07] hover:bg-white/[0.15] border border-white/10 text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
