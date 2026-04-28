"use client";

import React from 'react';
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
import { Map } from 'lucide-react';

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

const labels = ['Jabodetabek', 'Jawa Barat', 'Jawa Tengah', 'Jawa Timur', 'Sumatera'];

const data = {
  labels,
  datasets: [
    {
      type: 'line' as const,
      label: 'MARGIN %',
      borderColor: '#10b981',
      borderWidth: 2,
      fill: false,
      data: [52, 48, 45, 55, 42],
      yAxisID: 'y1',
      tension: 0.4,
      pointRadius: 4,
    },
    {
      type: 'bar' as const,
      label: 'REVENUE',
      backgroundColor: '#ff9147',
      data: [420, 350, 280, 390, 210],
      borderRadius: 6,
      barThickness: 20,
      yAxisID: 'y',
    },
    {
      type: 'bar' as const,
      label: 'COST',
      backgroundColor: '#cbd5e1',
      data: [200, 180, 150, 175, 120],
      borderRadius: 6,
      barThickness: 20,
      yAxisID: 'y',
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
        boxWidth: 10,
        usePointStyle: true,
        font: { size: 10, weight: 'bold' }
      }
    },
    tooltip: {
      padding: 10,
      cornerRadius: 10,
    }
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

export default function AreaChart({ area = 'All Areas' }: { area?: string }) {
  return (
    <div className="bg-white p-5 md:p-8 lg:p-10 rounded-xl border border-zinc-100 shadow-sm h-full flex flex-col group hover:shadow-md transition-all">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-extrabold text-zinc-900 tracking-tight">Regional Distribution</h3>
          <p className="text-xs font-bold text-zinc-400 mt-1 uppercase tracking-widest">{area} Comparison Analysis</p>
        </div>
        <div className="h-10 w-10 rounded-xl bg-zinc-50 flex items-center justify-center text-zinc-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
           <Map size={20} />
        </div>
      </div>
      <div className="flex-1 min-h-[350px]">
        <Chart type="bar" options={options as any} data={data as any} />
      </div>
    </div>
  );
}
