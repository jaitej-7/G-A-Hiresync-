import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import HeroVisual from "../../assets/hero/Hero.svg";
const FloatingCursor = ({ label, color, delay = 0, initialPos = { x: 0, y: 0 }, direction = "left", top = "0px" }) => <motion.div
  initial={{ x: initialPos.x, y: initialPos.y, opacity: 0, scale: 0.5 }}
  animate={{
    x: [initialPos.x, initialPos.x + 25, initialPos.x - 15, initialPos.x + 15, initialPos.x],
    y: [initialPos.y, initialPos.y - 30, initialPos.y + 15, initialPos.y - 15, initialPos.y],
    opacity: [0, 1, 1, 1, 0],
    scale: [0.5, 1, 1.05, 1, 0.5],
    rotate: [0, 6, -4, 4, 0]
  }}
  transition={{
    duration: 14,
    repeat: Infinity,
    delay,
    ease: "easeInOut",
    times: [0, 0.1, 0.5, 0.9, 1]
  }}
  style={{ left: "50%", top }}
  className={`absolute z-20 pointer-events-none hidden lg:flex items-center gap-2 ${direction === "right" ? "flex-row-reverse" : ""}`}
>{
  /* Cursor SVG */
}<div style={{ color }} className={`drop-shadow-[0_8px_12px_rgba(0,0,0,0.25)] ${direction === "right" ? "scale-x-[-1]" : ""}`}><svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M5.65376 12.3673H5.46026L5.31717 12.4976L0.500001 16.8829V0.500001L18.6658 11.0478L13.0314 12.0619L12.9192 12.0821L12.8381 12.1559L5.65376 12.3673Z" stroke="white" strokeWidth="1.5" /></svg></div>{
  /* Floating Label */
}<motion.div
  animate={{
    y: [0, -3, 0]
  }}
  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
  style={{
    background: `linear-gradient(135deg, ${color}, ${color}e0)`,
    boxShadow: `0 8px 24px -4px ${color}80, inset 0 1px 1px rgba(255,255,255,0.4)`
  }}
  className="px-3.5 py-1.5 rounded-full text-[13px] font-semibold text-white whitespace-nowrap tracking-wide flex items-center gap-2 relative overflow-hidden border border-white/20"
>{
  /* Subtle gloss effect inside the pill */
}<div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent opacity-50 rounded-full" />{
  /* Indicator dot */
}<span className="w-1.5 h-1.5 rounded-full bg-white/90 animate-pulse shadow-[0_0_8px_rgba(255,255,255,0.8)]" /><span className="relative z-10">{label}</span></motion.div></motion.div>;
const ROTATING_ITEMS = [
  {
    word: "Sync",
    suffix: "together.",
    bg: "bg-purple-100/80",
    text: "text-purple-900",
    border: "border-purple-200/60",
    dot: "bg-purple-600"
  },
  {
    word: "Hire",
    suffix: "40% faster.",
    bg: "bg-blue-100/80",
    text: "text-blue-900",
    border: "border-blue-200/60",
    dot: "bg-blue-600"
  },
  {
    word: "Source",
    suffix: "top 1% talent.",
    bg: "bg-emerald-100/80",
    text: "text-emerald-900",
    border: "border-emerald-200/60",
    dot: "bg-emerald-600"
  },
  {
    word: "Automate",
    suffix: "without chaos.",
    bg: "bg-amber-100/80",
    text: "text-amber-900",
    border: "border-amber-200/60",
    dot: "bg-amber-600"
  }
];
const Hero = () => {
  const sectionRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ROTATING_ITEMS.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);
  const currentItem = ROTATING_ITEMS[currentIndex];
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });
  const textOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.35], [0, -280]);
  const dashboardScale = useTransform(scrollYProgress, [0, 0.35], [0.92, 1]);
  const dashboardY = useTransform(scrollYProgress, [0, 0.35], [0, -280]);
  return <section ref={sectionRef} className="bg-transparent w-full relative z-10" style={{ height: "200vh" }}>{
    /* Sticky Container */
  }<div className="sticky top-0 h-screen w-full flex flex-col justify-start items-center overflow-hidden pt-28">{
    /* Hero Text (Layered BEHIND the dashboard image - z-10) */
  }<motion.div
    style={{ opacity: textOpacity, y: textY }}
    className="flex flex-col items-center max-w-[800px] mx-auto w-full px-6 text-center z-10 relative"
  >{
    /* Notion-style Avatar/Icon Stack */
  }<div className="flex items-center -space-x-2 mb-6 z-20"><motion.div
    whileHover={{ scale: 1.3, y: -4, zIndex: 30 }}
    transition={{ type: "spring", stiffness: 300, damping: 15 }}
    className="w-10 h-10 rounded-full border-2 border-white bg-blue-50 flex items-center justify-center text-sm font-semibold text-blue-600 shadow-sm cursor-pointer hover:shadow-md"
  ><Icon icon="lucide:user" /></motion.div><motion.div
    whileHover={{ scale: 1.3, y: -4, zIndex: 30 }}
    transition={{ type: "spring", stiffness: 300, damping: 15 }}
    className="w-10 h-10 rounded-full border-2 border-white bg-purple-50 flex items-center justify-center text-sm font-semibold text-purple-600 shadow-sm cursor-pointer hover:shadow-md"
  ><Icon icon="lucide:wand-2" /></motion.div><motion.div
    whileHover={{ scale: 1.3, y: -4, zIndex: 30 }}
    transition={{ type: "spring", stiffness: 300, damping: 15 }}
    className="w-10 h-10 rounded-full border-2 border-white bg-amber-50 flex items-center justify-center text-sm font-semibold text-amber-600 shadow-sm cursor-pointer hover:shadow-md"
  ><Icon icon="lucide:users" /></motion.div><motion.div
    whileHover={{ scale: 1.3, y: -4, zIndex: 30 }}
    transition={{ type: "spring", stiffness: 300, damping: 15 }}
    className="w-10 h-10 rounded-full border-2 border-white bg-emerald-50 flex items-center justify-center text-sm font-semibold text-emerald-600 shadow-sm cursor-pointer hover:shadow-md"
  ><Icon icon="lucide:briefcase" /></motion.div><motion.div
    whileHover={{ scale: 1.3, y: -4, zIndex: 30 }}
    transition={{ type: "spring", stiffness: 300, damping: 15 }}
    className="w-10 h-10 rounded-full border-2 border-white bg-rose-50 flex items-center justify-center text-sm font-semibold text-rose-600 shadow-sm cursor-pointer hover:shadow-md"
  ><Icon icon="lucide:bar-chart-2" /></motion.div></div>{
    /* 2-Line Dynamic Rotating Headline */
  }<h1 className="font-sans text-[28px] sm:text-[36px] md:text-[42px] font-bold text-neutral-900 mb-4 leading-[1.3] tracking-tight flex flex-col items-center"><span>Where recruiters and hiring teams</span><div className="h-[56px] flex items-center justify-center relative overflow-hidden mt-1"><AnimatePresence mode="wait"><motion.div
    key={currentIndex}
    initial={{ y: 24, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    exit={{ y: -24, opacity: 0 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
    className="flex items-center gap-2"
  ><span className={`inline-flex items-center gap-2 ${currentItem.bg} ${currentItem.text} ${currentItem.border} px-4 py-1 rounded-full border text-[0.85em] font-medium align-middle`}><span className={`w-2.5 h-2.5 rounded-full ${currentItem.dot}`} />{currentItem.word}</span><span>{currentItem.suffix}</span></motion.div></AnimatePresence></div></h1><p className="font-sans text-[15px] sm:text-[17px] text-neutral-600 mb-8 max-w-xl font-normal leading-[1.6]">
                        Source candidates, parse resumes, and automate hiring workflows with AI built specifically for your team.
                    </p><div className="flex flex-row items-center justify-center gap-4 w-full"><Link to="/contact-us" className="flex-1 sm:flex-none"><button className="w-full sm:w-auto bg-neutral-900 text-white text-[15px] font-medium px-6 py-3.5 rounded-md hover:bg-black transition-colors whitespace-nowrap shadow-lg shadow-black/10">
                                Book Demo
                            </button></Link><Link to="/signup" className="flex-1 sm:flex-none"><button className="w-full sm:w-auto bg-white text-neutral-900 text-[15px] font-medium px-6 py-3.5 rounded-md border border-neutral-200 hover:border-neutral-900 transition-colors whitespace-nowrap shadow-md shadow-black/5">
                                Sign up for free
                            </button></Link></div></motion.div>{
    /* Dashboard Image (Layered IN FRONT of the Hero text - z-30) */
  }<motion.div
    style={{ scale: dashboardScale, y: dashboardY }}
    className="w-full max-w-[1140px] px-6 mt-6 z-30 pointer-events-auto relative"
  >{
    /* Floating Animated Role Cursors (Positioned relative to the dashboard image - z-50) */
  }<div className="absolute inset-0 pointer-events-none hidden lg:block z-50"><FloatingCursor label="Recruitment Vendor" color="#8b5cf6" delay={0} initialPos={{ x: -200, y: 0 }} direction="right" top="450px" /><FloatingCursor label="Recruiter" color="#3b82f6" delay={2} initialPos={{ x: 300, y: 290 }} top="150px" /><FloatingCursor label="Interviewer" color="#f43f5e" delay={3} initialPos={{ x: -400, y: 150 }} direction="right" top="60px" /><FloatingCursor label="Organization" color="#06b6d4" delay={5} initialPos={{ x: 340, y: 80 }} top="30px" /><FloatingCursor label="Candidate" color="#10b981" delay={8} initialPos={{ x: 0, y: 0 }} top="120px" /></div><div className="w-full h-auto bg-white rounded-md border border-neutral-200 shadow-2xl overflow-hidden relative"><img
    src={HeroVisual}
    alt="G A Hiresync Dashboard Platform Preview"
    className="w-full h-full object-contain"
    fetchPriority="high"
  /></div></motion.div></div></section>;
};
export default Hero;
