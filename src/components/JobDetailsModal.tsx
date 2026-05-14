"use client";

import { X, Briefcase, Calendar, CheckCircle2, Building2 } from 'lucide-react';

export function JobDetailsModal({ job, isOpen, onClose }: any) {
  if (!isOpen || !job) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop overlay */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal dialog */}
      <div className="bg-white rounded-2xl w-full max-w-2xl shadow-xl relative z-10 flex flex-col max-h-[90vh] overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600">
              <Briefcase size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800">{job.job}</h2>
              <div className="flex items-center gap-2 mt-1 text-sm text-slate-500">
                <Building2 size={14} />
                <span>{job.company}</span>
                <span className="w-1 h-1 rounded-full bg-slate-300 mx-1"></span>
                <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wider
                    ${job.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 
                      job.status === 'Paused' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500'}`}>
                    {job.status}
                </span>
              </div>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-2 rounded-full hover:bg-slate-50 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto custom-scrollbar flex flex-col gap-6">
          <section>
            <h3 className="text-sm font-semibold text-slate-800 mb-2 uppercase tracking-wider">Job Description</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              We are seeking a talented {job.job} to join {job.company}. You will be responsible for leading initiatives within the {job.campaign} campaign, working closely with cross-functional teams to deliver high-quality solutions. The ideal candidate has a strong track record of success and thrives in a fast-paced environment.
            </p>
          </section>

          <section>
            <h3 className="text-sm font-semibold text-slate-800 mb-3 uppercase tracking-wider">Required Qualifications</h3>
            <ul className="space-y-2">
              {[
                "Minimum of 3-5 years of relevant experience",
                "Proven track record of delivering results in similar roles",
                "Excellent communication and teamwork skills",
                "Strong analytical and problem-solving abilities",
                "Experience with modern industry tools and methodologies"
              ].map((qual, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                  <span>{qual}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-slate-50 rounded-xl p-4 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center border border-slate-100">
            <div className="flex items-center gap-3 text-slate-700">
              <div className="p-2 bg-white rounded-lg shadow-sm">
                <Calendar size={18} className="text-brand-600" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Application Deadline</p>
                <p className="font-semibold text-sm">October 31, 2026</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-slate-700">
               <div className="p-2 bg-white rounded-lg shadow-sm">
                <Briefcase size={18} className="text-brand-600" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Total Applicants</p>
                <p className="font-semibold text-sm">{job.applicants} Candidates</p>
              </div>
            </div>
          </section>
        </div>
        
        {/* Footer */}
        <div className="p-6 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Close
          </button>
          <button className="px-4 py-2 text-sm font-medium text-white bg-brand-600 border border-transparent rounded-lg hover:bg-brand-700 transition-colors shadow-sm cursor-pointer">
            Edit Job
          </button>
        </div>
      </div>
    </div>
  );
}
