import { Plus, Search, Filter, MoreHorizontal, Building2, Mail } from 'lucide-react';

const companiesData = [
  { id: 1, name: "TechCorp Inc.", email: "contact@techcorp.com", openJobs: 12, status: "Active", joinedDate: "Oct 12, 2025", initial: "T", color: "bg-blue-100 text-blue-600" },
  { id: 2, name: "Nexus Innovations", email: "hello@nexus.io", openJobs: 4, status: "Onboarding", joinedDate: "Jan 05, 2026", initial: "N", color: "bg-emerald-100 text-emerald-600" },
  { id: 3, name: "Apex Solutions", email: "info@apex.net", openJobs: 0, status: "Inactive", joinedDate: "Mar 22, 2024", initial: "A", color: "bg-purple-100 text-purple-600" },
  { id: 4, name: "Pioneer Labs", email: "careers@pioneer.com", openJobs: 28, status: "Active", joinedDate: "Nov 01, 2025", initial: "P", color: "bg-rose-100 text-rose-600" },
  { id: 5, name: "Global Dynamics", email: "hr@globaldynamics.org", openJobs: 7, status: "Active", joinedDate: "Feb 14, 2026", initial: "G", color: "bg-amber-100 text-amber-600" },
];

export default function Companies() {
  return (
    <div className="mx-auto w-full max-w-[1600px] flex flex-col gap-6 md:gap-8 mt-2 lg:mt-0 pt-10 animate-in fade-in duration-300">
      
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Companies</h2>
          <p className="text-slate-500 text-sm mt-1">Manage organizations registered on your platform.</p>
        </div>
        
        <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-brand-600 text-white rounded-xl text-sm font-medium hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/20 transition-all cursor-pointer">
          <Plus size={18} />
          <span>Add Company</span>
        </button>
      </div>

      {/* Companies Table Container */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col overflow-hidden">
        
        {/* Table Toolbar */}
        <div className="p-5 md:p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search companies..." 
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-700"
            />
          </div>
          
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer">
              <Filter size={16} />
              <span>Filters</span>
            </button>
          </div>
        </div>

        {/* Table wrapper for horizontal scroll on mobile */}
        <div className="overflow-x-auto w-full custom-scrollbar">
          <table className="w-full text-left border-collapse whitespace-nowrap min-w-[800px]">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider w-[30%]">Company Details</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider w-[25%]">Email</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider w-[15%] text-center">Open Jobs</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider w-[15%]">Status</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider w-[10%]">Joined Date</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider w-[5%]"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {companiesData.map((company) => (
                <tr key={company.id} className="hover:bg-brand-50/50 transition-all group">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${company.color}`}>
                        {company.initial}
                      </div>
                      <div>
                        <span className="text-sm font-medium text-slate-800 block">{company.name}</span>
                        <span className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                          <Building2 size={12} className="text-slate-400" /> Organization
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Mail size={14} className="text-slate-400" />
                      {company.email}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-700">
                      {company.openJobs}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border
                      ${company.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 
                        company.status === 'Onboarding' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-slate-50 text-slate-600 border-slate-200'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full 
                        ${company.status === 'Active' ? 'bg-emerald-500' : 
                          company.status === 'Onboarding' ? 'bg-blue-500' : 'bg-slate-400'}`}></span>
                      {company.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-slate-500">{company.joinedDate}</span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="text-slate-400 hover:text-brand-600 p-2 rounded-lg hover:bg-brand-50 transition-colors opacity-0 group-hover:opacity-100 cursor-pointer">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
