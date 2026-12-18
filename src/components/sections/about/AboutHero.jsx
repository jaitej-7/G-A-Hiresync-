import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";
import aboutHeroImage from "../../../assets/hero/about-hero.webp";
const stats = [
  {
    tag: "Velocity",
    tagColor: "bg-blue-50 text-blue-700 border-blue-200/60",
    value: "48 Hours",
    icon: "solar:bolt-bold",
    iconColor: "text-blue-600 bg-blue-50",
    description: "Average candidate placement turnaround time, down from 18 days on legacy setups."
  },
  {
    tag: "Productivity",
    tagColor: "bg-purple-50 text-purple-700 border-purple-200/60",
    value: "14+ Hrs",
    icon: "solar:clock-circle-bold",
    iconColor: "text-purple-600 bg-purple-50",
    description: "Saved per recruiter every week by eliminating manual resume indexing and email chase-ups."
  },
  {
    tag: "Precision",
    tagColor: "bg-emerald-50 text-emerald-700 border-emerald-200/60",
    value: "94% First-Pass Fit",
    icon: "solar:shield-check-bold",
    iconColor: "text-emerald-600 bg-emerald-50",
    description: "Hiring managers approve 9 out of 10 shortlists on the initial review round."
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
                    Hiring should be about human connection, not wrestling spreadsheets and manual data entry.
                    <br />
                    G A Hiresync replaces fragmented recruiting chaos with intelligent, explainable workflows.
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
  }<div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 text-left">{stats.map((stat, i) => <motion.div
    key={i}
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: 0.24 + i * 0.06 }}
    className="pt-5 border-t-2 border-slate-200 hover:border-accent-10 transition-colors flex flex-col justify-between"
  ><div><span className="block text-xs font-semibold uppercase tracking-widest text-secondary-muted-30 mb-2">{`0${i + 1} / ${stat.tag}`}</span><div className="text-3xl font-semibold text-secondary-30 tracking-tight tabular-nums mb-2">{stat.value}</div></div><p className="text-secondary-muted-30 leading-relaxed">{stat.description}</p></motion.div>)}</div></div></section>;
};
export default AboutHero;
