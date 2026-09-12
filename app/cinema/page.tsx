'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { CinemaTab } from '@/components/tabs/CinemaTab';
import { MediaModal } from '@/components/MediaModal';
import { DomainTab } from '@/lib/types';
import { useRouter } from 'next/navigation';

export default function CinemaPage() {
  const router = useRouter();
  const [highlightedNodeId, setHighlightedNodeId] = useState<string | null>(null);

  // Modal State
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    title: string;
    url: string;
    type: 'trailer' | 'music';
  }>({
    isOpen: false,
    title: '',
    url: '',
    type: 'trailer',
  });

  const handleSelectNode = (targetDomain: DomainTab, targetNodeId: string) => {
    if (targetDomain === 'cinema') {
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

  const handleOpenMedia = (title: string, url: string, type: 'trailer' | 'music') => {
    setModalState({
      isOpen: true,
      title,
      url,
      type,
    });
  };

  return (
    <main className="min-h-screen w-full bg-[#0A0A0A] text-white">
      <Navbar />
      <CinemaTab
        onSelectNode={handleSelectNode}
        onOpenMedia={handleOpenMedia}
        highlightedNodeId={highlightedNodeId}
      />
      <MediaModal
        isOpen={modalState.isOpen}
        onClose={() => setModalState((prev) => ({ ...prev, isOpen: false }))}
        title={modalState.title}
        url={modalState.url}
        type={modalState.type}
      />
    </main>
  );
}
