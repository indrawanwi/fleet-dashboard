"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Truck, 
  Scale, 
  BarChart3, 
  FileText 
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Home', href: '/', icon: LayoutDashboard },
  { name: 'Assets', href: '/assets', icon: Truck },
  { name: 'Loads', href: '/loads', icon: Scale },
  { name: 'Analysis', href: '/revenue', icon: BarChart3 },
  { name: 'Reports', href: '/reports', icon: FileText },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 glass border-t border-zinc-100 flex items-center justify-around h-20 pb-4 px-2 z-50 lg:hidden shadow-[0_-8px_30px_rgba(0,0,0,0.04)]">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              "flex flex-col items-center justify-center gap-1 flex-1 h-full transition-all duration-200",
              isActive ? "text-primary" : "text-zinc-400 hover:text-zinc-600"
            )}
          >
            <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
            <span className={cn("text-[10px] font-medium transition-all", isActive ? "scale-110" : "scale-100")}>
              {item.name}
            </span>
            {isActive && (
              <span className="absolute bottom-0 w-8 h-1 bg-primary rounded-t-full"></span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
