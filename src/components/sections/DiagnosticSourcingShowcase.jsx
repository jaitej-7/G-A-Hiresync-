import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
export const DiagnosticSourcingShowcase = () => {
  const [activeTab, setActiveTab] = useState("prescreening");
  const [fitmentScore, setFitmentScore] = useState(88);
  const [skills, setSkills] = useState(["React.js", "System Design", "TypeScript"]);
  const needleRotation = -90 + (fitmentScore - 50) / 50 * 180;
  const removeSkill = (skillToRemove) => {
    setSkills(skills.filter((s) => s !== skillToRemove));
  };
  const addSkill = () => {
    const available = ["Node.js", "GraphQL", "AWS Cloud", "PostgreSQL"];
    const next = available.find((s) => !skills.includes(s));
    if (next) setSkills([...skills, next]);
  };
  return <section className="relative w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden text-slate-900">{
    /* Header with High-Contrast Human Typography */
  }<div className="text-center max-w-3xl mx-auto mb-14"><div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-5"><span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                    sourcing & diagnostic screening
                </div><h2 className="text-[36px] sm:text-[36px] font-extrabold tracking-tight text-slate-900 mb-4">
                    Dual-Channel Sourcing & <span className="text-blue-600">Autonomous Screening</span></h2><p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto font-normal leading-relaxed">
                    Adapted directly from the G A Hiresync platform: discover candidates via LinkedIn X-Ray, tune suitability cutoffs, and audit match calibration on live scorecards.
                </p>{
    /* 3-Tab Segmented Control (Clean Slate Pill System) */
  }<div className="flex justify-center mt-8"><div className="p-1 rounded-xl bg-slate-100 border border-slate-200 flex flex-wrap justify-center gap-1 shadow-xs max-w-full">{[
    { id: "sourcing", label: "Sourcing Channels" },
    { id: "prescreening", label: "Live Fitment Filter" },
    { id: "screening", label: "Diagnostic Scorecard" }
  ].map((tab) => <button
    key={tab.id}
    onClick={() => setActiveTab(tab.id)}
    className={`px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all relative cursor-pointer ${activeTab === tab.id ? "bg-white text-slate-900 shadow-xs border border-slate-200/80" : "text-slate-600 hover:text-slate-900"}`}
  ><span className="relative z-10">{tab.label}</span></button>)}</div></div></div>{
    /* Interactive Showcase Canvas (Clean White Elevation) */
  }<div className="relative max-w-5xl mx-auto rounded-2xl bg-white border border-slate-200 p-6 sm:p-10 shadow-[0_10px_30px_rgba(15,23,42,0.06)] min-h-[460px] flex items-center justify-center"><AnimatePresence mode="wait">{
    /* TAB 1: SOURCING CHANNELS */
  }{activeTab === "sourcing" && <motion.div
    key="sourcing"
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -14 }}
    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full"
  >{
    /* Channel 1: LinkedIn X-Ray */
  }<div className="p-7 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between"><div><div className="w-11 h-11 rounded-lg bg-blue-100/70 border border-blue-200 flex items-center justify-center text-blue-600 text-2xl mb-5"><Icon icon="logos:linkedin-icon" /></div><h3 className="text-xl font-bold text-slate-900 mb-2">LinkedIn X-Ray Engine</h3><p className="text-slate-600 text-sm leading-relaxed mb-6">
                                        Autonomous agent executing Boolean queries across active and passive engineering networks.
                                    </p></div><div className="space-y-2.5 text-xs text-slate-700 bg-white p-4 rounded-lg border border-slate-200 font-medium"><div className="flex items-center gap-2 text-slate-800"><Icon icon="solar:check-circle-bold" className="text-emerald-600 text-base" /> Boolean Query Synthesizer
                                    </div><div className="flex items-center gap-2 text-slate-800"><Icon icon="solar:check-circle-bold" className="text-emerald-600 text-base" /> Passive Talent Outreach Sync
                                    </div><div className="flex items-center gap-2 text-slate-800"><Icon icon="solar:check-circle-bold" className="text-emerald-600 text-base" /> Automated Contact Discovery
                                    </div></div></div>{
    /* Channel 2: G A Hiresync Central Resume Bank */
  }<div className="p-7 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between"><div><div className="w-11 h-11 rounded-lg bg-emerald-100/70 border border-emerald-200 flex items-center justify-center text-emerald-700 text-2xl mb-5"><Icon icon="solar:database-bold-duotone" /></div><h3 className="text-xl font-bold text-slate-900 mb-2">G A Hiresync Resume Bank (F-55)</h3><p className="text-slate-600 text-sm leading-relaxed mb-6">
                                        Deduplicated cloud talent vault indexing every candidate profile ever submitted across enterprise requisitions.
                                    </p></div><div className="space-y-2.5 text-xs text-slate-700 bg-white p-4 rounded-lg border border-slate-200 font-medium"><div className="flex items-center gap-2 text-slate-800"><Icon icon="solar:check-circle-bold" className="text-emerald-600 text-base" /> 100% Internal Profile Scanning
                                    </div><div className="flex items-center gap-2 text-slate-800"><Icon icon="solar:check-circle-bold" className="text-emerald-600 text-base" /> Zero Board-Credit Waste
                                    </div><div className="flex items-center gap-2 text-slate-800"><Icon icon="solar:check-circle-bold" className="text-emerald-600 text-base" /> Universal Cross-Vendor Sync (F-54)
                                    </div></div></div></motion.div>}{
    /* TAB 2: LIVE FITMENT FILTER (Slide 10 Interactive Slider) */
  }{activeTab === "prescreening" && <motion.div
    key="prescreening"
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -14 }}
    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
  ><div className="lg:col-span-6 flex flex-col"><div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-3 w-max"><Icon icon="solar:bolt-bold" />
                                    Suitability Engine
                                </div><h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3 tracking-tight">
                                    Tune Candidate Match Threshold
                                </h3><p className="text-slate-600 text-sm leading-relaxed mb-6">
                                    Adjust the threshold slider to see how G A Hiresync filters inbound candidates and predicts interview readiness in real time.
                                </p><div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-2"><div className="flex justify-between"><span className="text-slate-500">Estimated Pipeline Pass Rate:</span><span className="text-blue-700 font-bold">{Math.round((100 - fitmentScore) * 1.4)}% of applicants</span></div><div className="flex justify-between"><span className="text-slate-500">Interview Readiness Confidence:</span><span className="text-emerald-700 font-bold">{fitmentScore > 85 ? "High (Executive)" : "Standard"}</span></div></div></div><div className="lg:col-span-6 bg-slate-50 rounded-xl border border-slate-200 p-6 sm:p-7"><div className="flex justify-between items-center mb-5"><span className="text-sm font-semibold text-slate-800">Minimum Fitment Cutoff</span><span className="px-3 py-1 rounded-md bg-blue-600 text-white text-sm font-bold">
                                        ≥ {fitmentScore}%
                                    </span></div>{
    /* Clean Accessible Slider */
  }<div className="relative mb-8"><div className="h-3 w-full bg-slate-200 rounded-full overflow-hidden relative"><div
    className="h-full bg-blue-600 rounded-full transition-all duration-75"
    style={{ width: `${(fitmentScore - 50) / 50 * 100}%` }}
  /></div><input
    type="range"
    min={50}
    max={100}
    value={fitmentScore}
    onChange={(e) => setFitmentScore(Number(e.target.value))}
    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
    aria-label="Fitment threshold slider"
  /></div>{
    /* Required Skills */
  }<div><div className="flex justify-between items-center mb-3"><span className="text-xs text-slate-500 font-bold">Calibrated Core Skills</span><button
    onClick={addSkill}
    className="text-xs text-blue-600 hover:text-blue-700 font-semibold cursor-pointer"
  >
                                            + Add Competency
                                        </button></div><div className="flex flex-wrap gap-2">{skills.map((skill) => <span
    key={skill}
    onClick={() => removeSkill(skill)}
    className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-800 text-xs font-medium flex items-center gap-1.5 cursor-pointer hover:border-red-300 hover:text-red-700 shadow-2xs group"
  >{skill}<span className="text-slate-400 group-hover:text-red-700 font-bold">×</span></span>)}</div></div></div></motion.div>}{
    /* TAB 3: DIAGNOSTIC SCORECARD */
  }{activeTab === "screening" && <motion.div
    key="screening"
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -14 }}
    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
  >{
    /* Diagnostic Arc Gauge */
  }<div className="p-7 rounded-xl bg-slate-50 border border-slate-200 flex flex-col items-center text-center"><div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700 mb-6 shadow-2xs"><Icon icon="solar:magic-stick-3-bold" className="text-blue-600" />
                                    DIAGNOSTIC SCORE: {fitmentScore}%
                                </div><div className="relative w-60 h-30 mb-6"><svg viewBox="0 0 100 50" className="w-full h-full overflow-visible"><path
    d="M 10 45 A 40 40 0 0 1 90 45"
    fill="none"
    stroke="#E2E8F0"
    strokeWidth="8"
    strokeLinecap="round"
  /><path
    d="M 10 45 A 40 40 0 0 1 90 45"
    fill="none"
    stroke="#2563EB"
    strokeWidth="8"
    strokeDasharray="125.6"
    strokeDashoffset={125.6 - (fitmentScore - 50) / 50 * 125.6}
    strokeLinecap="round"
    className="transition-all duration-300"
  /><circle cx="50" cy="45" r="4" fill="#0F172A" /><g transform={`rotate(${needleRotation} 50 45)`} className="transition-transform duration-300"><line x1="50" y1="45" x2="50" y2="12" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" /></g></svg></div><div className="flex gap-6 text-xs text-slate-600"><span>50% Minimum</span><span className="font-bold text-blue-600">{fitmentScore}% Current</span><span>100% Ideal</span></div></div>{
    /* Human Scorecard Breakdown */
  }<div className="space-y-3.5"><h4 className="text-lg font-bold text-slate-900 mb-2">Automated Calibration Breakdown</h4>{[
    { label: "Technical Architecture & Stack", score: "94%", note: "Matched React, TypeScript, GraphQL" },
    { label: "Relevant Domain Experience", score: "89%", note: "4+ yrs in B2B SaaS organizations" },
    { label: "Compensation & Notice Calibration", score: "96%", note: "15-Day notice period within budget" }
  ].map((item, i) => <div key={i} className="p-3.5 rounded-lg bg-slate-50 border border-slate-200"><div className="flex justify-between items-center mb-1"><span className="text-sm font-semibold text-slate-900">{item.label}</span><span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">{item.score}</span></div><p className="text-xs text-slate-500">{item.note}</p></div>)}</div></motion.div>}</AnimatePresence></div></section>;
};
export default DiagnosticSourcingShowcase;
