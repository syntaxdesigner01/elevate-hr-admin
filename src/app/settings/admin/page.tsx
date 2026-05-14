"use client";

import { useState } from 'react';
import { Shield, ShieldAlert, CheckCircle2, XCircle, Search, Filter, History, Activity } from 'lucide-react';

const mockAccounts = [
  { id: '1', name: 'TechCorp Inc.', admin: 'Jane Doe', status: 'Active', members: 45, plan: 'Enterprise' },
  { id: '2', name: 'Nexus Innovations', admin: 'John Smith', status: 'Suspended', members: 12, plan: 'Pro' },
  { id: '3', name: 'Apex Solutions', admin: 'Alice Johnson', status: 'Active', members: 8, plan: 'Starter' },
];

const mockAuditLogs = [
  { id: '101', action: 'Account Suspended', target: 'Nexus Innovations', user: 'Super Admin', date: '2 mins ago', icon: ShieldAlert, color: 'text-rose-500', bg: 'bg-rose-100' },
  { id: '102', action: 'Theme Updated', target: 'TechCorp Inc.', user: 'Jane Doe', date: '1 hour ago', icon: Activity, color: 'text-brand-500', bg: 'bg-brand-100' },
  { id: '103', action: 'Account Activated', target: 'Apex Solutions', user: 'Super Admin', date: 'Yesterday', icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-100' },
];

export default function AdminSettings() {
  const [activeTab, setActiveTab] = useState<'accounts' | 'audit'>('accounts');

  return (
    <div className="mx-auto w-full max-w-[1600px] flex flex-col gap-6 md:gap-8 mt-2 lg:mt-0 pt-10 animate-in fade-in duration-300">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Admin Management</h2>
          <p className="text-slate-500 text-sm mt-1">Manage accounts, permissions, and view system logs.</p>
        </div>
      </div>

      {/* Analytics Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm flex items-center gap-4 text-emerald-600">
          <div className="p-3 bg-emerald-50 rounded-xl">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <div className="text-2xl font-bold">142</div>
            <div className="text-sm font-medium text-emerald-700">Active Accounts</div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm flex items-center gap-4 text-rose-600">
          <div className="p-3 bg-rose-50 rounded-xl">
            <XCircle size={24} />
          </div>
          <div>
            <div className="text-2xl font-bold">8</div>
            <div className="text-sm font-medium text-rose-700">Suspended Accounts</div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm flex items-center gap-4 text-brand-600">
          <div className="p-3 bg-brand-50 rounded-xl">
            <Shield size={24} />
          </div>
          <div>
            <div className="text-2xl font-bold">3</div>
            <div className="text-sm font-medium text-brand-700">Super Admins</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col overflow-hidden">
        {/* Tabs */}
        <div className="flex gap-6 px-6 border-b border-slate-100 pt-4">
          <button 
            onClick={() => setActiveTab('accounts')}
            className={`pb-4 text-sm font-medium transition-colors relative ${activeTab === 'accounts' ? 'text-brand-600' : 'text-slate-500 hover:text-slate-800'}`}
          >
            Account Management
            {activeTab === 'accounts' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-600 rounded-t-full"></div>}
          </button>
          <button 
            onClick={() => setActiveTab('audit')}
            className={`pb-4 text-sm font-medium transition-colors relative flex items-center gap-2 ${activeTab === 'audit' ? 'text-brand-600' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <History size={16} />
            Audit Logs
            {activeTab === 'audit' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-600 rounded-t-full"></div>}
          </button>
        </div>

        {/* Tab Content: Accounts */}
        {activeTab === 'accounts' && (
          <div className="flex flex-col">
            <div className="p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100">
              <div className="relative w-full sm:max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Search accounts..." 
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                />
              </div>
              <button className="flex items-center gap-2 px-3 py-2 border border-slate-200 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-50">
                <Filter size={16} />
                Filter
              </button>
            </div>
            
            <div className="overflow-x-auto w-full custom-scrollbar">
              <table className="w-full text-left border-collapse whitespace-nowrap">
                <thead>
                  <tr className="bg-slate-50/50">
                    <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Company</th>
                    <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Primary Admin</th>
                    <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider text-center">Members</th>
                    <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {mockAccounts.map((account) => (
                    <tr key={account.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 px-6">
                        <div className="text-sm font-medium text-slate-800">{account.name}</div>
                        <div className="text-xs text-slate-500 mt-1">{account.plan} Plan</div>
                      </td>
                      <td className="py-4 px-6 text-sm text-slate-600">{account.admin}</td>
                      <td className="py-4 px-6 text-sm text-slate-600 text-center font-medium">{account.members}</td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium border
                          ${account.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'}`}>
                          {account.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        {account.status === 'Active' ? (
                          <button className="text-xs font-medium px-3 py-1.5 text-rose-600 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100 transition-colors">
                            Deactivate
                          </button>
                        ) : (
                          <button className="text-xs font-medium px-3 py-1.5 text-emerald-600 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors">
                            Activate
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab Content: Audit Log */}
        {activeTab === 'audit' && (
          <div className="flex flex-col p-6">
            <div className="space-y-6">
              {mockAuditLogs.map(log => {
                const Icon = log.icon;
                return (
                  <div key={log.id} className="flex gap-4 items-start">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${log.bg} ${log.color}`}>
                      <Icon size={18} />
                    </div>
                    <div className="flex-1 pt-1">
                      <p className="text-sm text-slate-800 font-medium">
                        {log.action} <span className="text-slate-500 font-normal">on</span> {log.target}
                      </p>
                      <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
                        <span className="font-semibold text-slate-700">{log.user}</span>
                        <span>•</span>
                        <span>{log.date}</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
