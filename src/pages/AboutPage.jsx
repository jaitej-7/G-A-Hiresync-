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
    title="About Us | G A Hiresync Leadership & Origins"
    description="G A Hiresync streamlines recruitment by combining intelligent automation with deep industry expertise. Built for recruiters, perfected by engineers."
    canonicalPath="/about"
    keywords="about hiresync, recruitment software leadership, staffing platform team, talent intelligence history"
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
    title="Ready to build the future of recruitment with us?"
    description="Whether you're an enterprise talent acquisition team or a premier recruitment vendor, discover how G A Hiresync can transform your hiring speed."
    primaryBtnText="Book Guided Demo"
    primaryBtnLink="/contact-us"
    secondaryBtnText="Explore Careers & Team"
    secondaryBtnLink="/contact-us"
  /></div>;
};
export default AboutPage;
