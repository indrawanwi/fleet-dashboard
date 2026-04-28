"use client";

import React from 'react';
import { Search, Bell, Settings } from 'lucide-react';
import Image from 'next/image';

export default function Topbar() {
  return (
    <header className="h-16 lg:h-20 glass border-b border-zinc-100 px-4 md:px-6 lg:px-10 flex items-center justify-between sticky top-0 z-40 transition-all">
      {/* Search Section */}
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          {/* <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-primary transition-colors" size={18} />
          <input
            type="text"
            placeholder="Search fleet, routes, or drivers..."
            className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          /> */}
        </div>
      </div>

      {/* Actions Section */}
      <div className="flex items-center gap-2 lg:gap-4 ml-4">
        <button className="p-2.5 text-zinc-500 hover:bg-zinc-50 hover:text-primary rounded-xl transition-all relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 border-2 border-white rounded-full"></span>
        </button>
        <button className="p-2.5 text-zinc-500 hover:bg-zinc-50 hover:text-primary rounded-xl transition-all">
          <Settings size={20} />
        </button>

        <div className="h-8 w-px bg-zinc-200 mx-2 hidden sm:block"></div>

        <div className="flex items-center gap-3 pl-2">
          <div className="hidden sm:flex flex-col items-end">
            <p className="text-sm font-semibold text-zinc-900 leading-none">Indrawan</p>
            <p className="text-xs text-zinc-500 mt-1">Fleet Manager</p>
          </div>
          <div className="h-10 w-10 rounded-xl bg-primary/10 border-2 border-primary/20 overflow-hidden relative">
            <div className="bg-primary inset-0 flex items-center justify-center text-white font-bold">
              IN
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
