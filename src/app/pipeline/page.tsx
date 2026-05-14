import { PipelineTable } from '@/components/PipelineTable';

export default function Pipeline() {
  return (
    <div className="mx-auto w-full max-w-[1600px] flex flex-col gap-6 md:gap-8 mt-2 lg:mt-0 pt-10 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Pipeline</h2>
          <p className="text-slate-500 text-sm mt-1">Manage and track candidates across all jobs.</p>
        </div>
      </div>
      <PipelineTable />
    </div>
  );
}
