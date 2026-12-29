import { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { SEOHead } from "../components/common/SEOHead";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
import { menuData } from "../data/menuData";
import { PageCTA } from "../components/common/PageCTA";
import { CapabilitiesSidebar } from "../components/dynamic/CapabilitiesSidebar";
import { DynamicWidgetRouter } from "../components/dynamic/widgets/DynamicWidgetRouter";
import ComingSoonPage from "./ComingSoonPage";
import heroPage1 from "../assets/hero/features-page-1-hero.webp";
import heroPage2 from "../assets/hero/features-page-2-hero.webp";
import heroTeamBilling from "../assets/hero/team_billing_hero_mockup.webp";
import heroRecruitmentVendors from "../assets/hero/solution-recruitment-vendors.webp";
import heroEnterprises from "../assets/hero/solution-enterprises.webp";
import heroInterviewers from "../assets/hero/solution-interviewers.webp";
import scenicHorizonBg1 from "../assets/hero/scenic-horizon-bg.webp";
import scenicHorizonBg2 from "../assets/hero/scenic-horizon-bg-2.webp";
import scenicHorizonBg5 from "../assets/hero/scenic-horizon-bg-5.webp";
const SOLUTION_HERO_IMAGES = {
  "recruitment-vendors": heroRecruitmentVendors,
  "enterprises": heroEnterprises,
  "interviewers": heroInterviewers,
  "finance-accountants": heroTeamBilling
};
const SOLUTION_STAGE_BGS = {
  "recruitment-vendors": scenicHorizonBg2,
  "enterprises": scenicHorizonBg1,
  "interviewers": scenicHorizonBg5,
  "finance-accountants": scenicHorizonBg5
};
const SolutionPage = () => {
  const { slug } = useParams();
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [activeSection, setActiveSection] = useState(0);
  const sectionRefs = useRef([]);
  const allSolutions = [...menuData.solutions?.items || [], ...menuData.industries?.items || []];
  const solutionData = allSolutions.find((item) => item.slug === slug);
  const capabilities = solutionData?.capabilities || [];
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);
  useEffect(() => {
    if (!capabilities.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            setActiveSection(index);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );
    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });
    return () => observer.disconnect();
  }, [capabilities]);
  if (!solutionData) {
    return <ComingSoonPage title="Solution Not Found" description="The solution you are looking for does not exist." />;
  }
  const heroImage = slug && SOLUTION_HERO_IMAGES[slug] ? SOLUTION_HERO_IMAGES[slug] : heroPage1;
  const stageBg = slug && SOLUTION_STAGE_BGS[slug] ? SOLUTION_STAGE_BGS[slug] : scenicHorizonBg1;
  const headline = solutionData.headline || solutionData.title;
  const subheadline = solutionData.subheadline || solutionData.description;
  const stats = solutionData.stats || [];
  const workflowSteps = solutionData.workflowSteps || [];
  const featureCards = solutionData.featureCards || [];
  const faqs = solutionData.faqs || [];
  const handleSelectSection = (index) => {
    sectionRefs.current[index]?.scrollIntoView({ behavior: "smooth" });
  };
  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };
  return <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-slate-900 selection:text-white"><SEOHead
    title={solutionData.seoTitle || `${solutionData.title} | G A Hiresync Solutions`}
    description={solutionData.seoDescription || subheadline}
    canonicalPath={`/solutions/${slug || ""}`}
    keywords={`recruitment solution, ${solutionData.title}, staffing workflow, hiring automation`}
  />{
    /* 1. MINIMAL AMBIENT HERO SECTION */
  }<section className="relative pt-28 sm:pt-36 pb-16 md:pb-24 overflow-hidden bg-white border-b border-slate-200/80">{
    /* Top ambient glow wash dome */
  }<div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[500px] bg-gradient-to-b from-blue-50/70 via-slate-50/40 to-transparent rounded-full blur-[120px] pointer-events-none" /><div className="max-w-[1240px] mx-auto px-6 relative z-10 flex flex-col items-center text-center">{
    /* Role Pill Badge Removed */
  }{
    /* Bold Headline */
  }<motion.h1
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: 0.08 }}
    className="text-3xl sm:text-5xl md:text-6xl lg:text-[60px] tracking-[-0.015em] font-semibold text-slate-900 mb-6 leading-[1.14] max-w-4xl"
  >{headline}</motion.h1>{
    /* Subheadline Description */
  }<motion.p
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: 0.16 }}
    className="text-base md:text-lg text-slate-600 mb-9 font-normal leading-relaxed max-w-3xl mx-auto"
  >{subheadline}</motion.p>{
    /* Action CTA Buttons */
  }<motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: 0.22 }}
    className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-14 sm:mb-16"
  ><Link
    to="/contact-us"
    className="w-full sm:w-auto justify-center px-7 py-4 bg-accent-10 hover:bg-accent-hover-10 text-white font-semibold text-sm rounded-lg transition-all shadow-md hover:shadow-lg flex items-center gap-3 min-h-[46px]"
  ><span>Book Guided Walkthrough</span><span className="w-5 h-5 rounded-full bg-white/15 text-white flex items-center justify-center text-xs"><Icon icon="solar:arrow-right-linear" /></span></Link><a
    href="#platform-proof"
    className="hidden" aria-label="Explore Platform Proof"
  >
                            Explore Platform Proof
                        </a></motion.div>{
    /* Hero Image Showcase Frame */
  }<motion.div
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.55, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
    className="w-full max-w-5xl mx-auto overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-lg mb-16 sm:mb-20 bg-white"
  ><img
    src={heroImage}
    alt={solutionData.title}
    className="w-full max-h-[260px] sm:max-h-[420px] md:max-h-[540px] lg:max-h-[580px] object-cover object-top sm:object-center rounded-2xl sm:rounded-3xl"
    loading="eager"
  /></motion.div>{
    /* 3 Metric Cards Positioned Directly Below Hero Image */
  }{false && stats.length > 0 && <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 text-left">{stats.map((stat, i) => <motion.div
    key={i}
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
    className="p-6 sm:p-7 rounded-2xl bg-slate-50/70 border border-slate-200/80 hover:border-slate-300 hover:bg-slate-50 transition-all flex flex-col justify-between"
  ><div><div className="flex items-center justify-between mb-4"><span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border bg-blue-50 text-blue-700 border-blue-200/60">{stat.tag}</span><div className="w-8 h-8 rounded-lg flex items-center justify-center text-accent-10 bg-blue-50"><Icon icon="solar:shield-check-bold" className="text-base" /></div></div><div className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight mb-1">{stat.value}</div><div className="text-xs font-semibold text-slate-800 mb-2">{stat.label}</div></div><p className="text-xs text-slate-600 font-normal leading-relaxed">{stat.subtext}</p></motion.div>)}</div>}</div></section>{
    /* 2. PERSONA WORKFLOW JOURNEY: HOW IT WORKS FOR YOU */
  }{workflowSteps.length > 0 && <section className="py-20 sm:py-24 bg-white border-b border-slate-200/80"><div className="max-w-[1240px] mx-auto px-6 sm:px-8"><div className="max-w-2xl mb-14"><span className="hidden">
                                Daily Operations
                            </span><h2 className="text-[36px] sm:text-[36px] font-semibold text-slate-900 tracking-tight mb-4">
                                How G A Hiresync fits into your workflow
                            </h2><p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                                Clear execution from job intake to final placement and replacement tracking.
                            </p></div><div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">{workflowSteps.map((step, idx) => <div
    key={idx}
    className="p-7 sm:p-8 rounded-3xl bg-slate-50/70 border border-slate-200/80 hover:border-slate-300 transition-all flex flex-col justify-between"
  ><div><div className="flex items-center justify-between mb-6"><span className="text-2xl font-semibold text-slate-300">{step.step}</span><div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center text-slate-800 text-lg shadow-2xs"><Icon icon={step.icon} /></div></div><h3 className="text-lg font-bold text-slate-900 tracking-tight mb-2">{step.title}</h3><p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">{step.description}</p></div></div>)}</div></div></section>}{
    /* 3. PLATFORM PROOF: EXACT SPLIT STICKY SIDEBAR + INTERACTIVE STAGE COMPONENT AS SEEN IN THE FEATURES PAGE */
  }{capabilities.length > 0 && <div id="platform-proof" className="bg-[#FAFAF9] text-slate-900 flex relative w-full border-t border-b border-slate-200/80">{
    /* Left Sticky Sidebar Index */
  }<CapabilitiesSidebar
    capabilities={capabilities}
    activeSection={activeSection}
    onSelectSection={handleSelectSection}
  />{
    /* Right Content Area */
  }<div className="w-full lg:w-[70%]">{capabilities.map((cap, idx) => {
    const feature = featureCards[idx] || { heading: cap.title, headerTitle: solutionData.badge || "PLATFORM PROOF", bodyText: cap.description };
    return <div
      key={idx}
      ref={(el) => sectionRefs.current[idx] = el}
      data-index={idx}
      className="flex flex-col min-h-screen border-b border-slate-200 last:border-b-0"
    >{
      /* Top Text Area */
    }<div className="bg-white px-5 sm:px-8 lg:px-20 py-12 sm:py-16 lg:py-20 flex flex-col justify-center border-b border-slate-100"><div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">{feature.headerTitle || solutionData.title}</div><h2 className="text-[36px] lg:text-[36px] font-bold text-slate-900 mb-6 leading-[1.15] tracking-tight">{cap.title}</h2><p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-3xl">{cap.description}</p></div>{
      /* Bottom Widget Stage */
    }<div
      className="flex-1 p-0 bg-white flex items-stretch justify-center relative overflow-hidden"
    ><div className="w-full h-full flex justify-center items-stretch"><DynamicWidgetRouter feature={feature} cap={cap} /></div></div></div>;
  })}</div></div>}{
    /* 4. ROLE-SPECIFIC FAQS */
  }{faqs.length > 0 && <section className="py-20 sm:py-24 bg-slate-50/40 border-b border-slate-200/80"><div className="max-w-[860px] mx-auto px-6 sm:px-8"><div className="text-center max-w-xl mx-auto mb-14"><span className="hidden">
                                Common Questions
                            </span><h2 className="text-[36px] sm:text-[36px] font-semibold text-slate-900 tracking-tight">
                                Frequently asked by {solutionData.badge || "teams"}</h2></div><div className="space-y-4">{faqs.map((faq, idx) => {
    const isOpen = openFaqIndex === idx;
    return <div
      key={idx}
      className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden transition-all shadow-2xs"
    ><button
      onClick={() => toggleFaq(idx)}
      className="w-full py-5 px-6 sm:px-7 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
    ><span className="text-sm sm:text-base font-bold text-slate-900">{faq.question}</span><span className={`w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180 bg-slate-900 text-white" : ""}`}><Icon icon="solar:alt-arrow-down-linear" className="text-xs" /></span></button><AnimatePresence>{isOpen && <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="overflow-hidden"
    ><div className="px-6 sm:px-7 pb-6 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">{faq.answer}</div></motion.div>}</AnimatePresence></div>;
  })}</div></div></section>}{
    /* 5. STRATEGIC CONVERSION CTA */
  }<PageCTA
    badge={`${solutionData.title} Solution`}
    title={`Ready to streamline hiring as a ${solutionData.badge || "team"}?`}
    description="Experience transparent workflows, verified candidate ownership, and automated placement settlements."
    primaryBtnText="Book Guided Demo"
    primaryBtnLink="/contact-us"
    secondaryBtnText="Explore All Features"
    secondaryBtnLink="/features/jobs"
  /></div>;
};
export default SolutionPage;
