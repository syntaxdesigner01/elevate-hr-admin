"use client";

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'JAN', value: 100 },
  { name: 'FEB', value: 180 },
  { name: 'MAR', value: 150 },
  { name: 'APR', value: 300 },
  { name: 'MAY', value: 200 },
  { name: 'JUN', value: 250 },
  { name: 'JUL', value: 450 },
  { name: 'AUG', value: 350 },
  { name: 'SEP', value: 400 },
  { name: 'OCT', value: 150 },
  { name: 'NOV', value: 300 },
  { name: 'DEC', value: 250 },
];

export function PlatformGrowthChart({ className }: { className?: string }) {
  return (
    <div className={`bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col ${className || ''}`}>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-lg font-semibold text-slate-800">Platform Growth</h2>
        <select className="text-sm bg-slate-50 border border-slate-200 text-slate-600 rounded-lg px-3 py-1.5 outline-none focus:ring-2 focus:ring-brand-500/20 transition-all cursor-pointer">
          <option>This Year</option>
          <option>Last Year</option>
        </select>
      </div>
      <div className="flex-1 w-full min-h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4444e2" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#4444e2" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} dx={-10} />
            <Tooltip
              contentStyle={{ borderRadius: '12px', border: '1px solid #f1f5f9', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              labelStyle={{ color: '#64748b', marginBottom: '4px', fontSize: '12px', fontWeight: 500 }}
              itemStyle={{ color: '#4444e2', fontSize: '14px', fontWeight: 600 }}
            />
            <Area type="monotone" dataKey="value" stroke="#4444e2" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
