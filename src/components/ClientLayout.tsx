"use client";

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Building2, Briefcase, Users, Settings, LogOut,
  Search, Bell, Menu, X, ChevronDown, Shield, Palette
} from 'lucide-react';

const navItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Companies', path: '/companies', icon: Building2 },
  { name: 'Jobs', path: '/jobs', icon: Briefcase },
  { name: 'Pipeline', path: '/pipeline', icon: Users },
  { 
    name: 'Settings', 
    icon: Settings,
    subItems: [
      { name: 'Company Customization', path: '/settings/company', icon: Palette },
      { name: 'Admin Management', path: '/settings/admin', icon: Shield },
    ]
  },
];

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const pathname = usePathname() || '/';

  return (
    <div className="flex h-screen w-full bg-[#f8fafc] overflow-hidden font-sans text-slate-900">
      
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static top-0 left-0 z-50 h-full w-[260px] bg-white border-r border-slate-100 flex flex-col transition-transform duration-300 ease-in-out ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        {/* Logo */}
        <div className="h-[80px] px-6 flex items-center gap-3 shrink-0 border-b border-transparent">
          <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold text-lg shadow-sm">
            E
          </div>
          <span className="font-semibold text-xl text-slate-800 tracking-tight">Elevate HR</span>
          <button 
            className="ml-auto lg:hidden text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-50 transition-colors cursor-pointer"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 px-4 py-6 flex flex-col gap-1.5 overflow-y-auto custom-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            
            if (item.subItems) {
              const isActiveGroup = pathname.startsWith('/settings');
              return (
                <div key={item.name} className="flex flex-col gap-1">
                  <button
                    onClick={() => setSettingsOpen(!settingsOpen)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group cursor-pointer ${
                      isActiveGroup 
                        ? 'bg-brand-50 text-brand-700 relative overflow-hidden' 
                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {isActiveGroup && (
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-600 rounded-r-full" />
                      )}
                      <Icon size={18} className={`${isActiveGroup ? 'text-brand-600' : 'text-slate-400 group-hover:text-slate-600'} transition-colors`} />
                      {item.name}
                    </div>
                    <ChevronDown size={16} className={`transition-transform duration-200 ${settingsOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {settingsOpen && (
                    <div className="flex flex-col gap-1 pl-4 mt-1">
                      {item.subItems.map((subItem) => {
                        const SubIcon = subItem.icon;
                        const isActive = pathname === subItem.path;
                        return (
                          <Link
                            key={subItem.name}
                            href={subItem.path}
                            className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all group ${
                              isActive 
                                ? 'bg-brand-50/50 text-brand-700' 
                                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                            }`}
                            onClick={() => setSidebarOpen(false)}
                          >
                            <SubIcon size={16} className={`${isActive ? 'text-brand-600' : 'text-slate-400 group-hover:text-slate-600'} transition-colors`} />
                            {subItem.name}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            const isActive = pathname === item.path;
            return (
              <Link
                key={item.name}
                href={item.path!}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  isActive 
                    ? 'bg-brand-50 text-brand-700 relative overflow-hidden' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`}
                onClick={() => setSidebarOpen(false)}
              >
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-600 rounded-r-full" />
                )}
                <Icon size={18} className={`${isActive ? 'text-brand-600' : 'text-slate-400 group-hover:text-slate-600'} transition-colors`} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 flex flex-col gap-4 shrink-0">
          <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors group cursor-pointer">
            <LogOut size={18} className="text-slate-400 group-hover:text-red-500 transition-colors" />
            Log Out
          </button>
        </div>
      </aside>

      {/* Main Content (Fluid) */}
      <div className="flex-1 flex flex-col min-w-0 h-full">
        {/* Header */}
        <header className="h-[80px] bg-brand-600 text-white px-4 md:px-8 flex items-center justify-between shrink-0 transition-colors drop-shadow-sm z-10">
          <div className="flex items-center gap-4 flex-1">
            <button 
              className="lg:hidden text-brand-100 hover:text-white p-1.5 -ml-1.5 rounded-md hover:bg-brand-500 transition-colors cursor-pointer"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>
            
            <h1 className="text-xl font-semibold hidden lg:block text-white tracking-tight">Dashboard</h1>
            
            {/* Search Bar - Hidden on very small screens */}
            <div className="hidden md:flex relative max-w-md w-full lg:ml-12">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-200" size={18} />
              <input 
                type="text" 
                placeholder="Search jobs, companies..." 
                className="w-full bg-white/10 border border-brand-500 pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none focus:ring-2 focus:ring-white/50 focus:border-brand-400 transition-all placeholder:text-brand-200 text-white shadow-inner"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 lg:gap-6">
            <button className="hidden md:flex relative text-brand-100 hover:text-white transition-colors p-2 rounded-full hover:bg-brand-500 cursor-pointer">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-brand-600"></span>
            </button>
            
            <div className="flex items-center gap-3 pl-2 sm:pl-4 lg:pl-6 border-l border-brand-500">
              <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-brand-700 font-bold uppercase text-sm shrink-0 cursor-pointer shadow-sm">
                OA
              </div>
              <div className="flex flex-col hidden sm:flex cursor-pointer group">
                <span className="text-sm font-medium text-white leading-none group-hover:text-brand-100 transition-colors">Super Admin</span>
                <span className="text-xs text-brand-200 mt-1">System Owner</span>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content Container */}
        <main className="flex-1 overflow-y-auto px-4 md:px-8 pb-8 custom-scrollbar relative">
          {children}
        </main>
      </div>
    </div>
  );
}
