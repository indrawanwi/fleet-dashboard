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
  ChartOptions,
  BarController,
  LineController
} from 'chart.js';
import { Activity } from 'lucide-react';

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

const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May'];

const data = {
  labels,
  datasets: [
    {
      type: 'line' as const,
      label: 'MARGIN %',
      borderColor: '#10b981',
      borderWidth: 3,
      fill: false,
      data: [45, 42, 48, 38, 52],
      yAxisID: 'y1',
      tension: 0.4,
      pointBackgroundColor: '#10b981',
      pointBorderColor: '#fff',
      pointBorderWidth: 2,
      pointRadius: 5,
    },
    {
      type: 'bar' as const,
      label: 'REVENUE',
      backgroundColor: '#a04100',
      data: [750, 650, 850, 550, 950],
      borderRadius: 6,
      barThickness: 24,
      yAxisID: 'y',
    },
    {
      type: 'bar' as const,
      label: 'COST',
      backgroundColor: '#cbd5e1',
      data: [450, 400, 520, 350, 580],
      borderRadius: 6,
      barThickness: 24,
      yAxisID: 'y',
    },
  ],
};

const options: ChartOptions<'bar'> = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: {
    mode: 'index' as const,
    intersect: false,
  },
  plugins: {
    legend: {
      position: 'top' as const,
      align: 'start' as const,
      labels: {
        usePointStyle: true,
        pointStyle: 'rectRounded',
        padding: 20,
        font: {
          family: 'Inter',
          size: 11,
          weight: 'bold',
        },
        color: '#64748b',
      },
    },
    tooltip: {
      backgroundColor: '#fff',
      titleColor: '#1e293b',
      bodyColor: '#475569',
      borderColor: '#f1f5f9',
      borderWidth: 1,
      padding: 12,
      cornerRadius: 12,
      displayColors: true,
      usePointStyle: true,
    },
  },
  scales: {
    x: {
      grid: {
        display: false,
      },
      border: {
        display: false,
      },
      ticks: {
        font: {
          family: 'Inter',
          size: 11,
        },
        color: '#94a3b8',
      },
    },
    y: {
      type: 'linear' as const,
      display: true,
      position: 'left' as const,
      grid: {
        color: '#f8fafc',
      },
      border: {
        display: false,
      },
      ticks: {
        callback: (value) => `Rp ${value}jt`,
        font: {
          family: 'Inter',
          size: 11,
        },
        color: '#94a3b8',
      },
      min: 0,
      max: 1000,
    },
    y1: {
      type: 'linear' as const,
      display: true,
      position: 'right' as const,
      grid: {
        display: false,
      },
      border: {
        display: false,
      },
      ticks: {
        callback: (value) => `${value}%`,
        font: {
          family: 'Inter',
          size: 11,
        },
        color: '#94a3b8',
      },
      min: 0,
      max: 100,
    },
  },
};

export default function FleetChart({ area = 'All Areas' }: { area?: string }) {
  return (
    <div className="bg-white p-5 md:p-8 lg:p-10 rounded-xl border border-zinc-100 shadow-sm h-full flex flex-col group hover:shadow-md transition-all">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-extrabold text-zinc-900 tracking-tight">Revenue, Cost & Margin</h3>
          <p className="text-xs font-bold text-zinc-400 mt-1 uppercase tracking-widest">{area} Operations Overview</p>
        </div>
        <div className="h-10 w-10 rounded-xl bg-zinc-50 flex items-center justify-center text-zinc-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
          <Activity size={20} />
        </div>
      </div>
      <div className="flex-1 min-h-[350px]">
        <Chart type="bar" options={options as any} data={data as any} />
      </div>
    </div>
  );
}
