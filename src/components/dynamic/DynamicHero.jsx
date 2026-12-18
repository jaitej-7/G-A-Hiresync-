import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import InteractiveCtaButton from "../common/InteractiveCtaButton";
import heroPage1 from "../../assets/hero/features-page-1-hero.webp";
import aiAgentsHeroImg from "../../assets/hero/ai-agents-hero.webp";
import heroPage2 from "../../assets/hero/features-page-2-hero.webp";
import heroPage3 from "../../assets/hero/features-page-3-hero.webp";
import heroPage4 from "../../assets/hero/features-page-4-hero.webp";
import heroTeamBilling from "../../assets/hero/team_billing_hero_mockup.webp";
import heroPipelineMockup from "../../assets/hero/pipeline-hero.webp";
import heroBillingMockup from "../../assets/hero/billing-hero.webp";
import heroNetworkMockup from "../../assets/hero/network-hero.webp";
const FEATURE_HERO_IMAGES = {
  "ai-agents": aiAgentsHeroImg,
  "network": heroNetworkMockup,
  "jobs": heroPage1,
  "sourcing": heroPage2,
  "screening": heroPage3,
  "pipeline": heroPipelineMockup,
  "billing": heroBillingMockup,
  "dashboards": heroPage4,
  "team-billing": heroTeamBilling,
  // Fallbacks
  "job-studio": heroPage1,
  "sourcing-vault": heroPage2,
  "candidate-intelligence": heroPage3,
  "recruitment-insights": heroPage4,
  "vendor-finance-compliance": heroTeamBilling,
  "negotiations-finance": heroTeamBilling,
  "bgv-compliance": heroPage1
};
export const DynamicHero = ({ pageData, safeType, slug }) => {
  const showHeroImage = slug !== "integrations";
  const heroImage = slug && FEATURE_HERO_IMAGES[slug] ? FEATURE_HERO_IMAGES[slug] : heroPage1;
  return <section className="relative pt-28 sm:pt-36 pb-16 md:pb-24 overflow-hidden bg-white border-b border-slate-200/80"><div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[500px] bg-gradient-to-b from-blue-50/70 via-slate-50/40 to-transparent rounded-full blur-[120px] pointer-events-none" /><div className="max-w-[1240px] mx-auto px-6 relative z-10 flex flex-col items-center text-center"><motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 mb-5 shadow-2xs"
  ><Icon icon={pageData.icon} className="text-sm text-slate-900" /><span>{safeType === "industries" ? "Industry Solution" : "Platform Capability"}</span></motion.div><motion.h1
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: 0.08 }}
    className="text-3xl sm:text-5xl md:text-6xl lg:text-[62px] tracking-[-0.035em] font-semibold text-slate-900 mb-5 leading-[1.12] max-w-4xl"
  >{pageData.title}</motion.h1><motion.p
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: 0.16 }}
    className="text-base md:text-lg text-slate-600 mb-8 font-normal leading-relaxed max-w-2xl mx-auto"
  >{pageData.description}</motion.p><motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: 0.22 }}
    className="flex flex-row items-center justify-center gap-4 mb-12 sm:mb-16"
  ><InteractiveCtaButton
    to="/contact-us"
    size="md"
    className="text-xs uppercase tracking-wider min-h-[44px]"
  >
            Book Guided Demo
          </InteractiveCtaButton>{showHeroImage && <a
    href="#explore"
    className="px-6 py-3 bg-white text-slate-800 border border-slate-300 hover:border-slate-800 font-medium text-xs rounded-lg transition-colors shadow-2xs min-h-[44px] flex items-center"
  >
            Explore platform
          </a>}</motion.div>{showHeroImage && <motion.div
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.55, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
    className="w-full max-w-5xl mx-auto overflow-hidden rounded-2xl sm:rounded-3xl shadow-lg border border-slate-200/80 bg-white"
  ><img
    src={heroImage}
    alt={pageData.title}
    className={`w-full ${slug === "team-billing" ? "object-contain max-h-[300px] sm:max-h-[440px] md:max-h-[580px] p-2 sm:p-4 bg-slate-50/40" : "max-h-[260px] sm:max-h-[420px] md:max-h-[540px] lg:max-h-[580px] object-cover object-top sm:object-center"} rounded-2xl sm:rounded-3xl`}
  /></motion.div>}</div></section>;
};

export default DynamicHero;
