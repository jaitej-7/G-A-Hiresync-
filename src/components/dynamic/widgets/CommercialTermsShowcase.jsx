import { useState } from "react";
import { Icon } from "@iconify/react";
export const CommercialTermsShowcase = () => {
  const [rows, setRows] = useState([
    {
      id: "1",
      ctcRange: "1-12 LPA",
      serviceFee: "8%",
      replacementClause: "60 days",
      invoiceAfter: "15 days",
      paymentWithin: "60 days",
      interest: "5%",
      textTerms: "-",
      status: "Default"
    },
    {
      id: "2",
      ctcRange: "1-12 LPA",
      serviceFee: "8.33%",
      replacementClause: "60 days",
      invoiceAfter: "60 days",
      paymentWithin: "7 days",
      interest: "5%",
      textTerms: "Standard bi",
      status: "Default"
    },
    {
      id: "3",
      ctcRange: "13-20 LPA",
      serviceFee: "12%",
      replacementClause: "90 days",
      invoiceAfter: "60 days",
      paymentWithin: "7 days",
      interest: "5%",
      textTerms: "Leadership",
      status: "Default"
    }
  ]);
  const handleAddRow = () => {
    const newRow = {
      id: Date.now().toString(),
      ctcRange: "21-35 LPA",
      serviceFee: "14%",
      replacementClause: "90 days",
      invoiceAfter: "30 days",
      paymentWithin: "15 days",
      interest: "5%",
      textTerms: "Executive",
      status: "Custom"
    };
    setRows([...rows, newRow]);
  };
  const handleDeleteRow = (id) => {
    setRows(rows.filter((r) => r.id !== id));
  };
  return <div className="w-full max-w-4xl bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden text-left animate-in fade-in duration-200">{
    /* Modal Header */
  }<div className="p-4 sm:p-6 border-b border-slate-100 flex items-center justify-between bg-white"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl shrink-0"><Icon icon="solar:document-text-bold" /></div><div><h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug">
              Commercial Terms and Conditions
            </h3><p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 font-normal">
              Reviewing & managing active terms for <strong className="text-slate-800 font-semibold">G A Hiresync</strong></p></div></div><button
    type="button"
    className="text-slate-400 hover:text-slate-600 p-1.5 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
    aria-label="Close"
  ><Icon icon="solar:close-circle-linear" className="text-xl" /></button></div>{
    /* Alert Banner */
  }<div className="px-4 sm:px-6 pt-4 sm:pt-6"><div className="bg-blue-50/70 border border-blue-200/80 rounded-xl p-3.5 sm:p-4 flex items-center gap-2.5 text-blue-900"><Icon icon="solar:info-circle-bold" className="text-blue-600 text-lg shrink-0" /><p className="text-xs text-blue-950 font-normal leading-relaxed m-0">
            Active commercial terms agreed with <strong className="font-semibold text-blue-900">G A Hiresync</strong>. You can edit any parameters below or add new custom terms.
          </p></div></div>{
    /* Agreed Terms Table Box */
  }<div className="p-4 sm:p-6"><div className="border border-slate-200/90 rounded-2xl overflow-hidden bg-white shadow-2xs">{
    /* Table Header Bar */
  }<div className="px-4 py-3 border-b border-slate-200/80 bg-slate-50/60 flex items-center justify-between"><span className="text-xs font-bold text-slate-800 flex items-center gap-2"><Icon icon="solar:widget-2-linear" className="text-blue-600 text-sm" />
              Agreed Terms Table
            </span><button
    type="button"
    onClick={handleAddRow}
    className="text-xs font-semibold text-blue-700 hover:text-blue-900 bg-blue-100/70 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
  ><Icon icon="solar:add-circle-linear" className="text-sm" /><span>Add Terms Row</span></button></div>{
    /* Table Container */
  }<div className="overflow-x-auto"><table className="w-full text-left text-xs min-w-[760px]"><thead className="bg-white border-b border-slate-200/70 text-[11px] font-bold text-slate-700"><tr><th className="px-3.5 py-3 font-bold">CTC Range</th><th className="px-3.5 py-3 font-bold">Service Fee</th><th className="px-3.5 py-3 font-bold">Replacement Clause</th><th className="px-3.5 py-3 font-bold">Invoice After</th><th className="px-3.5 py-3 font-bold">Payment Within</th><th className="px-3.5 py-3 font-bold">Interest (%)</th><th className="px-3.5 py-3 font-bold">Text Terms</th><th className="px-3.5 py-3 font-bold text-center">Status</th><th className="px-3.5 py-3 font-bold text-center">Action</th></tr></thead><tbody className="divide-y divide-slate-100 font-medium">{rows.map((row) => <tr key={row.id} className="hover:bg-slate-50/60 transition-colors"><td className="px-3 py-2.5"><span className="inline-block px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-bold text-slate-900">{row.ctcRange}</span></td><td className="px-3 py-2.5"><span className="inline-block px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-bold text-blue-600">{row.serviceFee}</span></td><td className="px-3 py-2.5"><span className="inline-block px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700">{row.replacementClause}</span></td><td className="px-3 py-2.5"><span className="inline-block px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700">{row.invoiceAfter}</span></td><td className="px-3 py-2.5"><span className="inline-block px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700">{row.paymentWithin}</span></td><td className="px-3 py-2.5"><span className="inline-block px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700">{row.interest}</span></td><td className="px-3 py-2.5"><span className="inline-block px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 truncate max-w-[100px]">{row.textTerms}</span></td><td className="px-3 py-2.5 text-center"><span className="text-[11px] font-semibold text-slate-500">{row.status}</span></td><td className="px-3 py-2.5 text-center"><button
    type="button"
    onClick={() => handleDeleteRow(row.id)}
    className="text-slate-400 hover:text-rose-600 p-1 rounded-md hover:bg-rose-50 transition-colors cursor-pointer"
    title="Delete terms row"
  ><Icon icon="solar:trash-bin-trash-linear" className="text-base" /></button></td></tr>)}</tbody></table></div></div></div>{
    /* Modal Footer */
  }<div className="px-4 sm:px-6 py-4 bg-white border-t border-slate-100 flex items-center justify-between"><button
    type="button"
    className="px-5 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
  >
          Close
        </button><button
    type="button"
    className="px-5 py-2.5 rounded-xl bg-[#0B132B] hover:bg-[#070D1E] text-white text-xs font-bold transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
  ><Icon icon="solar:check-read-linear" className="text-sm" /><span>Save Terms & Agreement</span></button></div></div>;
};
