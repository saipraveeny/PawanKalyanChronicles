'use client';

import React from 'react';
import {
  AbsoluteFill,
  Video,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';

export interface TributeCompositionProps {
  title: string;
  era: string;
  quoteText: string;
  subtitle: string;
  videoSrc: string;
  themeColor: string;
}

export const TributeComposition: React.FC<TributeCompositionProps> = ({
  title,
  era,
  quoteText,
  subtitle,
  videoSrc,
  themeColor = '#E5B869',
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Animations
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const titleY = interpolate(frame, [0, 25], [30, 0], { extrapolateRight: 'clamp' });

  const quoteOpacity = interpolate(frame, [30, 50], [0, 1], { extrapolateRight: 'clamp' });
  const quoteY = interpolate(frame, [30, 55], [20, 0], { extrapolateRight: 'clamp' });

  const pulseScale = spring({
    frame: frame % 60,
    fps,
    config: { damping: 12 },
  });

  return (
    <AbsoluteFill className="bg-graphite-950 text-white font-sans overflow-hidden">
      {/* Background Video Stream */}
      <Video
        src={videoSrc}
        className="w-full h-full object-cover opacity-60 filter contrast-110"
        startFrom={0}
        endAt={durationInFrames}
      />

      {/* Dark Vignette & Gradient Overlay */}
      <AbsoluteFill className="bg-gradient-to-t from-graphite-950 via-graphite-950/60 to-transparent" />
      <AbsoluteFill className="bg-gradient-to-r from-graphite-950/80 via-transparent to-graphite-950/80" />

      {/* Frame Counter & Timecode Overlay */}
      <div className="absolute top-4 left-6 right-6 flex items-center justify-between font-mono text-xs text-slate-300 z-20 border-b border-white/10 pb-3">
        <div className="flex items-center space-x-2">
          <span
            className="w-2.5 h-2.5 rounded-full animate-ping"
            style={{ backgroundColor: themeColor }}
          />
          <span className="uppercase tracking-widest font-bold">REMOTION ARCHIVAL RENDER ENGINE</span>
        </div>
        <div className="flex items-center space-x-4">
          <span>FRAME: {frame} / {durationInFrames}</span>
          <span>FPS: {fps}</span>
          <span className="px-2 py-0.5 rounded bg-white/10 font-bold">GPU ACCELERATED</span>
        </div>
      </div>

      {/* Cinematic Center Text Overlay */}
      <div className="absolute inset-0 flex flex-col justify-end p-8 sm:p-12 z-20 max-w-4xl">
        {/* Era Tag */}
        <div
          style={{ opacity: titleOpacity, transform: `translateY(${titleY}px)` }}
          className="mb-2"
        >
          <span
            className="inline-block px-3 py-1 rounded text-xs font-mono font-bold uppercase tracking-wider bg-black/60 border"
            style={{ borderColor: themeColor, color: themeColor }}
          >
            {era}
          </span>
        </div>

        {/* Title */}
        <h2
          style={{ opacity: titleOpacity, transform: `translateY(${titleY}px)` }}
          className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-slate-100 drop-shadow-lg"
        >
          {title}
        </h2>

        {/* Subtitle */}
        <p
          style={{ opacity: titleOpacity, transform: `translateY(${titleY}px)` }}
          className="text-slate-300 text-sm sm:text-base mt-2 font-light"
        >
          {subtitle}
        </p>

        {/* Quote Card */}
        <div
          style={{
            opacity: quoteOpacity,
            transform: `translateY(${quoteY}px)`,
            borderColor: themeColor,
          }}
          className="mt-6 p-5 rounded-xl bg-black/75 backdrop-blur-md border-l-4 shadow-2xl"
        >
          <p className="font-serif italic text-base sm:text-xl text-slate-100 leading-snug">
            "{quoteText}"
          </p>
          <div className="mt-3 flex items-center justify-between text-xs font-mono text-slate-400">
            <span>PAWAN KALYAN ARCHIVAL TRANSCRIPT</span>
            <span className="text-slate-500">DIGITAL MUSEUM MASTER</span>
          </div>
        </div>
      </div>

      {/* Audio Waveform Visualizer Simulation */}
      <div className="absolute bottom-6 right-8 flex items-end space-x-1 z-20 h-10">
        {[40, 75, 55, 90, 30, 85, 60, 95, 45, 70].map((h, idx) => {
          const dynamicHeight = Math.sin((frame + idx * 5) * 0.1) * 20 + h * 0.4;
          return (
            <div
              key={idx}
              className="w-1.5 rounded-t"
              style={{
                height: `${Math.max(10, dynamicHeight)}px`,
                backgroundColor: themeColor,
                opacity: 0.8,
              }}
            />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
