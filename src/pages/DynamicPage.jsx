import { useEffect, useState, useRef } from "react";
import { useParams, Navigate, useLocation } from "react-router-dom";
import { SEOHead } from "../components/common/SEOHead";
import { PageCTA } from "../components/common/PageCTA";
import { menuData, aiAgentsPageData, integrationsPageData } from "../data/menuData";
import { DynamicHero } from "../components/dynamic/DynamicHero";
import { CapabilitiesSidebar } from "../components/dynamic/CapabilitiesSidebar";
import { DynamicFaqSection } from "../components/dynamic/DynamicFaqSection";
import { DynamicWidgetRouter } from "../components/dynamic/widgets/DynamicWidgetRouter";
import scenicHorizonBg1 from "../assets/hero/scenic-horizon-bg.webp";
import scenicHorizonBg2 from "../assets/hero/scenic-horizon-bg-2.webp";
import scenicHorizonBg3 from "../assets/hero/scenic-horizon-bg-3.webp";
import scenicHorizonBg4 from "../assets/hero/scenic-horizon-bg-4.webp";
import scenicHorizonBg5 from "../assets/hero/scenic-horizon-bg-5.webp";
const FEATURE_STAGE_BGS = {
  "network": scenicHorizonBg1,
  "jobs": scenicHorizonBg2,
  "sourcing": scenicHorizonBg3,
  "screening": scenicHorizonBg4,
  "pipeline": scenicHorizonBg4,
  "billing": scenicHorizonBg5,
  "team-billing": scenicHorizonBg5,
  "dashboards": scenicHorizonBg4,
  // Fallbacks
  "job-studio": scenicHorizonBg2,
  "sourcing-vault": scenicHorizonBg3,
  "candidate-intelligence": scenicHorizonBg4,
  "recruitment-insights": scenicHorizonBg4,
  "vendor-finance-compliance": scenicHorizonBg5,
  "negotiations-finance": scenicHorizonBg5,
  "bgv-compliance": scenicHorizonBg1
};
const LEGACY_SLUG_MAP = {
  "team-billing": "billing",
  "dashboards": "pipeline",
  "job-studio": "jobs",
  "sourcing-vault": "sourcing",
  "candidate-intelligence": "screening",
  "recruitment-insights": "pipeline",
  "vendor-finance-compliance": "billing"
};
const DynamicPage = ({ type, forcedSlug }) => {
  const { slug: paramSlug } = useParams();
  const slug = forcedSlug || paramSlug;
  const location = useLocation();
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace("#", "");
    const t = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
    return () => clearTimeout(t);
  }, [location.hash, slug]);
  const [activeSection, setActiveSection] = useState(0);
  const sectionRefs = useRef([]);
  const isLegacySlug = Boolean(slug && LEGACY_SLUG_MAP[slug]);
  const safeType = type || "platform";
  const sectionData = menuData[safeType] || menuData.platform;
  let pageData = slug === "ai-agents" ? aiAgentsPageData : slug === "integrations" ? integrationsPageData : sectionData.items.find((item) => item.slug === slug);
  if (!pageData) {
    let found;
    for (const key in menuData) {
      found = menuData[key].items?.find((item) => item.slug === slug);
      if (found) break;
    }
    pageData = found;
  }
  const capabilities = pageData?.capabilities || [];
  const featureCards = pageData?.featureCards || [];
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
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace("#", "");
    const timer = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        const idx = Number(el.getAttribute("data-index"));
        if (!Number.isNaN(idx)) setActiveSection(idx);
      }
    }, 120);
    return () => clearTimeout(timer);
  }, [location.hash, slug]);
  if (isLegacySlug && slug) {
    return <Navigate to={`/features/${LEGACY_SLUG_MAP[slug]}`} replace />;
  }
  if (!pageData) {
    return <Navigate to="/features/jobs" replace />;
  }
  const handleSelectSection = (index) => {
    const target = sectionRefs.current[index];
    if (target) {
      const navOffset = 70;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };
  const stageBg = slug && FEATURE_STAGE_BGS[slug] ? FEATURE_STAGE_BGS[slug] : scenicHorizonBg1;
  return <div className="min-h-screen bg-white relative z-10 font-sans text-slate-900"><SEOHead
    title={pageData.seoTitle || `${pageData.title} | G A Hiresync Platform`}
    description={pageData.seoDescription || pageData.description || "Explore advanced recruitment capabilities with G A Hiresync's intelligent operating system."}
    canonicalPath={`/features/${slug || ""}`}
    keywords={`recruitment platform, ${pageData.title}, staffing software, hiring automation`}
  />{
    /* Hero Section */
  }<DynamicHero pageData={pageData} safeType={safeType} slug={slug} />{
    /* Anchor spacer */
  }<div id="explore" className="h-8 bg-white" />{
    /* Capabilities Section */
  }{capabilities.length > 0 && <div className="bg-[#FAFAF9] text-slate-900 flex relative w-full border-t border-slate-200/80">{
    /* Left Sticky Sidebar */
  }<CapabilitiesSidebar
    capabilities={capabilities}
    activeSection={activeSection}
    onSelectSection={handleSelectSection}
  />{
    /* Right Content Area */
  }<div className="w-full lg:w-[70%]">{capabilities.map((cap, idx) => {
    const feature = featureCards[idx];
    return <div
      key={idx}
      id={`feature-${idx}`}
      ref={(el) => sectionRefs.current[idx] = el}
      data-index={idx}
      className={`flex flex-col ${slug === "integrations" ? "" : "lg:min-h-screen"} border-b border-slate-200`}
    >{
      /* Top Text Area */
    }<div className="bg-white px-5 sm:px-8 lg:px-20 py-12 sm:py-16 flex flex-col justify-center border-b border-slate-100"><h2 className="text-[32px] font-semibold text-slate-900 mb-4 leading-[1.2] tracking-tight">{cap.title}</h2><p className="text-base text-slate-600 font-normal leading-relaxed max-w-3xl">{cap.description}</p>{(cap.howItWorks?.length > 0 || cap.whyTeamsUseIt?.length > 0) && (
      <div className="mt-5 space-y-3 max-w-3xl">
        {cap.howItWorks?.length > 0 && (
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1.5 text-xs text-slate-600">
            {cap.howItWorks.map((step, sIdx) => (
              <span key={sIdx} className="inline-flex items-baseline gap-1.5">
                <span className="font-mono text-[11px] font-semibold text-accent-10">0{sIdx + 1}</span>
                <span className="font-medium text-slate-900">{step.label}:</span>
                <span>{step.text}</span>
              </span>
            ))}
          </div>
        )}
        {cap.whyTeamsUseIt?.length > 0 && (
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1">
            {cap.whyTeamsUseIt.map((reason, rIdx) => (
              <span key={rIdx} className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                {reason}
              </span>
            ))}
          </div>
        )}
      </div>
    )}{slug === "integrations" && (
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl">
        <div className="bg-[#FAFAF9] border border-slate-200/80 rounded-xl p-4">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-600 block mb-1">Integration Status</span>
          <span className={`inline-block text-xs font-medium px-2.5 py-1 rounded-md ${cap.setupType === "Coming Soon" ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700"}`}>
            {cap.setupType || "Already Integrated"}
          </span>
        </div>
        <div className="bg-[#FAFAF9] border border-slate-200/80 rounded-xl p-4">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-400 block mb-1">How It Helps</span>
          <p className="text-xs text-slate-700 leading-relaxed">{cap.howItHelps}</p>
        </div>
      </div>
    )}</div>{
      /* Bottom Widget Stage */
    }{slug !== "integrations" && <div
      className="flex-1 p-0 bg-white flex items-stretch justify-center relative overflow-hidden"
    ><div className="w-full h-full flex justify-center items-stretch"><DynamicWidgetRouter feature={feature} cap={cap} /></div></div>}</div>;
  })}</div></div>}{
    /* FAQs Section */
  }<DynamicFaqSection faqs={pageData.faqs} />{
    /* Global Features CTA */
  }<PageCTA
    badge={`${pageData.title} Module`}
    title={`Scale your pipeline with ${pageData.title}`}
    description={pageData.ctaDescription || "See how G A Hiresync fits your team's recruitment workflow with a guided walkthrough."}
    primaryBtnText="Book Guided Demo"
    primaryBtnLink="/contact-us"
    secondaryBtnText="Start Free Trial"
    secondaryBtnLink="/signup"
  /></div>;
};
export default DynamicPage;
