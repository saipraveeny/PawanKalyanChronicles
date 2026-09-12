'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { PhilosophyTab } from '@/components/tabs/PhilosophyTab';
import { DomainTab } from '@/lib/types';
import { useRouter } from 'next/navigation';

export default function PhilosophyPage() {
  const router = useRouter();
  const [highlightedNodeId, setHighlightedNodeId] = useState<string | null>(null);

  const handleSelectNode = (targetDomain: DomainTab, targetNodeId: string) => {
    if (targetDomain === 'philosophy') {
      const element = document.getElementById(targetNodeId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      setHighlightedNodeId(targetNodeId);
      setTimeout(() => setHighlightedNodeId(null), 5000);
    } else {
      router.push(`/${targetDomain}#${targetNodeId}`);
    }
  };

  return (
    <main className="min-h-screen w-full bg-[#0A0A0A] text-white">
      <Navbar />
      <PhilosophyTab
        onSelectNode={handleSelectNode}
        highlightedNodeId={highlightedNodeId}
      />
    </main>
  );
}
