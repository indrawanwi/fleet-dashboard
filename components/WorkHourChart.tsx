"use client";

import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { Clock } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const allData: Record<string, any> = {
  'All Areas': {
    labels: ['FR-001', 'FR-002', 'FR-003', 'FR-004', 'FR-005', 'FR-006', 'FR-007', 'FR-008', 'FR-009', 'FR-010'],
    workHours: [205, 184, 190, 175, 162, 155, 148, 142, 138, 130],
    distance: [1560, 1240, 1100, 950, 980, 880, 850, 720, 120, 680],
  },
  'Jakarta': {
    labels: ['JK-101', 'JK-102', 'JK-103', 'JK-104', 'JK-105'],
    workHours: [220, 195, 210, 185, 200],
    distance: [1800, 1500, 1650, 1200, 1400],
  },
  'Surabaya': {
    labels: ['SB-201', 'SB-202', 'SB-203', 'SB-204'],
    workHours: [180, 170, 175, 160],
    distance: [1400, 1200, 1300, 1100],
  },
  'Medan': {
    labels: ['MD-301', 'MD-302', 'MD-303'],
    workHours: [190, 185, 180],
    distance: [1500, 1450, 1400],
  },
  'Makassar': {
    labels: ['MK-401', 'MK-402'],
    workHours: [170, 165],
    distance: [1300, 1250],
  },
  'Bandung': {
    labels: ['BD-501', 'BD-502', 'BD-503', 'BD-504'],
    workHours: [210, 200, 190, 180],
    distance: [1600, 1500, 1400, 1300],
  }
};

export default function WorkHourChart({ area = 'All Areas' }: { area?: string }) {
  const currentData = allData[area] || allData['All Areas'];

  const data = {
    labels: currentData.labels,
    datasets: [
      {
        label: 'WORKING HOUR (HR)',
        data: currentData.workHours,
        backgroundColor: '#ff9147',
        borderRadius: 4,
        barThickness: 12,
        yAxisID: 'y',
      },
      {
        label: 'DISTANCE (KM)',
        data: currentData.distance,
        backgroundColor: '#cbd5e1',
        borderRadius: 4,
        barThickness: 12,
        yAxisID: 'y1',
      },
    ],
  };

  const options: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        align: 'end' as const,
        labels: {
          usePointStyle: true,
          pointStyle: 'rectRounded',
          font: { size: 10, weight: 'bold' },
          padding: 15
        }
      },
      tooltip: {
        backgroundColor: '#fff',
        titleColor: '#1e293b',
        bodyColor: '#475569',
        borderColor: '#f1f5f9',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 12,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { 
          font: { size: 10, weight: 'bold' },
          color: '#94a3b8' 
        }
      },
      y: {
        type: 'linear' as const,
        display: true,
        position: 'left' as const,
        grid: { color: '#f1f5f9' },
        ticks: { 
          callback: (value: any) => `${value}h`,
          font: { size: 10 },
          color: '#94a3b8'
        },
        title: { display: true, text: 'Hours', font: { size: 10 } }
      },
      y1: {
        type: 'linear' as const,
        display: true,
        position: 'right' as const,
        grid: { display: false },
        ticks: { 
          callback: (value: any) => `${value}km`,
          font: { size: 10 },
          color: '#94a3b8'
        },
        title: { display: true, text: 'Distance', font: { size: 10 } }
      },
    },
  };

  return (
    <div className="bg-white p-5 md:p-8 lg:p-10 rounded-xl border border-zinc-100 shadow-sm h-full flex flex-col group hover:shadow-md transition-all">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-extrabold text-zinc-900 tracking-tight">Top Performance</h3>
          <p className="text-xs font-bold text-zinc-400 mt-1 uppercase tracking-widest">{area} Activity Overview</p>
        </div>
        <div className="h-10 w-10 rounded-xl bg-zinc-50 flex items-center justify-center text-zinc-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
           <Clock size={20} />
        </div>
      </div>
      
      <div className="flex-1 min-h-[350px]">
        <Bar options={options} data={data} />
      </div>
    </div>
  );
}
