import { Building2, Target, Briefcase, Users, FileText } from 'lucide-react';

const mockStats = [
  {
    title: "Registered Companies",
    value: "1,240",
    trend: "+45 this month",
    trendUp: true,
    icon: Building2,
    iconColor: "text-brand-600",
    iconBg: "bg-brand-100",
  },
  {
    title: "Active Campaigns",
    value: "3,430",
    trend: "+120 this quarter",
    trendUp: true,
    icon: Target,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-100",
  },
  {
    title: "Jobs Published",
    value: "12,500",
    trend: "+8% vs last month",
    trendUp: true,
    icon: Briefcase,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-100",
  },
  {
    title: "Total Pipeline",
    value: "2.4M",
    trend: "245k new applicants",
    trendUp: true,
    icon: Users,
    iconColor: "text-indigo-600",
    iconBg: "bg-indigo-100",
  },
  {
    title: "Open Jobs",
    value: "482",
    trend: "+12 this week",
    trendUp: true,
    icon: FileText,
    iconColor: "text-rose-600",
    iconBg: "bg-rose-100",
  }
];

export function StatCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
      {mockStats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col group hover:shadow-md transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${stat.iconBg} group-hover:scale-110 transition-transform`}>
                <Icon size={22} className={stat.iconColor} />
              </div>
            </div>
            <h3 className="text-slate-500 text-sm font-medium">{stat.title}</h3>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-slate-800">{stat.value}</span>
            </div>
            <div className="mt-3 flex items-center gap-1.5 text-xs">
              <span className={`font-medium ${stat.trendUp ? 'text-emerald-600' : 'text-amber-600'}`}>
                {stat.trend}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
