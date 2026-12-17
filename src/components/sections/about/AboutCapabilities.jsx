import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";
export const AboutCapabilities = () => {
  return <section className="py-24 bg-slate-50/60 text-slate-900 border-b border-slate-200/80 relative overflow-hidden">{
    /* Ambient Background Accent */
  }<div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-blue-50/60 via-purple-50/40 to-transparent rounded-full blur-[140px] pointer-events-none" /><div className="max-w-[1240px] mx-auto px-6 sm:px-8 relative z-10">{
    /* Header matching Features / Modern Hero style */
  }<div className="max-w-3xl mb-16"><h2 className="text-[36px] md:text-[36px] font-extrabold text-slate-900 tracking-[-0.035em] leading-[1.15] mb-4">
                        Core Recruiter Use Cases
                    </h2><p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
                        Designed around the high-friction moments recruitment teams face every day—from vetting candidate depth to closing requisitions faster.
                    </p></div>{
    /* Bento Grid Showcase */
  }<div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">{
    /* Primary Hero Bento Card (Col span 7): AI Candidate Matching & Explainable Scoring */
  }<motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between group relative overflow-hidden"
  >{
    /* Soft interior highlight */
  }<div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-blue-50/70 to-transparent rounded-full blur-2xl pointer-events-none" /><div className="relative z-10 mb-8"><div className="flex items-center justify-between mb-5"><span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200/60 px-3 py-1 rounded-full">
                                    High-Volume Screening
                                </span><span className="text-xs font-semibold text-slate-500">
                                    Use Case 01
                                </span></div><h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
                                Explainable candidate matching, not keyword guessing.
                            </h3><p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl font-normal">
                                Traditional ATS filters blindly reject top talent due to missing keywords. Our copilot evaluates technical depth, project scope, and company tiers—generating a clear rationale for every submission.
                            </p></div>{
    /* Interactive UI Micro-Card Preview */
  }<div className="relative z-10 bg-slate-50 rounded-2xl p-5 border border-slate-200/70 mb-6"><div className="flex items-center justify-between pb-3 border-b border-slate-200/70 mb-3"><div className="flex items-center gap-3"><div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                                        AK
                                    </div><div><div className="text-xs font-bold text-slate-900">Alex Kim • Senior Backend Architect</div><div className="text-[11px] text-slate-500">Distributed Systems • Go • Kubernetes</div></div></div><span className="px-2.5 py-1 bg-emerald-100/80 text-emerald-800 text-[11px] font-bold rounded-full flex items-center gap-1"><Icon icon="solar:check-circle-bold" className="text-xs" />
                                    96% Match
                                </span></div><p className="text-xs text-slate-600 leading-relaxed font-normal"><strong className="text-slate-800 font-semibold">Match Rationale:</strong> Led multi-tenant migration handling 120k QPS at Tier-1 enterprise. Aligns directly with JD requirement for high-throughput concurrency.
                            </p></div><div className="relative z-10 flex items-center justify-between pt-4 border-t border-slate-100"><span className="text-xs font-semibold text-slate-500">
                                Reduced screening time from 4 hrs to 18 mins
                            </span><Link
    to="/features/screening"
    className="text-xs font-bold text-slate-900 hover:text-blue-600 transition-colors flex items-center gap-1.5"
  ><span>Explore Use Case</span><Icon icon="solar:arrow-right-linear" className="text-xs" /></Link></div></motion.div>{
    /* Right Column Stack (Col span 5): 2 Supporting Bento Cards */
  }<div className="lg:col-span-5 flex flex-col gap-6 sm:gap-8">{
    /* Secondary Card 1: Job Studio Calibration */
  }<motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: 0.1 }}
    className="bg-white rounded-3xl p-7 sm:p-8 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between flex-1 relative overflow-hidden"
  ><div><div className="flex items-center justify-between mb-4"><span className="text-[11px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 border border-purple-200/60 px-3 py-1 rounded-full">
                                        Requisition Calibration
                                    </span><span className="text-xs font-semibold text-slate-500">
                                        Use Case 02
                                    </span></div><h3 className="text-xl font-bold text-slate-900 tracking-tight mb-2">
                                    Calibrated Job Specs in &lt; 60 seconds.
                                </h3><p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-5">
                                    Eliminated weeks of back-and-forth drafts. Translates hiring manager bullet points into market-aligned criteria and realistic compensation bands.
                                </p></div>{
    /* UI Micro-Snippet */
  }<div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200/70 mb-4 flex items-center justify-between"><div className="flex items-center gap-2.5"><div className="w-7 h-7 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center text-sm"><Icon icon="solar:document-text-bold" /></div><span className="text-xs font-semibold text-slate-800">First-Draft Approval</span></div><span className="text-xs font-bold text-purple-700">92% Rate</span></div><Link
    to="/features/jobs"
    className="text-xs font-bold text-slate-900 hover:text-purple-600 transition-colors flex items-center gap-1.5 self-end"
  ><span>See Requisition Flow</span><Icon icon="solar:arrow-right-linear" className="text-xs" /></Link></motion.div>{
    /* Secondary Card 2: Talent Vault Deduplication */
  }<motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: 0.2 }}
    className="bg-white rounded-3xl p-7 sm:p-8 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between flex-1 relative overflow-hidden"
  ><div><div className="flex items-center justify-between mb-4"><span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-3 py-1 rounded-full">
                                        Talent Rediscovery
                                    </span><span className="text-xs font-semibold text-slate-500">
                                        Use Case 03
                                    </span></div><h3 className="text-xl font-bold text-slate-900 tracking-tight mb-2">
                                    Deduplicated Talent Vaults with Zero Amnesia.
                                </h3><p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-5">
                                    No candidate slips through the cracks. Past applicant pools, agency submissions, and silver-medalist profiles auto-index for instant warm sourcing.
                                </p></div>{
    /* UI Micro-Snippet */
  }<div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200/70 mb-4 flex items-center justify-between"><div className="flex items-center gap-2.5"><div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center text-sm"><Icon icon="solar:database-bold" /></div><span className="text-xs font-semibold text-slate-800">Historical Resurfacing</span></div><span className="text-xs font-bold text-emerald-700">Instant</span></div><Link
    to="/features/sourcing"
    className="text-xs font-bold text-slate-900 hover:text-emerald-600 transition-colors flex items-center gap-1.5 self-end"
  ><span>See Talent Rediscovery</span><Icon icon="solar:arrow-right-linear" className="text-xs" /></Link></motion.div></div></div></div></section>;
};
export default AboutCapabilities;
