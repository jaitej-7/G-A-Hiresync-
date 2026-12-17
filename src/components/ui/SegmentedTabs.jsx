import { motion } from "framer-motion";
export const SegmentedTabs = ({
  tabs,
  activeTab,
  onChange,
  className = "",
  pillGradient = "from-cyan-500/30 via-indigo-500/30 to-purple-500/30 border-cyan-400/40"
}) => {
  return <div className={`p-1 rounded-full bg-slate-900/90 border border-white/10 backdrop-blur-xl flex flex-wrap gap-1 shadow-2xl justify-center ${className}`}>{tabs.map((tab) => {
    const isActive = activeTab === tab.id;
    return <button
      key={tab.id}
      onClick={() => onChange(tab.id)}
      className={`px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all relative ${isActive ? "text-white shadow-lg" : "text-slate-400 hover:text-slate-200"}`}
      aria-selected={isActive}
      role="tab"
    >{isActive && <motion.div
      layoutId="segmentedTabActive"
      className={`absolute inset-0 rounded-full bg-gradient-to-r border ${pillGradient}`}
      transition={{ type: "spring", stiffness: 350, damping: 30 }}
    />}<span className="relative z-10 flex items-center gap-2"><span>{tab.label}</span>{tab.badge && <span className="text-[10px] px-1.5 py-0.2 rounded bg-white/10 border border-white/15 text-slate-300">{tab.badge}</span>}</span></button>;
  })}</div>;
};
export default SegmentedTabs;
