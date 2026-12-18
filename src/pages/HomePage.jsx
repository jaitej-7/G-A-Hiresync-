import { lazy, Suspense, useRef } from "react";
import { SEOHead } from "../components/common/SEOHead";
import { PageCTA } from "../components/common/PageCTA";
import { HeroAiInfrastructure } from "../components/blocks/hero-ai-infrastructure";
import { TrustedBy } from "../components/sections";
import { AgencyWorkflowSteps } from "../components/sections/AgencyWorkflowSteps";
import { CoreFeatureShowcase } from "../components/sections/CoreFeatureShowcase";
import { TestimonialsSection } from "../components/sections/TestimonialsSection";
const AiAgentsSection = lazy(() => import("../components/sections/AiAgentsSection"));
import Integrations from "../components/sections/Integrations";
// import { Pet } from "../components/DesktopPet/Pet";
const homeSchemas = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "G A Hiresync",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web, Cloud",
    "description": "Recruitment operating system connecting recruitment vendors, recruiters, enterprise talent teams, and candidates with calibrated scoring and zero-leak vaults.",
    "offers": {
      "@type": "AggregateOffer",
      "priceCurrency": "USD",
      "lowPrice": "49",
      "highPrice": "119",
      "offerCount": "3",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "priceCurrency": "USD",
        "billingIncrement": "monthly"
      }
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "G A Hiresync",
    "url": "https://gahiresync.com",
    "logo": "https://gahiresync.com/logo.png",
    "sameAs": [
      "https://www.linkedin.com/company/gahiresync",
      "https://twitter.com/gahiresync"
    ],
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "email": "sales@gahiresync.com",
        "contactType": "sales",
        "availableLanguage": ["English"]
      },
      {
        "@type": "ContactPoint",
        "email": "support@gahiresync.com",
        "contactType": "customer support",
        "availableLanguage": ["English"]
      }
    ]
  }
];
const HomePage = () => {
  const containerRef = useRef(null);
  return <main ref={containerRef} className="relative bg-transparent text-slate-900 overflow-x-clip"><SEOHead
    title="G A Hiresync | Recruitment Operating System for Vendors & Enterprises"
    description="Unify your entire recruitment lifecycle. G A Hiresync connects recruitment vendors, recruiters, enterprise talent teams, and candidates on one powerful platform."
    canonicalPath="/"
    keywords="RMS, Recruitment Vendor Software, Enterprise Hiring Platform, Talent Sourcing Automation, Recruiter Workspace, BGV Verification"
    jsonLd={homeSchemas}
  />{
    /* 1. Cinematic Hero Section (Above the Fold) */
  }<div className="relative z-10"><HeroAiInfrastructure /></div>{
    /* 2. Social Proof Band (Trusted By / Stats & Logos) */
  }<div className="relative z-20"><TrustedBy /></div>{
    /* 3. Figma Design: How G A Hiresync Works for Agencies (3-Step Section) */
  }<AgencyWorkflowSteps />{
    /* 4. Core Features / Benefits (Carousel Cards) */
  }<CoreFeatureShowcase />{
    /* 6. Social Proof (Deep-Dive Testimonials & Metrics) */
  }<Suspense fallback={<div className="h-[360px] bg-[#FAFAF9]" />}><AiAgentsSection /></Suspense><TestimonialsSection />{
    /* 7. Connected Ecosystem & Integrations */
  }<Integrations />{
    /* 8. Final Call to Action (Closing Hero with Friction Removal) */
  }<PageCTA
    badge="Enterprise Talent Infrastructure"
    title="Ready to automate your recruitment operations?"
    description="Join forward-thinking recruitment agencies and enterprise talent leaders accelerating candidate placement velocity with calibrated scoring and zero-leak vaults."
    primaryBtnText="Book Guided Demo"
    primaryBtnLink="/contact-us"
    secondaryBtnText="Sign up for free"
    secondaryBtnLink="/signup"
    frictionText="No credit card required, instant workspace setup, 100% private data isolation"
  />{/* <Pet /> */}</main>;
};
export default HomePage;
