import { MoreHorizontal } from 'lucide-react';

const activities = [
  {
    id: 1,
    title: "New Company Onboarded",
    desc: "TechCorp Inc completed registration",
    time: "2 mins ago",
    status: "new"
  },
  {
    id: 2,
    title: "Campaign Launched",
    desc: "DesignSpace started 'Global Designers'",
    time: "4 hrs ago",
    status: "read"
  },
  {
    id: 3,
    title: "Jobs Published",
    desc: "GrowthX published 15 new roles",
    time: "5 hrs ago",
    status: "read"
  },
  {
    id: 4,
    title: "Application Spike",
    desc: "2,000+ candidates joined the pipeline",
    time: "Yesterday",
    status: "read"
  }
];

export function RecentActivity({ className }: { className?: string }) {
  return (
    <div className={`bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col ${className || ''}`}>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-lg font-semibold text-slate-800">Recent Activity</h2>
        <button className="text-slate-400 hover:text-slate-600 transition-colors">
          <MoreHorizontal size={20} />
        </button>
      </div>
      
      <div className="flex flex-col gap-6 flex-1 overflow-y-auto pr-2">
        {activities.map((item, index) => (
          <div key={item.id} className="flex flex-col relative pl-4 pb-2">
            {index !== activities.length - 1 && (
              <div className="absolute left-[5px] top-6 bottom-[-24px] w-[2px] bg-slate-100"></div>
            )}
            <div className="flex items-start justify-between gap-4 group cursor-pointer">
              <div className="flex items-start gap-4">
                <div className={`w-3 h-3 rounded-full mt-1.5 relative z-10 transition-transform group-hover:scale-125
                  ${item.status === 'new' ? 'bg-brand-600 ring-4 ring-brand-100' : 'bg-slate-300 ring-4 ring-white'}`} 
                />
                <div>
                  <h3 className="text-sm font-medium text-slate-800 group-hover:text-brand-600 transition-colors">{item.title}</h3>
                  <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                </div>
              </div>
              <span className="text-[11px] font-medium text-slate-400 whitespace-nowrap bg-slate-50 px-2 py-1 rounded-md">{item.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
