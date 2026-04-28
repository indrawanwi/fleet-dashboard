"use client";

import React, { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';
import BottomNav from '@/components/BottomNav';
import KpiGrid from '@/components/KpiGrid';
import FleetChart from '@/components/FleetChart';
import AreaChart from '@/components/AreaChart';
import UnitChart from '@/components/UnitChart';
import FleetMap from '@/components/FleetMap';
import FleetTable from '@/components/FleetTable';
import WorkHourChart from '@/components/WorkHourChart';
import DetailModal from '@/components/DetailModal';
import { Calendar, Download, Plus, Map, ChevronRight, Maximize2, X } from 'lucide-react';

export default function Dashboard() {
  const [activeArea, setActiveArea] = useState('All Areas');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('');

  const areas = ['All Areas', 'Jakarta', 'Surabaya', 'Medan', 'Makassar', 'Bandung'];

  const openDetailModal = (title: string) => {
    setModalTitle(title);
    setIsModalOpen(true);
  };

  return (
    <div className="flex h-screen bg-zinc-50 w-full overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 bg-background overflow-hidden relative">
        <Topbar />
        
        <main className="flex-1 p-4 md:p-6 lg:p-10 space-y-6 md:space-y-8 overflow-y-auto w-full max-w-[2400px] mx-auto pb-24 lg:pb-10">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-zinc-900 tracking-tight">Fleet Productivity</h2>
              <p className="text-xs md:text-sm text-zinc-500 font-medium mt-1">Real-time performance analytics across {activeArea === 'All Areas' ? 'global' : activeArea} operations.</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 md:gap-3">
              {/* Global Area Filter */}
              <div className="relative group">
                <Map className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-primary transition-colors" size={18} />
                <select
                  value={activeArea}
                  onChange={(e) => setActiveArea(e.target.value)}
                  className="pl-10 pr-10 py-2.5 bg-white border border-zinc-200 rounded-xl text-sm font-bold text-zinc-700 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none cursor-pointer hover:bg-zinc-50 shadow-sm"
                >
                  {areas.map(area => (
                    <option key={area} value={area}>{area}</option>
                  ))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400">
                  <ChevronRight size={16} className="rotate-90" />
                </div>
              </div>

              <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-zinc-200 rounded-xl text-sm font-bold text-zinc-600 hover:bg-zinc-50 transition-all shadow-sm">
                <Calendar size={18} className="text-zinc-400" />
                Last 30 Days
              </button>
            </div>
          </div>

          {/* KPI Dashboard */}
          <div onClick={() => openDetailModal(`${activeArea} KPI Performance`)} className="cursor-pointer">
            <KpiGrid area={activeArea} />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-8">
            <div onClick={() => openDetailModal(`${activeArea} Revenue vs Cost Trends`)} className="cursor-pointer group relative">
              <div className="absolute top-8 right-8 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="p-3 bg-primary text-white rounded-2xl shadow-lg shadow-primary/20">
                  <Maximize2 size={20} />
                </div>
              </div>
              <FleetChart area={activeArea} />
            </div>

            <div onClick={() => openDetailModal(`${activeArea} Regional Distribution`)} className="cursor-pointer group relative">
              <div className="absolute top-8 right-8 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="p-3 bg-primary text-white rounded-2xl shadow-lg shadow-primary/20">
                  <Maximize2 size={20} />
                </div>
              </div>
              <AreaChart area={activeArea} />
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-8">
            <div onClick={() => openDetailModal(`${activeArea} Unit Performance Drill-down`)} className="cursor-pointer group relative">
              <div className="absolute top-8 right-8 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="p-3 bg-primary text-white rounded-2xl shadow-lg shadow-primary/20">
                  <Maximize2 size={20} />
                </div>
              </div>
              <UnitChart area={activeArea} />
            </div>

            <div onClick={() => openDetailModal(`${activeArea} Working Hours Analysis`)} className="cursor-pointer group relative">
              <div className="absolute top-8 right-8 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="p-3 bg-primary text-white rounded-2xl shadow-lg shadow-primary/20">
                  <Maximize2 size={20} />
                </div>
              </div>
              <WorkHourChart area={activeArea} />
            </div>
          </div>

          <div className="bg-white rounded-xl border border-zinc-100 shadow-sm overflow-hidden p-2">
            <div className="p-6 border-b border-zinc-50 flex items-center justify-between">
              <h3 className="text-xl font-extrabold text-zinc-900 tracking-tight">Fleet Detail Report</h3>
              <span className="px-4 py-1 bg-primary/5 text-primary text-[10px] font-black uppercase tracking-widest rounded-full">{activeArea}</span>
            </div>
            <FleetTable />
          </div>
        </main>

        <BottomNav />

        {/* Detail Modal */}
        <DetailModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={modalTitle}
        />

        {/* Floating Action Button for Mobile */}
        <button className="lg:hidden fixed bottom-20 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40">
          <Plus size={28} />
        </button>
      </div>
    </div>
  );
}
