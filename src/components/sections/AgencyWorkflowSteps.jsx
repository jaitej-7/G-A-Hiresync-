import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
import step1Mock from "../../assets/steps/step1_mock.webp";
import step2Mock from "../../assets/steps/step2_mock.webp";
import step3Mock from "../../assets/steps/step3_mock.webp";
import scenicHorizonBg from "../../assets/hero/scenic-horizon-bg.webp";
import scenicHorizonBg2 from "../../assets/hero/scenic-horizon-bg-2.webp";
import scenicHorizonBg3 from "../../assets/hero/scenic-horizon-bg-3.webp";
const stepsData = [
  {
    id: "sourcing",
    stepNumber: "01",
    stepBadge: "Talent Discovery",
    tabLabel: "Sourcing",
    title: "Resume Bank, Anvesha & Drishti Smart Search",
    summary: "Source from your private Resume Bank with auto-deduplication, Drishti plain-English search, and Anvesha LinkedIn X-Ray.",
    description: "Bulk-upload resumes into isolated agency vaults with automatic deduplication, search in plain English with Drishti threshold filters, and extract passive profiles via Anvesha LinkedIn X-Ray.",
    metrics: "Instant",
    metricsLabel: "Search-to-shortlist latency",
    bullets: [
      "Private Resume Bank with automatic deduplication",
      "Drishti Smart Search with plain-English & threshold filters",
      "Anvesha automated LinkedIn X-Ray & Boolean sourcing"
    ],
    bgImage: scenicHorizonBg,
    mockImage: step1Mock,
    mockAlt: "G A Hiresync Resume Sourcing - Talent Pool & LinkedIn Boolean Search"
  },
  {
    id: "screening",
    stepNumber: "02",
    stepBadge: "Calibrated Scoring",
    tabLabel: "Screening",
    title: "Pratibha Fitment, Samiksha & Gatherly",
    summary: "Evaluate candidates with Pratibha AI fitment, compare 3 finalists in Samiksha, and score live Gatherly interviews.",
    description: "Verify JD alignment and joining probability with Pratibha, compare up to 3 shortlisted finalists side-by-side in Samiksha, and run live Gatherly interviews with 1–10 Prashna scoring.",
    metrics: "3-in-1",
    metricsLabel: "Fitment, comparison & live interviews",
    bullets: [
      "Pratibha AI Fitment & Joining Probability analysis",
      "Samiksha 3-candidate side-by-side comparison",
      "Built-in Gatherly live interviews with 1–10 Prashna scoring"
    ],
    bgImage: scenicHorizonBg2,
    mockImage: step2Mock,
    mockAlt: "G A Hiresync AI + Human Screening - 0-100 Semantic Fitment Score"
  },
  {
    id: "pipeline",
    stepNumber: "03",
    stepBadge: "Automated Delivery",
    tabLabel: "Pipeline",
    title: "End-to-End Pipeline & Calendar Automation",
    summary: "Automate stage progression from Screening to Joined with tabbed role calendars and pre-joining reconfirmations.",
    description: "Track every candidate from Screening through Shortlisted, Interview, Offered, and Joined with role-based calendars, candidate reconfirmations, and automated post-hire replacement SLA monitoring.",
    metrics: "5 Stages",
    metricsLabel: "Screening through Joined",
    bullets: [
      "Stage-by-stage tracking from Screening to Joined",
      "Tabbed role calendars & automated candidate reconfirmations",
      "Post-hire document collection & strict replacement SLA tracking"
    ],
    bgImage: scenicHorizonBg3,
    mockImage: step3Mock,
    mockAlt: "G A Hiresync Automated Pipeline - Client Submittals and Interview Scheduling"
  }
];
export const AgencyWorkflowSteps = () => {
  const [activeTab, setActiveTab] = useState(0);
  const cardRefs = useRef([]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-step-index"));
            if (!isNaN(index)) {
              setActiveTab(index);
            }
          }
        });
      },
      { rootMargin: "-20% 0px -40% 0px", threshold: 0.3 }
    );
    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  const scrollToStep = (idx) => {
    setActiveTab(idx);
    const target = cardRefs.current[idx];
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };
  const currentStep = stepsData[activeTab];
  return <section className="relative py-16 sm:py-20 lg:py-24 bg-transparent overflow-x-clip"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{
    /* 1. Section Header (left-aligned on mobile, centered on sm+) */
  }<div className="flex flex-col items-start text-left sm:items-center sm:text-center max-w-3xl sm:mx-auto mb-10 lg:mb-12"><span className="text-xs font-bold uppercase tracking-widest text-slate-500 inline-block mb-4">
                        Workflow Architecture
                    </span><h2 className="text-[36px] sm:text-[36px] lg:text-[44px] font-extrabold text-[#0B1120] tracking-tight leading-[1.14]">
                        How G A Hiresync Works for Agencies.
                    </h2><p className="mt-3.5 text-sm sm:text-base text-slate-600 leading-relaxed font-normal max-w-xl sm:mx-auto">
                        A three-stage automated delivery engine connecting talent sourcing to verified client submittals without administrative drag.
                    </p></div>{
    /* 2. Floating Sticky Interactive Tabs Bar */
  }<div className="sticky top-20 sm:top-[72px] lg:top-[76px] z-30 mb-8 sm:mb-10 lg:mb-12 flex justify-center pointer-events-auto"><div className="inline-flex max-w-full overflow-x-auto scrollbar-none items-center gap-1 sm:gap-1.5 p-1 sm:p-1.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-md">{stepsData.map((step, idx) => {
    const isSelected = activeTab === idx;
    return <button
      key={step.id}
      onClick={() => scrollToStep(idx)}
      className={`relative px-3 sm:px-5 py-2 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer flex items-center gap-1.5 sm:gap-2 shrink-0 ${isSelected ? "text-[#0B1120]" : "text-slate-500 hover:text-slate-800"}`}
    >{isSelected && <motion.div
      layoutId="activeAgencyTabPill"
      className="absolute inset-0 rounded-full bg-slate-100 border border-slate-200/80 shadow-2xs z-0"
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
    />}<span className={`relative z-10 font-mono text-[11px] ${isSelected ? "font-black text-[#0B1120]" : "opacity-40"}`}>
                                        0{idx + 1}</span><span className="relative z-10">{step.tabLabel}</span></button>;
  })}</div></div>{
    /* 3. Sticky-Scroll Studio Workbench on lg+; Unified Image-on-Top Cards on xs/sm/md */
  }<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start relative">{
    /* Left Column (5 Cols): Unified Cards (image on top on <lg, text-only sticky-synced on lg+) */
  }<div className="w-full lg:col-span-5 flex flex-col space-y-6 sm:space-y-8 lg:space-y-10 py-2">{stepsData.map((step, idx) => {
    const isActive = activeTab === idx;
    return <div
      key={step.id}
      ref={(el) => cardRefs.current[idx] = el}
      data-step-index={idx}
      onClick={() => scrollToStep(idx)}
      className={`group relative overflow-hidden rounded-3xl border bg-white transition-all duration-500 cursor-pointer ${isActive ? "border-slate-300 shadow-xl ring-1 ring-slate-900/5 lg:-translate-y-1 opacity-100" : "border-slate-200/80 shadow-md lg:shadow-sm opacity-100 lg:opacity-60 lg:hover:opacity-90 hover:border-slate-300"}`}
    >{
      /* Mobile/Tablet (<lg) Scenic Image Header on Top of Card (Single Unified Card Unit) */
    }<div
      className="lg:hidden relative w-full p-3.5 sm:p-5 flex items-center justify-center overflow-hidden border-b border-slate-100"
      style={{
        backgroundImage: `url(${step.bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center 45%",
        backgroundRepeat: "no-repeat"
      }}
    ><div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-white/10 pointer-events-none" /><div className="relative z-10 w-full max-w-[460px] rounded-2xl bg-white p-2.5 sm:p-3 shadow-lg border border-white/90"><div className="w-full rounded-xl bg-slate-50/60 flex items-center justify-center p-2 overflow-hidden"><img
      src={step.mockImage}
      alt={step.mockAlt}
      className="w-full h-auto max-h-[210px] sm:max-h-[250px] object-contain rounded-lg"
      loading="lazy"
    /></div></div></div>{
      /* Ambient Background Gradient Accent */
    }<div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-slate-100/50 blur-3xl pointer-events-none hidden lg:block" /><div className="relative z-10 p-5 sm:p-7 lg:p-8">{
      /* Step Tag Header */
    }<div className="flex items-center justify-between gap-3 mb-4"><div className="flex items-center gap-2"><span className={`w-7 h-7 rounded-lg text-xs font-mono font-bold flex items-center justify-center transition-colors ${isActive ? "bg-[#0B1120] text-white shadow-2xs" : "bg-slate-100 text-slate-600"}`}>{step.stepNumber}</span><span className="text-[11px] font-semibold text-slate-500">{step.stepBadge}</span></div></div><h3 className="text-xl sm:text-2xl font-bold text-[#0B1120] tracking-tight mb-3 leading-snug">{step.title}</h3><p className="text-sm text-slate-600 leading-relaxed mb-6 font-normal">{step.description}</p>{
      /* Technical Features Checklist */
    }<div className="pt-5 border-t border-slate-100"><ul className="space-y-2.5">{step.bullets.map((bullet, bIdx) => <li key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"><Icon icon="solar:check-circle-bold" className="text-emerald-600 text-base shrink-0 mt-0.5" /><span>{bullet}</span></li>)}</ul></div></div></div>;
  })}</div>{
    /* Right Column (7 Cols): Sticky Scenic Canvas Stage (lg+ only; <lg renders image inside each card) */
  }<div className="hidden lg:block w-full lg:col-span-7 lg:sticky lg:top-32 h-fit z-20">{
    /* Outer Scenic Stage Container (Warm Sunset / Golden Horizon BG from Features) */
  }<div
    className="relative rounded-2xl sm:rounded-[28px] overflow-hidden p-4 sm:p-6 lg:p-7 shadow-xl border border-slate-200/80 flex items-center justify-center min-h-[280px] sm:min-h-[380px] lg:min-h-[420px] transition-all duration-700"
    style={{
      backgroundImage: `url(${currentStep.bgImage})`,
      backgroundSize: "cover",
      backgroundPosition: "center 45%",
      backgroundRepeat: "no-repeat"
    }}
  >{
    /* Ambient Soft Daylight Blur Overlay */
  }<div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-white/10 pointer-events-none" />{
    /* Clean Floating Feature Card (No browser/mac chrome, compact height) */
  }<div className="relative z-10 w-full max-w-[520px]"><AnimatePresence mode="wait"><motion.div
    key={currentStep.id}
    initial={{ opacity: 0, scale: 0.97, y: 8 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.98, y: -8 }}
    transition={{ duration: 0.3, ease: "easeOut" }}
    className="rounded-[22px] bg-white p-3.5 sm:p-4 shadow-[0_16px_40px_rgba(0,0,0,0.16)] border border-white/90 ring-1 ring-slate-900/5 overflow-hidden"
  >{
    /* Product Feature Artwork Inside Card (Compact height) */
  }<div className="relative w-full rounded-xl bg-slate-50/50 flex items-center justify-center p-2 sm:p-2.5 overflow-hidden"><img
    src={currentStep.mockImage}
    alt={currentStep.mockAlt}
    className="w-full h-auto max-h-[220px] sm:max-h-[280px] lg:max-h-[320px] object-contain drop-shadow-xs rounded-lg"
    loading="lazy"
  /></div>{
    /* Minimal Status Strip */
  }<div className="mt-3 pt-2 flex items-center justify-between text-xs text-slate-500 px-1 border-t border-slate-100 font-mono"><div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /><span className="text-[11px] font-semibold text-slate-700">{currentStep.tabLabel}</span></div><span className="text-[11px] font-semibold text-slate-500">{currentStep.stepBadge}</span></div></motion.div></AnimatePresence></div></div></div></div></div></section>;
};
export default AgencyWorkflowSteps;
