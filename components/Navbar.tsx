'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Film, Flag, BookOpen, Trophy, Sparkles } from 'lucide-react';

export const Navbar: React.FC = () => {
  const pathname = usePathname();

  const navItems = [
    { href: '/cinema', label: 'Cinema', icon: Film },
    { href: '/politics', label: 'Politics', icon: Flag },
    { href: '/philosophy', label: 'Philosophy', icon: BookOpen },
    { href: '/awards', label: 'Awards', icon: Trophy },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-[#0A0A0A]/90 backdrop-blur-xl border-b border-neutral-800 py-3.5 px-4 sm:px-12 lg:px-16 transition-all">
      <div className="w-full flex items-center justify-between">
        {/* Brand Logo Link */}
        <Link href="/" className="flex items-center space-x-3 group">
          <span className="w-3 h-3 rounded-full bg-[#E50914] shadow-[0_0_12px_#E50914] group-hover:scale-125 transition-transform" />
          <span className="font-heading text-lg sm:text-2xl font-bold tracking-widest text-white group-hover:text-[#E50914] transition-colors">
            PK CHRONICLES
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="flex items-center space-x-1 sm:space-x-3">
          <Link
            href="/"
            className={`px-3 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300 ${
              pathname === '/'
                ? 'text-white bg-[#1C1C1E] border border-neutral-700'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
            }`}
          >
            Home
          </Link>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative inline-flex items-center space-x-2 px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300 ${
                  isActive
                    ? 'text-white bg-[#E50914] shadow-[0_0_20px_rgba(229,9,20,0.4)] scale-105'
                    : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
