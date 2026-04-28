"use client";

import React from 'react';
import { 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  CreditCard,
  Percent,
  Activity,
  Clock,
  BarChart3
} from 'lucide-react';
import { cn } from '@/lib/utils';

const areaData: Record<string, string[]> = {
  'All Areas': ['Rp 12,43M', 'Rp 7,52M', '38.1%', '86.4%', '1,240h', '42,500km'],
  'Jakarta': ['Rp 4,50M', 'Rp 2,40M', '43.8%', '92.1%', '480h', '12,800km'],
  'Surabaya': ['Rp 3,20M', 'Rp 1,95M', '36.3%', '78.5%', '320h', '9,400km'],
  'Medan': ['Rp 1,85M', 'Rp 1,25M', '29.5%', '81.2%', '210h', '6,200km'],
  'Makassar': ['Rp 1,45M', 'Rp 0,92M', '34.8%', '74.9%', '180h', '5,100km'],
  'Bandung': ['Rp 2,15M', 'Rp 1,30M', '39.2%', '88.7%', '280h', '8,900km'],
};

export default function KpiGrid({ area = 'All Areas' }: { area?: string }) {
  const currentValues = areaData[area] || areaData['All Areas'];
  
  const kpis = [
    { title: 'Total Revenue', value: currentValues[0], trend: '+12.5%', isUp: true, detail: 'Net earnings from active fleet', icon: DollarSign },
    { title: 'Total Cost', value: currentValues[1], trend: '+8.2%', isUp: false, detail: 'Operational & fuel expenses', icon: CreditCard },
    { title: 'Operating Margin', value: currentValues[2], trend: '+4.3%', isUp: true, detail: 'Efficiency vs cost ratio', icon: Percent },
    { title: 'Load Factor', value: currentValues[3], trend: '+2.1%', isUp: true, detail: 'Vehicle capacity utilization', icon: Activity },
    { title: 'Work Hour', value: currentValues[4], trend: '-3.5%', isUp: false, detail: 'Total engine runtime hours', icon: Clock },
    { title: 'Distance', value: currentValues[5], trend: '+10.2%', isUp: true, detail: 'Total fleet travel distance', icon: BarChart3 },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-1">
        <h4 className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-[0.3em]">{area} Live Metrics</h4>
        <div className="flex items-center gap-2">
           <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
           <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-widest">Real-time Data</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">
        {kpis.map((kpi, idx) => (
          <div 
            key={idx} 
            className="bg-white p-6 rounded-xl shadow-bento hover:shadow-interactive transition-all group overflow-hidden relative cursor-pointer border border-zinc-100 hover:border-primary/10 hover:-translate-y-1"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="p-2.5 bg-zinc-50 rounded-xl text-primary shadow-sm group-hover:bg-primary/10 transition-colors duration-300">
                <kpi.icon size={18} />
              </div>
              <div className={cn(
                "px-2 py-0.5 rounded-md text-[10px] font-black tracking-tighter flex items-center gap-1",
                kpi.isUp ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
              )}>
                {kpi.isUp ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                {kpi.trend}
              </div>
            </div>
            
            <div>
              <p className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] mb-1">{kpi.title}</p>
              <p className="text-3xl font-black text-zinc-900 tracking-tighter group-hover:text-primary transition-colors leading-none">{kpi.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
