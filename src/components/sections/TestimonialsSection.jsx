import { useRef, useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import shopifyLogo from "../../assets/logos/shopify.webp";
import klarnaLogo from "../../assets/logos/klarna.webp";
import zapierLogo from "../../assets/logos/zapier.webp";
import revolutLogo from "../../assets/logos/revolut.webp";
import intercomLogo from "../../assets/logos/intercom.webp";
import redditLogo from "../../assets/logos/reddit.webp";
const testimonials = [
  {
    id: "shopify-talent",
    company: "Shopify",
    companyLogo: shopifyLogo,
    rating: 5,
    quote: "Before G A Hiresync, we had 3-4 dispute emails every month with enterprise partners over candidate submittal timestamps. The 180-day cryptographic lock solved agency fee friction completely.",
    author: "Devendra Singhania",
    role: "Managing Director",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
    highlightTag: "Dispute Elimination"
  },
  {
    id: "klarna-talent",
    company: "Klarna",
    companyLogo: klarnaLogo,
    rating: 5,
    quote: "Calibrated skill weight matrices cut our panel interview screening rounds from 4 hours down to 18 minutes. We now receive pre-calibrated candidates who actually match compensation limits.",
    author: "Sarah Lindqvist",
    role: "VP of Global Talent Acquisition",
    avatarUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80",
    highlightTag: "68% Faster Screening"
  },
  {
    id: "revolut-talent",
    company: "Revolut",
    companyLogo: revolutLogo,
    rating: 5,
    quote: "The tenure-based milestone billing ledger automated our Day 30, 60, and 90 collections. We no longer spend the last week of every quarter chasing payment confirmations or invoice reconciliations.",
    author: "Rajesh Kulkarni",
    role: "Head of Commercial Operations",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80",
    highlightTag: "Automated Collections"
  },
  {
    id: "zapier-talent",
    company: "Zapier",
    companyLogo: zapierLogo,
    rating: 5,
    quote: "The private resume vault gave our enterprise clients the exact confidence they needed. No data leakage between competing accounts, yet recruiters search 100,000+ candidate profiles in under a second.",
    author: "Elena Rostova",
    role: "Principal Talent Architect",
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80",
    highlightTag: "Zero Data Leakage"
  },
  {
    id: "intercom-talent",
    company: "Intercom",
    companyLogo: intercomLogo,
    rating: 5,
    quote: "Our recruiter submittal-to-interview ratio doubled within 45 days. Being able to track pipeline bottlenecks live without messy manual spreadsheets transformed our weekly management syncs.",
    author: "Marcus Chen",
    role: "Partner & Head of Talent",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80",
    highlightTag: "2.4x Throughput"
  },
  {
    id: "reddit-talent",
    company: "Reddit",
    companyLogo: redditLogo,
    rating: 5,
    quote: "Client onboarding and terms negotiation used to take 2-3 weeks of back-and-forth legal reviews. The interactive fee & guarantee builder reduced signature cycle time to under 48 hours.",
    author: "Amara Okonjo",
    role: "Global Head of Staffing Operations",
    avatarUrl: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&auto=format&fit=crop&q=80",
    highlightTag: "48-Hour Signoffs"
  }
];
export const TestimonialsSection = () => {
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dotCount, setDotCount] = useState(3);
  const [isPaused, setIsPaused] = useState(false);
  const getCardStep = () => {
    const container = scrollContainerRef.current;
    if (!container || !container.firstElementChild) return 404;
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
    const stops = maxScroll > 4 ? Math.min(testimonials.length, Math.max(2, Math.round(maxScroll / step) + 1)) : 1;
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
    }, 4000);
    return () => window.clearInterval(timer);
  }, [isPaused]);
  const scrollByDistance = (direction) => {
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
  return <section className="relative py-16 sm:py-20 lg:py-28 bg-[#F8FAFC]/70 overflow-visible border-t border-slate-100">{
    /* Ambient Background Accents */
  }<div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-blue-50/40 via-transparent to-transparent pointer-events-none" /><div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{
    /* Header Row: Title, Subtitle & Arrow Navigation (left-aligned on mobile, centered on sm+) */
  }<div className="flex flex-col items-start sm:items-center justify-center gap-6 mb-12 lg:mb-16"><div className="max-w-2xl text-left sm:text-center"><span className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3.5 inline-block">
                            Client Testimonials
                        </span><h2 className="text-[36px] sm:text-[36px] lg:text-[44px] font-extrabold text-[#0B1120] tracking-tight leading-[1.14]">
                            Loved by fast-scaling talent teams
                        </h2><p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                            Discover how world-class agencies and enterprise leaders eliminate dispute friction, speed up candidate vetting, and close requisitions faster.
                        </p></div>{
    /* Navigation Controls */
  }<div className="w-full flex items-center justify-center gap-3 shrink-0"><button
    onClick={() => scrollByDistance(-1)}
    disabled={!canScrollLeft}
    aria-label="Previous Testimonial"
    className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all cursor-pointer shadow-xs ${canScrollLeft ? "bg-white hover:bg-slate-900 hover:text-white text-slate-700 border-slate-200/90 hover:border-slate-900 shadow-sm" : "bg-slate-100 text-slate-300 border-slate-200 cursor-not-allowed opacity-50"}`}
  ><Icon icon="solar:arrow-left-linear" className="text-lg" /></button><button
    onClick={() => scrollByDistance(1)}
    disabled={!canScrollRight}
    aria-label="Next Testimonial"
    className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all cursor-pointer shadow-xs ${canScrollRight ? "bg-white hover:bg-slate-900 hover:text-white text-slate-700 border-slate-200/90 hover:border-slate-900 shadow-sm" : "bg-slate-100 text-slate-300 border-slate-200 cursor-not-allowed opacity-50"}`}
  ><Icon icon="solar:arrow-right-linear" className="text-lg" /></button></div></div></div>{
    /* Testimonial Cards Carousel */
  }<div
    ref={scrollContainerRef}
    onMouseEnter={() => setIsPaused(true)}
    onMouseLeave={() => setIsPaused(false)}
    onTouchStart={() => setIsPaused(true)}
    onTouchEnd={() => setIsPaused(false)}
    onFocusCapture={() => setIsPaused(true)}
    onBlurCapture={() => setIsPaused(false)}
    className="w-full flex gap-6 overflow-x-auto pb-10 pt-4 px-4 sm:px-6 lg:px-8 scrollbar-none"
    style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
  >{testimonials.map((item, idx) => <div
    key={`${item.id}-${idx}`}
    className="snap-start shrink-0 w-[calc(100vw-2.5rem)] max-w-[340px] sm:max-w-none sm:w-[360px] md:w-[380px] bg-white rounded-[26px] p-2.5 sm:p-3 border border-slate-200/80 shadow-[0_4px_20px_rgba(15,23,42,0.05)] hover:shadow-[0_12px_32px_rgba(15,23,42,0.08)] hover:border-slate-300/80 transition-all duration-300 flex flex-col group"
  >{
    /* Inner Grey Quote Box */
  }<div className="bg-[#F3F4F6] rounded-[20px] p-5 sm:p-6 flex flex-col flex-1">{
    /* Top Header: Brand Logo & 5 Stars */
  }<div className="flex items-center justify-between gap-3 pb-4 border-b border-dashed border-slate-300/90"><div className="flex items-center gap-2">{item.companyLogo ? <img
    src={item.companyLogo}
    alt={item.company}
    className="h-5 sm:h-6 w-auto max-w-[110px] object-contain filter grayscale contrast-125 opacity-85 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
  /> : <span className="font-extrabold text-base tracking-tight text-slate-900">{item.company}</span>}</div>{
    /* 5 Stars */
  }<div className="flex items-center gap-0.5 text-[#FF5400]">{[...Array(item.rating)].map((_, i) => <Icon key={i} icon="solar:star-bold" className="text-base" />)}</div></div>{
    /* Quote Body */
  }<p className="text-slate-800 text-[14px] sm:text-[14.5px] font-normal leading-relaxed pt-4.5 flex-1 text-left">
                                    "{item.quote}"
                                </p></div>{
    /* Bottom Author Section (in White Area) */
  }<div className="flex items-center gap-3.5 px-3 py-3.5 mt-0.5"><img
    src={item.avatarUrl}
    alt={item.author}
    className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover border border-slate-200/90 shrink-0 shadow-2xs"
  /><div className="flex flex-col text-left overflow-hidden"><span className="text-slate-900 font-bold text-[14.5px] sm:text-[15px] leading-tight truncate">{item.author}</span><span className="text-slate-500 text-xs font-normal mt-0.5 truncate">{item.role} @ <span className="font-medium text-slate-700">{item.company}</span></span></div></div></div>)}</div>{
    /* Linear Slider Indicator with Smooth Linear Motion & Drag */
  }<div
    role="slider"
    aria-label="Testimonials progress"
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
    className="relative w-48 sm:w-64 h-2 rounded-full bg-slate-200 overflow-hidden mx-auto mt-4 cursor-grab active:cursor-grabbing touch-none select-none"
  >
    <div
      className="h-full rounded-full bg-slate-900 transition-transform duration-300 ease-linear pointer-events-none"
      style={{ width: `${100 / Math.max(dotCount, 1)}%`, transform: `translateX(${activeIndex * 100}%)` }}
    />
  </div></section>;
};
export default TestimonialsSection;
