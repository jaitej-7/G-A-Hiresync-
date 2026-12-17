import { useState } from "react";
import { Icon } from "@iconify/react";
const DEFAULT_SKILLS = [
  { id: "sk-1", name: "Network Design", rating: "9", category: "primary", required: true },
  { id: "sk-2", name: "Cisco Routers & Switches", rating: "8", category: "primary", required: true },
  { id: "sk-3", name: "Firewalls (Palo Alto, Fortinet)", rating: "9", category: "primary", required: true },
  { id: "sk-4", name: "TCP/IP", rating: "9", category: "primary", required: true },
  { id: "sk-5", name: "BGP / OSPF Dynamic Routing", rating: "8", category: "secondary", required: false },
  { id: "sk-6", name: "SD-WAN Architecture", rating: "8", category: "secondary", required: false }
];
export const HumanSkillsEvaluationScorecard = () => {
  const [skills, setSkills] = useState(DEFAULT_SKILLS);
  const [candidateName] = useState("Rahul Verma");
  const [roleTitle] = useState("Senior Network & Security Architect");
  const [isSaved, setIsSaved] = useState(false);
  const handleRatingChange = (id, value) => {
    if (value === "" || /^\d+$/.test(value) && Number(value) >= 0 && Number(value) <= 10) {
      setSkills((prev) => prev.map((s) => s.id === id ? { ...s, rating: value } : s));
      setIsSaved(false);
    }
  };
  const calculateAggregate = () => {
    const rated = skills.filter((s) => s.rating && Number(s.rating) > 0);
    if (rated.length === 0) return "0.0";
    const sum = rated.reduce((acc, curr) => acc + Number(curr.rating), 0);
    return (sum / rated.length).toFixed(1);
  };
  const primarySkills = skills.filter((s) => s.category === "primary");
  const secondarySkills = skills.filter((s) => s.category === "secondary");
  return <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200/90 overflow-hidden text-left font-sans flex flex-col">{
    /* Header Bar - Exactly aligned as in presentation screenshot */
  }<div className="p-6 sm:p-7 border-b border-slate-100 bg-white flex flex-col gap-3"><div className="flex items-center justify-between"><div className="flex items-center gap-2"><span className="text-blue-600 text-lg"><Icon icon="solar:star-bold" /></span><h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Skills Assessment
            </h3></div><span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-200 flex items-center gap-1.5 shadow-2xs"><span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
            Avg Score: {calculateAggregate()} / 10
          </span></div><p className="text-xs text-slate-500 text-left">
          Candidate: <span className="font-semibold text-slate-700">{candidateName}</span> • {roleTitle}</p></div>{
    /* Form Body */
  }<div className="p-6 sm:p-7 space-y-7 max-h-[580px] overflow-y-auto">{
    /* PRIMARY SKILLS SECTION */
  }<div><div className="text-xs font-extrabold text-blue-600 uppercase tracking-widest mb-4 flex items-center gap-2"><span>PRIMARY SKILLS</span><span className="text-[10px] text-slate-400 font-semibold lowercase tracking-normal">(mandatory evaluations)</span></div><div className="space-y-4">{primarySkills.map((skill) => <div
    key={skill.id}
    className="p-4 sm:p-5 rounded-2xl bg-slate-50/70 border border-slate-200/90 hover:border-blue-300 transition-all shadow-2xs focus-within:border-blue-500 focus-within:bg-white"
  ><div className="flex items-baseline gap-1.5 mb-2"><span className="text-sm font-bold text-slate-900 tracking-tight">{skill.name}</span><span className="text-xs text-slate-400 font-normal">(rating)</span></div><label className="block text-xs font-semibold text-slate-500 mb-2">
                  Rating (1-10) <span className="text-rose-500">*</span></label><div className="flex items-center gap-3"><input
    type="text"
    value={skill.rating}
    onChange={(e) => handleRatingChange(skill.id, e.target.value)}
    placeholder="Enter rating (1-10)"
    className="w-full sm:w-48 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
  />{
    /* 10-step visual indicator dots */
  }<div className="hidden sm:flex items-center gap-1 flex-1">{[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((step) => {
    const isActive = Number(skill.rating) >= step;
    return <div
      key={step}
      onClick={() => handleRatingChange(skill.id, String(step))}
      title={`Score ${step}/10`}
      className={`h-2 flex-1 rounded-full cursor-pointer transition-all ${isActive ? "bg-blue-600" : "bg-slate-200 hover:bg-slate-300"}`}
    />;
  })}</div></div></div>)}</div></div>{
    /* SECONDARY SKILLS SECTION */
  }<div><div className="text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2"><span>SECONDARY SKILLS</span><span className="text-[10px] text-slate-400 font-semibold lowercase tracking-normal">(good to have)</span></div><div className="space-y-4">{secondarySkills.map((skill) => <div
    key={skill.id}
    className="p-4 sm:p-5 rounded-2xl bg-slate-50/70 border border-slate-200/90 hover:border-slate-300 transition-all shadow-2xs focus-within:border-blue-500 focus-within:bg-white"
  ><div className="flex items-baseline gap-1.5 mb-2"><span className="text-sm font-bold text-slate-900 tracking-tight">{skill.name}</span><span className="text-xs text-slate-400 font-normal">(rating)</span></div><label className="block text-xs font-semibold text-slate-500 mb-2">
                  Rating (1-10)
                </label><div className="flex items-center gap-3"><input
    type="text"
    value={skill.rating}
    onChange={(e) => handleRatingChange(skill.id, e.target.value)}
    placeholder="Enter rating (1-10)"
    className="w-full sm:w-48 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
  />{
    /* 10-step visual indicator dots */
  }<div className="hidden sm:flex items-center gap-1 flex-1">{[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((step) => {
    const isActive = Number(skill.rating) >= step;
    return <div
      key={step}
      onClick={() => handleRatingChange(skill.id, String(step))}
      title={`Score ${step}/10`}
      className={`h-2 flex-1 rounded-full cursor-pointer transition-all ${isActive ? "bg-indigo-600" : "bg-slate-200 hover:bg-slate-300"}`}
    />;
  })}</div></div></div>)}</div></div></div>{
    /* Action Footer Bar */
  }<div className="p-4 sm:p-5 border-t border-slate-100 bg-white flex flex-col sm:flex-row items-center justify-between gap-3"><div className="text-xs text-slate-400 flex items-center gap-1.5"><Icon icon="solar:shield-check-bold" className="text-emerald-500 text-sm" /><span>Interviewer calibrated • Instant aggregate calculation</span></div><div className="flex items-center gap-2.5 w-full sm:w-auto"><button
    onClick={() => setIsSaved(true)}
    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-xs transition-colors flex items-center justify-center gap-1.5"
  ><Icon icon={isSaved ? "solar:check-circle-bold" : "solar:disk-bold"} className="text-sm text-cyan-300" /><span>{isSaved ? "Scorecard Saved" : "Save Scorecard"}</span></button></div></div></div>;
};
export default HumanSkillsEvaluationScorecard;
