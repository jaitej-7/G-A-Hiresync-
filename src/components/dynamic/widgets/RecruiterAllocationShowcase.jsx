import { Icon } from "@iconify/react";
export const RecruiterAllocationShowcase = () => {
  return <div className="w-full max-w-4xl scale-[0.92] origin-center shadow-xl rounded-3xl bg-white border border-slate-200 p-6 sm:p-8"><div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 mb-6 border-b border-slate-100 gap-3"><div><div className="text-xs font-bold text-blue-600 uppercase tracking-wider flex items-center gap-1.5"><Icon icon="solar:users-group-rounded-bold-duotone" className="text-base" />
            Recruitment Vendor Operations
          </div><div className="text-lg font-bold text-slate-900">Recruiter Assignment & Replacement Reallocation</div></div><span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-600" />
          Capacity Auto-Balanced
        </span></div>{
    /* Before vs After Replacement Comparison Cards */
  }<div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">{
    /* Stage 1: Initial Mandate Assignment */
  }<div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-3"><div className="flex items-center justify-between"><span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Before Replacement</span><span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
              Initial Mandate Allocation
            </span></div><div className="text-sm font-bold text-slate-900">Lead Full Stack Engineer (Cloud Platforms)</div><div className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between text-xs"><div className="flex items-center gap-2.5"><div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center">
                PS
              </div><div><div className="font-bold text-slate-900">Priya Sharma</div><div className="text-[11px] text-slate-400">Senior Technical Recruiter</div></div></div><span className="font-semibold text-slate-600 bg-slate-100 px-2 py-1 rounded">Quotas: 3/5 Active</span></div><p className="text-[11px] text-slate-500 leading-relaxed">
            Assigned on requisition opening based on Bangalore SaaS domain expertise and historical 88% shortlist conversion.
          </p></div>{
    /* Stage 2: Post-Replacement Priority Reassignment */
  }<div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-3"><div className="flex items-center justify-between"><span className="text-xs font-bold text-amber-800 uppercase tracking-wider">After Replacement</span><span className="text-[11px] font-bold text-amber-800 bg-white px-2.5 py-0.5 rounded-full border border-amber-300">
              Priority Backfill Reassignment
            </span></div><div className="text-sm font-bold text-slate-900">Priority Replacement SLA: 14 Days Left</div><div className="p-3 rounded-xl bg-white border border-amber-200 flex items-center justify-between text-xs"><div className="flex items-center gap-2.5"><div className="w-8 h-8 rounded-full bg-amber-100 text-amber-800 font-bold flex items-center justify-center">
                RK
              </div><div><div className="font-bold text-slate-900">Rohan Kulkarni</div><div className="text-[11px] text-amber-700 font-medium">Reassigned Priority Specialist</div></div></div><span className="font-bold text-amber-800 bg-amber-50 px-2 py-1 rounded border border-amber-200">+350 Credits Boost</span></div><p className="text-[11px] text-amber-900 leading-relaxed">
            Candidate exited on Day 42. Workload instantly reallocated to dedicated backfill specialist with priority crawler tokens to safeguard client fee.
          </p></div></div>{
    /* Reallocation Action Controls */
  }<div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"><div className="flex items-center gap-2 text-blue-900 font-medium"><Icon icon="solar:refresh-circle-bold" className="text-blue-600 text-lg flex-shrink-0" /><span>Agency Managers can reassign mandates individually or bulk-transfer active pipelines upon member leave.</span></div><div className="flex items-center gap-2 flex-shrink-0"><button className="px-3.5 py-1.5 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors">
            Reassign Workload
          </button></div></div></div>;
};
