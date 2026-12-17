import { Icon } from "@iconify/react";
export const ResumeFitmentShowcase = () => {
  return <div className="w-full max-w-xl bg-white p-7 sm:p-9 rounded-3xl shadow-2xl border border-slate-200/90 text-left">{
    /* Header Bar */
  }<div className="flex flex-col sm:flex-row sm:items-start justify-between pb-6 mb-6 border-b border-slate-100 gap-4"><div><div className="flex items-center gap-2 mb-2"><span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Candidate Fitment Diagnostic</span><span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold border border-emerald-200 flex items-center gap-1"><Icon icon="solar:check-circle-bold" className="text-xs" />
              Calibrated
            </span></div><h3 className="text-xl font-bold text-slate-900 tracking-tight">AI Resume Fitment Score</h3><p className="text-xs text-slate-500 mt-1 flex items-center gap-2"><span className="font-semibold text-slate-700">Devika Nair</span><span>•</span><span>Senior Frontend Architect</span><span>•</span><span className="text-slate-400">REQ-2026-092</span></p></div><span className="px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-200 flex items-center gap-2 shrink-0 shadow-2xs"><span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
          Live Analysis
        </span></div>{
    /* Real Diagnostic Score Meter Gauge */
  }<div className="py-4 px-2 mb-6"><DiagnosticGauge score={94} label="High Match (94%)" /></div>{
    /* Executive Telemetry Grid */
  }<div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-slate-100"><div className="p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/70"><div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            Semantic Fit
          </div><div className="text-base font-bold text-slate-900 flex items-center gap-1.5"><Icon icon="solar:round-transfer-vertical-bold-duotone" className="text-blue-600 text-sm" />
            96.4%
          </div><div className="text-[11px] text-slate-500 mt-0.5">Vector Similarity</div></div><div className="p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/70"><div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            Experience Band
          </div><div className="text-base font-bold text-emerald-700 flex items-center gap-1.5"><Icon icon="solar:check-read-bold" className="text-emerald-600 text-sm" />
            +2.5 Yrs
          </div><div className="text-[11px] text-slate-500 mt-0.5">Exceeds Seniority</div></div><div className="p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/70"><div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            AI Recommendation
          </div><div className="text-base font-bold text-indigo-700 flex items-center gap-1.5"><Icon icon="solar:bolt-bold" className="text-indigo-600 text-sm" />
            Fast-Track
          </div><div className="text-[11px] text-slate-500 mt-0.5">Panel Ready</div></div></div></div>;
};
