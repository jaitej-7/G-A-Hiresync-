import { Icon } from "@iconify/react";
export const JdEditWorkspaceShowcase = () => {
  return <div className="w-full max-w-4xl scale-[0.92] origin-center shadow-2xl rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 space-y-6">{
    /* Top Level Bar */
  }<div className="flex flex-row items-center justify-between pb-5 border-b border-slate-100 gap-4 w-full"><div className="flex items-center gap-3.5 text-left min-w-0"><div className="w-12 h-12 rounded-2xl bg-[#0B2559] flex items-center justify-center text-white shadow-md flex-shrink-0"><Icon icon="solar:document-add-bold-duotone" className="text-2xl text-cyan-300" /></div><div className="text-left min-w-0"><div className="text-xs font-bold text-blue-600 uppercase tracking-wider flex items-center gap-1.5">
              Job Description Form
            </div><div className="text-base sm:text-xl font-bold text-slate-900 tracking-tight mt-0.5 truncate sm:overflow-visible sm:whitespace-normal">
              Edit Requisition Parameters & Competencies
            </div></div></div><div className="flex items-center gap-2 flex-shrink-0"><span className="hidden sm:inline-block text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/80">
            REQ-2026-092
          </span><span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 flex items-center gap-1.5 shadow-2xs"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Draft Auto-Saved
          </span></div></div>{
    /* Role Title & Department */
  }<div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left"><div className="text-left"><label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Job Title *
          </label><input
    type="text"
    defaultValue="Senior React Developer"
    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-900 bg-slate-50/50 focus:bg-white focus:outline-none focus:border-blue-500 transition-colors shadow-2xs"
  /></div><div className="text-left"><label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Department & Seniority *
          </label><input
    type="text"
    defaultValue="Engineering • Senior (5+ Yrs)"
    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-900 bg-slate-50/50 focus:bg-white focus:outline-none focus:border-blue-500 transition-colors shadow-2xs"
  /></div></div>{
    /* Experience, Compensation & Work Mode */
  }<div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left"><div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between"><span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Experience Bracket</span><div className="text-sm font-bold text-slate-900 mt-2.5 flex items-center gap-2"><input defaultValue="3" className="w-12 text-center bg-white border border-slate-200 rounded-lg py-1.5 font-bold text-slate-800 text-sm shadow-2xs focus:outline-none focus:border-blue-500" /><span className="text-slate-400 font-normal text-xs">to</span><input defaultValue="6" className="w-12 text-center bg-white border border-slate-200 rounded-lg py-1.5 font-bold text-slate-800 text-sm shadow-2xs focus:outline-none focus:border-blue-500" /><span className="text-slate-600 font-medium text-xs">Years</span></div></div><div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-100 flex flex-col justify-between"><span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">Annual CTC Budget</span><div className="text-sm font-bold text-blue-800 mt-2.5 flex items-center gap-2"><input defaultValue="₹18L" className="w-16 text-center bg-white border border-blue-200 rounded-lg py-1.5 font-bold text-blue-700 text-sm shadow-2xs focus:outline-none focus:border-blue-500" /><span className="text-blue-300 font-normal">–</span><input defaultValue="₹28L" className="w-16 text-center bg-white border border-blue-200 rounded-lg py-1.5 font-bold text-blue-700 text-sm shadow-2xs focus:outline-none focus:border-blue-500" /></div></div><div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between"><span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Work Arrangement</span><div className="mt-2.5"><select defaultValue="Hybrid" className="w-full bg-white border border-slate-200 rounded-lg py-2 px-3 font-bold text-emerald-700 text-xs shadow-2xs focus:outline-none focus:border-blue-500"><option>Hybrid (2 Days Office)</option><option>Remote (100% WFH)</option><option>On-Site (Office Daily)</option></select></div></div></div>{
    /* Mandatory Skills */
  }<div><label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
          Mandatory Core Skills
        </label><div className="flex flex-wrap gap-2">{["React 18", "TypeScript", "Node.js", "Redux Toolkit", "Tailwind CSS"].map((skill, sIdx) => <span key={sIdx} className="px-3.5 py-1.5 rounded-xl bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200 flex items-center gap-2 shadow-2xs"><Icon icon="solar:check-circle-bold" className="text-blue-500 text-sm" />{skill}<button className="text-blue-400 hover:text-blue-700 transition-colors ml-1 font-bold">×</button></span>)}<button className="px-3.5 py-1.5 rounded-xl border border-dashed border-slate-300 text-slate-500 hover:text-blue-600 hover:border-blue-400 text-xs font-semibold flex items-center gap-1.5 transition-all"><Icon icon="solar:add-circle-bold" className="text-sm" />
            Add Competency
          </button></div></div>{
    /* Job Description Textarea */
  }<div><label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
          Job Description & Responsibilities
        </label><textarea
    rows={4}
    defaultValue={`\u2022 Design, build, and deploy high-performance frontend interfaces using React 18 & TypeScript.
\u2022 Partner with product managers and UX designers to implement accessible, pixel-perfect user flows.
\u2022 Optimize bundle sizes, client-side rendering speed, and state architecture.`}
    className="w-full p-4 rounded-xl border border-slate-200 text-xs text-slate-700 leading-relaxed bg-slate-50/50 focus:bg-white focus:outline-none focus:border-blue-500 transition-colors shadow-2xs resize-none font-mono"
  /></div>{
    /* Bottom Action Bar */
  }<div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-slate-100 gap-3 text-xs"><span className="text-slate-400">
          Parameters update live market analysis benchmarks automatically.
        </span><div className="flex items-center gap-2.5 w-full sm:w-auto"><button className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold hover:bg-slate-200 transition-colors">
            Preview Requisition
          </button><button className="flex-1 sm:flex-none px-5 py-2 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-1.5 shadow-xs"><Icon icon="solar:check-read-bold" className="text-sm" />
            Save & Publish Requisition
          </button></div></div></div>;
};
