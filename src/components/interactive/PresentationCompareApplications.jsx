import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
const COMPARISON_CANDIDATES = [
  {
    id: "cand-1",
    name: "Elena Rostova",
    sender: "Freja Lind",
    jobStatus: "Available immediately",
    statusBadgeColor: "text-emerald-600",
    currentOrg: "Swisscom Cloud Labs",
    location: "Zurich, Switzerland",
    jobType: "Remote",
    dob: "\u2014",
    experienceYrs: "7.5",
    currentCtcLpa: "26",
    expectedCtcLpa: "32",
    noticePeriodDays: "0",
    matchScore: 96,
    primarySkills: [
      "Next.js 14 App Router (10 rating)",
      "TypeScript Architecture (10 rating)",
      "GraphQL & Apollo (9 rating)",
      "Web Vitals & Performance (10 rating)"
    ],
    secondarySkills: [
      "Tailwind CSS (10 rating)",
      "Jest & RTL (9 rating)"
    ]
  },
  {
    id: "cand-2",
    name: "Liam Henderson",
    sender: "Freja Lind",
    jobStatus: "Serving Notice (15d)",
    statusBadgeColor: "text-amber-600",
    currentOrg: "DeepMind UK",
    location: "London, UK",
    jobType: "Hybrid",
    dob: "\u2014",
    experienceYrs: "8.0",
    currentCtcLpa: "28",
    expectedCtcLpa: "35",
    noticePeriodDays: "15",
    matchScore: 92,
    primarySkills: [
      "React 18 Concurrent (9 rating)",
      "Distributed Systems (9 rating)",
      "Micro-Frontends (9 rating)",
      "Zustand State Engine (10 rating)"
    ],
    secondarySkills: [
      "Cypress E2E (9 rating)",
      "Docker & CI/CD (8 rating)"
    ]
  },
  {
    id: "cand-3",
    name: "Alexander Vance",
    sender: "Freja Lind",
    jobStatus: "Passively Looking",
    statusBadgeColor: "text-blue-600",
    currentOrg: "Oracle Cloud Infra",
    location: "Austin, TX (USA)",
    jobType: "Onsite",
    dob: "\u2014",
    experienceYrs: "6.5",
    currentCtcLpa: "24",
    expectedCtcLpa: "30",
    noticePeriodDays: "30",
    matchScore: 88,
    primarySkills: [
      "Cloud Architecture (9 rating)",
      "Kubernetes Deployment (8 rating)",
      "REST & gRPC APIs (9 rating)",
      "React Design Systems (9 rating)"
    ],
    secondarySkills: [
      "Storybook (10 rating)",
      "Webpack Profiling (8 rating)"
    ]
  }
];
export const PresentationCompareApplications = () => {
  const [candidates] = useState(COMPARISON_CANDIDATES);
  const [showAiModal, setShowAiModal] = useState(false);
  const [selectedBestFitId, setSelectedBestFitId] = useState("cand-1");
  const [actionMessage, setActionMessage] = useState(null);
  const bestFitCandidate = candidates.find((c) => c.id === selectedBestFitId) || candidates[0];
  const handleSuggestBestFit = () => {
    setShowAiModal(true);
  };
  const handleSelectCandidate = (candidate) => {
    setActionMessage(`${candidate.name} shortlisted for Panel Interview`);
    setTimeout(() => setActionMessage(null), 3500);
  };
  return <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl border border-slate-200/90 overflow-hidden text-left font-sans flex flex-col">{
    /* Top Bar matching presentation screenshot */
  }<div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-white"><div><h2 className="text-xl text-[36px] font-bold text-[#0B1440] tracking-tight">
            Compare Applications
          </h2><p className="text-xs text-slate-400 mt-0.5">
            Role Requisition: <span className="font-semibold text-slate-700">Principal Cloud Architect</span> • 3 Finalists
          </p></div>{
    /* AI Assistance Button matching screenshot */
  }<button
    onClick={handleSuggestBestFit}
    className="px-5 py-2.5 rounded-xl bg-[#0B1440] hover:bg-[#152366] text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
  ><Icon icon="solar:bolt-bold" className="text-sm text-cyan-300" /><span>Suggest Best Fit</span></button></div>{
    /* AI Assistance Banner / Modal */
  }<AnimatePresence>{showAiModal && <motion.div
    initial={{ opacity: 0, height: 0 }}
    animate={{ opacity: 1, height: "auto" }}
    exit={{ opacity: 0, height: 0 }}
    className="p-5 sm:p-6 bg-gradient-to-r from-blue-50/90 via-indigo-50/70 to-slate-50 border-b border-blue-200/80 text-left"
  ><div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"><div className="flex items-start gap-3.5"><div className="w-10 h-10 rounded-2xl bg-[#0B1440] text-cyan-300 flex items-center justify-center flex-shrink-0 shadow-md"><Icon icon="solar:stars-minimalistic-bold" className="text-xl" /></div><div><div className="flex items-center gap-2"><span className="text-xs font-extrabold uppercase tracking-widest text-blue-700">
                      HireSync AI Copilot Recommendation
                    </span><span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black">
                      96% Match
                    </span></div><h4 className="text-base font-bold text-slate-900 mt-0.5">
                    Recommended Candidate: {bestFitCandidate.name}</h4><p className="text-xs text-slate-600 mt-1 max-w-2xl leading-relaxed">
                    Based on semantic requisition calibration, <strong>{bestFitCandidate.name}</strong> has immediate availability (0 notice period), verified Swisscom Cloud Labs engineering pedigree, and highest ratings in Next.js 14 and TypeScript strict architecture.
                  </p></div></div><div className="flex items-center gap-2 self-end sm:self-center flex-shrink-0"><button
    onClick={() => {
      handleSelectCandidate(bestFitCandidate);
      setShowAiModal(false);
    }}
    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors"
  >
                  Confirm AI Selection
                </button><button
    onClick={() => setShowAiModal(false)}
    className="p-2 rounded-xl hover:bg-slate-200/60 text-slate-400 hover:text-slate-600 transition-colors"
  ><Icon icon="solar:close-circle-bold" className="text-lg" /></button></div></div></motion.div>}</AnimatePresence>{
    /* Action Toast Notice */
  }<AnimatePresence>{actionMessage && <motion.div
    initial={{ opacity: 0, height: 0 }}
    animate={{ opacity: 1, height: "auto" }}
    exit={{ opacity: 0, height: 0 }}
    className="px-6 py-2.5 bg-emerald-50 border-b border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center justify-between"
  ><div className="flex items-center gap-2"><Icon icon="solar:check-circle-bold" className="text-emerald-600 text-base" /><span>{actionMessage}</span></div><button onClick={() => setActionMessage(null)} className="text-emerald-700 hover:text-emerald-900"><Icon icon="solar:close-circle-bold" /></button></motion.div>}</AnimatePresence>{
    /* Comparison Table Container with vertical scrollbar matching screenshot */
  }<div className="overflow-x-auto max-h-[520px] overflow-y-auto"><table className="w-full border-collapse text-xs text-left min-w-[820px]">{
    /* Header Row */
  }<thead><tr className="border-b border-slate-100 bg-white sticky top-0 z-20"><th className="p-4 sm:p-5 w-[20%] font-bold text-slate-400 bg-white" />{candidates.map((c) => {
    const isSelected = selectedBestFitId === c.id;
    return <th key={c.id} className="p-4 sm:p-5 w-[26.6%] text-center font-bold text-sm bg-white border-l border-slate-100"><span className={isSelected ? "text-blue-600 font-extrabold text-base" : "text-slate-700 text-base"}>{c.name}</span>{isSelected && <span className="block text-[10px] font-bold text-blue-500 uppercase tracking-widest mt-0.5">
                        Suggested Best Fit
                      </span>}</th>;
  })}</tr></thead><tbody className="divide-y divide-slate-100 text-slate-700">{
    /* Sender */
  }<tr className="hover:bg-slate-50/50 transition-colors"><td className="p-4 sm:p-5 font-bold text-slate-900 bg-white">Sender</td>{candidates.map((c) => <td key={c.id} className="p-4 sm:p-5 text-center text-blue-500 font-medium border-l border-slate-100">{c.sender}</td>)}</tr>{
    /* Job Status */
  }<tr className="hover:bg-slate-50/50 transition-colors"><td className="p-4 sm:p-5 font-bold text-slate-900 bg-white">Job Status</td>{candidates.map((c) => <td key={c.id} className={`p-4 sm:p-5 text-center font-bold border-l border-slate-100 ${c.statusBadgeColor}`}>{c.jobStatus}</td>)}</tr>{
    /* Current Organization */
  }<tr className="hover:bg-slate-50/50 transition-colors"><td className="p-4 sm:p-5 font-bold text-slate-900 bg-white">Current Organization</td>{candidates.map((c) => <td key={c.id} className="p-4 sm:p-5 text-center text-slate-800 font-medium border-l border-slate-100">{c.currentOrg}</td>)}</tr>{
    /* Current Job Location */
  }<tr className="hover:bg-slate-50/50 transition-colors"><td className="p-4 sm:p-5 font-bold text-slate-900 bg-white">Current Job Location</td>{candidates.map((c) => <td key={c.id} className="p-4 sm:p-5 text-center text-slate-600 border-l border-slate-100">{c.location}</td>)}</tr>{
    /* Current Job Type */
  }<tr className="hover:bg-slate-50/50 transition-colors"><td className="p-4 sm:p-5 font-bold text-slate-900 bg-white">Current Job Type</td>{candidates.map((c) => <td key={c.id} className="p-4 sm:p-5 text-center text-slate-600 border-l border-slate-100">{c.jobType}</td>)}</tr>{
    /* Date of Birth */
  }<tr className="hover:bg-slate-50/50 transition-colors"><td className="p-4 sm:p-5 font-bold text-slate-900 bg-white">Date of Birth</td>{candidates.map((c) => <td key={c.id} className="p-4 sm:p-5 text-center text-slate-400 border-l border-slate-100">{c.dob}</td>)}</tr>{
    /* Experience (yrs) */
  }<tr className="hover:bg-slate-50/50 transition-colors"><td className="p-4 sm:p-5 font-bold text-slate-900 bg-white">Experience (yrs)</td>{candidates.map((c) => <td key={c.id} className="p-4 sm:p-5 text-center font-bold text-slate-800 border-l border-slate-100">{c.experienceYrs}</td>)}</tr>{
    /* Current CTC (LPA) */
  }<tr className="hover:bg-slate-50/50 transition-colors"><td className="p-4 sm:p-5 font-bold text-slate-900 bg-white">Current CTC (LPA)</td>{candidates.map((c) => <td key={c.id} className="p-4 sm:p-5 text-center font-semibold text-slate-700 border-l border-slate-100">
                  ₹{c.currentCtcLpa} LPA
                </td>)}</tr>{
    /* Expected CTC (LPA) */
  }<tr className="hover:bg-slate-50/50 transition-colors"><td className="p-4 sm:p-5 font-bold text-slate-900 bg-white">Expected CTC (LPA)</td>{candidates.map((c) => <td key={c.id} className="p-4 sm:p-5 text-center font-bold text-slate-900 border-l border-slate-100">
                  ₹{c.expectedCtcLpa} LPA
                </td>)}</tr>{
    /* Notice Period (days) */
  }<tr className="hover:bg-slate-50/50 transition-colors"><td className="p-4 sm:p-5 font-bold text-slate-900 bg-white">Notice Period (days)</td>{candidates.map((c) => <td key={c.id} className="p-4 sm:p-5 text-center font-bold border-l border-slate-100"><span className={`px-2.5 py-0.5 rounded-full text-xs ${c.noticePeriodDays === "0" ? "bg-emerald-50 text-emerald-700 font-extrabold border border-emerald-200" : "bg-slate-100 text-slate-700"}`}>{c.noticePeriodDays === "0" ? "Immediate" : `${c.noticePeriodDays} Days`}</span></td>)}</tr>{
    /* Primary Skills */
  }<tr className="hover:bg-slate-50/50 transition-colors"><td className="p-4 sm:p-5 font-bold text-slate-900 bg-white align-top">Primary Skills</td>{candidates.map((c) => <td key={c.id} className="p-4 sm:p-5 border-l border-slate-100 align-top"><div className="flex flex-wrap gap-1.5 justify-center">{c.primarySkills.map((sk, sIdx) => <span key={sIdx} className="px-2 py-1 rounded-md bg-slate-100 text-slate-700 text-[11px] font-medium border border-slate-200/80">{sk}</span>)}</div></td>)}</tr>{
    /* Actions */
  }<tr className="border-t border-slate-200 bg-slate-50/60 sticky bottom-0 z-10"><td className="p-4 sm:p-5 font-bold text-slate-500 uppercase tracking-wider text-[11px] bg-slate-50/90 whitespace-nowrap">
                Action Decision
              </td>{candidates.map((c) => <td key={c.id} className="p-4 sm:p-5 border-l border-slate-100 text-center bg-slate-50/90"><div className="flex items-center justify-center gap-2 flex-nowrap"><button
    onClick={() => handleSelectCandidate(c)}
    className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-colors shadow-2xs whitespace-nowrap shrink-0"
  >
                      Shortlist
                    </button><button
    onClick={() => {
      setSelectedBestFitId(c.id);
      setShowAiModal(true);
    }}
    className="px-3.5 py-1.5 rounded-lg border border-slate-300 hover:bg-white text-slate-700 font-semibold text-xs transition-colors whitespace-nowrap shrink-0"
  >
                      AI Fit Analysis
                    </button></div></td>)}</tr></tbody></table></div>{
    /* Footer Info */
  }<div className="p-4 sm:p-5 bg-white border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-500 gap-2"><div className="flex items-center gap-2"><Icon icon="solar:shield-check-bold" className="text-blue-600 text-base flex-shrink-0" /><span>Real-time Candidate Compare Matrix • Calibrated by AI semantic engine against Requisition parameters.</span></div><div className="flex items-center gap-2 font-semibold text-slate-700"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /><span>Dual-sided Vendor & Client Sync</span></div></div></div>;
};
export default PresentationCompareApplications;
