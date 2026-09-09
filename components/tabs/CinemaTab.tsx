'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { CINEMA_NODES, AWARDS_DATASET } from '@/lib/archive-data';
import { CinemaNode, DomainTab } from '@/lib/types';
import {
  Film,
  Play,
  Music,
  Award,
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Star,
  Users,
  TrendingUp,
  Link2,
  Disc3,
  Zap,
  MapPin,
} from 'lucide-react';

interface CinemaTabProps {
  onSelectNode: (domain: DomainTab, nodeId: string) => void;
  onOpenMedia: (title: string, url: string, type: 'trailer' | 'music') => void;
  highlightedNodeId: string | null;
}

// Group films by year for the timeline nodes
const filmsByYear = CINEMA_NODES.reduce<Record<number, CinemaNode[]>>((acc, film) => {
  const y = film.releaseYear;
  if (!acc[y]) acc[y] = [];
  acc[y].push(film);
  return acc;
}, {});

const TIMELINE_YEARS = Object.keys(filmsByYear)
  .map(Number)
  .sort((a, b) => a - b);

// Neon color palette per era
function getEraColor(year: number): { primary: string; glow: string; dim: string } {
  if (year <= 2000) return { primary: '#f59e0b', glow: 'rgba(245,158,11,0.7)', dim: 'rgba(245,158,11,0.15)' };
  if (year <= 2010) return { primary: '#a78bfa', glow: 'rgba(167,139,250,0.7)', dim: 'rgba(167,139,250,0.15)' };
  if (year <= 2020) return { primary: '#34d399', glow: 'rgba(52,211,153,0.7)', dim: 'rgba(52,211,153,0.15)' };
  return { primary: '#38bdf8', glow: 'rgba(56,189,248,0.7)', dim: 'rgba(56,189,248,0.15)' };
}

function getEraLabel(year: number): string {
  if (year <= 2000) return 'THE BREAKTHROUGH ERA';
  if (year <= 2010) return 'RISING STARDOM';
  if (year <= 2020) return 'BLOCKBUSTER EPOCH';
  return 'LEGACY CHAPTER';
}

// Holographic Film Modal
interface FilmModalProps {
  film: CinemaNode;
  onClose: () => void;
  onOpenMedia: (title: string, url: string, type: 'trailer' | 'music') => void;
  onSelectNode: (domain: DomainTab, nodeId: string) => void;
}

const FilmModal: React.FC<FilmModalProps> = ({ film, onClose, onOpenMedia, onSelectNode }) => {
  const era = getEraColor(film.releaseYear);
  const [activeSection, setActiveSection] = useState<'info' | 'cast' | 'links'>('info');

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      {/* Backdrop blur */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" />

      {/* Holographic modal */}
      <motion.div
        className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-hidden"
        initial={{ opacity: 0, scale: 0.8, y: 60 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.85, y: 40 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          background:
            'linear-gradient(135deg, rgba(15,20,40,0.97) 0%, rgba(8,12,28,0.99) 100%)',
          border: `1px solid ${era.primary}40`,
          borderRadius: '24px',
          boxShadow: `0 0 60px ${era.glow}30, 0 0 120px ${era.glow}15, inset 0 1px 0 ${era.primary}30`,
        }}
      >
        {/* Neon top bar */}
        <div
          className="h-[2px] w-full rounded-t-3xl"
          style={{
            background: `linear-gradient(90deg, transparent, ${era.primary}, ${era.primary}, transparent)`,
            boxShadow: `0 0 20px ${era.glow}`,
          }}
        />

        {/* Scanning line animation */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-px pointer-events-none z-20"
          style={{ background: `linear-gradient(90deg, transparent, ${era.primary}80, transparent)` }}
          animate={{ top: ['2px', '100%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />

        {/* Corner decorations */}
        {[
          'top-3 left-3 border-t border-l',
          'top-3 right-3 border-t border-r',
          'bottom-3 left-3 border-b border-l',
          'bottom-3 right-3 border-b border-r',
        ].map((cls, i) => (
          <div
            key={i}
            className={`absolute w-4 h-4 ${cls}`}
            style={{ borderColor: `${era.primary}60` }}
          />
        ))}

        <div className="p-6 overflow-y-auto max-h-[88vh]">
          {/* Header */}
          <div className="flex items-start justify-between mb-5">
            <div className="flex-1 min-w-0 pr-4">
              <div
                className="inline-flex items-center gap-2 text-[10px] font-mono font-bold tracking-widest mb-2 px-3 py-1 rounded-full"
                style={{
                  color: era.primary,
                  background: era.dim,
                  border: `1px solid ${era.primary}40`,
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ background: era.primary }}
                />
                {film.releaseYear} // {getEraLabel(film.releaseYear)}
              </div>
              <h2
                className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {film.title}
              </h2>
              <p className="text-sm mt-1" style={{ color: `${era.primary}cc` }}>
                ROLE: {film.characterName}
              </p>
            </div>
            <button
              onClick={onClose}
              className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-colors"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <X className="w-4 h-4 text-white/60" />
            </button>
          </div>

          {/* Cover image with cinematic frame */}
          <div
            className="relative rounded-xl overflow-hidden mb-5"
            style={{
              aspectRatio: '16/7',
              border: `1px solid ${era.primary}30`,
              boxShadow: `0 0 30px ${era.glow}20`,
            }}
          >
            <img
              src={film.coverImage}
              alt={film.title}
              className="w-full h-full object-cover"
              style={{ filter: 'brightness(0.7) saturate(1.2) contrast(1.05)' }}
            />
            {/* Cinematic overlay */}
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to right, rgba(0,0,0,0.5) 0%, transparent 40%, transparent 60%, rgba(0,0,0,0.5) 100%), linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)`,
              }}
            />
            {/* Film grain */}
            <div className="absolute inset-0 opacity-20" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
              mixBlendMode: 'overlay',
            }} />

            {/* Play button */}
            {film.trailerUrl && (
              <button
                className="absolute inset-0 flex items-center justify-center group"
                onClick={() => onOpenMedia(film.title, film.trailerUrl!, 'trailer')}
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-14 h-14 rounded-full flex items-center justify-center"
                  style={{
                    background: `${era.primary}30`,
                    border: `2px solid ${era.primary}`,
                    backdropFilter: 'blur(8px)',
                    boxShadow: `0 0 30px ${era.glow}`,
                  }}
                >
                  <Play className="w-6 h-6 ml-1" style={{ color: era.primary, fill: era.primary }} />
                </motion.div>
              </button>
            )}

            {/* Bottom metadata bar */}
            <div className="absolute bottom-0 left-0 right-0 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span
                  className="text-xs font-mono font-bold px-2.5 py-1 rounded-full"
                  style={{ background: `${era.primary}20`, color: era.primary, border: `1px solid ${era.primary}40` }}
                >
                  {film.director.includes('Pawan') ? '🎬 DIRECTED BY PK' : `DIR. ${film.director.split(' ').slice(-1)[0].toUpperCase()}`}
                </span>
                {film.sociopoliticalFlag && (
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30">
                    ⚡ POL. LINK
                  </span>
                )}
              </div>
              <TrendingUp className="w-4 h-4" style={{ color: era.primary }} />
            </div>
          </div>

          {/* Tab navigation */}
          <div
            className="flex rounded-xl p-1 mb-4 gap-1"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            {([
              { id: 'info', label: 'INFO', icon: Clapperboard },
              { id: 'cast', label: 'METRICS', icon: TrendingUp },
              { id: 'links', label: 'LINKS', icon: Link2 },
            ] as { id: 'info' | 'cast' | 'links'; label: string; icon: React.ElementType }[]).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveSection(id)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-mono font-bold transition-all"
                style={
                  activeSection === id
                    ? { background: era.dim, color: era.primary, border: `1px solid ${era.primary}40` }
                    : { color: 'rgba(255,255,255,0.4)', border: '1px solid transparent' }
                }
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <AnimatePresence mode="wait">
            {activeSection === 'info' && (
              <motion.div
                key="info"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-4"
              >
                <p className="text-sm text-white/70 leading-relaxed font-light">{film.summary}</p>
                {film.sociopoliticalFlag && film.sociopoliticalContext && (
                  <div
                    className="p-3 rounded-xl text-xs text-orange-300/90 font-light leading-relaxed"
                    style={{ background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)' }}
                  >
                    <span className="text-orange-400 font-bold font-mono block mb-1">⚡ POLITICAL RESONANCE</span>
                    {film.sociopoliticalContext}
                  </div>
                )}
                <div className="flex gap-3">
                  <button
                    onClick={() => film.trailerUrl && onOpenMedia(film.title, film.trailerUrl, 'trailer')}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-mono font-bold transition-all hover:scale-105 active:scale-95"
                    style={{
                      background: `${era.primary}15`,
                      border: `1px solid ${era.primary}40`,
                      color: era.primary,
                    }}
                  >
                    <Play className="w-3.5 h-3.5 fill-current" /> PLAY TRAILER
                  </button>
                  <button
                    onClick={() => film.musicUrl && onOpenMedia(film.title, film.musicUrl, 'music')}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-mono font-bold transition-all hover:scale-105 active:scale-95"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: 'rgba(255,255,255,0.7)',
                    }}
                  >
                    <Disc3 className="w-3.5 h-3.5" /> MUSIC
                  </button>
                </div>
              </motion.div>
            )}

            {activeSection === 'cast' && (
              <motion.div
                key="cast"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-2.5"
              >
                {[
                  { label: 'DIRECTOR', value: film.director },
                  { label: 'CHARACTER', value: film.characterName },
                  { label: 'BOX OFFICE', value: film.boxOfficeImpact, highlight: true },
                  { label: 'CULTURAL IMPACT', value: film.culturalMetric },
                ].map(({ label, value, highlight }) => (
                  <div
                    key={label}
                    className="flex items-center justify-between px-4 py-3 rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
                  >
                    <span className="text-[11px] font-mono text-white/40 tracking-wider">{label}</span>
                    <span
                      className="text-xs font-bold text-right max-w-[55%]"
                      style={{ color: highlight ? era.primary : 'rgba(255,255,255,0.85)' }}
                    >
                      {value}
                    </span>
                  </div>
                ))}
                {film.awards && film.awards.length > 0 && (
                  <div
                    className="p-3 rounded-xl"
                    style={{ background: `${era.dim}`, border: `1px solid ${era.primary}30` }}
                  >
                    <div className="text-[10px] font-mono tracking-wider mb-2" style={{ color: era.primary }}>
                      🏆 AWARDS
                    </div>
                    {film.awards.map((a) => (
                      <div key={a.id} className="text-xs text-white/70">
                        {a.name} — {a.category} ({a.year})
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {activeSection === 'links' && (
              <motion.div
                key="links"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-3"
              >
                {film.crossLinks.length === 0 ? (
                  <div className="text-center py-8 text-white/30 text-xs font-mono">
                    NO CROSS-DOMAIN LINKS FOR THIS ENTRY
                  </div>
                ) : (
                  film.crossLinks.map((link) => (
                    <motion.button
                      key={link.id}
                      whileHover={{ scale: 1.02, x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => { onSelectNode(link.targetDomain, link.targetNodeId); onClose(); }}
                      className="w-full text-left p-4 rounded-xl group transition-all"
                      style={{
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.08)',
                      }}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span
                          className="text-[10px] font-mono font-bold tracking-wider px-2 py-0.5 rounded-full"
                          style={{
                            color:
                              link.targetDomain === 'politics'
                                ? '#fb923c'
                                : link.targetDomain === 'philosophy'
                                ? '#a78bfa'
                                : '#34d399',
                            background:
                              link.targetDomain === 'politics'
                                ? 'rgba(251,146,60,0.12)'
                                : link.targetDomain === 'philosophy'
                                ? 'rgba(167,139,250,0.12)'
                                : 'rgba(52,211,153,0.12)',
                          }}
                        >
                          → {link.targetDomain.toUpperCase()}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-white/30 group-hover:text-white/70 transition-colors" />
                      </div>
                      <div className="text-sm font-semibold text-white/80 mb-1">{link.label}</div>
                      <div className="text-xs text-white/40 font-light leading-relaxed">{link.contextSnippet}</div>
                    </motion.button>
                  ))
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
};

// --- Main CinemaTab ---
export const CinemaTab: React.FC<CinemaTabProps> = ({ onSelectNode, onOpenMedia, highlightedNodeId }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeYear, setActiveYear] = useState<number | null>(null);
  const [hoveredYear, setHoveredYear] = useState<number | null>(null);
  const [selectedFilm, setSelectedFilm] = useState<CinemaNode | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeEraFilter, setActiveEraFilter] = useState<string>('all');

  const filteredYears = TIMELINE_YEARS.filter((year) => {
    if (activeEraFilter === '1996-2000') return year <= 2000;
    if (activeEraFilter === '2001-2010') return year >= 2001 && year <= 2010;
    if (activeEraFilter === '2011-2020') return year >= 2011 && year <= 2020;
    if (activeEraFilter === '2021-present') return year >= 2021;
    return true;
  });

  const checkScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener('scroll', checkScroll, { passive: true });
    checkScroll();
    return () => el.removeEventListener('scroll', checkScroll);
  }, [checkScroll]);

  const scrollBy = (dir: 'left' | 'right') => {
    trackRef.current?.scrollBy({ left: dir === 'left' ? -400 : 400, behavior: 'smooth' });
  };

  const openFilmForYear = (year: number) => {
    const films = filmsByYear[year];
    if (films?.length === 1) {
      setSelectedFilm(films[0]);
    } else if (films?.length > 1) {
      setActiveYear(activeYear === year ? null : year);
    }
  };

  return (
    <>
      {/* ─── Full-bleed cinematic studio section ─── */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #020408 0%, #050a14 40%, #070d1c 100%)',
          minHeight: '520px',
        }}
      >
        {/* Ambient grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        {/* Radial ambient glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 80% 40% at 50% 80%, rgba(56,189,248,0.04) 0%, transparent 70%)',
          }}
        />

        {/* Header */}
        <div className="relative z-10 px-6 pt-8 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.3)' }}
              >
                <Film className="w-4 h-4 text-amber-400" />
              </div>
              <span className="text-[11px] font-mono text-white/30 tracking-[0.25em]">
                CINEMATIC TIMELINE // 1996 — 2026
              </span>
            </div>
            <h2
              className="text-3xl sm:text-4xl font-black text-white tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif", textShadow: '0 0 40px rgba(245,158,11,0.2)' }}
            >
              30 Films. One Legend.
            </h2>
            <p className="text-sm text-white/40 mt-1 font-light">
              Navigate the neon string — hover a year node to reveal the cinematic chronicle.
            </p>
          </div>

          {/* Era filter pills */}
          <div
            className="flex items-center gap-1.5 p-1.5 rounded-2xl self-start sm:self-auto"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            {[
              { id: 'all', label: 'ALL' },
              { id: '1996-2000', label: "'96–'00" },
              { id: '2001-2010', label: "'01–'10" },
              { id: '2011-2020', label: "'11–'20" },
              { id: '2021-present', label: "'21+" },
            ].map(({ id, label }) => {
              const active = activeEraFilter === id;
              return (
                <button
                  key={id}
                  onClick={() => setActiveEraFilter(id)}
                  className="px-3 py-1.5 rounded-xl text-[11px] font-mono font-bold transition-all"
                  style={
                    active
                      ? { background: 'rgba(245,158,11,0.2)', color: '#f59e0b', border: '1px solid rgba(245,158,11,0.4)' }
                      : { color: 'rgba(255,255,255,0.35)', border: '1px solid transparent' }
                  }
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ─── Horizontal Timeline Track ─── */}
        <div className="relative z-10 px-6 pb-6">
          {/* Scroll buttons */}
          {canScrollLeft && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => scrollBy('left')}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
              style={{
                background: 'rgba(0,0,0,0.8)',
                border: '1px solid rgba(255,255,255,0.12)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <ChevronLeft className="w-5 h-5 text-white/80" />
            </motion.button>
          )}
          {canScrollRight && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => scrollBy('right')}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
              style={{
                background: 'rgba(0,0,0,0.8)',
                border: '1px solid rgba(255,255,255,0.12)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <ChevronRight className="w-5 h-5 text-white/80" />
            </motion.button>
          )}

          {/* Scrollable track */}
          <div
            ref={trackRef}
            className="overflow-x-auto overflow-y-visible pb-4 hide-scrollbar"
            style={{ cursor: 'grab' }}
          >
            <div
              className="relative flex items-center"
              style={{ width: `${filteredYears.length * 120 + 120}px`, minHeight: '280px' }}
            >
              {/* The neon line */}
              <div
                className="absolute left-[60px] right-[60px]"
                style={{
                  top: '50%',
                  height: '2px',
                  transform: 'translateY(-50%)',
                  background:
                    'linear-gradient(90deg, transparent, rgba(245,158,11,0.8), rgba(167,139,250,0.8), rgba(52,211,153,0.8), rgba(56,189,248,0.8), transparent)',
                  boxShadow: '0 0 12px rgba(245,158,11,0.4), 0 0 24px rgba(167,139,250,0.2)',
                }}
              />

              {/* Animated particle on line */}
              <motion.div
                className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full"
                style={{ background: '#ffffff', boxShadow: '0 0 10px white', left: '60px', zIndex: 5 }}
                animate={{ left: [`60px`, `calc(100% - 60px)`] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              />

              {/* Year nodes */}
              {filteredYears.map((year, index) => {
                const films = filmsByYear[year];
                const era = getEraColor(year);
                const isHovered = hoveredYear === year;
                const isActive = activeYear === year;
                const isHighlighted = films.some((f) => f.id === highlightedNodeId);
                const x = 60 + index * 120;

                return (
                  <div
                    key={year}
                    className="absolute flex flex-col items-center"
                    style={{ left: `${x}px`, top: '50%', transform: 'translate(-50%, -50%)' }}
                  >
                    {/* Film count badge (above line) */}
                    <AnimatePresence>
                      {films.length > 1 && (
                        <motion.div
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="absolute text-[9px] font-mono font-bold"
                          style={{ top: '-28px', color: era.primary }}
                        >
                          {films.length} FILMS
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Node button */}
                    <motion.button
                      onMouseEnter={() => setHoveredYear(year)}
                      onMouseLeave={() => setHoveredYear(null)}
                      onClick={() => openFilmForYear(year)}
                      whileHover={{ scale: 1.25 }}
                      whileTap={{ scale: 0.9 }}
                      animate={
                        isHovered || isActive || isHighlighted
                          ? {
                              scale: [1, 1.15, 1.1],
                              boxShadow: [
                                `0 0 15px ${era.glow}`,
                                `0 0 30px ${era.glow}`,
                                `0 0 20px ${era.glow}`,
                              ],
                            }
                          : {}
                      }
                      transition={{ duration: 0.3 }}
                      className="relative w-10 h-10 rounded-full flex items-center justify-center z-10 transition-all"
                      style={{
                        background:
                          isHovered || isActive
                            ? era.primary
                            : `radial-gradient(circle, ${era.dim} 0%, rgba(0,0,0,0.6) 100%)`,
                        border: `2px solid ${era.primary}${isHovered || isActive ? 'ff' : '80'}`,
                        boxShadow: isHovered || isActive ? `0 0 25px ${era.glow}, 0 0 50px ${era.glow}50` : 'none',
                      }}
                    >
                      <Film className="w-4 h-4" style={{ color: isHovered || isActive ? '#000' : era.primary }} />

                      {/* Pulse ring */}
                      {(isHovered || isHighlighted) && (
                        <motion.div
                          className="absolute inset-0 rounded-full"
                          style={{ border: `2px solid ${era.primary}` }}
                          animate={{ scale: [1, 1.8], opacity: [0.8, 0] }}
                          transition={{ duration: 1, repeat: Infinity }}
                        />
                      )}
                    </motion.button>

                    {/* Year label */}
                    <div
                      className="mt-3 text-[11px] font-mono font-bold transition-colors"
                      style={{ color: isHovered || isActive ? era.primary : 'rgba(255,255,255,0.4)' }}
                    >
                      {year}
                    </div>

                    {/* Hover tooltip card */}
                    <AnimatePresence>
                      {isHovered && !isActive && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.92 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.9 }}
                          transition={{ duration: 0.2 }}
                          className="absolute bottom-full mb-3 z-30"
                          style={{
                            width: '180px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            background: 'rgba(5,10,20,0.97)',
                            border: `1px solid ${era.primary}50`,
                            borderRadius: '14px',
                            padding: '12px',
                            boxShadow: `0 0 30px ${era.glow}30`,
                            backdropFilter: 'blur(20px)',
                          }}
                        >
                          <div
                            className="text-[9px] font-mono font-bold mb-1.5 tracking-wider"
                            style={{ color: era.primary }}
                          >
                            {year} // {films.length === 1 ? '1 FILM' : `${films.length} FILMS`}
                          </div>
                          {films.map((f) => (
                            <button
                              key={f.id}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedFilm(f);
                                setHoveredYear(null);
                              }}
                              className="w-full text-left py-1.5 text-xs text-white/80 hover:text-white transition-colors font-medium truncate block"
                            >
                              {f.title}
                            </button>
                          ))}
                          <div className="text-[9px] text-white/30 font-mono mt-1.5 pt-1.5 border-t border-white/5">
                            CLICK TO EXPLORE
                          </div>
                          {/* Arrow */}
                          <div
                            className="absolute left-1/2 -bottom-1.5 -translate-x-1/2 w-3 h-3 rotate-45"
                            style={{ background: 'rgba(5,10,20,0.97)', border: `0 0 1px 1px solid ${era.primary}50` }}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Multi-film selector dropdown (below) */}
                    <AnimatePresence>
                      {isActive && films.length > 1 && (
                        <motion.div
                          initial={{ opacity: 0, y: -8, scale: 0.9 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -8, scale: 0.9 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full mt-4 z-30"
                          style={{
                            width: '200px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            background: 'rgba(5,10,20,0.98)',
                            border: `1px solid ${era.primary}40`,
                            borderRadius: '14px',
                            padding: '8px',
                            boxShadow: `0 0 30px ${era.glow}30`,
                          }}
                        >
                          {films.map((f) => (
                            <button
                              key={f.id}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedFilm(f);
                                setActiveYear(null);
                              }}
                              className="w-full text-left px-3 py-2.5 rounded-lg text-xs text-white/70 hover:text-white hover:bg-white/5 transition-all font-medium"
                            >
                              {f.title}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Era legend */}
          <div className="flex flex-wrap items-center gap-4 mt-2 px-2">
            {[
              { label: "'96–'00 BREAKTHROUGH", color: '#f59e0b' },
              { label: "'01–'10 STARDOM", color: '#a78bfa' },
              { label: "'11–'20 EPOCH", color: '#34d399' },
              { label: "'21+ LEGACY", color: '#38bdf8' },
            ].map(({ label, color }) => (
              <div key={label} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ background: color, boxShadow: `0 0 6px ${color}` }} />
                <span className="text-[10px] font-mono text-white/30">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── Awards & Honours ─── */}
      <div className="px-0 sm:px-0 py-10 bg-white">
        <div className="max-w-none">
          <div className="flex items-center gap-3 mb-6 px-6">
            <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200">
              <Award className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h3 className="font-sans text-xl font-bold text-slate-900">AWARDS & HONOURS REGISTRY</h3>
              <span className="font-mono text-xs text-slate-500">
                National Film Awards · Nandi Statuettes · Filmfare · SIIMA
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 px-6">
            {AWARDS_DATASET.map((award, i) => (
              <motion.div
                key={award.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="bg-white p-4 rounded-2xl border border-slate-100 hover:border-amber-200 hover:shadow-lg transition-all"
              >
                <span className="font-mono text-[10px] uppercase text-amber-600 font-bold block mb-1">
                  {award.institution} · {award.year}
                </span>
                <h4 className="font-sans text-sm font-bold text-slate-900 mb-0.5">{award.name}</h4>
                <p className="text-xs text-slate-500 font-light">{award.category}</p>
                <div className="mt-2 pt-2 border-t border-slate-100 text-[11px] font-mono text-slate-400 italic">
                  {award.filmOrEvent}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── Holographic Film Modal ─── */}
      <AnimatePresence>
        {selectedFilm && (
          <FilmModal
            film={selectedFilm}
            onClose={() => setSelectedFilm(null)}
            onOpenMedia={onOpenMedia}
            onSelectNode={onSelectNode}
          />
        )}
      </AnimatePresence>

      <style jsx global>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </>
  );
};
