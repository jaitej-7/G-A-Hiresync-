import { Icon } from "@iconify/react";
const steps = [
  {
    number: "01",
    phase: "ATTRACT & CALIBRATE",
    title: "AI Sourcing & Dual-Track JDs",
    description: "Auto-synthesize competency frameworks and deploy autonomous Boolean search bots across verified talent vaults and social graphs.",
    icon: "solar:target-bold-duotone",
    accentColor: "from-blue-500 to-indigo-500",
    badgeColor: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    glowColor: "group-hover:border-blue-500/40",
    features: ["Precision Boolean Crawlers", "Calibrated Skill Matrix", "Talent Vault Re-engagement"]
  },
  {
    number: "02",
    phase: "EVALUATE & AUDIT",
    title: "Calibrated Match Scoring & Matrices",
    description: "Benchmark incoming resumes instantaneously with calibrated fitment indexes. Compare top-3 finalists side-by-side with zero panel bias.",
    icon: "solar:chart-square-bold-duotone",
    accentColor: "from-purple-500 to-indigo-500",
    badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/20",
    glowColor: "group-hover:border-purple-500/40",
    features: ["Side-by-Side Candidate Matrix", "Instant Fitment Cutoffs", "Interview Question Synthesizer"]
  },
  {
    number: "03",
    phase: "CONVERT & COMPLY",
    title: "Self-Serve Logistics & BGV Vault",
    description: "Candidate self-selection slots lock panel interviews in real time, followed by tamper-proof background credentials verification before offer rollout.",
    icon: "solar:verified-check-bold-duotone",
    accentColor: "from-emerald-500 to-teal-500",
    badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    glowColor: "group-hover:border-emerald-500/40",
    features: ["Automated Panel Scheduling", "Zero-Leak BGV Vault", "Tenure Invoicing & Guarantee"]
  }
];
const WhyHireSync = () => {
  return <section className="relative w-full py-28 lg:py-36 bg-[#030712] text-white overflow-hidden border-y border-slate-800/80">{
    /* Subtle atmospheric ambient glow */
  }<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-transparent blur-[140px] pointer-events-none" /><div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">{
    /* Header */
  }<div className="text-center max-w-3xl mx-auto mb-20"><div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-semibold uppercase tracking-widest mb-6 backdrop-blur-md"><span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                        End-to-End Operating Architecture
                    </div><h2 className="text-[36px] lg:text-[36px] font-extrabold tracking-tight text-white mb-6 leading-[1.12]">
                        The Engine Behind <br /><span className="text-blue-400 font-['Newsreader',serif] italic font-normal">
                            High-Velocity Enterprise Placements
                        </span></h2><p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                        Replace messy email chains, rogue spreadsheets, and disjointed BGV portals with an automated three-pillar recruitment lifecycle.
                    </p></div>{
    /* 3 Step Cards Grid */
  }<div className="grid grid-cols-1 md:grid-cols-3 gap-8">{steps.map((step, idx) => <div
    key={step.number}
    className={`group relative rounded-3xl bg-slate-900/60 border border-slate-800 p-8 flex flex-col justify-between backdrop-blur-xl transition-all duration-300 hover:shadow-[0_12px_40px_rgba(0,0,0,0.5)] ${step.glowColor}`}
  >{
    /* Accent Line on Top */
  }<div className={`absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r ${step.accentColor} rounded-full opacity-70 group-hover:opacity-100 transition-opacity`} />{
    /* Watermark Number */
  }<span className="absolute top-6 right-8 text-6xl font-extrabold text-white/[0.04] select-none font-mono tracking-tighter group-hover:text-white/[0.08] transition-colors">{step.number}</span><div><div className="flex items-center gap-3.5 mb-6"><div className="w-12 h-12 rounded-2xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-center text-slate-200 group-hover:scale-105 transition-transform duration-300 shadow-inner"><Icon icon={step.icon} className="text-2xl text-slate-100" /></div><span className={`text-[11px] font-bold px-3 py-1 rounded-full border ${step.badgeColor} tracking-wider`}>{step.phase}</span></div><h3 className="text-xl sm:text-2xl font-bold text-white mb-3 tracking-tight group-hover:text-blue-300 transition-colors">{step.title}</h3><p className="text-slate-400 text-sm leading-relaxed mb-8">{step.description}</p></div>{
    /* Key Deliverables */
  }<div className="pt-6 border-t border-slate-800/80 space-y-2.5">{step.features.map((feat, fIdx) => <div key={fIdx} className="flex items-center gap-2.5 text-xs text-slate-300 font-medium"><Icon icon="solar:check-circle-bold" className="text-blue-400 text-sm flex-shrink-0" /><span>{feat}</span></div>)}</div></div>)}</div></div></section>;
};
export default WhyHireSync;
