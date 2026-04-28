"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Truck,
  Scale,
  BarChart3,
  FileText,
  Headset,
  UserCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Fleet Assets', href: '/assets', icon: Truck },
  { name: 'Load Factors', href: '/loads', icon: Scale },
  { name: 'Revenue Analysis', href: '/revenue', icon: BarChart3 },
  { name: 'Reports', href: '/reports', icon: FileText },
];

const secondaryItems = [
  { name: 'Support', href: '/support', icon: Headset },
  { name: 'Account', href: '/account', icon: UserCircle },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-zinc-100 sticky top-0 h-screen overflow-y-auto">
      <div className="p-6">
        <h1 className="text-xl font-bold text-primary flex items-center gap-2">
          Fleet Productivity
        </h1>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200",
                isActive
                  ? "bg-primary/5 text-primary shadow-[0_4px_12px_rgba(160,65,0,0.1)] border-r-4 border-primary rounded-r-none -mr-4"
                  : "text-zinc-500 hover:bg-zinc-50 hover:text-primary"
              )}
            >
              <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="px-4 py-6 border-t border-zinc-100 space-y-1">
        {secondaryItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-zinc-500 rounded-xl hover:bg-zinc-50 hover:text-primary transition-all duration-200"
          >
            <item.icon size={20} />
            {item.name}
          </Link>
        ))}
      </div>
    </aside>
  );
}
