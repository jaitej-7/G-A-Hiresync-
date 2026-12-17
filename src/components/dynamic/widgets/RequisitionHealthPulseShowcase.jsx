import { Icon } from "@iconify/react";
export const RequisitionHealthPulseShowcase = () => {
  return <div className="w-full max-w-5xl rounded-2xl bg-white border border-slate-200/90 shadow-xl overflow-hidden text-left">{
    /* Top Header Strip */
  }<div className="bg-slate-50/90 px-6 py-4 border-b border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"><div><div className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Executive Telemetry & Health Monitoring
          </div><div className="text-lg font-bold text-slate-900 mt-0.5">
            Requisition Health Pulse & SLA Telemetry
          </div></div><div className="flex items-center gap-2"><span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 flex items-center gap-1.5"><Icon icon="solar:shield-check-bold" className="text-sm" />
            98.4% SLA Compliance
          </span></div></div><div className="p-6 space-y-6 bg-slate-50/40">{
    /* Core Metric Cards */
  }<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"><div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs"><div className="flex items-center justify-between mb-2"><span className="text-xs font-semibold text-slate-500">Client Response SLA</span><span className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center"><Icon icon="solar:clock-circle-bold" className="text-sm" /></span></div><div className="text-2xl font-black text-slate-900">18.4 hrs</div><div className="text-[11px] font-semibold text-emerald-600 mt-1 flex items-center gap-1"><Icon icon="solar:arrow-down-linear" />
              3.2x faster than 48h limit
            </div></div><div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs"><div className="flex items-center justify-between mb-2"><span className="text-xs font-semibold text-slate-500">Submittal to Interview</span><span className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center"><Icon icon="solar:user-check-bold" className="text-sm" /></span></div><div className="text-2xl font-black text-slate-900">74.2%</div><div className="text-[11px] font-semibold text-emerald-600 mt-1 flex items-center gap-1"><Icon icon="solar:arrow-up-linear" />
              +14% vs market benchmark
            </div></div><div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs"><div className="flex items-center justify-between mb-2"><span className="text-xs font-semibold text-slate-500">Interview Attendance</span><span className="w-7 h-7 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center"><Icon icon="solar:calendar-mark-bold" className="text-sm" /></span></div><div className="text-2xl font-black text-slate-900">96.8%</div><div className="text-[11px] font-semibold text-purple-600 mt-1 flex items-center gap-1">
              Zero no-shows with SMS sync
            </div></div><div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs"><div className="flex items-center justify-between mb-2"><span className="text-xs font-semibold text-slate-500">Offer Acceptance</span><span className="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center"><Icon icon="solar:diploma-verified-bold" className="text-sm" /></span></div><div className="text-2xl font-black text-slate-900">89.1%</div><div className="text-[11px] font-semibold text-amber-600 mt-1 flex items-center gap-1">
              Pre-calibrated CTC alignment
            </div></div></div>{
    /* Live Requisition Pulse Monitor Table */
  }<div className="rounded-xl bg-white border border-slate-200/80 overflow-hidden shadow-2xs"><div className="px-5 py-3.5 bg-slate-50/70 border-b border-slate-200/70 flex items-center justify-between"><span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Active Requisitions Health Diagnostic
            </span><span className="text-xs text-slate-500 font-medium">Auto-refreshed 2 mins ago</span></div><div className="divide-y divide-slate-100 text-xs">{
    /* Row 1 */
  }<div className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/50 transition-colors"><div className="flex items-center gap-3"><div className="w-2.5 h-2.5 rounded-full bg-emerald-500" /><div><div className="font-bold text-slate-900 text-sm">Senior Full Stack React Architect</div><div className="text-slate-500 text-[11px]">Acme Cloud Technologies • ₹24-30L • 14 Profiles Active</div></div></div><div className="flex items-center gap-6"><div><div className="text-slate-400 text-[10px] uppercase font-bold">Feedback SLA</div><div className="font-semibold text-slate-800">4.2 Hours Avg</div></div><div><div className="text-slate-400 text-[10px] uppercase font-bold">Velocity Status</div><span className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-bold text-[11px] border border-emerald-200">
                    High Velocity (Green)
                  </span></div></div></div>{
    /* Row 2 */
  }<div className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/50 transition-colors"><div className="flex items-center gap-3"><div className="w-2.5 h-2.5 rounded-full bg-blue-500" /><div><div className="font-bold text-slate-900 text-sm">Principal DevOps & Kubernetes Lead</div><div className="text-slate-500 text-[11px]">Global Fintech Systems • ₹35-45L • 8 Profiles Active</div></div></div><div className="flex items-center gap-6"><div><div className="text-slate-400 text-[10px] uppercase font-bold">Feedback SLA</div><div className="font-semibold text-slate-800">12.0 Hours Avg</div></div><div><div className="text-slate-400 text-[10px] uppercase font-bold">Velocity Status</div><span className="px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 font-bold text-[11px] border border-blue-200">
                    Normal Flow
                  </span></div></div></div>{
    /* Row 3 */
  }<div className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/50 transition-colors"><div className="flex items-center gap-3"><div className="w-2.5 h-2.5 rounded-full bg-amber-500" /><div><div className="font-bold text-slate-900 text-sm">Staff Data Engineer (PySpark / Snowflake)</div><div className="text-slate-500 text-[11px]">NextGen Analytics • ₹28-36L • 5 Profiles Active</div></div></div><div className="flex items-center gap-6"><div><div className="text-slate-400 text-[10px] uppercase font-bold">Feedback SLA</div><div className="font-semibold text-amber-700">38.5 Hours Avg</div></div><div><div className="text-slate-400 text-[10px] uppercase font-bold">Velocity Status</div><span className="px-2.5 py-0.5 rounded-md bg-amber-50 text-amber-800 font-bold text-[11px] border border-amber-200">
                    SLA Alert Pending
                  </span></div></div></div></div></div></div></div>;
};
export default RequisitionHealthPulseShowcase;
