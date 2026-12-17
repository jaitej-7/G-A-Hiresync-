import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
const SAMPLE_CANDIDATES = [
  {
    id: "c1",
    name: "Lucas Silva",
    role: "Staff Cloud Architect",
    matchScore: 98,
    experience: "8 YOE",
    ctc: "$160K",
    notice: "15 Days",
    status: "Selected & Offer Ready",
    roundsCompleted: 3,
    bgvStatus: "Verified"
  },
  {
    id: "c2",
    name: "Aarav Mehta",
    role: "Principal Backend Engineer",
    matchScore: 94,
    experience: "7 YOE",
    ctc: "$150K",
    notice: "30 Days",
    status: "Decision Pending",
    roundsCompleted: 2,
    bgvStatus: "Verified"
  },
  {
    id: "c3",
    name: "Elena Rostova",
    role: "Senior React / TS Lead",
    matchScore: 91,
    experience: "6 YOE",
    ctc: "$140K",
    notice: "Immediate",
    status: "Round 2 Complete",
    roundsCompleted: 2,
    bgvStatus: "Pending"
  }
];
export const CandidatePipelineShowcase = () => {
  const [pipelineStage, setPipelineStage] = useState("stage3");
  const stages = [
    { id: "stage1", label: "1. Profiles Received", count: "48 Profiles" },
    { id: "stage2", label: "2. Panel Schedules", count: "12 Active" },
    { id: "stage3", label: "3. Candidate Compare", count: "3 Finalists" },
    { id: "stage4", label: "4. Selection & BGV", count: "1 Offer" }
  ];
  return <section className="relative w-full py-14 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden text-slate-900" aria-label="Candidate Pipeline Progression">{
    /* Header */
  }<div className="text-center max-w-3xl mx-auto mb-12"><div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold mb-4"><span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                    automated candidate pipeline
                </div><h2 className="text-[36px] sm:text-[36px] font-extrabold tracking-tight text-slate-900 mb-4">
                    Candidate Progression & <span className="text-blue-600">Decision Matrix</span></h2><p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto font-normal leading-relaxed">
                    Compare shortlists side-by-side without spreadsheet confusion. Track panel rounds, calibrate compensation, and audit background verification in one place.
                </p>{
    /* Stage Tabs (Clean White Pill System) */
  }<div className="flex justify-center mt-8"><div className="p-1 rounded-xl bg-slate-100 border border-slate-200 flex flex-wrap justify-center gap-1 max-w-full">{stages.map((stg) => <button
    key={stg.id}
    onClick={() => setPipelineStage(stg.id)}
    className={`px-4 sm:px-5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${pipelineStage === stg.id ? "bg-white text-slate-900 border border-slate-200 shadow-xs" : "text-slate-600 hover:text-slate-900"}`}
  ><span>{stg.label}</span><span className="ml-1.5 text-[11px] font-normal text-slate-500">({stg.count})</span></button>)}</div></div></div>{
    /* Showcase Container (Clean Crisp White Elevation) */
  }<div className="max-w-5xl mx-auto rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-[0_4px_20px_rgba(15,23,42,0.04)]"><AnimatePresence mode="wait">{
    /* STAGE 1: PROFILES */
  }{pipelineStage === "stage1" && <motion.div
    key="stage1"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.25 }}
    className="space-y-4"
  ><div className="flex flex-wrap justify-between items-center gap-2 mb-2 pb-3 border-b border-slate-100"><span className="text-sm font-bold text-slate-800">Inbound Profiles (48 Total)</span><span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200">Universal Sync Active</span></div><div className="grid grid-cols-1 md:grid-cols-3 gap-4">{SAMPLE_CANDIDATES.map((c) => <div key={c.id} className="p-5 rounded-xl bg-slate-50 border border-slate-200"><div className="flex justify-between items-start mb-2"><span className="text-sm font-bold text-slate-900">{c.name}</span><span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">{c.matchScore}% Match</span></div><p className="text-xs text-slate-600 mb-3">{c.role}</p><div className="text-[11px] text-slate-500 space-y-1"><div>Experience: <strong className="text-slate-700">{c.experience}</strong></div><div>Notice: <strong className="text-slate-700">{c.notice}</strong></div></div></div>)}</div></motion.div>}{
    /* STAGE 2: PANELS */
  }{pipelineStage === "stage2" && <motion.div
    key="stage2"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.25 }}
    className="space-y-4"
  ><div className="flex flex-wrap justify-between items-center gap-2 mb-2 pb-3 border-b border-slate-100"><span className="text-sm font-bold text-slate-800">Panel Interview Schedule</span><span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">Self-Booking Links Dispatched</span></div><div className="space-y-3">{SAMPLE_CANDIDATES.map((c, idx) => <div key={c.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row justify-between sm:items-center gap-3"><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center">
                                                R{idx + 1}</div><div><h4 className="text-sm font-bold text-slate-900">{c.name} — {c.role}</h4><p className="text-xs text-slate-500">Panel: Engineering VP + Principal Architect</p></div></div><div className="flex items-center gap-3"><span className="text-xs font-semibold text-slate-700 bg-white px-3 py-1.5 rounded-lg border border-slate-200">Slot Confirmed</span><span className="text-xs font-bold text-blue-600">Join Link Ready</span></div></div>)}</div></motion.div>}{
    /* STAGE 3: 3-CANDIDATE COMPARISON MATRIX (F-25) */
  }{pipelineStage === "stage3" && <motion.div
    key="stage3"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.25 }}
  ><div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-100"><div><h3 className="text-base font-bold text-slate-900">Side-by-Side Candidate Comparison (Feature F-25)</h3><p className="text-xs text-slate-500">Directly evaluate finalists across core parameters before releasing the final offer.</p></div><span className="text-xs font-semibold text-blue-700 bg-blue-50 px-3 py-1.5 rounded-md border border-blue-200 hidden sm:inline-block">
                                    3 Profiles Shortlisted
                                </span></div><div className="grid grid-cols-1 md:grid-cols-3 gap-4">{SAMPLE_CANDIDATES.map((cand, idx) => <div
    key={cand.id}
    className={`rounded-xl p-5 border transition-all ${idx === 0 ? "bg-blue-50/50 border-blue-300 ring-1 ring-blue-200" : "bg-slate-50 border-slate-200"}`}
  ><div className="flex justify-between items-start mb-3"><div><h4 className="text-sm font-bold text-slate-900">{cand.name}</h4><p className="text-xs text-slate-600">{cand.role}</p></div><span className={`text-xs font-bold px-2 py-0.5 rounded border ${idx === 0 ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-700 border-slate-300"}`}>{cand.matchScore}%
                                            </span></div><div className="space-y-2 py-3 border-y border-slate-200/60 text-xs"><div className="flex justify-between text-slate-600"><span>Experience:</span><strong className="text-slate-900">{cand.experience}</strong></div><div className="flex justify-between text-slate-600"><span>Expected CTC:</span><strong className="text-slate-900">{cand.ctc}</strong></div><div className="flex justify-between text-slate-600"><span>Notice Period:</span><strong className="text-slate-900">{cand.notice}</strong></div><div className="flex justify-between text-slate-600"><span>Rounds Done:</span><strong className="text-slate-900">{cand.roundsCompleted} / 3 Rounds</strong></div></div><div className="mt-4 flex items-center justify-between"><span className="text-[11px] font-semibold text-slate-700">{cand.status}</span>{idx === 0 && <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
                                                    Top Match
                                                </span>}</div></div>)}</div></motion.div>}{
    /* STAGE 4: SELECTION & BGV AUDIT (F-38) */
  }{pipelineStage === "stage4" && <motion.div
    key="stage4"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.25 }}
    className="p-6 rounded-xl bg-slate-50 border border-slate-200"
  ><div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6 pb-4 border-b border-slate-200"><div><h4 className="text-base font-bold text-slate-900">Final Candidate Selected: Lucas Silva</h4><p className="text-xs text-slate-600">Staff Cloud Architect • $160K Annualized Package</p></div><span className="px-3 py-1 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold">
                                    Offer Rollout Approved
                                </span></div><div className="grid grid-cols-1 md:grid-cols-3 gap-4"><div className="p-4 rounded-lg bg-white border border-slate-200"><div className="flex items-center gap-2 text-xs font-bold text-slate-800 mb-1"><Icon icon="solar:shield-check-bold" className="text-emerald-600 text-base" /> Identity & Criminal BGV
                                    </div><p className="text-xs text-slate-500">Clean record, Aadhaar & Passport verified</p></div><div className="p-4 rounded-lg bg-white border border-slate-200"><div className="flex items-center gap-2 text-xs font-bold text-slate-800 mb-1"><Icon icon="solar:briefcase-bold" className="text-emerald-600 text-base" /> Past Employment Audit
                                    </div><p className="text-xs text-slate-500">HR reference check verified (Last 2 firms)</p></div><div className="p-4 rounded-lg bg-white border border-slate-200"><div className="flex items-center gap-2 text-xs font-bold text-slate-800 mb-1"><Icon icon="solar:diploma-bold" className="text-emerald-600 text-base" /> Educational Credentials
                                    </div><p className="text-xs text-slate-500">Degree verified via direct university ledger</p></div></div></motion.div>}</AnimatePresence></div></section>;
};
export default CandidatePipelineShowcase;
