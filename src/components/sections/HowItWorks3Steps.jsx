import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";
export const HowItWorks3Steps = () => {
  const [activeStep, setActiveStep] = useState(1);
  const steps = [
    {
      id: 1,
      stepNumber: "01",
      title: "Post & Calibrate Role",
      subtitle: "Takes under 90 seconds",
      description: "Define job competencies, primary skill weights, compensation bands, and notice period cutoffs. Our AI assistant analyzes live market feasibility instantly.",
      badge: "Step 1: Calibration",
      details: [
        "Generative AI drafts job requirements with round guidelines",
        "Set strict notice period limits (e.g. \u2264 30 days)",
        "Calibrate primary & secondary skill evaluation sliders"
      ],
      actionLabel: "Explore Requisition Builder",
      actionLink: "/features/jobs",
      previewComponent: <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm text-left space-y-4"><div className="flex items-center justify-between pb-3 border-b border-slate-100"><div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" /><span className="text-xs font-bold text-slate-800">Job Requirement Calibration</span></div><span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700">
                            Market Score: 94/100
                        </span></div><div className="space-y-3"><div className="p-3 bg-slate-50 rounded-xl border border-slate-100"><div className="text-xs text-slate-500 font-medium">Position</div><div className="text-sm font-bold text-slate-900">Lead Fullstack Architect</div></div><div className="grid grid-cols-2 gap-3"><div className="p-3 bg-slate-50 rounded-xl border border-slate-100"><div className="text-xs text-slate-500 font-medium">Budget Band</div><div className="text-sm font-bold text-slate-900">$160K - $185K</div></div><div className="p-3 bg-slate-50 rounded-xl border border-slate-100"><div className="text-xs text-slate-500 font-medium">Notice Cutoff</div><div className="text-sm font-bold text-emerald-600">≤ 30 Days</div></div></div><div className="p-3 bg-blue-50/50 rounded-xl border border-blue-100/60"><div className="text-xs font-semibold text-slate-700 mb-1.5 flex items-center justify-between"><span>Core Competencies</span><span className="text-[11px] text-blue-600 font-bold">Weighted Fit</span></div><div className="flex flex-wrap gap-1.5"><span className="px-2 py-0.5 rounded-md bg-white text-slate-700 text-[11px] font-semibold border border-slate-200">
                                    React (Weight: 40%)
                                </span><span className="px-2 py-0.5 rounded-md bg-white text-slate-700 text-[11px] font-semibold border border-slate-200">
                                    Node.js (Weight: 30%)
                                </span><span className="px-2 py-0.5 rounded-md bg-white text-slate-700 text-[11px] font-semibold border border-slate-200">
                                    System Design (Weight: 30%)
                                </span></div></div></div></div>
    },
    {
      id: 2,
      stepNumber: "02",
      title: "Auto-Match & Screen Finalists",
      subtitle: "Zero resume clutter",
      description: "Agencies submit directly into your calibrated funnel. Timestamped submittals automatically lock vendor ownership for 180 days, while AI screens and scores candidates.",
      badge: "Step 2: Matching",
      details: [
        "Immutable 180-day candidate submission ownership lock",
        "Instant multi-dimensional resume parsing and fitment score",
        "Objective 3-Candidate Compare Grid with radar fitment analysis"
      ],
      actionLabel: "Explore Candidate Screening",
      actionLink: "/features/screening",
      previewComponent: <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm text-left space-y-4"><div className="flex items-center justify-between pb-3 border-b border-slate-100"><div className="flex items-center gap-2"><Icon icon="solar:shield-check-bold" className="text-emerald-500 text-base" /><span className="text-xs font-bold text-slate-800">180-Day Ownership Verified</span></div><span className="text-[10px] font-mono text-slate-400">#SUB-2026-9042</span></div><div className="space-y-2.5"><div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 hover:border-blue-200 transition-colors"><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                                    DS
                                </div><div><div className="text-xs font-bold text-slate-900">Devika Sharma</div><div className="text-[11px] text-slate-500">Submitted by: Apex Talent</div></div></div><span className="px-2.5 py-1 rounded-md text-xs font-bold bg-emerald-100 text-emerald-700">
                                96% Match
                            </span></div><div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100"><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xs">
                                    AK
                                </div><div><div className="text-xs font-bold text-slate-900">Aarav Kapoor</div><div className="text-[11px] text-slate-500">Submitted by: HirePulse</div></div></div><span className="px-2.5 py-1 rounded-md text-xs font-bold bg-blue-100 text-blue-700">
                                91% Match
                            </span></div></div><div className="p-2.5 bg-emerald-50/70 border border-emerald-200/60 rounded-xl text-[11px] text-emerald-800 flex items-center gap-2"><Icon icon="solar:lock-bold" className="text-xs shrink-0 text-emerald-600" /><span>Ownership lock timestamped: zero duplicate submission dispute risk.</span></div></div>
    },
    {
      id: 3,
      stepNumber: "03",
      title: "Hire, Verify & Release Payouts",
      subtitle: "Automated milestone billing",
      description: "Collect candidate documents, conduct BGV checks, and trigger automated invoices upon retention milestones (Day 30, 60, 90) linked directly to your ERP.",
      badge: "Step 3: Fulfillment",
      details: [
        "Tamper-proof candidate document intake repository",
        "Day 30/60/90 tenure retention milestone tracking",
        "Automated 90-day replacement evaluation & credit notes"
      ],
      actionLabel: "Explore Milestone Billing",
      actionLink: "/features/team-billing",
      previewComponent: <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm text-left space-y-4"><div className="flex items-center justify-between pb-3 border-b border-slate-100"><div className="flex items-center gap-2"><Icon icon="solar:wallet-money-bold" className="text-amber-500 text-base" /><span className="text-xs font-bold text-slate-800">Milestone Retention Ledger</span></div><span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                            Active Candidate
                        </span></div><div className="grid grid-cols-3 gap-2 text-center"><div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200/80"><div className="text-[10px] font-bold text-emerald-700 uppercase">Day 30</div><div className="text-xs font-extrabold text-slate-900 mt-0.5">$5,000</div><div className="text-[9px] text-emerald-600 font-semibold mt-0.5 flex items-center justify-center gap-0.5"><Icon icon="solar:check-circle-bold" /> Released
                            </div></div><div className="p-2.5 rounded-xl bg-blue-50 border border-blue-200/80"><div className="text-[10px] font-bold text-blue-700 uppercase">Day 60</div><div className="text-xs font-extrabold text-slate-900 mt-0.5">$5,000</div><div className="text-[9px] text-blue-600 font-semibold mt-0.5 flex items-center justify-center gap-0.5"><Icon icon="solar:clock-circle-bold" /> 12 Days Left
                            </div></div><div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/60"><div className="text-[10px] font-bold text-slate-500 uppercase">Day 90</div><div className="text-xs font-extrabold text-slate-900 mt-0.5">$5,000</div><div className="text-[9px] text-slate-400 font-medium mt-0.5">
                                Pending
                            </div></div></div><div className="p-2.5 bg-slate-50 border border-slate-200/60 rounded-xl text-[11px] text-slate-600 flex items-center justify-between"><span className="flex items-center gap-1.5"><Icon icon="solar:verified-check-bold" className="text-emerald-500 text-sm" />
                            Replacement Guarantee:
                        </span><span className="font-bold text-slate-900">90-Day Warranty Active</span></div></div>
    }
  ];
  const currentStep = steps.find((s) => s.id === activeStep) || steps[0];
  return <section className="py-20 lg:py-28 bg-white border-b border-slate-100 overflow-hidden"><div className="max-w-7xl mx-auto px-6 lg:px-8">{
    /* Section Header */
  }<div className="text-center max-w-3xl mx-auto mb-16"><span className="text-xs font-semibold text-blue-600 bg-blue-50 border border-blue-200/80 px-3.5 py-1.5 rounded-full inline-block mb-4">
                        Seamless 3-Step Walkthrough
                    </span><h2 className="text-[36px] lg:text-[36px] font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                        How simple G A Hiresync is in{" "}<span className="bg-accent-10 text-white px-2.5 py-0.5 rounded-lg inline-block">
                            3 clear steps.
                        </span></h2><p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
                        From opening a calibrated job requisition to releasing guaranteed milestone payouts — without spreadsheets or manual paperwork.
                    </p></div>{
    /* Step Selector Tab Pills */
  }<div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto mb-12">{steps.map((s) => <button
    key={s.id}
    onClick={() => setActiveStep(s.id)}
    className={`p-5 rounded-2xl border text-left transition-all duration-200 flex items-start gap-4 cursor-pointer ${activeStep === s.id ? "bg-slate-900 text-white border-slate-900 shadow-lg shadow-slate-900/10" : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200/80"}`}
  ><span className={`w-8 h-8 rounded-xl font-mono text-sm font-bold flex items-center justify-center shrink-0 ${activeStep === s.id ? "bg-accent-10 text-white" : "bg-white text-slate-500 border border-slate-200"}`}>{s.stepNumber}</span><div><div className={`text-sm font-bold leading-snug ${activeStep === s.id ? "text-white" : "text-slate-900"}`}>{s.title}</div><div className={`text-xs mt-0.5 ${activeStep === s.id ? "text-slate-400" : "text-slate-500"}`}>{s.subtitle}</div></div></button>)}</div>{
    /* Active Step Interactive Showcase Container */
  }<AnimatePresence mode="wait"><motion.div
    key={currentStep.id}
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -16 }}
    transition={{ duration: 0.3 }}
    className="max-w-5xl mx-auto rounded-3xl bg-slate-50 border border-slate-200/90 p-8 sm:p-12 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
  >{
    /* Left Details (7 cols) */
  }<div className="lg:col-span-7 text-left space-y-5"><span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">{currentStep.badge}</span><h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">{currentStep.title}</h3><p className="text-slate-600 text-sm sm:text-base leading-relaxed">{currentStep.description}</p><ul className="space-y-2.5 pt-2">{currentStep.details.map((detail, dIdx) => <li key={dIdx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700"><div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0"><Icon icon="solar:check-read-bold" className="text-[10px]" /></div><span>{detail}</span></li>)}</ul><div className="pt-4"><Link
    to={currentStep.actionLink}
    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 hover:bg-black text-white text-xs sm:text-sm font-semibold transition-all shadow-xs group"
  ><span>{currentStep.actionLabel}</span><Icon icon="solar:arrow-right-linear" className="transition-transform group-hover:translate-x-0.5 text-xs" /></Link></div></div>{
    /* Right Interactive Preview (5 cols) */
  }<div className="lg:col-span-5">{currentStep.previewComponent}</div></motion.div></AnimatePresence></div></section>;
};
