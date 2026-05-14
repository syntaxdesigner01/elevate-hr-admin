import { ArrowDownToLine, Plus } from 'lucide-react';
import { StatCards } from '@/components/StatCards';
import { PlatformGrowthChart } from '@/components/PlatformGrowthChart';
import { RecentActivity } from '@/components/RecentActivity';
import { PipelineTable } from '@/components/PipelineTable';

export default function Dashboard() {
  return (
    <div className="mx-auto w-full max-w-[1600px] flex flex-col gap-6 md:gap-8 mt-2 lg:mt-0 animate-in fade-in duration-300">
      {/* Welcome & Actions Row */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-10 pb-4 md:pb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Welcome Back, Super Admin!</h2>
          <p className="text-slate-500 text-sm mt-1">Here is what's happening across all registered companies today.</p>
        </div>
        
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50 hover:text-brand-600 hover:border-brand-200 transition-all shadow-sm">
            <ArrowDownToLine size={18} />
            <span className="hidden sm:inline">Export Report</span>
            <span className="sm:hidden">Export</span>
          </button>
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-brand-600 text-white rounded-xl text-sm font-medium hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/20 transition-all cursor-pointer">
            <Plus size={18} />
            <span>New Campaign</span>
          </button>
        </div>
      </div>

      <StatCards />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <PlatformGrowthChart className="lg:col-span-2 h-[420px]" />
        <RecentActivity className="lg:col-span-1 h-[420px]" />
      </div>

      <PipelineTable />
    </div>
  );
}
