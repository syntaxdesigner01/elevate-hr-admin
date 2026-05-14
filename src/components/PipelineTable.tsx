"use client";

import { Search, Filter, MoreHorizontal, Building2 } from 'lucide-react';
import { useState } from 'react';
import { JobDetailsModal } from './JobDetailsModal';

const pipelineData = [
  { id: 1, job: "Frontend Engineer", company: "TechCorp Inc", campaign: "Q3 Engineering", applicants: 145, new: 12, status: "Active" },
  { id: 2, job: "Product Designer", company: "DesignSpace", campaign: "Design Expansion", applicants: 89, new: 4, status: "Active" },
  { id: 3, job: "Sales Director", company: "GrowthX", campaign: "Global Sales Team", applicants: 210, new: 30, status: "Active" },
  { id: 4, job: "Marketing Lead", company: "TechCorp Inc", campaign: "Q3 Marketing", applicants: 65, new: 2, status: "Paused" },
  { id: 5, job: "HR Manager", company: "Global HR Services", campaign: "Internal Recruitment", applicants: 42, new: 0, status: "Closed" },
];

export function PipelineTable({ className }: { className?: string }) {
  const [selectedJob, setSelectedJob] = useState<any>(null);

  return (
    <div className={`bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col overflow-hidden ${className || ''}`}>
      <div className="p-5 md:p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-lg font-semibold text-slate-800">Recent Jobs & Pipeline</h2>
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          {/* Company Filter Dropdown */}
          <div className="relative w-full sm:w-48">
            <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <select className="appearance-none w-full pl-9 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all cursor-pointer">
              <option value="">All Companies</option>
              <option value="techcorp">TechCorp Inc</option>
              <option value="designspace">DesignSpace</option>
              <option value="growthx">GrowthX</option>
              <option value="globalhr">Global HR Services</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
          </div>
        

          
          <button className="hidden sm:flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
            <Filter size={16} />
            <span>Filter</span>
          </button>
        </div>
      </div>

      <div className="w-full overflow-x-auto pb-2 custom-scrollbar">
        <table className="w-full min-w-[800px] text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50">
              <th className="py-4 px-6 text-sm font-medium text-slate-500 w-[25%] whitespace-nowrap">Job Title</th>
              <th className="py-4 px-6 text-sm font-medium text-slate-500 whitespace-nowrap">Company</th>
              <th className="py-4 px-6 text-sm font-medium text-slate-500 whitespace-nowrap">Campaign</th>
              <th className="py-4 px-6 text-sm font-medium text-slate-500 whitespace-nowrap">Applicants</th>
              <th className="py-4 px-6 text-sm font-medium text-slate-500 whitespace-nowrap">Status</th>
              <th className="py-4 px-6 text-sm font-medium text-slate-500 text-center whitespace-nowrap">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {pipelineData.map((job) => (
              <tr key={job.id} onClick={() => setSelectedJob(job)} className="hover:bg-brand-50/50 transition-all cursor-pointer group">
                <td className="py-4 px-6">
                  <span className="text-sm font-medium text-slate-800">{job.job}</span>
                </td>
                <td className="py-4 px-6">
                  <span className="text-sm font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">{job.company}</span>
                </td>
                <td className="py-4 px-6 text-sm text-slate-600">{job.campaign}</td>
                <td className="py-4 px-6 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-800">{job.applicants}</span>
                    {job.new > 0 && <span className="text-[10px] font-bold bg-brand-100 text-brand-700 px-1.5 py-0.5 rounded-full">+{job.new} new</span>}
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold uppercase tracking-wider
                    ${job.status === 'Active' ? 'bg-emerald-100/50 text-emerald-700' : 
                      job.status === 'Paused' ? 'bg-amber-100/50 text-amber-700' : 'bg-slate-100 text-slate-500'}`}>
                    {job.status}
                  </span>
                </td>
                <td className="py-4 px-6 text-center">
                  <button className="text-slate-400 hover:text-brand-600 transition-colors p-1.5 rounded-md hover:bg-brand-50 opacity-0 group-hover:opacity-100 cursor-pointer">
                    <MoreHorizontal size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <JobDetailsModal 
        job={selectedJob} 
        isOpen={!!selectedJob} 
        onClose={() => setSelectedJob(null)} 
      />
    </div>
  );
}
