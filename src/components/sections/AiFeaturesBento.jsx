import { motion } from "framer-motion";
const SourcingGraphic = () => <div className="relative w-full h-48 bg-white overflow-hidden rounded-t-xl flex items-center justify-center p-6"><div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#f0f4ff] to-transparent pointer-events-none" /><div className="flex flex-col gap-3 w-full max-w-sm relative z-10"><motion.div
  initial={{ width: "60%" }}
  whileHover={{ width: "80%" }}
  className="h-3 bg-neutral-200 rounded-full"
/><div className="relative"><motion.div
  initial={{ width: "90%" }}
  whileHover={{ width: "95%" }}
  className="h-8 bg-neutral-100 rounded-md border border-neutral-200"
/><motion.div
  animate={{ scale: [1, 1.1, 1] }}
  transition={{ repeat: Infinity, duration: 2 }}
  className="absolute right-2 top-1 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/30"
><svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg></motion.div></div><motion.div
  initial={{ width: "70%" }}
  whileHover={{ width: "60%" }}
  className="h-3 bg-neutral-200 rounded-full"
/><motion.div
  initial={{ width: "40%" }}
  whileHover={{ width: "50%" }}
  className="h-3 bg-neutral-200 rounded-full"
/></div></div>;
const AnalyticsGraphic = () => {
  const bars = [
    { height: "80%", label: "1,287", color: "from-blue-600 to-blue-400" },
    { height: "60%", label: "876", color: "from-blue-500 to-blue-300" },
    { height: "40%", label: "531", color: "from-blue-400 to-blue-200" },
    { height: "20%", label: "191", color: "from-amber-400 to-amber-200" },
    { height: "35%", label: "376", color: "from-blue-400 to-blue-200" }
  ];
  return <div className="relative w-full h-48 bg-white overflow-hidden rounded-t-xl flex items-end justify-center gap-4 p-6 pb-8"><div className="absolute top-6 right-6 flex items-center gap-2"><span className="text-[10px] font-medium text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-full">Matches</span><span className="text-[10px] font-medium text-white bg-neutral-800 px-2 py-0.5 rounded-full">92%</span></div>{
    /* Dotted threshold line */
  }<div className="absolute top-16 left-6 right-6 border-t border-dashed border-neutral-300" />{bars.map((bar, i) => <div key={i} className="flex flex-col items-center gap-2 h-full justify-end group"><motion.div
    initial={{ height: 0 }}
    whileInView={{ height: bar.height }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay: i * 0.1 }}
    className={`w-8 rounded-t-md bg-gradient-to-t ${bar.color} relative overflow-hidden`}
  ><motion.div
    className="absolute inset-0 bg-white/20"
    initial={{ opacity: 0 }}
    whileHover={{ opacity: 1 }}
  /></motion.div></div>)}</div>;
};
const ComparisonGraphic = () => <div className="relative w-full h-48 bg-white overflow-hidden rounded-t-xl flex items-center justify-center p-6"><div className="relative w-full max-w-[200px] aspect-square">{
  /* Center Hub */
}<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center z-10"><svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg></div>{
  /* Connecting lines */
}<svg className="absolute inset-0 w-full h-full text-neutral-200" viewBox="0 0 200 200"><line x1="100" y1="100" x2="100" y2="20" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" /><line x1="100" y1="100" x2="180" y2="100" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" /><line x1="100" y1="100" x2="100" y2="180" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" /><line x1="100" y1="100" x2="20" y2="100" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" /></svg>{
  /* Nodes */
}<motion.div whileHover={{ scale: 1.1 }} className="absolute top-[10px] left-1/2 -translate-x-1/2 w-8 h-8 bg-white border-2 border-white rounded-full shadow-md overflow-hidden z-20"><img src="https://i.pravatar.cc/150?img=32" alt="Candidate 1" className="w-full h-full object-cover bg-amber-100" /></motion.div><motion.div whileHover={{ scale: 1.1 }} className="absolute bottom-[10px] left-1/2 -translate-x-1/2 w-8 h-8 bg-white border-2 border-white rounded-full shadow-md overflow-hidden z-20"><img src="https://i.pravatar.cc/150?img=47" alt="Candidate 2" className="w-full h-full object-cover bg-emerald-100" /></motion.div><motion.div whileHover={{ scale: 1.1 }} className="absolute top-1/2 right-[10px] -translate-y-1/2 w-8 h-8 bg-white border-2 border-white rounded-full shadow-md overflow-hidden z-20"><img src="https://i.pravatar.cc/150?img=12" alt="Candidate 3" className="w-full h-full object-cover bg-purple-100" /><div className="absolute -top-4 -right-8 bg-purple-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-medium">98%</div></motion.div><motion.div whileHover={{ scale: 1.1 }} className="absolute top-1/2 left-[10px] -translate-y-1/2 w-8 h-8 bg-white border-2 border-white rounded-full shadow-md overflow-hidden z-20"><img src="https://i.pravatar.cc/150?img=44" alt="Candidate 4" className="w-full h-full object-cover bg-rose-100" /></motion.div></div></div>;
const DocumentGraphic = () => <div className="relative w-full h-48 bg-white overflow-hidden rounded-t-xl flex items-center justify-center p-6"><div className="relative w-32 h-32 flex items-center justify-center">{
  /* Background concentric circles */
}<div className="absolute inset-0 border border-neutral-100 rounded-full animate-ping" style={{ animationDuration: "3s" }} /><div className="absolute inset-4 border border-neutral-100 rounded-full" /><div className="relative z-10 w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 shadow-sm border border-blue-100"><svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg><div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center"><svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg></div></div>{
  /* Floating popups */
}<motion.div
  initial={{ y: 10, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ delay: 0.5 }}
  className="absolute -bottom-4 bg-white border border-neutral-100 shadow-xl rounded-md p-2 w-48 z-20"
><div className="flex items-center gap-2 mb-1"><div className="w-2 h-2 bg-emerald-500 rounded-full" /><span className="text-[10px] font-semibold text-neutral-800">BGV Cleared</span></div><div className="h-1.5 w-full bg-neutral-100 rounded-full mb-1" /><div className="h-1.5 w-3/4 bg-neutral-100 rounded-full" /></motion.div></div></div>;
const AiFeaturesBento = () => {
  return <section className="py-24 bg-[#FAFAFA] font-geist"><div className="max-w-[1200px] mx-auto px-6"><div className="text-center mb-16 max-w-2xl mx-auto"><h2 className="text-[40px] font-semibold tracking-tight text-neutral-900 leading-tight mb-4">
                        Powerful AI features to <br />skyrocket your hiring speed
                    </h2><p className="text-neutral-500 text-[16px]">
                        The intelligent suite built for recruitment vendor managers, recruiters, and corporate HRs. Go beyond basic tracking with generative AI and automated insights.
                    </p></div>{
    /* Bento Grid */
  }<div className="grid grid-cols-1 md:grid-cols-5 gap-6">{
    /* Top Left: Sourcing (Span 3) */
  }<motion.div
    whileHover={{ y: -4 }}
    className="md:col-span-3 bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
  ><SourcingGraphic /><div className="p-8 pt-4 border-t border-neutral-100 flex-grow"><h3 className="text-[18px] font-semibold text-neutral-900 mb-2">Online Sourcing Agent</h3><p className="text-[14px] text-neutral-500 leading-relaxed">
                                Discover untapped candidate clusters and gain AI-powered recommendations using LinkedIn X-Ray and Boolean syntax while you sleep.
                            </p></div></motion.div>{
    /* Top Right: Analytics (Span 2) */
  }<motion.div
    whileHover={{ y: -4 }}
    className="md:col-span-2 bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
  ><AnalyticsGraphic /><div className="p-8 pt-4 border-t border-neutral-100 flex-grow"><h3 className="text-[18px] font-semibold text-neutral-900 mb-2">Job Application Insights</h3><p className="text-[14px] text-neutral-500 leading-relaxed">
                                Monitor applicant pipeline improvements in real-time and visualize your recruitment team's overall hiring progress.
                            </p></div></motion.div>{
    /* Bottom Left: Comparison (Span 2) */
  }<motion.div
    whileHover={{ y: -4 }}
    className="md:col-span-2 bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
  ><ComparisonGraphic /><div className="p-8 pt-4 border-t border-neutral-100 flex-grow"><h3 className="text-[18px] font-semibold text-neutral-900 mb-2">3-Candidate Comparison</h3><p className="text-[14px] text-neutral-500 leading-relaxed">
                                Easily share intelligent profile insights and candidate matrices with your client team for efficient execution and final selection.
                            </p></div></motion.div>{
    /* Bottom Middle: Audit (Span 2) */
  }<motion.div
    whileHover={{ y: -4 }}
    className="md:col-span-2 bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
  ><DocumentGraphic /><div className="p-8 pt-4 border-t border-neutral-100 flex-grow"><h3 className="text-[18px] font-semibold text-neutral-900 mb-2">Manual BGV Audit</h3><p className="text-[14px] text-neutral-500 leading-relaxed">
                                Ensure your candidate documents meet strict compliance standards and are fully verified through our secure document inspection panel.
                            </p></div></motion.div>{
    /* Bottom Right: The Persona 3D Avatar (Span 1) */
  }<motion.div
    whileHover={{ y: -4 }}
    className="md:col-span-1 bg-gradient-to-br from-amber-200 to-amber-400 rounded-2xl border border-amber-300 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col relative group"
  ><div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors z-10" /><img
    src="/avatar_demo.png"
    alt="Agency Manager Persona"
    className="w-full h-full object-cover object-center absolute inset-0 z-0 scale-110 group-hover:scale-105 transition-transform duration-500"
  /><div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent z-20"><h3 className="text-[14px] font-semibold text-white mb-0.5">Built for Agencies</h3><p className="text-[11px] text-white/80">Manage teams with ease.</p></div></motion.div></div></div></section>;
};
export default AiFeaturesBento;
