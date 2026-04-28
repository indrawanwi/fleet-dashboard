"use client";

import React from 'react';
import { X, Download, Filter, Search, Truck, ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
}

export default function DetailModal({ isOpen, onClose, title }: DetailModalProps) {
  if (!isOpen) return null;

  const data = [
    { id: 'FL-001', plate: 'B 1234 XY', type: 'Dump Truck', status: 'Efisien', revenue: '42.5jt', cost: '28.0jt', margin: 34.1, workHour: 160, distance: 2450, lfTons: 12.5, lfVol: 86, drops: 12, doCount: 45 },
    { id: 'FL-002', plate: 'L 5678 AB', type: 'Trailer 40ft', status: 'Kritis', revenue: '38.0jt', cost: '32.0jt', margin: 15.8, workHour: 185, distance: 3200, lfTons: 22.0, lfVol: 42, drops: 8, doCount: 32 },
    { id: 'FL-003', plate: 'D 9012 CD', type: 'Wingbox', status: 'Perhatian', revenue: '51.0jt', cost: '41.0jt', margin: 19.6, workHour: 140, distance: 1800, lfTons: 15.0, lfVol: 78, drops: 15, doCount: 58 },
    { id: 'FL-004', plate: 'B 4321 ZW', type: 'Dump Truck', status: 'Efisien', revenue: '48.0jt', cost: '31.0jt', margin: 35.4, workHour: 155, distance: 2200, lfTons: 12.0, lfVol: 92, drops: 10, doCount: 52 },
    { id: 'FL-005', plate: 'BK 7788 XY', type: 'CDE Box', status: 'Efisien', revenue: '35.0jt', cost: '24.0jt', margin: 31.4, workHour: 130, distance: 1500, lfTons: 8.5, lfVol: 88, drops: 9, doCount: 40 },
    { id: 'FL-006', plate: 'B 9901 ZZ', type: 'Dump Truck', status: 'Efisien', revenue: '41.0jt', cost: '27.0jt', margin: 34.1, workHour: 150, distance: 2100, lfTons: 11.5, lfVol: 82, drops: 11, doCount: 42 },
    { id: 'FL-007', plate: 'L 1122 CC', type: 'Trailer 40ft', status: 'Kritis', revenue: '36.0jt', cost: '31.0jt', margin: 13.9, workHour: 190, distance: 3400, lfTons: 23.5, lfVol: 38, drops: 7, doCount: 30 },
    { id: 'FL-008', plate: 'D 3344 DD', type: 'Wingbox', status: 'Perhatian', revenue: '49.0jt', cost: '40.0jt', margin: 18.4, workHour: 145, distance: 1900, lfTons: 14.0, lfVol: 75, drops: 14, doCount: 55 },
    { id: 'FL-009', plate: 'B 5566 EE', type: 'Dump Truck', status: 'Efisien', revenue: '47.0jt', cost: '30.0jt', margin: 36.2, workHour: 160, distance: 2300, lfTons: 13.0, lfVol: 94, drops: 12, doCount: 50 },
    { id: 'FL-010', plate: 'BK 9900 FF', type: 'CDE Box', status: 'Efisien', revenue: '34.0jt', cost: '23.0jt', margin: 32.4, workHour: 135, distance: 1600, lfTons: 9.0, lfVol: 90, drops: 8, doCount: 38 },
  ];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Efisien': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'Kritis': return 'bg-rose-50 text-rose-600 border-rose-100';
      case 'Perhatian': return 'bg-amber-50 text-amber-600 border-amber-100';
      default: return 'bg-zinc-50 text-zinc-600 border-zinc-100';
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-10">
      <div className="absolute inset-0 bg-zinc-900/30 backdrop-blur-xl animate-in fade-in duration-300" onClick={onClose} />
      
      <div className="relative bg-white w-full max-w-7xl max-h-[90vh] rounded-[2rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] flex flex-col overflow-hidden border border-white/20 animate-in fade-in zoom-in duration-300">
        
        {/* Header */}
        <div className="px-8 py-6 flex items-center justify-between border-b border-zinc-50">
          <div>
            <h2 className="text-xl font-extrabold text-zinc-900 tracking-tight">{title}</h2>
            <div className="flex items-center gap-2 mt-1">
               <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
               <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest leading-none">Comprehensive Fleet Intelligence View</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2.5 bg-zinc-50 hover:bg-zinc-100 rounded-xl text-zinc-400 hover:text-zinc-900 transition-all border border-zinc-200/50"
          >
            <X size={20} />
          </button>
        </div>

        {/* Toolbar */}
        <div className="px-8 py-4 bg-zinc-50/50 border-b border-zinc-50 flex flex-wrap items-center gap-4">
           <div className="relative flex-1 min-w-[200px] group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-primary transition-colors" size={16} />
              <input 
                type="text" 
                placeholder="Search fleet metrics..." 
                className="w-full pl-11 pr-4 py-2.5 bg-white border border-zinc-200 rounded-xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-primary/5 focus:border-primary transition-all shadow-sm"
              />
           </div>
           <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-zinc-200 rounded-xl text-xs font-bold text-zinc-600 hover:bg-zinc-50 transition-all shadow-sm">
                <Filter size={14} />
                Filters
              </button>
              <button className="flex items-center gap-2 px-6 py-2.5 bg-zinc-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-zinc-800 transition-all shadow-lg active:scale-95">
                <Download size={14} />
                Download Report
              </button>
           </div>
        </div>

        {/* Unified Data Table Content */}
        <div className="flex-1 overflow-auto scrollbar-hide">
          <table className="w-full text-left border-collapse min-w-[1500px]">
            <thead>
              <tr className="bg-zinc-50/30 sticky top-0 z-10 border-b border-zinc-50">
                <th className="px-8 py-4 text-[10px] font-black text-zinc-400 uppercase tracking-widest">Unit</th>
                <th className="px-8 py-4 text-[10px] font-black text-zinc-400 uppercase tracking-widest text-center">Status</th>
                <th className="px-8 py-4 text-[10px] font-black text-zinc-400 uppercase tracking-widest text-right">Revenue</th>
                <th className="px-8 py-4 text-[10px] font-black text-zinc-400 uppercase tracking-widest text-right">Cost</th>
                <th className="px-8 py-4 text-[10px] font-black text-zinc-400 uppercase tracking-widest text-right">Margin %</th>
                <th className="px-8 py-4 text-[10px] font-black text-zinc-400 uppercase tracking-widest text-right">Work Hour</th>
                <th className="px-8 py-4 text-[10px] font-black text-zinc-400 uppercase tracking-widest text-right">Distance</th>
                <th className="px-8 py-4 text-[10px] font-black text-zinc-400 uppercase tracking-widest text-right">LF Tons</th>
                <th className="px-8 py-4 text-[10px] font-black text-zinc-400 uppercase tracking-widest text-right">LF Volume</th>
                <th className="px-8 py-4 text-[10px] font-black text-zinc-400 uppercase tracking-widest text-right">Drops</th>
                <th className="px-8 py-4 text-[10px] font-black text-zinc-400 uppercase tracking-widest text-right">Total DO</th>
                <th className="px-8 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {data.map((item, i) => (
                <tr key={i} className="hover:bg-zinc-50/50 transition-all group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-zinc-50 rounded-lg flex items-center justify-center text-zinc-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors border border-zinc-100">
                        <Truck size={16} />
                      </div>
                      <div>
                        <p className="text-xs font-black text-zinc-900 tracking-tight">{item.plate}</p>
                        <p className="text-[10px] font-bold text-zinc-400 uppercase">{item.type}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <span className={cn(
                      "px-2.5 py-1 rounded-md text-[9px] font-black uppercase tracking-widest border",
                      getStatusStyle(item.status)
                    )}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right text-xs font-black text-zinc-900">Rp {item.revenue}</td>
                  <td className="px-8 py-5 text-right text-xs font-bold text-zinc-500">Rp {item.cost}</td>
                  <td className="px-8 py-5 text-right text-xs font-black text-emerald-600">{item.margin}%</td>
                  <td className="px-8 py-5 text-right text-xs font-bold text-zinc-700">{item.workHour}h</td>
                  <td className="px-8 py-5 text-right text-xs font-bold text-zinc-700">{item.distance.toLocaleString()}km</td>
                  <td className="px-8 py-5 text-right text-xs font-bold text-zinc-700">{item.lfTons}t</td>
                  <td className="px-8 py-5 text-right text-xs font-bold text-zinc-700">{item.lfVol}%</td>
                  <td className="px-8 py-5 text-right text-xs font-bold text-zinc-700">{item.drops}</td>
                  <td className="px-8 py-5 text-right text-xs font-black text-primary">{item.doCount}</td>
                  <td className="px-8 py-5 text-right">
                    <button className="p-2 hover:bg-white rounded-lg text-zinc-400 hover:text-zinc-900 border border-transparent hover:border-zinc-200 transition-all">
                      <MoreHorizontal size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Minimal Footer */}
        <div className="px-8 py-6 bg-zinc-50/50 border-t border-zinc-50 flex items-center justify-between">
           <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
              Reviewing <span className="text-zinc-900">{data.length}</span> Assets in Detail
           </p>
           <div className="flex items-center gap-1.5">
              <button className="p-2 transition-all text-zinc-400 hover:text-zinc-900 disabled:opacity-30" disabled>
                 <ChevronLeft size={20} />
              </button>
              <div className="flex items-center space-x-1">
                 <span className="w-8 h-8 flex items-center justify-center bg-zinc-900 text-white text-[10px] font-black rounded-lg shadow-lg shadow-zinc-900/20">1</span>
                 <span className="w-8 h-8 flex items-center justify-center hover:bg-zinc-200 text-zinc-500 text-[10px] font-black rounded-lg transition-all cursor-pointer">2</span>
              </div>
              <button className="p-2 transition-all text-zinc-400 hover:text-zinc-900">
                 <ChevronRight size={20} />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}
