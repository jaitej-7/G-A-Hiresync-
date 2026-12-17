import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
const ROLES_DATA = [
  {
    id: "manager",
    role: "Vendor Practice Lead",
    badge: "Command Center",
    headline: "Scale recruitment vendor fulfillment & eliminate SLA friction.",
    description: "Oversee specialized sourcing partners, balance recruiter capacity with AI suggestion agents, track pipeline conversion velocity, and automate milestone tenure invoicing.",
    metrics: [
      { label: "Workload Balance", value: "4.8x Faster" },
      { label: "Fee Protection", value: "100% Locked" },
      { label: "Requisition Health", value: "98.2% Sourced" }
    ],
    capabilities: [
      "AI Recruiter Suggestion Agent (AI-04) matches optimal team members",
      "Job Acceptance Feasibility Agent (AI-05) predicts fulfillment bandwidth",
      "Automated Tenure Invoicing (F-43) & 90-day replacement credit ledger"
    ],
    icon: "solar:buildings-bold-duotone"
  },
  {
    id: "recruiter",
    role: "Senior Recruiter",
    badge: "Sourcing & Delivery",
    headline: "Autonomous sourcing, instant resume scoring & rapid pipeline closure.",
    description: "Deploy online X-Ray crawlers on LinkedIn while searching the centralized deduplicated resume bank. Review fitment scores instantly and submit verified candidate profiles.",
    metrics: [
      { label: "Screening Time", value: "-82% Manual Effort" },
      { label: "Candidate Fit Rate", value: "94% First-Pass" },
      { label: "Sourcing Range", value: "100% Cross-Platform" }
    ],
    capabilities: [
      "Autonomous Online Web Sourcing Agent (AI-01) with Boolean syntax",
      "Automated Resume Match Scoring (F-18) against JD requirements",
      "Profile Rejection Root-Cause Diagnostic Agent (AI-06)"
    ],
    icon: "solar:users-group-two-rounded-bold-duotone"
  },
  {
    id: "client",
    role: "Enterprise Talent Lead",
    badge: "Decision Workspace",
    headline: "Single-click shortlist reviews, real-time interview panels & BGV compliance.",
    description: "Stop sifting through chaotic email attachments. View curated candidate matrices side-by-side, inspect auto-generated interview questions, and approve enterprise hires with audit trails.",
    metrics: [
      { label: "Shortlist Turnaround", value: "Same Day" },
      { label: "Panel Efficiency", value: "+65% Speed" },
      { label: "Compliance Audit", value: "100% BGV Ready" }
    ],
    capabilities: [
      "Side-by-Side 3-Candidate Comparison Matrix (F-25)",
      "Auto-Generated Interview Questions (AI-08) tailored to candidate resume",
      "Automated Background Verification Audit (F-38)"
    ],
    icon: "solar:shield-check-bold-duotone"
  },
  {
    id: "interviewer",
    role: "Technical Interviewer",
    badge: "Evaluation Portal",
    headline: "Context-rich scorecards, auto-generated questions & structured rubrics.",
    description: "Never conduct an unprepared interview again. Access candidate work history summaries, customized competency questions, and submit standardized ratings in under 2 minutes.",
    metrics: [
      { label: "Prep Time", value: "< 2 Mins" },
      { label: "Scorecard Uniformity", value: "100% Standardized" },
      { label: "Rating Calibration", value: "Objective Criteria" }
    ],
    capabilities: [
      "One-click candidate profile summary with key claims verified",
      "Tailored technical probing prompts per competency tier",
      "Real-time rating synchronization with hiring committee"
    ],
    icon: "solar:clipboard-check-bold-duotone"
  },
  {
    id: "candidate",
    role: "Candidate Experience",
    badge: "Transparency Hub",
    headline: "Transparent stage tracking, self-serve scheduling & feedback loops.",
    description: "Provide an executive candidate experience. Candidates pick interview slots directly from live panel calendars, track application status in real-time, and receive prompt updates.",
    metrics: [
      { label: "Candidate NPS", value: "+74 High" },
      { label: "Scheduling Tetris", value: "0 Back-and-Forth" },
      { label: "Ghosting Rate", value: "0% Guaranteed" }
    ],
    capabilities: [
      "Self-service round slot booking based on panel availability",
      "Live milestone tracker from profile submission to offer letter",
      "Automated SMS & WhatsApp interview preparation reminders"
    ],
    icon: "solar:user-circle-bold-duotone"
  }
];
export const MultiPersonaBento = () => {
  const [selectedRole, setSelectedRole] = useState("manager");
  const current = ROLES_DATA.find((r) => r.id === selectedRole) || ROLES_DATA[0];
  return <section className="relative w-full py-16 px-6 max-w-7xl mx-auto text-slate-900" aria-label="Multi-Persona Ecosystem"><div className="text-center max-w-3xl mx-auto mb-12"><div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold mb-4"><span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                    Ecosystem Architecture
                </div><h2 className="text-[36px] sm:text-[36px] font-extrabold tracking-tight text-slate-900 mb-4">
                    Engineered for Every Stakeholder in the <span className="text-blue-600">Hiring Chain</span></h2><p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto font-normal leading-relaxed">
                    Recruitment breaks when recruitment vendors, recruiters, and enterprises operate in silos. G A Hiresync connects all five key roles inside one unified workflow.
                </p>{
    /* 5-Role Tab Switcher (Clean Light Segmented Control) */
  }<div className="flex justify-center mt-8"><div className="p-1 rounded-xl bg-slate-100 border border-slate-200 flex flex-wrap gap-1">{ROLES_DATA.map((r) => <button
    key={r.id}
    onClick={() => setSelectedRole(r.id)}
    className={`px-4 sm:px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${selectedRole === r.id ? "bg-white text-slate-900 border border-slate-200 shadow-xs" : "text-slate-600 hover:text-slate-900"}`}
  >{r.role}</button>)}</div></div></div>{
    /* Persona Content Display Card */
  }<div className="max-w-5xl mx-auto rounded-2xl bg-white border border-slate-200 p-6 sm:p-10 shadow-[0_4px_20px_rgba(15,23,42,0.04)]"><AnimatePresence mode="wait"><motion.div
    key={current.id}
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -12 }}
    transition={{ duration: 0.25 }}
    className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
  >{
    /* Left Column: Context & Capabilities */
  }<div className="lg:col-span-7 flex flex-col justify-between"><div><div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-4 w-max"><Icon icon={current.icon} className="text-sm" />{current.badge}</div><h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4 tracking-tight">{current.headline}</h3><p className="text-slate-600 text-sm leading-relaxed mb-6">{current.description}</p></div><div><h4 className="text-xs uppercase font-bold text-slate-500 tracking-wider mb-3">Key Platform Capabilities</h4><div className="space-y-2.5">{current.capabilities.map((cap, i) => <div key={i} className="flex items-start gap-2.5 text-xs text-slate-800 bg-slate-50 p-3 rounded-lg border border-slate-200"><Icon icon="solar:check-circle-bold" className="text-emerald-600 text-base flex-shrink-0 mt-0.5" /><span className="font-medium">{cap}</span></div>)}</div></div></div>{
    /* Right Column: Tangible Metrics Grid */
  }<div className="lg:col-span-5 bg-slate-50 rounded-xl border border-slate-200 p-6 space-y-4"><h4 className="text-xs uppercase font-bold text-slate-500 tracking-wider mb-2">Verified Operational Metrics</h4>{current.metrics.map((m, idx) => <div key={idx} className="p-4 rounded-lg bg-white border border-slate-200 flex justify-between items-center shadow-2xs"><span className="text-xs font-medium text-slate-600">{m.label}</span><span className="text-base font-extrabold text-slate-900">{m.value}</span></div>)}<div className="pt-2"><span className="text-[11px] text-slate-500 flex items-center gap-1.5"><Icon icon="solar:shield-check-bold" className="text-emerald-600 text-sm" />
                                    Zero manual data re-entry across vendor-enterprise handoffs.
                                </span></div></div></motion.div></AnimatePresence></div></section>;
};
export default MultiPersonaBento;
