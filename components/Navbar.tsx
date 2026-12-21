'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Film, Flag, BookOpen, Trophy, Home } from 'lucide-react';

export const Navbar: React.FC = () => {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/cinema', label: 'Cinema', icon: Film },
    { href: '/politics', label: 'Politics', icon: Flag },
    { href: '/philosophy', label: 'Philosophy', icon: BookOpen },
    { href: '/awards', label: 'Awards', icon: Trophy },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-[#060607]/85 backdrop-blur-2xl border-b border-white/[0.08] py-3.5 px-4 sm:px-12 lg:px-16 transition-all">
      <div className="w-full flex items-center justify-between gap-4">
        {/* Brand Logo Link */}
        <Link href="/" className="flex items-center space-x-3 group flex-shrink-0">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E50914] opacity-60" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#E50914] shadow-[0_0_12px_#E50914]" />
          </span>
          <span className="font-heading text-lg sm:text-2xl tracking-[0.14em] text-white group-hover:text-[#E50914] transition-colors">
            PK CHRONICLES
          </span>
        </Link>

        {/* Animated Shared-Layout Navigation Links */}
        <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto hide-scrollbar bg-white/[0.04] border border-white/[0.08] rounded-full p-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            const isAwards = item.href === '/awards';

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative inline-flex items-center space-x-1.5 px-3.5 sm:px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-colors whitespace-nowrap ${
                  isActive
                    ? isAwards
                      ? 'text-black'
                      : 'text-white'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className={`absolute inset-0 rounded-full -z-10 ${
                      isAwards
                        ? 'bg-gradient-to-r from-amber-400 to-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.45)]'
                        : 'bg-[#E50914] shadow-[0_0_20px_rgba(229,9,20,0.45)]'
                    }`}
                  />
                )}
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
