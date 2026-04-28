"use client";

import React, { useState, useRef, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';
import BottomNav from '@/components/BottomNav';
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Truck,
  User,
  X,
  CreditCard,
  Settings,
  Info,
  Smartphone,
  Hash,
  Activity,
  Fuel,
  ShieldAlert,
  ChevronRight,
  Upload,
  ArrowLeft,
  CheckCircle2
} from 'lucide-react';
import { cn } from '@/lib/utils';

// --- Dummy Data ---
const initialFleets = [
  { id: 'FR-001', plate: 'B 1234 ABC', type: 'Wingbox', driver: 'Alex Johnson', brand: 'Hino', year: '2022', status: 'Active' },
  { id: 'FR-002', plate: 'D 5678 DEF', type: 'Trailer', driver: 'Sarah Williams', brand: 'Scania', year: '2021', status: 'Active' },
  { id: 'FR-003', plate: 'L 9012 GHI', type: 'CDE', driver: 'Michael Chen', brand: 'Isuzu', year: '2023', status: 'Active' },
];

export default function FleetAssetsPage() {
  const [view, setView] = useState<'list' | 'create'>('list');
  const [activeSection, setActiveSection] = useState('unit');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const sections = [
    { id: 'unit', label: 'Unit Info', icon: Info },
    { id: 'license', label: 'License Info', icon: CreditCard },
    { id: 'vehicle', label: 'Vehicle Specs', icon: Truck },
    { id: 'driver', label: 'Driver Assignment', icon: User },
    { id: 'fuel', label: 'Fuel & Eco', icon: Fuel },
    { id: 'harsh', label: 'Harsh Behavior', icon: ShieldAlert },
    { id: 'other', label: 'Miscellaneous', icon: Activity },
  ];

  useEffect(() => {
    const observerOptions = {
      root: scrollContainerRef.current,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id.replace('section-', ''));
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((section) => {
      const element = document.getElementById(`section-${section.id}`);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [view, sections]);

  const scrollToSection = (id: string) => {
    // Temporarily disable observer during smooth scroll? 
    // Usually not needed if rootMargin is tuned.
    const element = document.getElementById(`section-${id}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (view === 'create') {
    return (
      <div className="flex h-screen bg-zinc-50 overflow-hidden">
        <Sidebar />
        
        <div className="flex-1 flex flex-col min-w-0 h-full animate-in fade-in duration-300">
          {/* Create Flow Header */}
          <header className="h-20 bg-white border-b border-zinc-200 px-6 md:px-10 flex items-center justify-between flex-shrink-0 z-50 shadow-sm transition-all">
            <div className="flex items-center gap-4 md:gap-6">
              <button 
                onClick={() => setView('list')}
                className="h-10 w-10 flex items-center justify-center rounded-xl bg-zinc-100 text-zinc-500 hover:bg-primary/10 hover:text-primary transition-all shadow-sm flex-shrink-0 group"
              >
                <ArrowLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
              </button>
              <div className="min-w-0">
                <h3 className="text-lg md:text-xl font-extrabold text-zinc-900 leading-none tracking-tight truncate">New Asset Blueprint</h3>
                <p className="text-[10px] font-bold text-primary flex items-center gap-1.5 mt-2.5 uppercase tracking-widest whitespace-nowrap">
                  <span className="flex h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                  Live Draft • {new Date().toLocaleTimeString()}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 md:gap-5">
              <button 
                onClick={() => setView('list')}
                className="px-4 md:px-6 py-2.5 text-xs md:text-sm font-bold text-zinc-400 hover:text-zinc-900 transition-colors hidden sm:block"
              >
                Discard
              </button>
              <button className="px-5 md:px-8 py-3 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary/90 transition-all shadow-[0_4px_15px_rgba(255,145,71,0.3)] hover:scale-[1.02] active:scale-[0.98]">
                Deploy Asset
              </button>
            </div>
          </header>

          <div className="flex-1 flex overflow-hidden">
            {/* Section Navigator (Vertical Rail) */}
            <nav className="w-72 bg-white border-r border-zinc-200 p-6 flex flex-col gap-1 hidden xl:flex flex-shrink-0 h-full overflow-y-auto">
              <div className="mb-6 px-4">
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em] mb-2">Configuration Map</p>
                <div className="h-1 w-8 bg-primary/20 rounded-full" />
              </div>
              
              <div className="space-y-1">
                {sections.map((section) => {
                  const isActive = activeSection === section.id;
                  return (
                    <button
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      className={cn(
                        "w-full flex items-center justify-between px-4 py-4 rounded-2xl transition-all duration-300 group text-left relative overflow-hidden",
                        isActive 
                          ? "bg-primary text-white shadow-lg shadow-primary/20 scale-[1.02]" 
                          : "text-zinc-500 hover:bg-zinc-50 hover:text-primary"
                      )}
                    >
                      <div className="flex items-center gap-3.5 z-10">
                        <section.icon size={18} strokeWidth={isActive ? 2.5 : 2} className={cn(isActive ? "text-white" : "text-zinc-400 group-hover:text-primary transition-colors")} />
                        <span className="text-sm font-bold tracking-tight">{section.label}</span>
                      </div>
                      
                      {isActive && (
                        <div className="absolute inset-0 bg-gradient-to-r from-primary to-orange-400 opacity-100" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-auto px-4 pt-8">
                <div className="bg-zinc-50 rounded-2xl p-4 border border-zinc-100">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Completion</p>
                    <p className="text-[10px] font-bold text-primary tracking-wider">42%</p>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[42%] transition-all duration-1000" />
                  </div>
                </div>
              </div>
            </nav>

            {/* Main Form Content - Wide mode */}
            <div className="flex-1 overflow-y-auto bg-zinc-50/30 scroll-smooth p-6 md:p-10 lg:p-14" ref={scrollContainerRef}>
              <div className="w-full max-w-[1600px] mx-auto space-y-16 md:space-y-24 pb-24">

                <section id="section-unit" className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-500">
                  <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                    <SectionHeading icon={Smartphone} title="Unit Information" />
                    <span className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest hidden sm:block">Protocol 01</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 bg-white p-6 md:p-10 rounded-3xl border border-zinc-100 shadow-sm relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-primary/2 opacity-0 group-hover:opacity-100 transition-opacity rotate-12 translate-x-8 -translate-y-8" />
                    <InputField label="Car Plate" placeholder="e.g. B 1234 ABC" icon={Hash} />
                    <InputField label="Serial Number" placeholder="e.g. SN-998877" icon={Hash} />
                    <InputField label="GPS Type" placeholder="Select GPS Type" isSelect options={['GT06', 'TK103', 'Protocal X']} />
                    <InputField label="GSM Number" placeholder="+62 812..." icon={Smartphone} />
                    <InputField label="Vehicle ID" placeholder="Unique Internal ID" icon={Hash} />
                  </div>
                </section>

                <section id="section-license" className="space-y-8">
                  <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                    <SectionHeading icon={CreditCard} title="License Information" />
                    <span className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest hidden sm:block">Protocol 02</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 bg-white p-6 md:p-10 rounded-3xl border border-zinc-100 shadow-sm">
                    <InputField label="Engine No" placeholder="e.g. ENG-123" />
                    <InputField label="Engine Capacity" placeholder="e.g. 2500cc" />
                    <InputField label="KIR No" placeholder="KIR Number" />
                    <InputField label="STNK No" placeholder="STNK Number" />
                    <InputField label="BPKB No" placeholder="BPKB Number" />
                    <InputField label="Chassis Number" placeholder="Chassis Number" />
                    <InputField label="Year Production" placeholder="2023" />
                    <InputField label="Legal Date" type="date" />
                    <InputField label="Company ID" placeholder="Select Company" isSelect options={['Panda Logistics', 'Tiger Express']} />
                  </div>
                </section>

                <section id="section-vehicle" className="space-y-8">
                  <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                    <SectionHeading icon={Truck} title="Vehicle Information" />
                    <span className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest hidden sm:block">Protocol 03</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 bg-white p-6 md:p-10 rounded-3xl border border-zinc-100 shadow-sm">
                    <InputField label="Brand" placeholder="e.g. Hino, Scania" />
                    <InputField label="Type" placeholder="e.g. Wingbox, Trailer" />
                    <InputField label="Model" placeholder="e.g. Ranger, G410" />
                    <InputField label="Asset No" placeholder="Asset Identifier" />
                    <InputField label="Total Seat" placeholder="e.g. 3" />
                    <InputField label="Icon" isSelect options={['Truck Standard', 'Van', 'Motorcycle']} />
                    <div className="sm:col-span-2 lg:col-span-3 xl:col-span-4">
                      <InputField label="Vehicle Type Definition" isSelect options={['Heavy Duty', 'Medium Duty', 'Light Duty']} />
                    </div>
                  </div>
                </section>

                <section id="section-driver" className="space-y-8">
                  <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                    <SectionHeading icon={User} title="Driver Information" />
                    <span className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest hidden sm:block">Protocol 04</span>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    <div className="lg:col-span-1 space-y-6">
                      <InputField label="Select Driver" isSelect options={['Alex Johnson', 'Sarah Williams', 'Michael Chen']} />
                      <InputField label="Password" type="password" placeholder="Driver App Password" />
                    </div>
                    <div className="lg:col-span-3">
                      <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-3 ml-1">Photo Preview</label>
                      <div className="h-56 w-full border-2 border-dashed border-zinc-100 bg-white rounded-[2rem] flex flex-col items-center justify-center group hover:border-primary/30 transition-all cursor-pointer overflow-hidden shadow-inner">
                        <div className="h-14 w-14 rounded-2xl bg-zinc-50 flex items-center justify-center text-zinc-300 group-hover:bg-primary/10 group-hover:text-primary transition-all mb-4">
                          <Upload size={28} />
                        </div>
                        <p className="text-sm font-bold text-zinc-900">Upload Identity Data</p>
                        <p className="text-[11px] font-medium text-zinc-400 mt-1 uppercase tracking-wider">PNG, JPG, HEIC UP TO 10MB</p>
                      </div>
                    </div>
                  </div>
                </section>

                <section id="section-fuel" className="space-y-8">
                  <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                    <SectionHeading icon={Fuel} title="Vehicle Settings (Fuel)" />
                    <span className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest hidden sm:block">Protocol 05</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 bg-white p-6 md:p-10 rounded-3xl border border-zinc-100 shadow-sm">
                    <InputField label="BBM Type" isSelect options={['Solar', 'Dexlite', 'Pertamina Dex']} />
                    <InputField label="Fuel Ratio" placeholder="e.g. 1:10" />
                    <InputField label="Fuel Ratio Unit" isSelect options={['Km/L', 'L/100Km']} />
                    <InputField label="Idle Fuel Ratio" placeholder="e.g. 0.5 L/H" />
                    <InputField label="Tank Capacity" placeholder="e.g. 200 L" />
                    <InputField label="Max Speed" placeholder="e.g. 80 Km/h" />
                  </div>
                </section>

                <section id="section-harsh" className="space-y-8">
                  <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                    <SectionHeading icon={ShieldAlert} title="Harsh Behavior" />
                    <span className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest hidden sm:block">Protocol 06</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 bg-white p-6 md:p-10 rounded-3xl border border-zinc-100 shadow-sm">
                    <InputField label="Acuan HA (Harsh Accel)" placeholder="Value" />
                    <InputField label="Acuan HB (Harsh Braking)" placeholder="Value" />
                    <InputField label="Acuan HC (Harsh Corner)" placeholder="Value" />
                    <div className="sm:col-span-2 lg:col-span-3 xl:col-span-4">
                      <InputField label="Load Capacity" placeholder="e.g. 25000 Kg" />
                    </div>
                  </div>
                </section>

                <section id="section-other" className="space-y-8">
                  <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                    <SectionHeading icon={Activity} title="Other Information" />
                    <span className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest hidden sm:block">Protocol 07</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 bg-white p-6 md:p-10 rounded-3xl border border-zinc-100 shadow-sm">
                    <InputField label="GMT" placeholder="e.g. +7" />
                    <InputField label="Synchrone Server" isSelect options={['Main Server', 'Backup Server']} />
                    <InputField label="Mirroring" isSelect options={['Enable', 'Disable']} />
                    <InputField label="Vendor ID" isSelect options={['GpsGate', 'Traccar', 'Custom']} />
                    <InputField label="SN Eseal" isSelect options={['Option 1', 'Option 2']} />
                    <InputField label="Ruas Jalan" isSelect options={['Trans Jawa', 'Trans Sumatera']} />
                    <InputField label="Type Kendaraan JSM" isSelect options={['Type 1', 'Type 2']} />
                    <InputField label="Vendor Name" placeholder="Vendor Co. Ltd" />
                    <InputField label="No Vendor" placeholder="VND-001" disabled />

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:col-span-2 lg:col-span-3 xl:col-span-4 bg-zinc-50 p-8 rounded-3xl border border-zinc-100">
                      <div className="flex items-center gap-4">
                        <input type="checkbox" id="vendor_contract" className="h-6 w-6 rounded-lg border-zinc-300 text-primary focus:ring-primary transition-all cursor-pointer" />
                        <label htmlFor="vendor_contract" className="text-sm font-bold text-zinc-700 cursor-pointer uppercase tracking-tight">Vendor Contract Active</label>
                      </div>
                      <div className="w-px h-10 bg-zinc-200 hidden sm:block" />
                      <div className="flex items-center gap-4">
                        <input type="checkbox" id="mdvr" className="h-6 w-6 rounded-lg border-zinc-300 text-primary focus:ring-primary transition-all cursor-pointer" />
                        <label htmlFor="mdvr" className="text-sm font-bold text-zinc-700 cursor-pointer uppercase tracking-tight">Real-time MDVR Sync</label>
                      </div>
                    </div>
                  </div>
                </section>

              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 bg-background pb-20 lg:pb-0">
        <Topbar />

        <main className="flex-1 p-6 lg:p-10 space-y-6 overflow-y-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-extrabold text-zinc-900 tracking-tight">Fleet Assets</h2>
              <p className="text-zinc-500 font-medium mt-1">Manage and monitor your vehicle database.</p>
            </div>

            <button
              onClick={() => setView('create')}
              className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary/90 transition-all shadow-[0_4px_12px_rgba(255,145,71,0.2)]"
            >
              <Plus size={20} />
              Add New Fleet
            </button>
          </div>

          {/* Filters & Search */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl border border-zinc-100 shadow-sm">
            <div className="relative w-full md:w-96 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-primary transition-colors" size={18} />
              <input
                type="text"
                placeholder="Search by plate, ID, or driver..."
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white border border-zinc-200 rounded-xl text-sm font-bold text-zinc-600 hover:bg-zinc-50 transition-all">
                <Filter size={18} />
                Filters
              </button>
            </div>
          </div>

          {/* Assets Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {initialFleets.map((fleet) => (
              <div key={fleet.id} className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6 hover:shadow-md transition-all group">
                <div className="flex items-start justify-between mb-4">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <Truck size={24} />
                  </div>
                  <button className="p-2 text-zinc-400 hover:bg-zinc-50 rounded-lg">
                    <MoreVertical size={20} />
                  </button>
                </div>

                <div className="space-y-1 mb-4">
                  <h3 className="text-lg font-bold text-zinc-900 group-hover:text-primary transition-colors">{fleet.plate}</h3>
                  <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{fleet.id} • {fleet.type}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 py-4 border-t border-zinc-50">
                  <div className="flex items-center gap-2 text-zinc-500">
                    <User size={14} />
                    <span className="text-xs font-medium">{fleet.driver}</span>
                  </div>
                  <div className="flex items-center gap-2 text-zinc-500">
                    <Activity size={14} />
                    <span className="text-xs font-medium">{fleet.brand}</span>
                  </div>
                </div>

                <button className="w-full mt-4 flex items-center justify-center gap-2 py-2.5 bg-zinc-50 text-zinc-600 rounded-xl text-xs font-bold hover:bg-primary/5 hover:text-primary transition-all">
                  View Full Specs
                  <ChevronRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </main>

        <BottomNav />
      </div>
    </>
  );
}

// --- Helper Components ---

function SectionHeading({ icon: Icon, title }: any) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
        <Icon size={20} />
      </div>
      <h4 className="text-lg font-bold text-zinc-900">{title}</h4>
    </div>
  );
}

function InputField({ label, placeholder, icon: Icon, isSelect, options, type = "text", disabled = false }: any) {
  return (
    <div className="flex flex-col gap-2.5">
      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.15em] ml-1">{label}</label>
      <div className="relative group">
        {Icon && <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-primary transition-colors" size={16} />}

        {isSelect ? (
          <select className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl py-3 pl-4 pr-10 text-sm font-semibold text-zinc-700 focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all appearance-none cursor-pointer">
            <option value="" disabled hidden>{placeholder || `Select ${label}`}</option>
            {options?.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
          </select>
        ) : (
          <input
            type={type}
            placeholder={placeholder}
            disabled={disabled}
            className={cn(
              "w-full bg-zinc-50 border border-zinc-200 rounded-2xl py-3 pr-4 text-sm font-semibold text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all disabled:opacity-50",
              Icon ? "pl-11" : "pl-5"
            )}
          />
        )}
      </div>
    </div>
  );
}
