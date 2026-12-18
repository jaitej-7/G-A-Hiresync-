import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import HeroWebp from "../../assets/hero/hero.webp";
import HeroVisual from "../../assets/hero/hero.webp";
import WaterRippleEffect from "../layout/WaterRippleEffect";
import InteractiveCtaButton from "../common/InteractiveCtaButton";
const SparkBorderHighlight = ({ children, className = "" }) => <span className={`inline-block bg-accent-10 text-white px-3 py-0.5 rounded-lg font-semibold not-italic font-sans ${className}`}>{children}</span>;
export const HeroAiInfrastructure = () => {
  return <section
    className="relative w-full pt-28 sm:pt-36 pb-0 flex flex-col overflow-hidden"
    aria-label="G A Hiresync Product Hero"
  >{
    /* Hero-only subtle water ripple overlay */
  }<WaterRippleEffect />{
    /* Non-Grid Enterprise Depth Architecture (Concentric Radii & Horizon Wash) */
  }<div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">{
    /* 1. Fine Concentric Geometric Resonance Arcs (Cadence Rings, NOT a grid) */
  }<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[45%] w-[1200px] h-[1200px] flex items-center justify-center opacity-70"><div className="w-[1080px] h-[1080px] rounded-full border border-slate-200/50" /><div className="absolute w-[820px] h-[820px] rounded-full border border-slate-200/70" /><div className="absolute w-[560px] h-[560px] rounded-full border border-slate-300/60" /><div className="absolute w-[320px] h-[320px] rounded-full border border-blue-200/50" /></div>{
    /* 2. Soft Natural Daylight Dome */
  }<div className="hidden" />{
    /* 3. Subtle Horizon Line Behind the Visual Frame */
  }<div className="absolute top-[62%] left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-slate-200/80 to-transparent" /></div><div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center text-center">{
    /* Top Section: Headline + Subtitle + CTA */
  }<div className="flex flex-col items-center">{
    /* 1. Bold Sans + Italic Serif Editorial Headline (Restricted to exactly 2 lines) */
  }<div className="w-full flex flex-col items-center mb-4"><h1 className="text-[26px] sm:text-[32px] lg:text-[36px] tracking-[-0.015em] text-slate-900 leading-[1.15] text-center font-semibold font-sans max-w-6xl lg:whitespace-nowrap">
                            Run Your Recruitment Agency in One Workspace 
                            
                        </h1></div>{
    /* 2. Subtitle Paragraph */
  }<motion.p
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
    className="text-slate-600 text-base max-w-2xl mx-auto font-normal leading-relaxed mb-4 text-center"
  >
                        Connect recruitment vendors, talent sourcers, and enterprise hiring leaders on one unified platform. Uncover candidate trends, calibrate requisitions, and audit verifications in one workspace.
                    </motion.p>{
    /* 3. Interactive Focal CTA Button */
  }<motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
    className="flex flex-row items-center justify-center gap-4 mb-6 sm:mb-8"
  ><InteractiveCtaButton to="/app#signup" size="lg" ariaLabel="Start free trial">Start Free Trial</InteractiveCtaButton><Link
    to="/contact-us"
    className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-medium transition-colors whitespace-nowrap"
  >Book Demo</Link></motion.div></div>{
    /* Bottom Section: Product Dashboard Preview */
  }<motion.div
    initial={{ opacity: 0, y: 24, scale: 0.985 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 0.75, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
    className="relative w-full max-w-5xl mx-auto"
  ><picture className="block w-full"><source srcSet={HeroWebp} type="image/webp" /><img
    src={HeroVisual}
    alt="G A Hiresync AI Recruitment Dashboard Overview"
    width={1200}
    height={675}
    fetchpriority="high"
    decoding="async"
    className="block w-full h-auto max-h-[420px] sm:max-h-[480px] md:max-h-[540px] object-contain object-top"
  /></picture></motion.div></div></section>;
};
export default HeroAiInfrastructure;
