import { Icon } from "@iconify/react";
export const SupportTicketShowcase = () => {
  return <div className="w-full max-w-2xl scale-[0.94] origin-center shadow-2xl rounded-3xl bg-white border border-slate-200 overflow-hidden flex flex-col">{
    /* Modal Header */
  }<div className="p-6 pb-5 border-b border-slate-100 flex items-center justify-between bg-white"><div><div className="flex items-center gap-2 text-xs font-bold text-blue-600 uppercase tracking-wider mb-1"><Icon icon="solar:headphones-round-sound-bold-duotone" className="text-base" />
            Help & Enterprise Support Desk
          </div><h4 className="text-xl font-bold text-slate-900 tracking-tight">Raise New Ticket</h4><div className="text-xs text-slate-500 mt-0.5">Submit commercial inquiries, change requests, or system issues directly</div></div><button className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center hover:bg-slate-200 transition-colors"><Icon icon="solar:close-circle-bold" className="text-lg" /></button></div>{
    /* Modal Body */
  }<div className="p-6 sm:p-7 space-y-5 text-left"><div><label className="block text-xs font-bold text-slate-800 mb-2">
            Subject <span className="text-rose-500">*</span></label><input
    type="text"
    readOnly
    value="Dispute regarding 60-Day Milestone Invoicing for REQ-2026-092"
    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 bg-slate-50/50 font-medium"
  /></div><div><div className="flex items-center justify-between mb-2"><label className="block text-xs font-bold text-slate-800">
              Description <span className="text-rose-500">*</span></label><span className="text-[11px] text-slate-400 flex items-center gap-1"><Icon icon="solar:info-circle-linear" /> Ctrl+V image paste supported
            </span></div><div className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50/40"><textarea
    rows={4}
    readOnly
    value="Candidate Priya Sharma completed Day 60 milestone on 18th Oct. Client approval was logged in portal, but invoice #INV-8820 remains in pending sync. Please check ERP sync status."
    className="w-full p-4 border-none bg-transparent text-xs sm:text-sm text-slate-800 resize-none font-normal leading-relaxed focus:outline-none"
  /><div className="flex items-center justify-between px-4 py-2.5 bg-white border-t border-slate-100"><div className="flex items-center gap-2"><button className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"><Icon icon="solar:paperclip-2-bold" className="text-base" /></button><button className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"><Icon icon="solar:gallery-bold" className="text-base" /></button></div><span className="text-[11px] text-slate-400 font-medium">1 screenshot attached</span></div></div></div>{
    /* Attachment Chips */
  }<div><div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Attachments (1)</div><div className="flex items-center gap-3"><div className="flex items-center gap-2.5 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-800"><Icon icon="solar:gallery-wide-bold" className="text-blue-600 text-sm" /><span className="font-semibold">milestone_receipt_sync_error.png</span><span className="text-[10px] text-slate-400">(412 KB)</span></div></div></div></div>{
    /* Modal Footer */
  }<div className="p-4 px-6 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between"><div className="flex items-center gap-1.5 text-xs text-emerald-700 font-medium"><Icon icon="solar:shield-check-bold" className="text-emerald-600 text-sm" /><span>Encrypted ticket thread logged to audit history</span></div><div className="flex items-center gap-2"><button className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200/60 transition-colors">
            Cancel
          </button><button className="px-5 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-xs transition-colors">
            Submit Ticket
          </button></div></div></div>;
};
