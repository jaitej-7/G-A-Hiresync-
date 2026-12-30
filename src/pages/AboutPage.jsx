import { SEOHead } from "../components/common/SEOHead";
import { PageCTA } from "../components/common/PageCTA";
import AboutHero from "../components/sections/about/AboutHero";
import AboutStory from "../components/sections/about/AboutStory";
import AboutTeam from "../components/sections/about/AboutTeam";
import AboutStats from "../components/sections/about/AboutStats";
const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "name": "About G A Hiresync",
  "description": "G A Hiresync streamlines recruitment by combining intelligent automation with deep industry expertise. Built for recruiters, perfected by engineers.",
  "url": "https://gahiresync.com/about",
  "publisher": {
    "@type": "Organization",
    "name": "G A Hiresync Inc.",
    "url": "https://gahiresync.com",
    "logo": "https://gahiresync.com/logo.png"
  }
};
const AboutPage = () => {
  return <div className="min-h-screen bg-white font-sans text-neutral-900 selection:bg-neutral-900 selection:text-white"><SEOHead
    title="About GA HireSync | Built by Recruiters for Recruiters"
    description="GA HireSync is an AI recruitment platform from GA Consulting Services, built to cut manual hiring work and keep people at the center."
    canonicalPath="/about"
    keywords="AI recruitment platform, recruitment software company, built by recruiters, GA Consulting Services, explainable AI hiring"
    jsonLd={aboutSchema}
  />{
    /* 1. HERO SECTION */
  }<AboutHero />{
    /* 2. OUR ORIGINS & STORY */
  }<AboutStory />{
    /* 3. THE TEAM */
  }<AboutTeam />{
    /* 4. STATS & PARTNERS */
  }<AboutStats />{
    /* Strategic Conversion CTA */
  }<PageCTA
    badge="Meet the Team & Mission"
    title="Where does your hiring slow down?"
    description="Tell us, and we will show you how the platform handles it."
    primaryBtnText="Book a guided demo"
    primaryBtnLink="/contact-us"
    secondaryBtnText="Explore careers"
    secondaryBtnLink="/careers"
  /></div>;
};
export default AboutPage;
