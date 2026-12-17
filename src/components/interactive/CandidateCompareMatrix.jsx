import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
const DEFAULT_CANDIDATES = [
  {
    id: "c1",
    name: "Devika Nair",
    role: "Lead Frontend Architect",
    avatar: "DN",
    matchScore: 96,
    experience: "8.5 Yrs",
    currentCtc: "\u20B928 LPA",
    expectedCtc: "\u20B934 LPA",
    noticePeriod: "15 Days (Immediate)",
    location: "Bangalore, KA",
    recommendationTag: "Top Semantic Match",
    strengths: ["Next.js 14 App Router", "Design Systems", "Team Leadership"],
    primarySkills: [
      { name: "React 18 & Architecture", score: 9.8 },
      { name: "TypeScript Strict Mode", score: 9.5 },
      { name: "State Management (Zustand)", score: 9.2 },
      { name: "System Design & Web Vitals", score: 9.6 }
    ],
    secondarySkills: [
      { name: "Tailwind CSS", score: 9.4 },
      { name: "GraphQL & REST", score: 8.8 },
      { name: "Jest / RTL Testing", score: 8.5 }
    ]
  },
  {
    id: "c2",
    name: "Rohan Mehta",
    role: "Senior React Developer",
    avatar: "RM",
    matchScore: 89,
    experience: "7.0 Yrs",
    currentCtc: "\u20B924 LPA",
    expectedCtc: "\u20B930 LPA",
    noticePeriod: "30 Days",
    location: "Hyderabad, TS",
    recommendationTag: "Cost-Effective Fit",
    strengths: ["Redux Toolkit", "Micro-frontends", "Agile Delivery"],
    primarySkills: [
      { name: "React 18 & Architecture", score: 8.7 },
      { name: "TypeScript Strict Mode", score: 8.9 },
      { name: "State Management (Zustand)", score: 9 },
      { name: "System Design & Web Vitals", score: 8.4 }
    ],
    secondarySkills: [
      { name: "Tailwind CSS", score: 9 },
      { name: "GraphQL & REST", score: 8.6 },
      { name: "Jest / RTL Testing", score: 8.8 }
    ]
  },
  {
    id: "c3",
    name: "Ananya Sharma",
    role: "Staff UI Engineer",
    avatar: "AS",
    matchScore: 92,
    experience: "9.2 Yrs",
    currentCtc: "\u20B932 LPA",
    expectedCtc: "\u20B938 LPA",
    noticePeriod: "45 Days (Buyout Opt.)",
    location: "Remote / Pune",
    recommendationTag: "Senior Tech Authority",
    strengths: ["Micro-animations", "Performance Profiling", "Accessibility (WCAG)"],
    primarySkills: [
      { name: "React 18 & Architecture", score: 9.4 },
      { name: "TypeScript Strict Mode", score: 9.2 },
      { name: "State Management (Zustand)", score: 8.8 },
      { name: "System Design & Web Vitals", score: 9.5 }
    ],
    secondarySkills: [
      { name: "Tailwind CSS", score: 9.8 },
      { name: "GraphQL & REST", score: 8.4 },
      { name: "Jest / RTL Testing", score: 9 }
    ]
  }
];
export const CandidateCompareMatrix = () => {
  const [candidates, setCandidates] = useState(DEFAULT_CANDIDATES);
  const [selectedCandidateId, setSelectedCandidateId] = useState("c1");
  const [highlightDifference, setHighlightDifference] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [actionNotice, setActionNotice] = useState(null);
  const bestCandidate = candidates.reduce((prev, curr) => curr.matchScore > prev.matchScore ? curr : prev, candidates[0]);
  const handleSelect = (c) => {
    setSelectedCandidateId(c.id);
    setActionNotice(`Candidate ${c.name} shortlisted for Panel Interview`);
    setTimeout(() => setActionNotice(null), 3500);
  };
  return <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl border border-slate-200/90 overflow-hidden text-left flex flex-col font-sans">{
    /* Top Header Bar */
  }<div className="p-5 sm:p-7 border-b border-slate-100 bg-gradient-to-r from-slate-50 via-white to-blue-50/40 flex flex-col md:flex-row md:items-center justify-between gap-4"><div><div className="flex items-center gap-2 mb-1.5"><span className="px-2.5 py-0.5 rounded-md bg-[#0B2559] text-white text-[10px] font-extrabold uppercase tracking-widest flex items-center gap-1"><Icon icon="solar:layers-minimalistic-bold" className="text-xs text-cyan-300" />
              Decision Engine
            </span><span className="text-xs font-semibold text-slate-500">
              Comparing 3 Shortlisted Finalists
            </span></div><h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            3-Candidate Decision & Compare Matrix
          </h3><p className="text-xs text-slate-500 mt-0.5">
            Role: <span className="font-semibold text-slate-700">Lead Frontend Architect</span> • Requisition: <span className="font-mono text-slate-600">REQ-2026-092</span></p></div>{
    /* View / Toggle Controls */
  }<div className="flex items-center flex-wrap gap-2.5"><div className="flex items-center p-1 bg-slate-100 rounded-xl border border-slate-200/80 text-xs font-semibold"><button
    onClick={() => setActiveTab("overview")}
    className={`px-3 py-1.5 rounded-lg transition-all ${activeTab === "overview" ? "bg-white text-slate-900 shadow-2xs font-bold" : "text-slate-600 hover:text-slate-900"}`}
  >
              Overview
            </button><button
    onClick={() => setActiveTab("skills")}
    className={`px-3 py-1.5 rounded-lg transition-all ${activeTab === "skills" ? "bg-white text-slate-900 shadow-2xs font-bold" : "text-slate-600 hover:text-slate-900"}`}
  >
              Skills Breakdown
            </button><button
    onClick={() => setActiveTab("economics")}
    className={`px-3 py-1.5 rounded-lg transition-all ${activeTab === "economics" ? "bg-white text-slate-900 shadow-2xs font-bold" : "text-slate-600 hover:text-slate-900"}`}
  >
              Notice & CTC
            </button></div><button
    onClick={() => setHighlightDifference(!highlightDifference)}
    className={`px-3 py-1.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-all ${highlightDifference ? "bg-blue-50 text-blue-700 border-blue-200 shadow-2xs" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}
    title="Highlight best attributes across rows"
  ><Icon icon="solar:stars-bold" className="text-sm text-blue-600" />
            Highlight Best
          </button></div></div>{
    /* Action Notice Toast */
  }<AnimatePresence>{actionNotice && <motion.div
    initial={{ opacity: 0, height: 0 }}
    animate={{ opacity: 1, height: "auto" }}
    exit={{ opacity: 0, height: 0 }}
    className="px-6 py-2.5 bg-emerald-50 border-b border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center justify-between"
  ><div className="flex items-center gap-2"><Icon icon="solar:check-circle-bold" className="text-emerald-600 text-base flex-shrink-0" /><span>{actionNotice}</span></div><button onClick={() => setActionNotice(null)} className="text-emerald-700 hover:text-emerald-900"><Icon icon="solar:close-circle-bold" /></button></motion.div>}</AnimatePresence>{
    /* Responsive Matrix Container */
  }<div className="overflow-x-auto"><table className="w-full border-collapse text-left min-w-[760px]"><thead><tr className="border-b border-slate-200/80 bg-slate-50/70"><th className="p-4 sm:p-5 text-xs font-bold text-slate-500 uppercase tracking-wider w-[22%]">
                Evaluation Criteria
              </th>{candidates.map((c) => {
    const isSelected = selectedCandidateId === c.id;
    const isTop = c.id === bestCandidate.id;
    return <th
      key={c.id}
      className={`p-4 sm:p-5 w-[26%] transition-colors relative ${isSelected ? "bg-blue-50/50" : ""}`}
    >{isTop && <span className="absolute -top-0 right-4 px-2 py-0.5 rounded-b-md bg-blue-600 text-white text-[9px] font-black uppercase tracking-wider shadow-2xs">
                        Top Fit
                      </span>}<div className="flex items-center gap-3"><div className={`w-10 h-10 rounded-xl font-bold flex items-center justify-center text-sm shadow-xs ${isTop ? "bg-blue-600 text-white" : "bg-[#0B2559] text-white"}`}>{c.avatar}</div><div className="min-w-0"><div className="text-sm font-bold text-slate-900 truncate flex items-center gap-1.5">{c.name}{isTop && <Icon icon="solar:verified-check-bold" className="text-blue-600 text-sm flex-shrink-0" />}</div><div className="text-[11px] text-slate-500 truncate">{c.role}</div></div></div></th>;
  })}</tr></thead><tbody className="divide-y divide-slate-100 text-xs">{
    /* Row 1: AI Match Score */
  }<tr className="hover:bg-slate-50/50 transition-colors"><td className="p-4 sm:p-5 font-bold text-slate-700 bg-slate-50/30"><div className="flex items-center gap-1.5"><Icon icon="solar:cpu-bolt-bold" className="text-blue-600 text-sm" /><span>AI Match Score</span></div></td>{candidates.map((c) => {
    const isTop = highlightDifference && c.matchScore === bestCandidate.matchScore;
    return <td key={c.id} className={`p-4 sm:p-5 ${selectedCandidateId === c.id ? "bg-blue-50/30" : ""}`}><div className="flex items-center gap-2.5"><div className={`text-xl font-black ${isTop ? "text-blue-600" : "text-slate-800"}`}>{c.matchScore}%
                      </div><span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${isTop ? "bg-blue-50 text-blue-700 border-blue-200" : "bg-slate-100 text-slate-600 border-slate-200"}`}>{c.recommendationTag}</span></div>{
      /* Visual Progress Bar */
    }<div className="w-full h-1.5 bg-slate-100 rounded-full mt-2 overflow-hidden"><div
      className={`h-full rounded-full transition-all duration-500 ${isTop ? "bg-blue-600" : "bg-slate-400"}`}
      style={{ width: `${c.matchScore}%` }}
    /></div></td>;
  })}</tr>{
    /* Row 2: Relevant Experience */
  }<tr className="hover:bg-slate-50/50 transition-colors"><td className="p-4 sm:p-5 font-bold text-slate-700 bg-slate-50/30"><div className="flex items-center gap-1.5"><Icon icon="solar:calendar-bold" className="text-slate-500 text-sm" /><span>Total Experience</span></div></td>{candidates.map((c) => <td key={c.id} className={`p-4 sm:p-5 ${selectedCandidateId === c.id ? "bg-blue-50/30" : ""}`}><div className="text-sm font-bold text-slate-800">{c.experience}</div><div className="text-[11px] text-slate-400">{c.location}</div></td>)}</tr>{
    /* Row 3: Notice Period & Availability */
  }<tr className="hover:bg-slate-50/50 transition-colors"><td className="p-4 sm:p-5 font-bold text-slate-700 bg-slate-50/30"><div className="flex items-center gap-1.5"><Icon icon="solar:clock-circle-bold" className="text-slate-500 text-sm" /><span>Notice Period</span></div></td>{candidates.map((c) => {
    const isImmediate = c.noticePeriod.includes("15 Days");
    return <td key={c.id} className={`p-4 sm:p-5 ${selectedCandidateId === c.id ? "bg-blue-50/30" : ""}`}><span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border ${isImmediate && highlightDifference ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-slate-100 text-slate-700 border-slate-200"}`}>{isImmediate && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />}{c.noticePeriod}</span></td>;
  })}</tr>{
    /* Row 4: Current vs Expected CTC */
  }<tr className="hover:bg-slate-50/50 transition-colors"><td className="p-4 sm:p-5 font-bold text-slate-700 bg-slate-50/30"><div className="flex items-center gap-1.5"><Icon icon="solar:wad-of-money-bold" className="text-slate-500 text-sm" /><span>Compensation (CTC)</span></div></td>{candidates.map((c) => <td key={c.id} className={`p-4 sm:p-5 ${selectedCandidateId === c.id ? "bg-blue-50/30" : ""}`}><div className="text-xs"><span className="text-slate-400">Current: </span><span className="font-semibold text-slate-700">{c.currentCtc}</span></div><div className="text-xs mt-1"><span className="text-slate-400">Expected: </span><span className="font-bold text-slate-900">{c.expectedCtc}</span></div></td>)}</tr>{
    /* Row 5: Primary Technical Competencies */
  }<tr className="hover:bg-slate-50/50 transition-colors"><td className="p-4 sm:p-5 font-bold text-slate-700 bg-slate-50/30 align-top"><div className="flex items-center gap-1.5"><Icon icon="solar:star-bold" className="text-amber-500 text-sm" /><span>Core Skills (1–10)</span></div></td>{candidates.map((c) => <td key={c.id} className={`p-4 sm:p-5 align-top ${selectedCandidateId === c.id ? "bg-blue-50/30" : ""}`}><div className="space-y-2">{c.primarySkills.map((sk, sIdx) => <div key={sIdx} className="flex items-center justify-between gap-2"><span className="text-[11px] text-slate-600 truncate">{sk.name}</span><span className={`px-1.5 py-0.5 rounded font-extrabold text-[10px] ${sk.score >= 9.5 ? "bg-blue-100 text-blue-800" : "bg-slate-100 text-slate-700"}`}>{sk.score}</span></div>)}</div></td>)}</tr>{
    /* Row 6: Key Strengths & Behavioral Flags */
  }<tr className="hover:bg-slate-50/50 transition-colors"><td className="p-4 sm:p-5 font-bold text-slate-700 bg-slate-50/30 align-top"><div className="flex items-center gap-1.5"><Icon icon="solar:shield-check-bold" className="text-emerald-600 text-sm" /><span>Differentiators</span></div></td>{candidates.map((c) => <td key={c.id} className={`p-4 sm:p-5 align-top ${selectedCandidateId === c.id ? "bg-blue-50/30" : ""}`}><div className="flex flex-wrap gap-1.5">{c.strengths.map((str, stIdx) => <span key={stIdx} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-semibold border border-slate-200">{str}</span>)}</div></td>)}</tr>{
    /* Row 7: Action Controls */
  }<tr className="bg-slate-50/70 border-t border-slate-200"><td className="p-4 sm:p-5 font-bold text-slate-500 uppercase tracking-wider text-[11px]">
                Panel Decision
              </td>{candidates.map((c) => {
    const isSelected = selectedCandidateId === c.id;
    return <td key={c.id} className={`p-4 sm:p-5 ${isSelected ? "bg-blue-50/40" : ""}`}><div className="flex flex-col gap-2"><button
      onClick={() => handleSelect(c)}
      className={`w-full py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-2xs ${isSelected ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-white text-slate-800 border border-slate-300 hover:bg-slate-100"}`}
    ><Icon icon={isSelected ? "solar:check-circle-bold" : "solar:user-plus-bold"} className="text-sm" />{isSelected ? "Shortlisted for Round 2" : "Select Candidate"}</button></div></td>;
  })}</tr></tbody></table></div>{
    /* Footer Info Bar */
  }<div className="p-4 sm:p-5 bg-white border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-500 gap-2"><div className="flex items-center gap-2"><Icon icon="solar:info-circle-bold" className="text-blue-600 text-sm flex-shrink-0" /><span>Interactive Decision Matrix auto-syncs with panel scheduling slots and candidate offers.</span></div><div className="flex items-center gap-3 font-semibold text-slate-700"><span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-600" /> 96% Semantic Match
          </span><span>•</span><span className="text-emerald-700 flex items-center gap-1"><Icon icon="solar:shield-check-bold" className="text-emerald-600" /> BGV Pre-Cleared
          </span></div></div></div>;
};
export default CandidateCompareMatrix;
