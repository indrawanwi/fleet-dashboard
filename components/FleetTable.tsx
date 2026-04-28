"use client";

import React, { useState, useMemo } from 'react';
import { 
  MoreHorizontal, 
  Truck, 
  ChevronUp, 
  ChevronDown, 
  Download, 
  ChevronLeft, 
  ChevronRight,
  Eye
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function FleetTable() {
  const initialData = [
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

  const [sortField, setSortField] = useState<string>('plate');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedData = useMemo(() => {
    return [...initialData].sort((a: any, b: any) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      
      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }, [sortField, sortDirection]);

  const totalPages = Math.ceil(sortedData.length / itemsPerPage);
  const paginatedData = sortedData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Efisien': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'Kritis': return 'bg-rose-50 text-rose-600 border-rose-100';
      case 'Perhatian': return 'bg-amber-50 text-amber-600 border-amber-100';
      default: return 'bg-zinc-50 text-zinc-600 border-zinc-100';
    }
  };

  const SortIcon = ({ field }: { field: string }) => {
    if (sortField !== field) return <ChevronUp className="opacity-20" size={12} />;
    return sortDirection === 'asc' ? <ChevronUp size={12} className="text-primary" /> : <ChevronDown size={12} className="text-primary" />;
  };

  return (
    <div className="flex flex-col h-full">
      {/* Table Toolbar */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-100">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-zinc-900 tracking-tight">Real-time Fleet Status</span>
          <span className="px-2 py-0.5 bg-zinc-100 text-zinc-500 text-[10px] font-black rounded-md">{initialData.length} Units</span>
        </div>
        <div className="flex items-center gap-3">
           <button className="flex items-center gap-2 px-4 py-2 bg-white border border-zinc-200 rounded-xl text-xs font-bold text-zinc-600 hover:bg-zinc-50 transition-all shadow-sm">
              <Eye size={16} />
              View All
           </button>
           <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-xs font-bold hover:bg-primary/90 transition-all shadow-sm">
              <Download size={16} />
              Export
           </button>
        </div>
      </div>

      {/* Table Body */}
      <div className="w-full overflow-x-auto scrollbar-hide flex-1">
        <table className="w-full text-left border-collapse min-w-[1400px]">
          <thead>
            <tr className="border-b border-zinc-50">
              {[
                { label: 'Unit', field: 'plate', align: 'left' },
                { label: 'Status', field: 'status', align: 'center' },
                { label: 'Revenue', field: 'revenue', align: 'right' },
                { label: 'Cost', field: 'cost', align: 'right' },
                { label: 'Margin %', field: 'margin', align: 'right' },
                { label: 'Working Hour', field: 'workHour', align: 'right' },
                { label: 'Distance', field: 'distance', align: 'right' },
                { label: 'Load Factor Tons', field: 'lfTons', align: 'right' },
                { label: 'Load Factor Volume', field: 'lfVol', align: 'right' },
                { label: 'Total Drop Point', field: 'drops', align: 'right' },
                { label: 'Total DO', field: 'doCount', align: 'right' },
              ].map((col) => (
                <th 
                  key={col.field}
                  onClick={() => handleSort(col.field)}
                  className={cn(
                    "px-6 py-4 text-[10px] font-black text-zinc-400 uppercase tracking-widest cursor-pointer hover:text-zinc-900 transition-colors group",
                    col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left'
                  )}
                >
                  <div className={cn("flex items-center gap-2", col.align === 'right' ? 'justify-end' : col.align === 'center' ? 'justify-center' : 'justify-start')}>
                    {col.label}
                    <SortIcon field={col.field} />
                  </div>
                </th>
              ))}
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-50">
            {paginatedData.map((item) => (
              <tr key={item.id} className="hover:bg-zinc-50/50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white border border-zinc-200 flex items-center justify-center text-zinc-400 group-hover:border-primary/20 transition-colors">
                      <Truck size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-black text-zinc-900 tracking-tight">{item.plate}</p>
                      <p className="text-[10px] font-bold text-zinc-400 uppercase">{item.type}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={cn("px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border", getStatusStyle(item.status))}>
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right font-bold text-zinc-900 text-sm">
                  Rp {item.revenue}
                </td>
                <td className="px-6 py-4 text-right font-medium text-zinc-500 text-sm">
                  Rp {item.cost}
                </td>
                <td className="px-6 py-4 text-right font-bold text-emerald-600 text-sm">
                  {item.margin}%
                </td>
                <td className="px-6 py-4 text-right font-medium text-zinc-700 text-sm">
                  {item.workHour}h
                </td>
                <td className="px-6 py-4 text-right font-medium text-zinc-700 text-sm">
                  {item.distance.toLocaleString()}km
                </td>
                <td className="px-6 py-4 text-right font-medium text-zinc-700 text-sm">
                  {item.lfTons}t
                </td>
                <td className="px-6 py-4 text-right font-medium text-zinc-700 text-sm">
                  {item.lfVol}%
                </td>
                <td className="px-6 py-4 text-right font-medium text-zinc-700 text-sm">
                  {item.drops}
                </td>
                <td className="px-6 py-4 text-right font-black text-primary text-sm">
                  {item.doCount}
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 hover:bg-white rounded-lg text-zinc-400 hover:text-zinc-900 transition-all border border-transparent hover:border-zinc-200">
                    <MoreHorizontal size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="px-6 py-4 border-t border-zinc-100 bg-zinc-50/30 flex items-center justify-between">
        <p className="text-xs font-bold text-zinc-400">
          Showing <span className="text-zinc-900">{(currentPage-1)*itemsPerPage + 1}</span> to <span className="text-zinc-900">{Math.min(currentPage*itemsPerPage, sortedData.length)}</span> of <span className="text-zinc-900">{sortedData.length}</span> results
        </p>
        <div className="flex items-center gap-2">
           <button 
             onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
             disabled={currentPage === 1}
             className="p-2 bg-white border border-zinc-200 rounded-xl text-zinc-400 hover:text-zinc-900 hover:border-zinc-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
           >
              <ChevronLeft size={16} />
           </button>
           <div className="flex items-center gap-1">
              {[...Array(totalPages)].map((_, i) => (
                <button 
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={cn(
                    "w-10 h-10 flex items-center justify-center rounded-xl text-xs font-black transition-all",
                    currentPage === i + 1 ? "bg-primary text-white shadow-md shadow-primary/20" : "bg-white border border-zinc-100 text-zinc-400 hover:bg-zinc-50"
                  )}
                >
                  {i + 1}
                </button>
              ))}
           </div>
           <button 
             onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
             disabled={currentPage === totalPages}
             className="p-2 bg-white border border-zinc-200 rounded-xl text-zinc-400 hover:text-zinc-900 hover:border-zinc-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
           >
              <ChevronRight size={16} />
           </button>
        </div>
      </div>
    </div>
  );
}
