import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Icon } from "@iconify/react";
import shopifyLogo from "../../assets/logos/shopify.webp";
import klarnaLogo from "../../assets/logos/klarna.webp";
import redditLogo from "../../assets/logos/reddit.webp";
import nikeLogo from "../../assets/logos/nike.webp";
import zapierLogo from "../../assets/logos/zapier.webp";
import nubankLogo from "../../assets/logos/nubank.webp";
import jellyBellyLogo from "../../assets/logos/jelly-belly.webp";
import revolutLogo from "../../assets/logos/revolut.webp";
import forever21Logo from "../../assets/logos/forever-21.webp";
import redBullLogo from "../../assets/logos/red-bull.webp";
import calvinKleinLogo from "../../assets/logos/calvin-klein.webp";
import intercomLogo from "../../assets/logos/intercom.webp";
import hermesLogo from "../../assets/logos/hermes.webp";
import helloFreshLogo from "../../assets/logos/hello-fresh.webp";
const CLIENT_LOGOS = [
  { name: "Shopify", logo: shopifyLogo, height: "h-6 sm:h-7" },
  { name: "Klarna", logo: klarnaLogo, height: "h-5 sm:h-6" },
  { name: "Reddit", logo: redditLogo, height: "h-6 sm:h-7" },
  { name: "Nike", logo: nikeLogo, height: "h-5 sm:h-6" },
  { name: "Zapier", logo: zapierLogo, height: "h-6 sm:h-7" },
  { name: "Nu", logo: nubankLogo, height: "h-6 sm:h-7" },
  { name: "Jelly Belly", logo: jellyBellyLogo, height: "h-6 sm:h-7" },
  { name: "Revolut", logo: revolutLogo, height: "h-5 sm:h-6" },
  { name: "Forever 21", logo: forever21Logo, height: "h-5 sm:h-5" },
  { name: "Red Bull", logo: redBullLogo, height: "h-5 sm:h-6" },
  { name: "Calvin Klein", logo: calvinKleinLogo, height: "h-4 sm:h-5" },
  { name: "Intercom", logo: intercomLogo, height: "h-6 sm:h-7" },
  { name: "Herm\xE8s", logo: hermesLogo, height: "h-6 sm:h-7" },
  { name: "Hello Fresh", logo: helloFreshLogo, height: "h-6 sm:h-7" }
];
const CountUpMetric = ({
  numericTarget,
  prefix = "",
  suffix = "",
  decimals = 0,
  label,
  change,
  isRightCol = false
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!isInView) return;
    let startTime = null;
    const duration = 1800;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeOutProgress = 1 - Math.pow(2, -10 * progress);
      setCount(easeOutProgress * numericTarget);
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(numericTarget);
      }
    };
    const frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [isInView, numericTarget]);
  return <div
    ref={ref}
    className={`bg-white sm:bg-transparent border border-slate-200/70 sm:border-0 rounded-2xl sm:rounded-none p-4 sm:p-0 sm:py-6 flex flex-col justify-between shadow-2xs sm:shadow-none ${isRightCol ? "sm:border-l sm:border-slate-100 sm:pl-8" : ""}`}
  ><div><div className="text-3xl sm:text-5xl xl:text-6xl font-extrabold text-slate-900 tracking-tight font-sans">{prefix}{decimals > 0 ? count.toFixed(decimals) : Math.floor(count)}{suffix}</div><div className="text-xs sm:text-base text-slate-700 font-semibold mt-1.5 sm:mt-2 leading-snug">{label}</div></div><div className="mt-2.5 sm:mt-3 flex items-center"><span className="text-[11px] sm:text-xs font-semibold text-blue-600 bg-blue-50/80 px-2 py-0.5 rounded-md border border-blue-100/60">{change}</span></div></div>;
};
export const TrustedBy = () => {
  const scrollItems = [...CLIENT_LOGOS, ...CLIENT_LOGOS];
  return <section
    className="w-full bg-white border-y border-slate-100/80 py-14 sm:py-16 lg:py-24 overflow-hidden relative"
    aria-label="Enterprise Customers and Key Performance Reports"
  >{
    /* 1. Seamless Enterprise Logos Marquee (Top) */
  }<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-12 sm:mb-16"><p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8 text-center">
                    Trusted by modern enterprise talent teams & recruitment vendors
                </p>{
    /* Smooth Logo Carousel with Fade Edges */
  }<div
    className="relative w-full py-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
    aria-hidden="true"
  ><motion.div
    className="flex w-max gap-8 sm:gap-12 lg:gap-16 items-center"
    animate={{ x: ["0%", "-50%"] }}
    transition={{
      duration: 28,
      ease: "linear",
      repeat: Infinity
    }}
  >{scrollItems.map((item, idx) => <div
    key={idx}
    className="flex shrink-0 items-center justify-center opacity-60 hover:opacity-100 transition-opacity duration-200 select-none grayscale hover:grayscale-0"
  ><img
    src={item.logo}
    alt={item.name}
    className={`${item.height} w-auto object-contain filter contrast-125`}
    loading="lazy"
  /></div>)}</motion.div></div></div>{
    /* 2. Editorial Layout + Live Metric Gauges */
  }<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">{
    /* Left Column: Context & Editorial Copy */
  }<div className="lg:col-span-5 flex flex-col"><span className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 inline-block">
                            Verified Placement Metrics
                        </span><h2 className="text-[36px] lg:text-[36px] font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-5">
                            Real Velocity. Zero Guesswork.</h2><p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
                            Unlike traditional staffing software where resumes disappear into email chains, G A Hiresync delivers complete visibility into vendor submissions, interview panel feedback, and audited placements.
                        </p><div className="space-y-3.5"><div className="flex items-start gap-3"><div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center text-xs mt-0.5 border border-emerald-200 flex-shrink-0"><Icon icon="solar:check-circle-bold" className="text-sm" /></div><span className="text-xs sm:text-sm font-medium text-slate-700">
                                    Full audit trail from initial screening to offer rollout
                                </span></div><div className="flex items-start gap-3"><div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center text-xs mt-0.5 border border-emerald-200 flex-shrink-0"><Icon icon="solar:check-circle-bold" className="text-sm" /></div><span className="text-xs sm:text-sm font-medium text-slate-700">
                                    Automated 90-day retention and replacement tracking
                                </span></div><div className="flex items-start gap-3"><div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center text-xs mt-0.5 border border-emerald-200 flex-shrink-0"><Icon icon="solar:check-circle-bold" className="text-sm" /></div><span className="text-xs sm:text-sm font-medium text-slate-700">
                                    Zero duplicate submissions across recruitment vendors
                                </span></div></div></div>{
    /* Right Column: Bento Metric Grid on mobile, Floating Metric Grid on sm+ */
  }<div className="lg:col-span-7 bg-slate-50/60 border border-slate-100 rounded-3xl p-3.5 sm:p-8 lg:p-10 shadow-[0_4px_20px_rgba(15,23,42,0.02)]"><div className="grid grid-cols-2 gap-3 sm:gap-x-8 sm:gap-y-8"><CountUpMetric
    numericTarget={250}
    suffix="K+"
    decimals={0}
    label="Profiles Parsed & Scored"
    change="+42% month-on-month"
  /><CountUpMetric
    numericTarget={99.2}
    suffix="%"
    decimals={1}
    label="Joining Accuracy Rate"
    change="verified offers"
    isRightCol
  /><CountUpMetric
    numericTarget={4.8}
    suffix="x"
    decimals={1}
    label="Faster Time-to-Placement"
    change="vs legacy spreadsheets"
  /><CountUpMetric
    numericTarget={13}
    suffix=""
    decimals={0}
    label="Autonomous AI Agents"
    change="synchronized triad"
    isRightCol
  /></div></div></div></div></section>;
};
export default TrustedBy;
