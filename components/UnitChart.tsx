"use client";

import React, { useState, useEffect } from 'react';
import { Chart } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  BarController,
  LineController,
  ChartOptions
} from 'chart.js';
import { ChevronDown, BarChart3 } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  BarController,
  LineController
);

const allData: Record<string, any> = {
  'All Areas': {
    units: ['FR-001', 'FR-002', 'FR-003', 'FR-004', 'FR-005'],
    revenue: [45, 38, 52, 41, 48],
    cost: [20, 18, 22, 19, 21],
    margin: [55, 52, 58, 54, 56]
  },
  'Jakarta': {
    units: ['JK-101', 'JK-102', 'JK-103', 'JK-104'],
    revenue: [60, 55, 58, 62],
    cost: [28, 25, 26, 30],
    margin: [62, 60, 61, 64]
  },
  'Surabaya': {
    units: ['SB-201', 'SB-202', 'SB-203'],
    revenue: [42, 40, 45],
    cost: [18, 17, 20],
    margin: [58, 56, 60]
  },
  'Medan': {
    units: ['MD-301', 'MD-302'],
    revenue: [38, 35],
    cost: [16, 15],
    margin: [54, 52]
  },
  'Makassar': {
    units: ['MK-401', 'MK-402'],
    revenue: [40, 38],
    cost: [18, 17],
    margin: [56, 54]
  },
  'Bandung': {
    units: ['BD-501', 'BD-502', 'BD-503'],
    revenue: [50, 48, 52],
    cost: [22, 21, 24],
    margin: [60, 58, 62]
  }
};

export default function UnitChart({ area = 'All Areas' }: { area?: string }) {
  const [selectedArea, setSelectedArea] = useState(area);

  useEffect(() => {
    setSelectedArea(area);
  }, [area]);

  const currentData = allData[selectedArea] || allData['All Areas'];

  const data = {
    labels: currentData.units,
    datasets: [
      {
        type: 'line' as const,
        label: 'MARGIN %',
        borderColor: '#10b981',
        borderWidth: 2,
        fill: false,
        data: currentData.margin,
        yAxisID: 'y1',
        tension: 0.4,
        pointRadius: 4,
      },
      {
        type: 'bar' as const,
        label: 'REVENUE',
        backgroundColor: '#ff9147',
        data: currentData.revenue,
        borderRadius: 4,
        barThickness: 16,
        yAxisID: 'y',
      },
      {
        type: 'bar' as const,
        label: 'COST',
        backgroundColor: '#cbd5e1',
        data: currentData.cost,
        borderRadius: 4,
        barThickness: 16,
        yAxisID: 'y',
      },
    ],
  };

  const options: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { padding: 10, cornerRadius: 10 }
    },
    scales: {
      x: { grid: { display: false } },
      y: {
        position: 'left',
        grid: { color: '#f8fafc' },
        ticks: { callback: (value: any) => `$${value}k`, font: { size: 10 } }
      },
      y1: {
        position: 'right',
        grid: { display: false },
        ticks: { callback: (value: any) => `${value}%`, font: { size: 10 } },
        min: 0,
        max: 100
      }
    }
  };

  return (
    <div className="bg-white p-5 md:p-8 lg:p-10 rounded-xl border border-zinc-100 shadow-sm h-full flex flex-col group hover:shadow-md transition-all">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h3 className="text-xl font-extrabold text-zinc-900 tracking-tight">Unit Performance</h3>
          <p className="text-xs font-bold text-zinc-400 mt-1 uppercase tracking-widest">{selectedArea} Fleet Drill-down</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-zinc-50 flex items-center justify-center text-zinc-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
             <BarChart3 size={20} />
          </div>
        </div>
      </div>
      
      <div className="flex-1 min-h-[350px]">
        <Chart type="bar" options={options as any} data={data as any} />
      </div>
    </div>
  );
}
