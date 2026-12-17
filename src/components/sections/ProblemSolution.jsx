import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
export const ProblemSolution = () => {
  return <section className="relative py-20 lg:py-28 bg-white border-y border-slate-100 overflow-hidden"><div className="max-w-7xl mx-auto px-6 lg:px-8">{
    /* Header Badge & Title */
  }<div className="text-center max-w-3xl mx-auto mb-16"><motion.div
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4 }}
    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-50 border border-rose-200/80 text-rose-700 text-xs font-semibold mb-4"
  ><span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" /><span>The Modern Staffing Dilemma</span></motion.div><motion.h2
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay: 0.05 }}
    className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]"
  >
                        Traditional staffing is buried under{" "}<span className="bg-rose-100 text-rose-900 px-2.5 py-0.5 rounded-lg inline-block">
                            spreadsheets & fee disputes.
                        </span></motion.h2><motion.p
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay: 0.1 }}
    className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed"
  >
                        When enterprise talent acquisition teams and external recruitment agencies operate through disconnected email chains, everyone loses speed, clarity, and trust.
                    </motion.p></div>{
    /* 2-Column Comparison Grid: The Pain vs The HireSync Fix */
  }<div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">{
    /* The Pain: The Broken Status Quo */
  }<motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.45 }}
    className="relative rounded-3xl bg-slate-50 border border-slate-200/90 p-8 sm:p-10 flex flex-col justify-between"
  ><div><div className="flex items-center justify-between pb-6 border-b border-slate-200/80 mb-6"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-lg"><Icon icon="solar:close-circle-bold" className="text-xl" /></div><div><h3 className="text-base font-bold text-slate-900">Without G A Hiresync</h3><p className="text-xs text-slate-500">Fragmented, uncalibrated staffing chaos</p></div></div><span className="px-2.5 py-1 rounded-md bg-rose-100 text-rose-700 text-xs font-semibold">
                                    The Pain
                                </span></div><ul className="space-y-4 text-sm text-slate-600"><li className="flex items-start gap-3"><Icon icon="solar:danger-triangle-bold" className="text-rose-500 text-lg shrink-0 mt-0.5" /><span><strong>Duplicate Submission Disputes:</strong> Multiple agencies submit the same candidate, leading to unresolvable commission arguments.</span></li><li className="flex items-start gap-3"><Icon icon="solar:danger-triangle-bold" className="text-rose-500 text-lg shrink-0 mt-0.5" /><span><strong>Uncalibrated Resumes:</strong> Recruiters flood inboxes with low-fit profiles because job requirements lack calibrated skill weights.</span></li><li className="flex items-start gap-3"><Icon icon="solar:danger-triangle-bold" className="text-rose-500 text-lg shrink-0 mt-0.5" /><span><strong>Manual Milestone Invoicing:</strong> Tracking 30, 60, and 90-day candidate retention guarantees across dozens of partners in Excel.</span></li><li className="flex items-start gap-3"><Icon icon="solar:danger-triangle-bold" className="text-rose-500 text-lg shrink-0 mt-0.5" /><span><strong>Data Leaks Between Vendors:</strong> Agencies risk having proprietary candidate contacts exposed to competitors.</span></li></ul></div><div className="mt-8 pt-6 border-t border-slate-200/80 text-xs text-slate-500 flex items-center gap-2"><span className="font-semibold text-slate-700">Result:</span> 42+ days average time-to-hire, high agency churn, and bloated placement overhead.
                        </div></motion.div>{
    /* The Solution: G A Hiresync's Operating System */
  }<motion.div
    initial={{ opacity: 0, x: 20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.45 }}
    className="relative rounded-3xl bg-slate-900 text-white p-8 sm:p-10 flex flex-col justify-between shadow-2xl border border-slate-800"
  ><div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" /><div className="relative z-10"><div className="flex items-center justify-between pb-6 border-b border-slate-800 mb-6"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-lg border border-emerald-500/30"><Icon icon="solar:check-circle-bold" className="text-xl" /></div><div><h3 className="text-base font-bold text-white">With G A Hiresync</h3><p className="text-xs text-slate-400">One synchronized recruitment operating system</p></div></div><span className="px-2.5 py-1 rounded-md bg-accent-10 text-white text-xs font-bold">
                                    The Fix
                                </span></div><ul className="space-y-4 text-sm text-slate-300"><li className="flex items-start gap-3"><Icon icon="solar:shield-check-bold" className="text-emerald-400 text-lg shrink-0 mt-0.5" /><span><strong>Immutable Ownership Locks:</strong> Timestamped submittals automatically protect vendor candidate ownership for 180 days. Zero fee conflicts.</span></li><li className="flex items-start gap-3"><Icon icon="solar:magic-stick-3-bold" className="text-blue-400 text-lg shrink-0 mt-0.5" /><span><strong>Calibrated AI Screening:</strong> Every profile is parsed and scored against pre-calibrated skill and notice period criteria before human review.</span></li><li className="flex items-start gap-3"><Icon icon="solar:wallet-money-bold" className="text-amber-400 text-lg shrink-0 mt-0.5" /><span><strong>Automated Milestone Billing:</strong> Automatic invoice triggers and replacement credits at Day 30, 60, and 90 retention milestones.</span></li><li className="flex items-start gap-3"><Icon icon="solar:lock-bold" className="text-purple-400 text-lg shrink-0 mt-0.5" /><span><strong>Isolated Talent Vaults:</strong> Every agency maintains private candidate data banks with zero cross-vendor data leakage.</span></li></ul></div><div className="relative z-10 mt-8 pt-6 border-t border-slate-800 text-xs text-slate-400 flex items-center gap-2"><span className="font-semibold text-emerald-400">Result:</span> 64% faster placements, zero fee arguments, and verified candidate retention.
                        </div></motion.div></div></div></section>;
};
