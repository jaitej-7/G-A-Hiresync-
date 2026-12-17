import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
export const AnimatedAppManagementSVG = () => {
  return <div className="w-full max-w-4xl mx-auto rounded-xl overflow-hidden bg-[#0a1536] border border-white/10 shadow-2xl flex flex-col">{
    /* Dashboard Header */
  }<div className="h-12 border-b border-white/10 flex items-center px-4 justify-between bg-white/5"><div className="flex gap-2"><div className="w-3 h-3 rounded-full bg-red-500/80" /><div className="w-3 h-3 rounded-full bg-yellow-500/80" /><div className="w-3 h-3 rounded-full bg-green-500/80" /></div><div className="flex items-center gap-4 text-xs font-medium text-neutral-400"><div className="flex items-center gap-1 text-white"><Icon icon="solar:users-group-rounded-bold" /> Candidates</div><div className="flex items-center gap-1"><Icon icon="solar:chart-square-bold" /> Pipeline</div><div className="flex items-center gap-1"><Icon icon="solar:settings-bold" /> Settings</div></div></div>{
    /* Dashboard Body */
  }<div className="flex-1 p-6 flex gap-6 h-[400px]">{
    /* Left Column: AI Processing Queue */
  }<div className="w-1/3 flex flex-col gap-4"><h3 className="text-xs uppercase tracking-widest text-neutral-500 font-bold mb-2">AI Processing Queue</h3>{[1, 2, 3].map((item, i) => <motion.div
    key={i}
    initial={{ x: -20, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    transition={{ delay: i * 0.4 + 0.5, duration: 0.5 }}
    className="bg-white/5 rounded-lg p-3 border border-white/10 relative overflow-hidden group"
  ><motion.div
    className="absolute inset-0 w-[2px] bg-blue-500"
    initial={{ top: -100 }}
    animate={{ top: 200 }}
    transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
  /><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400"><Icon icon="solar:file-text-bold" /></div><div><div className="w-24 h-2 bg-white/20 rounded-full mb-1" /><div className="w-16 h-2 bg-white/10 rounded-full" /></div></div></motion.div>)}</div>{
    /* Main Column: Match Analysis */
  }<div className="flex-1 bg-white/5 rounded-xl border border-white/10 p-6 flex flex-col items-center justify-center relative overflow-hidden"><div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-[#0a1536]/0 to-[#0a1536]/0" /><motion.div
    initial={{ scale: 0.8, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ delay: 1.5, type: "spring" }}
    className="relative z-10 w-48 h-48 rounded-full border-[8px] border-white/5 flex items-center justify-center mb-6"
  ><motion.svg className="absolute inset-0 w-full h-full -rotate-90"><motion.circle
    cx="88"
    cy="88"
    r="84"
    stroke="url(#gradient)"
    strokeWidth="8"
    fill="transparent"
    strokeDasharray="528"
    initial={{ strokeDashoffset: 528 }}
    animate={{ strokeDashoffset: 42 }}
    transition={{ delay: 2, duration: 2, ease: "easeOut" }}
  /><defs><linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#3b82f6" /><stop offset="100%" stopColor="#10b981" /></linearGradient></defs></motion.svg><div className="text-center"><motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 2.5 }}
    className="text-5xl font-bold text-white tracking-tighter"
  >
                                92<span className="text-2xl text-neutral-400">%</span></motion.div><div className="text-xs text-blue-400 font-medium uppercase tracking-widest mt-1">Match Score</div></div></motion.div><motion.div
    initial={{ y: 20, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ delay: 2.8 }}
    className="w-full flex justify-between px-8"
  ><div className="text-center"><Icon icon="solar:verified-check-bold" className="text-green-500 text-2xl mx-auto mb-1" /><div className="text-xs text-neutral-400">Skills</div></div><div className="text-center"><Icon icon="solar:verified-check-bold" className="text-green-500 text-2xl mx-auto mb-1" /><div className="text-xs text-neutral-400">Experience</div></div><div className="text-center"><Icon icon="solar:verified-check-bold" className="text-green-500 text-2xl mx-auto mb-1" /><div className="text-xs text-neutral-400">Culture</div></div></motion.div></div></div></div>;
};
