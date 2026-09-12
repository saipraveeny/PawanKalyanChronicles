'use client';

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { AwardsTab } from '@/components/tabs/AwardsTab';

export default function AwardsPage() {
  return (
    <main className="min-h-screen w-full bg-[#0A0A0A] text-white">
      <Navbar />
      <AwardsTab />
    </main>
  );
}
