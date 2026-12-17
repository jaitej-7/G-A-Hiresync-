import { Icon } from "@iconify/react";
export const VendorManagerReviewShowcase = () => {
  return <div className="w-full max-w-4xl scale-[0.92] origin-center shadow-xl rounded-3xl bg-white border border-slate-200 p-6 sm:p-8"><div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 mb-6 border-b border-slate-100 gap-3"><div><div className="text-xs font-bold text-blue-600 uppercase tracking-wider flex items-center gap-1.5"><Icon icon="solar:shield-user-bold" className="text-base" />
            Recruitment Vendor Manager Command Portal
          </div><div className="text-lg font-bold text-slate-900">Mandate Commercial Review & Change Request (CR) Hub</div></div><span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-200 flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
          Pending Vendor Review
        </span></div>{
    /* Mandate Terms Summary */
  }<div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mb-6"><div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80"><div className="text-[11px] font-semibold text-slate-500 uppercase">Enterprise Client</div><div className="text-sm font-bold text-slate-900 mt-1">Apex Cloud Corp</div></div><div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80"><div className="text-[11px] font-semibold text-slate-500 uppercase">Proposed Fee</div><div className="text-sm font-bold text-slate-900 mt-1">8.33% (1 Month CTC)</div></div><div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80"><div className="text-[11px] font-semibold text-slate-500 uppercase">Notice Cutoff</div><div className="text-sm font-bold text-amber-700 mt-1">Max 30 Days</div></div><div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80"><div className="text-[11px] font-semibold text-slate-500 uppercase">Guarantee SLA</div><div className="text-sm font-bold text-emerald-700 mt-1">90 Days Warranty</div></div></div>{
    /* Change Request (CR) Ticket Box */
  }<div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200 mb-6"><div className="flex items-center justify-between mb-2"><div className="text-xs font-bold text-amber-950 flex items-center gap-1.5"><Icon icon="solar:ticket-bold" className="text-amber-600 text-base" />
            CR-2026-088: Recruitment Vendor Manager Counter-Proposal
          </div><span className="text-[11px] font-bold text-amber-800 bg-white px-2 py-0.5 rounded border border-amber-200">Drafted by Vendor Lead</span></div><div className="text-xs text-amber-900 mb-3 leading-relaxed">
          "For Principal Microservices Architect, candidate pool on 30-day notice is restricted to 12% in Bangalore. Propose raising notice window to <strong>45 days</strong> or adjusting commission fee to <strong>10%</strong> to absorb candidate buyout costs."
        </div><div className="flex items-center gap-2 text-[11px] font-semibold text-amber-800"><span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
          Automatic notification dispatched to Enterprise Hiring Director upon submission.
        </div></div>{
    /* Action Bar */
  }<div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-100"><div className="text-xs text-slate-500">
          Signed digitally under GA Hiresync Commercial Network Standard Framework.
        </div><div className="flex items-center gap-2.5 w-full sm:w-auto"><button className="flex-1 sm:flex-none px-4 py-2 rounded-xl border border-amber-300 bg-amber-50 text-amber-900 text-xs font-bold hover:bg-amber-100 transition-colors flex items-center justify-center gap-1.5"><Icon icon="solar:pen-bold" className="text-sm text-amber-700" />
            Submit Change Request (CR)
          </button><button className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors flex items-center justify-center gap-1.5 shadow-sm"><Icon icon="solar:check-circle-bold" className="text-sm text-emerald-400" />
            Approve & Accept Mandate
          </button></div></div></div>;
};
