"use client";

import dynamic from 'next/dynamic';
import React from 'react';

const MapInner = dynamic(() => import('./MapInner'), { 
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-zinc-50 rounded-2xl border border-zinc-100 flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
        <p className="text-sm font-medium text-zinc-400">Loading Fleet Map...</p>
      </div>
    </div>
  )
});

export default function FleetMap() {
  return (
    <div className="h-full min-h-[300px] lg:min-h-[400px]">
      <MapInner />
    </div>
  );
}
