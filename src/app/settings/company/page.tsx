"use client";

import { useState, useRef } from 'react';
import { Upload, X, Check, Save, Plus } from 'lucide-react';

type Theme = {
  id: string;
  name: string;
  color: string;
  layout: 'sidebar' | 'topbar';
  logoUrl: string | null;
  companyName: string;
  companyEmail: string;
};

export default function CompanySettings() {
  const [themes, setThemes] = useState<Theme[]>([
    {
      id: '1',
      name: 'Default Theme',
      color: '#4444e2', // brand-600
      layout: 'sidebar',
      logoUrl: null,
      companyName: 'Elevate HR',
      companyEmail: 'contact@elevatehr.com'
    }
  ]);
  
  const [activeThemeId, setActiveThemeId] = useState<string>('1');
  const activeTheme = themes.find(t => t.id === activeThemeId) || themes[0];

  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateActiveTheme = (updates: Partial<Theme>) => {
    setThemes(themes.map(t => t.id === activeThemeId ? { ...t, ...updates } : t));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      updateActiveTheme({ logoUrl: url });
    }
  };

  const addNewTheme = () => {
    const newTheme: Theme = {
      id: Date.now().toString(),
      name: 'New Theme',
      color: '#0ea5e9',
      layout: 'sidebar',
      logoUrl: null,
      companyName: 'New Company',
      companyEmail: 'hello@company.com'
    };
    setThemes([...themes, newTheme]);
    setActiveThemeId(newTheme.id);
  };

  return (
    <div className="mx-auto w-full max-w-[1600px] flex flex-col gap-6 md:gap-8 mt-2 lg:mt-0 pt-10 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Company Customization</h2>
          <p className="text-slate-500 text-sm mt-1">Configure white-label themes and branding for organizations.</p>
        </div>
        <button 
          onClick={addNewTheme}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50 hover:text-brand-600 transition-all shadow-sm cursor-pointer"
        >
          <Plus size={18} />
          <span>New Theme</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Settings Panel */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col gap-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Select Theme</label>
              <select 
                value={activeThemeId}
                onChange={(e) => setActiveThemeId(e.target.value)}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
              >
                {themes.map(t => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </div>

            <hr className="border-slate-100" />

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Theme Name</label>
              <input 
                type="text" 
                value={activeTheme.name}
                onChange={(e) => updateActiveTheme({ name: e.target.value })}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Company Name</label>
                <select 
                  value={activeTheme.companyName}
                  onChange={(e) => updateActiveTheme({ companyName: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                >
                  {['Elevate HR', 'TechCorp Inc.', 'Nexus Innovations', 'Apex Solutions', 'Pioneer Labs', 'Global Dynamics'].map(company => (
                    <option key={company} value={company}>{company}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Contact Email</label>
                <input 
                  type="email" 
                  value={activeTheme.companyEmail}
                  onChange={(e) => updateActiveTheme({ companyEmail: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Primary Color</label>
              <div className="flex items-center gap-3">
                <input 
                  type="color" 
                  value={activeTheme.color}
                  onChange={(e) => updateActiveTheme({ color: e.target.value })}
                  className="w-10 h-10 rounded cursor-pointer border-0 p-0"
                />
                <input 
                  type="text" 
                  value={activeTheme.color}
                  onChange={(e) => updateActiveTheme({ color: e.target.value })}
                  className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 uppercase"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Layout Option</label>
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => updateActiveTheme({ layout: 'sidebar' })}
                  className={`px-4 py-3 border rounded-xl text-sm font-medium transition-colors flex items-center justify-between ${
                    activeTheme.layout === 'sidebar' 
                      ? 'border-brand-500 bg-brand-50 text-brand-700' 
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Sidebar
                  {activeTheme.layout === 'sidebar' && <Check size={16} />}
                </button>
                <button 
                  onClick={() => updateActiveTheme({ layout: 'topbar' })}
                  className={`px-4 py-3 border rounded-xl text-sm font-medium transition-colors flex items-center justify-between ${
                    activeTheme.layout === 'topbar' 
                      ? 'border-brand-500 bg-brand-50 text-brand-700' 
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Top Bar
                  {activeTheme.layout === 'topbar' && <Check size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Company Logo</label>
              <div 
                className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center gap-2 hover:bg-slate-50 hover:border-brand-300 transition-colors cursor-pointer text-slate-500 relative"
                onClick={() => fileInputRef.current?.click()}
              >
                {activeTheme.logoUrl ? (
                  <div className="flex flex-col items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={activeTheme.logoUrl} alt="Logo Preview" className="h-12 object-contain" />
                    <span className="text-xs text-slate-400">Click to replace</span>
                  </div>
                ) : (
                  <>
                    <Upload size={24} className="text-slate-400" />
                    <span className="text-sm font-medium">Click to upload logo</span>
                    <span className="text-xs text-slate-400">SVG, PNG, JPG (max 2MB)</span>
                  </>
                )}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleLogoUpload} 
                  accept="image/*" 
                  className="hidden" 
                />
              </div>
            </div>

            <button className="flex items-center justify-center gap-2 w-full py-3 bg-brand-600 text-white rounded-xl text-sm font-medium hover:bg-brand-700 transition-all shadow-sm mt-2 cursor-pointer">
              <Save size={18} />
              Save Theme Changes
            </button>
          </div>

        </div>

        {/* Live Preview Panel */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="bg-slate-800 rounded-t-2xl p-4 flex items-center justify-between shadow-lg z-10 relative">
            <span className="text-white font-medium text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Live Theme Preview
            </span>
          </div>
          
          <div className="border-[8px] border-slate-800 rounded-b-2xl bg-[#f8fafc] flex-1 overflow-hidden min-h-[600px] flex drop-shadow-xl relative">
            
            {/* Preview: Sidebar Layout */}
            {activeTheme.layout === 'sidebar' && (
              <>
                <div className="w-[200px] h-full bg-white border-r border-slate-100 flex flex-col">
                  <div className="h-[60px] px-4 flex items-center gap-2 border-b border-slate-100">
                    {activeTheme.logoUrl ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={activeTheme.logoUrl} alt="Logo" className="h-6 object-contain" />
                    ) : (
                      <div className="w-6 h-6 rounded flex items-center justify-center text-white font-bold text-xs" style={{ backgroundColor: activeTheme.color }}>
                        {activeTheme.companyName.charAt(0)}
                      </div>
                    )}
                    <span className="font-semibold text-sm truncate" style={{ color: activeTheme.color }}>{activeTheme.companyName}</span>
                  </div>
                  <div className="p-3 flex flex-col gap-1">
                    <div className="h-8 rounded-lg w-full flex items-center px-3" style={{ backgroundColor: activeTheme.color + '15', color: activeTheme.color }}>
                      <span className="text-xs font-medium">Dashboard</span>
                    </div>
                    <div className="h-8 rounded-lg w-full flex items-center px-3 text-slate-500">
                      <span className="text-xs font-medium">Analytics</span>
                    </div>
                  </div>
                </div>
                <div className="flex-1 flex flex-col">
                  <div className="h-[60px] bg-white border-b border-slate-100 flex items-center px-4 justify-between">
                    <div className="font-semibold text-sm text-slate-800">Overview</div>
                    <div className="w-6 h-6 rounded-full bg-slate-200"></div>
                  </div>
                  <div className="p-6">
                    <div className="h-[120px] rounded-xl flex items-center justify-center text-white font-medium text-sm shadow-sm" style={{ backgroundColor: activeTheme.color }}>
                      Primary Brand Color
                    </div>
                    <div className="flex gap-4 mt-4">
                      <div className="flex-1 h-32 bg-white rounded-xl border border-slate-100 shadow-sm"></div>
                      <div className="flex-1 h-32 bg-white rounded-xl border border-slate-100 shadow-sm"></div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Preview: Topbar Layout */}
            {activeTheme.layout === 'topbar' && (
              <div className="flex-1 flex flex-col w-full">
                <div className="h-[60px] px-6 text-white flex items-center justify-between" style={{ backgroundColor: activeTheme.color }}>
                  <div className="flex items-center gap-3">
                    {activeTheme.logoUrl ? (
                      <div className="bg-white/10 p-1.5 rounded">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={activeTheme.logoUrl} alt="Logo" className="h-6 object-contain" />
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded bg-white/20 flex items-center justify-center text-white font-bold">
                        {activeTheme.companyName.charAt(0)}
                      </div>
                    )}
                    <span className="font-semibold">{activeTheme.companyName}</span>
                  </div>
                  <div className="flex gap-4 text-sm font-medium text-white/80">
                    <span className="text-white">Dashboard</span>
                    <span>Analytics</span>
                    <span>Settings</span>
                  </div>
                </div>
                <div className="p-6">
                  <h1 className="text-xl font-bold text-slate-800 mb-4">Welcome Back</h1>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="h-24 bg-white rounded-xl border border-slate-100 shadow-sm"></div>
                    <div className="h-24 bg-white rounded-xl border border-slate-100 shadow-sm"></div>
                    <div className="h-24 bg-white rounded-xl border border-slate-100 shadow-sm"></div>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
