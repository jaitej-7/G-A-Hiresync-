import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";
import aboutHeroImage from "../../../assets/hero/about-hero.webp";
const principles = [
  {
    title: "People decide",
    description: "AI helps with drafting, screening and summaries. Your team makes the hiring decision."
  },
  {
    title: "Explainable matching",
    description: "Recruiters should be able to see why a profile fits a role."
  },
  {
    title: "Shared clarity",
    description: "Agencies, employers and panels work better from shared information."
  },
  {
    title: "Follow-through",
    description: "Candidates deserve timely updates and clear next steps."
  }
];
const AboutHero = () => {
  return <section className="relative pt-28 sm:pt-36 pb-16 md:pb-24 overflow-hidden bg-white border-b border-slate-200/80">{
    /* Top ambient glow dome matching DynamicHero from Features */
  }<div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[500px] bg-gradient-to-b from-blue-50/70 via-slate-50/40 to-transparent rounded-full blur-[120px] pointer-events-none" /><div className="max-w-[1240px] mx-auto px-6 relative z-10 flex flex-col items-center text-center">{
    /* Title */
  }<motion.h1
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className="text-3xl sm:text-5xl md:text-6xl lg:text-[62px] tracking-[-0.035em] font-semibold text-slate-900 mb-5 leading-[1.12] max-w-4xl"
  >
                    We're recruiters who engineered the <span className="bg-accent-10 text-white px-3 py-0.5 rounded-lg inline-block">remedy.</span></motion.h1>{
    /* Description */
  }<motion.p
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: 0.08 }}
    className="text-base md:text-lg text-slate-600 mb-8 font-normal leading-relaxed max-w-2xl mx-auto"
  >
                    A vague job brief. The same profile from two vendors. Feedback that arrives a week late. Terms nobody can find. A replacement nobody agreed on. GA HireSync, from G.A. Consulting Services, brings every step into one place.
                </motion.p>{
    /* Single Clean "Get in Touch" Action Button */
  }<motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: 0.16 }}
    className="flex items-center justify-center mb-12 sm:mb-16"
  ><Link
    to="/contact-us"
    className="px-7 py-4 bg-accent-10 hover:bg-accent-hover-10 text-white font-semibold text-sm rounded-lg transition-all shadow-md hover:shadow-lg flex items-center gap-3 min-h-[46px]"
  ><span>Get in Touch</span><span className="w-5 h-5 rounded-full bg-white/15 text-white flex items-center justify-center text-xs"><Icon icon="solar:arrow-right-linear" /></span></Link></motion.div>{
    /* Single Hero Image Showcase Container */
  }<motion.div
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
    className="w-full max-w-5xl mx-auto overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-sm mb-16 sm:mb-20 bg-slate-900 aspect-[16/9] sm:aspect-[21/9]"
  ><img
    src={aboutHeroImage}
    alt="The G A Hiresync platform team"
    className="w-full h-full object-cover object-center rounded-2xl sm:rounded-3xl"
    loading="eager"
  /></motion.div>{
    /* 3 Metric Points Positioned Directly Below the Hero Image */
  }<div className="w-full max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left">{principles.map((item, i) => <motion.div
    key={item.title}
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: 0.24 + i * 0.06 }}
    className="pt-5 border-t-2 border-slate-200 hover:border-accent-10 transition-colors flex flex-col"
  ><span className="block text-xs font-semibold uppercase tracking-widest text-secondary-muted-30 mb-2">{`0${i + 1}`}</span><h2 className="text-xl font-semibold text-secondary-30 tracking-tight mb-2">{item.title}</h2><p className="text-sm text-secondary-muted-30 leading-relaxed">{item.description}</p></motion.div>)}</div></div></section>;
};
export default AboutHero;
