import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";
const protectionPillars = [
  {
    step: "01",
    tag: "Predictive Retention",
    tagStyle: "bg-blue-50 text-blue-700 border-blue-200/70",
    icon: "solar:graph-up-bold-duotone",
    iconBg: "bg-blue-50 text-blue-600",
    title: "Joining Probability Agent",
    subtitle: "Predict offer-dropout risk before start day.",
    explanation: "When a candidate accepts an offer with a 30-to-90-day notice period, our AI analyzes engagement patterns and candidate signals to estimate actual joining likelihood\u2014alerting recruiters early to run proactive retention check-ins or activate backup pipelines.",
    link: "/features/screening",
    linkLabel: "Explore Predictive Agents"
  },
  {
    step: "02",
    tag: "Pre-Joining Governance",
    tagStyle: "bg-purple-50 text-purple-700 border-purple-200/70",
    icon: "solar:verified-check-bold-duotone",
    iconBg: "bg-purple-50 text-purple-600",
    title: "Candidate Reconfirmations",
    subtitle: "Scheduled checkpoints during notice periods.",
    explanation: "Replace ad-hoc follow-ups with structured Candidate Reconfirmation checkpoints between offer acceptance and joining day. Recruiters log verified commitment statuses and surface candidate hesitation weeks before a costly no-show.",
    link: "/features/pipeline",
    linkLabel: "See Pipeline Controls"
  },
  {
    step: "03",
    tag: "Guarantee Protection",
    tagStyle: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
    icon: "solar:shield-check-bold-duotone",
    iconBg: "bg-emerald-50 text-emerald-600",
    title: "Replacement Tracking & Reopen Jobs",
    subtitle: "Operationalize post-hire warranty SLAs.",
    explanation: "If a newly joined hire resigns within the agreed guarantee window, clients submit a tracked Replacement Request tied directly to the agency's T&C. Teams reopen the original job specification in one click without rebuilding requirements from scratch.",
    link: "/features/billing",
    linkLabel: "Explore Replacements & Finance"
  }
];
export const PostHireAndCollaborationSection = () => {
  return <section className="py-20 lg:py-24 bg-white text-slate-900 border-t border-slate-200/80 relative overflow-hidden">{
    /* Subtle top ambient wash */
  }<div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[360px] bg-gradient-to-b from-slate-50 to-transparent rounded-full blur-3xl pointer-events-none" /><div className="max-w-[1240px] mx-auto px-6 lg:px-8 relative z-10">{
    /* Section Header */
  }<div className="max-w-3xl mx-auto text-center mb-14 lg:mb-16"><div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/70 text-emerald-700 text-xs font-semibold uppercase tracking-widest mb-4"><Icon icon="solar:shield-check-bold" className="text-sm" /><span>Beyond Offer Acceptance</span></div><h2 className="text-[36px] sm:text-[36px] font-extrabold tracking-tight text-slate-900 mb-5 leading-[1.15]">
                        Post-Offer &amp; Post-Hire Protection
                    </h2><p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                        Most recruitment platforms stop at “Offer Accepted.” G A Hiresync protects the entire stretch from offer sign-off through joining day and the post-hire replacement window.
                    </p></div>{
    /* 3 Detailed Post-Hire Cards */
  }<div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">{protectionPillars.map((item, idx) => <motion.div
    key={item.title}
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.45, delay: idx * 0.08 }}
    className="bg-slate-50/70 hover:bg-white rounded-3xl p-7 sm:p-8 border border-slate-200/80 hover:border-slate-300 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
  ><div><div className="flex items-center justify-between mb-6"><span className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${item.tagStyle}`}>{item.tag}</span><div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl ${item.iconBg}`}><Icon icon={item.icon} /></div></div><div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                                    Stage {item.step}</div><h3 className="text-xl font-extrabold text-slate-900 tracking-tight mb-1.5">{item.title}</h3><p className="text-xs font-semibold text-slate-700 mb-3">{item.subtitle}</p><p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-6">{item.explanation}</p></div><Link
    to={item.link}
    className="pt-4 border-t border-slate-200/70 text-xs font-bold text-slate-900 hover:text-blue-600 transition-colors flex items-center justify-between"
  ><span>{item.linkLabel}</span><Icon icon="solar:arrow-right-linear" className="text-sm" /></Link></motion.div>)}</div>{
    /* 2 Companion Collaboration & Public Access Cards */
  }<div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">{
    /* Card A: Real-Time In-App Chat & Integrated Ticketing */
  }<div className="rounded-3xl p-7 sm:p-8 bg-white border border-slate-200/90 shadow-2xs flex flex-col justify-between"><div><div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl"><Icon icon="solar:chat-round-dots-bold-duotone" /></div><div><span className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
                                        Contextual Communication
                                    </span><h3 className="text-lg font-extrabold text-slate-900 tracking-tight">
                                        Real-Time In-App Chat &amp; Support Ticketing
                                    </h3></div></div><p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                                Keep candidate clarifications, notice-period discussions, and billing questions linked inside HireSync instead of scattered across WhatsApp or email threads. Built-in internal and external Support Ticketing routes operational issues cleanly with full resolution history.
                            </p></div><Link
    to="/features/network"
    className="text-xs font-bold text-slate-900 hover:text-blue-600 transition-colors inline-flex items-center gap-1.5"
  ><span>Explore Collaboration Tools</span><Icon icon="solar:arrow-right-linear" /></Link></div>{
    /* Card B: Public Job Board & Zero-Login Shared Views */
  }<div className="rounded-3xl p-7 sm:p-8 bg-white border border-slate-200/90 shadow-2xs flex flex-col justify-between"><div><div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-xl"><Icon icon="solar:share-circle-bold-duotone" /></div><div><span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                                        Inbound &amp; Executive Sharing
                                    </span><h3 className="text-lg font-extrabold text-slate-900 tracking-tight">
                                        Public Job Board &amp; Zero-Login Shared Views
                                    </h3></div></div><p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                                Publish open roles directly to the Public Job Board for frictionless inbound applications, and generate secure, zero-login Shared Views so busy executives can review curated candidate shortlists without logging into a full dashboard.
                            </p></div><Link
    to="/careers"
    className="text-xs font-bold text-slate-900 hover:text-indigo-600 transition-colors inline-flex items-center gap-1.5"
  ><span>Open Public Job Board</span><Icon icon="solar:arrow-right-linear" /></Link></div></div></div></section>;
};
export default PostHireAndCollaborationSection;
