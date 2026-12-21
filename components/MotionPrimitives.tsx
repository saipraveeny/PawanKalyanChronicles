'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useSpring, HTMLMotionProps } from 'framer-motion';

/* ─── 1. Global Scroll Progress Cinema Bar ─── */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.002,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#E50914] via-[#FF2A3B] to-amber-400 origin-left z-[100] pointer-events-none"
    />
  );
};

/* ─── 2. Zero-Re-Render Spotlight Card (CSS custom properties only) ─── */
interface SpotlightCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  spotlightColor?: string;
  className?: string;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  spotlightColor = 'rgba(229, 9, 20, 0.22)',
  className = '',
  style,
  ...props
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--mx', '-999px');
    el.style.setProperty('--my', '-999px');
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ '--spot-color': spotlightColor, ...style } as React.CSSProperties}
      className={`relative overflow-hidden ${className}`}
      {...props}
    >
      {/* Dynamic Cursor-Following Radial Spotlight (0 React re-renders) */}
      <div className="spotlight-overlay pointer-events-none absolute -inset-px rounded-[inherit] z-10" />
      {/* Top Hairline Specular Highlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent z-10" />
      {children}
    </motion.div>
  );
};

/* ─── 3. Smooth Scroll Reveal Wrapper ─── */
interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  className?: string;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  delay = 0,
  direction = 'up',
  className = '',
}) => {
  const offset =
    direction === 'up'
      ? { y: 28, x: 0 }
      : direction === 'down'
      ? { y: -28, x: 0 }
      : direction === 'left'
      ? { x: 28, y: 0 }
      : direction === 'right'
      ? { x: -28, y: 0 }
      : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* ─── 4. Lightweight Interactive Button ─── */
interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  strength?: number;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  onClick,
}) => {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.03, y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 24 }}
      className={className}
    >
      {children}
    </motion.button>
  );
};
