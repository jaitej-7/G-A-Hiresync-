import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import sarathiJdImg from "../../assets/Features/jd-edit-requests.webp";
import linkedinSourcingImg from "../../assets/Features/linkedin-direct-post.webp";
import drishtiSearchImg from "../../assets/Features/drishti-search.webp";
import samikshaCompareImg from "../../assets/Features/samiksha-comparison.webp";
import gatherlyConductImg from "../../assets/Features/gatherly-conduct.webp";
import partnerConnectImg from "../../assets/Features/network-connection.webp";
import yukthaTcImg from "../../assets/Features/network-tc-yuktha.webp";
import replacementTrackingImg from "../../assets/Features/billing-replacement.webp";
import aiCreditsImg from "../../assets/Features/billing-ai-credits.webp";
const capabilityCards = [
  {
    id: "sarathi",
    eyebrow: "Sarathi Copilot",
    eyebrowColor: "text-blue-600",
    title: "Complete JDs in 3–5 Minutes",
    description: "Sarathi interacts with you to fill the complete JD form in 3–5 minutes, with built-in JD parsing to extract details from your PDF or Word JD document.",
    link: "/features/jobs#feature-0",
    uiMockImage: sarathiJdImg,
    uiAlt: "Sarathi 3-5 Min Generative JD"
  },
  {
    id: "anvesha",
    eyebrow: "Anvesha Sourcing",
    eyebrowColor: "text-purple-600",
    title: "LinkedIn X-Ray Sourcing",
    description: "Anvesha generates X-Ray and Boolean searches for your role and helps you bring matching profiles into your workspace.",
    link: "/features/sourcing#feature-0",
    uiMockImage: linkedinSourcingImg,
    uiAlt: "Anvesha LinkedIn X-Ray Sourcing"
  },
  {
    id: "drishti",
    eyebrow: "Drishti Search",
    eyebrowColor: "text-violet-600",
    title: "Smart Search (Drishti)",
    description: "Drishti generates suitable skills for your search, lets you add custom skills, and filters profiles from your associated resume bank.",
    link: "/features/sourcing#feature-1",
    uiMockImage: drishtiSearchImg,
    uiAlt: "Drishti Smart Search"
  },
  {
    id: "samiksha",
    eyebrow: "Samiksha",
    eyebrowColor: "text-emerald-600",
    title: "3-Candidate Side-by-Side Compare",
    description: "Objective side-by-side comparison of 3 shortlisted candidates across skills, experience, compensation, and evaluation scores.",
    link: "/features/screening#feature-2",
    uiMockImage: samikshaCompareImg,
    uiAlt: "Samiksha 3-Candidate Compare"
  },
  {
    id: "gatherly",
    eyebrow: "Built-In Gatherly",
    eyebrowColor: "text-cyan-600",
    title: "Live Interviews & AI Summaries",
    description: "Built-in Gatherly video rooms inside G A Hiresync let teams schedule and conduct interviews in-app, delivering full transcriptions and an AI summary.",
    link: "/features/screening#feature-4",
    uiMockImage: gatherlyConductImg,
    uiAlt: "Gatherly Live Interviews and AI Summaries"
  },
  {
    id: "partner-codes",
    eyebrow: "Agency–Client Network",
    eyebrowColor: "text-indigo-600",
    title: "Unique Partner Code Connections",
    description: "Companies connect with agencies using unique partner codes, and agencies invite clients to collaborate and proceed to digital terms.",
    link: "/features/network#feature-0",
    uiMockImage: partnerConnectImg,
    uiAlt: "Unique Partner Code Connections"
  },
  {
    id: "yuktha",
    eyebrow: "Yuktha AI",
    eyebrowColor: "text-sky-600",
    title: "Digital T&C & Fee Negotiation",
    description: "Yuktha helps agencies and organizations formalize fees, payment terms, and replacement clauses in one place with version tracking.",
    link: "/features/network#feature-1",
    uiMockImage: yukthaTcImg,
    uiAlt: "Yuktha Digital T&C Negotiation"
  },
  {
    id: "replacements",
    eyebrow: "Post-Hire Control",
    eyebrowColor: "text-amber-600",
    title: "Strict Replacement SLA Tracking",
    description: "Monitor post-hire candidate replacements strictly based on the agreed terms and conditions between agencies and enterprises.",
    link: "/features/billing#feature-1",
    uiMockImage: replacementTrackingImg,
    uiAlt: "Post-Hire Replacement Tracking"
  },
  {
    id: "ai-credits",
    eyebrow: "AI Governance",
    eyebrowColor: "text-rose-600",
    title: "AI Credits Monitoring",
    description: "Track how many AI credits your team spends, which actions and agents consume them, and manage credit usage clearly.",
    link: "/features/billing#feature-2",
    uiMockImage: aiCreditsImg,
    uiAlt: "AI Credits Monitoring"
  }
];
export const CoreFeatureShowcase = () => {
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dotCount, setDotCount] = useState(4);
  const [isPaused, setIsPaused] = useState(false);
  const getCardStep = () => {
    const container = scrollContainerRef.current;
    if (!container || !container.firstElementChild) return 360;
    const styles = window.getComputedStyle(container);
    const gap = parseFloat(styles.columnGap || styles.gap) || 24;
    return container.firstElementChild.offsetWidth + gap;
  };
  const updateScrollButtons = () => {
    if (!scrollContainerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    const maxScroll = Math.max(scrollWidth - clientWidth, 0);
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < maxScroll - 10);
    const step = getCardStep();
    const stops = maxScroll > 4 ? Math.min(capabilityCards.length, Math.max(2, Math.round(maxScroll / step) + 1)) : 1;
    setDotCount(stops);
    if (maxScroll <= 0 || stops <= 1) {
      setActiveIndex(0);
      return;
    }
    if (scrollLeft >= maxScroll - 8) {
      setActiveIndex(stops - 1);
      return;
    }
    setActiveIndex(Math.min(stops - 1, Math.round(scrollLeft / step)));
  };
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    updateScrollButtons();
    container.addEventListener("scroll", updateScrollButtons, { passive: true });
    window.addEventListener("resize", updateScrollButtons);
    return () => {
      container.removeEventListener("scroll", updateScrollButtons);
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, []);
  useEffect(() => {
    if (isPaused) return;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = window.setInterval(() => {
      const container = scrollContainerRef.current;
      if (!container) return;
      const halfWidth = container.scrollWidth / 2;
      if (halfWidth > 0 && container.scrollLeft >= halfWidth) {
        container.scrollLeft -= halfWidth;
      }
      container.scrollBy({ left: getCardStep(), behavior: "smooth" });
    }, 3500);
    return () => window.clearInterval(timer);
  }, [isPaused]);
  const scrollByDirection = (direction) => {
    if (!scrollContainerRef.current) return;
    scrollContainerRef.current.scrollBy({ left: direction * getCardStep(), behavior: "smooth" });
  };
  const scrollToIndex = (index) => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const maxScroll = Math.max(container.scrollWidth - container.clientWidth, 0);
    const target = index >= dotCount - 1 ? maxScroll : Math.min(index * getCardStep(), maxScroll);
    container.scrollTo({ left: target, behavior: "smooth" });
  };
  const handleSliderPointer = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const idx = Math.min(dotCount - 1, Math.floor(ratio * dotCount));
    scrollToIndex(idx);
  };
  return <section className="relative py-16 sm:py-20 lg:py-24 bg-[#F5F5F7] overflow-visible border-t border-slate-200/60">{
    /* Section Header + Controls (left-aligned on mobile, centered on sm+) */
  }<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 lg:mb-10 flex flex-col items-start text-left sm:items-center sm:text-center"><span className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3 inline-block">
                    Platform Architecture
                </span><h2 className="text-[36px] sm:text-[36px] lg:text-[44px] font-semibold text-[#0B1120] tracking-tight leading-[1.14] text-left sm:text-center">
                    Everything your recruitment team needs
                </h2><p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed font-normal max-w-xl sm:mx-auto! text-left sm:text-center">
                    Every tool your team needs from job creation and sourcing to interviews, onboarding, and post-hire tracking.
                </p><div className="w-full flex items-center justify-center gap-3 mt-5"><button
    onClick={() => scrollByDirection(-1)}
    disabled={!canScrollLeft}
    aria-label="Previous Slide"
    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${canScrollLeft ? "bg-white hover:bg-[#1D1D1F] hover:text-white text-[#1D1D1F] shadow-xs" : "bg-white/60 text-slate-300 cursor-not-allowed"}`}
  ><Icon icon="solar:alt-arrow-left-linear" className="text-base" /></button><button
    onClick={() => scrollByDirection(1)}
    disabled={!canScrollRight}
    aria-label="Next Slide"
    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${canScrollRight ? "bg-white hover:bg-[#1D1D1F] hover:text-white text-[#1D1D1F] shadow-xs" : "bg-white/60 text-slate-300 cursor-not-allowed"}`}
  ><Icon icon="solar:alt-arrow-right-linear" className="text-base" /></button></div></div>{
    /* Minimal Apple-Style Horizontal Card Carousel */
  }<div
    className="w-full"
    onMouseEnter={() => setIsPaused(true)}
    onMouseLeave={() => setIsPaused(false)}
    onTouchStart={() => setIsPaused(true)}
    onTouchEnd={() => setIsPaused(false)}
    onFocusCapture={() => setIsPaused(true)}
    onBlurCapture={() => setIsPaused(false)}
  ><div
    ref={scrollContainerRef}
    className="flex gap-4 sm:gap-6 overflow-x-auto pb-10 pt-4 px-4 sm:px-6 lg:px-8 scrollbar-none"
    style={{
      overflowX: "auto",
      scrollbarWidth: "none",
      msOverflowStyle: "none"
    }}
  >{capabilityCards.map((card, idx) => <Link
    key={`${card.id}-${idx}`}
    to={card.link}
    className="snap-start shrink-0 w-[82vw] max-w-[330px] sm:max-w-none sm:w-[320px] lg:w-[340px] group rounded-2xl bg-white overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.10)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between text-left"
  >{
    /* Clean Visual Product Area (Exact 16:10 Ratio) */
  }<div className="w-full aspect-[16/10] shrink-0 overflow-hidden bg-slate-50"><img
    src={card.uiMockImage}
    alt={card.uiAlt}
    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
    loading="lazy"
  /></div>{
    /* Minimal Bottom Metadata + Circular Chevron */
  }<div className="p-5 sm:p-7 shrink-0 flex items-end justify-between gap-4"><div className="min-w-0"><span className={`block text-xs font-semibold tracking-wide mb-1 ${card.eyebrowColor}`}>{card.eyebrow}</span><h3 className="text-[19px] font-bold text-[#1D1D1F] tracking-tight leading-snug mb-1.5">{card.title}</h3><p className="text-xs text-[#6E6E73] leading-relaxed line-clamp-2">{card.description}</p></div><span
    aria-hidden="true"
    className="w-8 h-8 rounded-lg bg-[#F5F5F7] group-hover:bg-accent-10 text-[#1D1D1F] group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-200"
  ><Icon icon="solar:alt-arrow-right-linear" className="text-sm" /></span></div></Link>)}</div>{
    /* Linear Slider Indicator with Smooth Linear Motion & Drag */
  }{dotCount > 1 && <div
    role="slider"
    aria-label="Carousel progress"
    aria-valuemin={1}
    aria-valuemax={dotCount}
    aria-valuenow={activeIndex + 1}
    onPointerDown={(e) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      handleSliderPointer(e);
    }}
    onPointerMove={(e) => {
      if (e.buttons === 1) handleSliderPointer(e);
    }}
    className="relative w-48 sm:w-64 h-2 rounded-full bg-slate-200 overflow-hidden mx-auto mt-2 cursor-grab active:cursor-grabbing touch-none select-none"
  >
    <div
      className="h-full rounded-full bg-[#1D1D1F] transition-transform duration-300 ease-linear pointer-events-none"
      style={{ width: `${100 / dotCount}%`, transform: `translateX(${activeIndex * 100}%)` }}
    />
  </div>}</div></section>;
};
export default CoreFeatureShowcase;
