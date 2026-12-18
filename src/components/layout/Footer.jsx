import React from "react";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import GAHireSyncWhiteLogo from "../../assets/Logo/ga-hiresync-white-footer.webp";
const Footer = () => {
  return <footer className="bg-[#060911] text-[#8997ac] border-t border-white/[0.08] pt-12 pb-10 sm:pt-16 sm:pb-14 font-sans relative overflow-hidden"><div className="max-w-[1240px] mx-auto px-4 sm:px-6 relative z-10">{
    /* ============================================================== */
  }{
    /* 1. TOP SECTION: 4 Full-Width Horizontal Navigation Columns     */
  }{
    /* Matching Figma node 4129:45069 NavigationColumns               */
  }{
    /* ============================================================== */
  }<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 pb-12 sm:pb-14 border-b border-white/[0.08]">{
    /* Column 1: Features (lg:col-span-4 / 330px width in Figma) */
  }<div className="lg:col-span-4"><h3 className="text-xs font-bold uppercase tracking-[0.08em] text-white mb-4">
                            FEATURES
                        </h3><ul className="flex flex-col gap-3 text-[13.5px] font-normal"><li><Link
    to="/features/jobs"
    className="text-[#8997ac] hover:text-white transition-colors"
  >
                                    Jobs &amp; AI Copilot
                                </Link></li><li><Link
    to="/features/sourcing"
    className="text-[#8997ac] hover:text-white transition-colors"
  >
                                    Talent Intelligence &amp; Resume Bank
                                </Link></li><li><Link
    to="/features/screening"
    className="text-[#8997ac] hover:text-white transition-colors"
  >
                                    Candidate Screening &amp; Evaluations
                                </Link></li><li><Link
    to="/features/pipeline"
    className="text-[#8997ac] hover:text-white transition-colors"
  >
                                    Pipeline, Interviews &amp; Analytics
                                </Link></li><li><Link
    to="/features/network"
    className="text-[#8997ac] hover:text-white transition-colors"
  >
                                    Agency–Client Network &amp; Comms
                                </Link></li><li><Link
    to="/features/billing"
    className="text-[#8997ac] hover:text-white transition-colors"
  >
                                    Post-Hire, Replacements &amp; Finance
                                </Link></li></ul></div>{
    /* Column 2: Solutions (lg:col-span-3 / 193px width in Figma) */
  }<div className="lg:col-span-3"><h3 className="text-xs font-bold uppercase tracking-[0.08em] text-white mb-4">
                            SOLUTIONS
                        </h3><ul className="flex flex-col gap-3 text-[13.5px] font-normal"><li><Link
    to="/solutions/recruitment-vendors"
    className="text-[#8997ac] hover:text-white transition-colors"
  >
                                    For Recruitment Vendors
                                </Link></li><li><Link
    to="/solutions/enterprises"
    className="text-[#8997ac] hover:text-white transition-colors"
  >
                                    For Enterprise Talent Teams
                                </Link></li><li><Link
    to="/solutions/finance-accountants"
    className="text-[#8997ac] hover:text-white transition-colors"
  >
                                    For Finance &amp; Commercial Operations
                                </Link></li></ul></div>{
    /* Column 3: Resources (lg:col-span-3 / 193px width in Figma) */
  }<div className="lg:col-span-3"><h3 className="text-xs font-bold uppercase tracking-[0.08em] text-white mb-4">
                            RESOURCES
                        </h3><ul className="flex flex-col gap-3 text-[13.5px] font-normal"><li><Link
    to="/blog"
    className="text-[#8997ac] hover:text-white transition-colors"
  >
                                    Recruitment Engineering Blog
                                </Link></li><li><Link
    to="/faqs"
    className="text-[#8997ac] hover:text-white transition-colors"
  >
                                    Knowledge Base & FAQs
                                </Link></li><li><Link
    to="/integrations"
    className="text-[#8997ac] hover:text-white transition-colors"
  >
                                    Integrations Directory
                                </Link></li><li><Link
    to="/pricing"
    className="text-[#8997ac] hover:text-white transition-colors"
  >
                                    Pricing
                                </Link></li></ul></div>{
    /* Column 4: Company (lg:col-span-2 / 193px width in Figma) */
  }<div className="lg:col-span-2"><h3 className="text-xs font-bold uppercase tracking-[0.08em] text-white mb-4">
                            COMPANY
                        </h3><ul className="flex flex-col gap-3 text-[13.5px] font-normal"><li><Link
    to="/careers"
    className="text-[#8997ac] hover:text-white transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
  ><span>Jobs Hub</span><span className="text-xs px-1.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-semibold border border-blue-400/30">
                                        Hiring
                                    </span></Link></li><li><Link
    to="/about"
    className="text-[#8997ac] hover:text-white transition-colors"
  >
                                    About Us
                                </Link></li><li><Link
    to="/ai-agents"
    className="text-[#8997ac] hover:text-white transition-colors"
  >
                                    AI Agents
                                </Link></li><li><Link
    to="/contact-us"
    className="text-[#8997ac] hover:text-white transition-colors"
  >
                                    Contact Us
                                </Link></li></ul></div></div>{
    /* ============================================================== */
  }{
    /* 2. BOTTOM SECTION: Brand / Social (Left) + Legal / Copyright (Right) */
  }{
    /* Matching Figma node 4129:45022 BrandColumn                     */
  }{
    /* ============================================================== */
  }<div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">{
    /* Left: Brand Identity, Attribution & Social Links (lg:col-span-6) */
  }<div className="lg:col-span-6 flex flex-col justify-start">{
    /* Official G A HireSync White Logo */
  }<div className="mb-4"><Link to="/" aria-label="G A Hiresync Home" className="inline-block group max-w-full"><img
    src={GAHireSyncWhiteLogo}
    alt="G A Hiresync"
    className="h-11 sm:h-14 md:h-16 w-auto max-w-full object-contain transition-transform group-hover:scale-105"
  /></Link></div>{
    /* Product Attribution: • */
  }<div className="flex flex-wrap items-center gap-1.5 text-xs text-[#94a3b8] mb-5"><span className="text-[#22d3ee] font-bold text-sm leading-none">•</span><span>A product by</span><strong className="text-[#e2e8f0] font-semibold">G . A . Consulting Services</strong></div>{
    /* Connect with us on Social Links */
  }<div><div className="text-xs font-bold uppercase tracking-[0.08em] text-[#94a3b8] mb-3">
                                Connect with us on
                            </div><div className="flex flex-wrap items-center gap-3"><a
    href="https://x.com/hiresyncga"
    target="_blank"
    rel="noreferrer"
    aria-label="X (Twitter)"
    title="Follow us on X"
    className="w-9 h-9 rounded-lg bg-[#0c1220] border border-white/[0.08] hover:border-white/30 text-[#94a3b8] hover:text-white flex items-center justify-center transition-all hover:scale-105"
  ><Icon icon="simple-icons:x" className="text-xs" /></a><a
    href="https://www.linkedin.com/company/106440537/"
    target="_blank"
    rel="noreferrer"
    aria-label="LinkedIn"
    title="Connect on LinkedIn"
    className="w-9 h-9 rounded-lg bg-[#0c1220] border border-white/[0.08] hover:border-white/30 text-[#94a3b8] hover:text-white flex items-center justify-center transition-all hover:scale-105"
  ><Icon icon="simple-icons:linkedin" className="text-xs" /></a><a
    href="https://www.instagram.com/gahiresync/"
    target="_blank"
    rel="noreferrer"
    aria-label="Instagram"
    title="Follow us on Instagram"
    className="w-9 h-9 rounded-lg bg-[#0c1220] border border-white/[0.08] hover:border-white/30 text-[#94a3b8] hover:text-white flex items-center justify-center transition-all hover:scale-105"
  ><Icon icon="simple-icons:instagram" className="text-xs" /></a><a
    href="https://www.facebook.com/profile.php?id=61574646366813"
    target="_blank"
    rel="noreferrer"
    aria-label="Facebook"
    title="Follow us on Facebook"
    className="w-9 h-9 rounded-lg bg-[#0c1220] border border-white/[0.08] hover:border-white/30 text-[#94a3b8] hover:text-white flex items-center justify-center transition-all hover:scale-105"
  ><Icon icon="simple-icons:facebook" className="text-xs" /></a><a
    href="https://www.youtube.com/@GAHireSync"
    target="_blank"
    rel="noreferrer"
    aria-label="YouTube"
    title="Watch on YouTube"
    className="w-9 h-9 rounded-lg bg-[#0c1220] border border-white/[0.08] hover:border-white/30 text-[#94a3b8] hover:text-white flex items-center justify-center transition-all hover:scale-105"
  ><Icon icon="simple-icons:youtube" className="text-xs" /></a></div></div></div>{
    /* Right: SubFooter - Legal Links & Copyright (lg:col-span-6) */
  }<div className="lg:col-span-6 flex flex-col items-start lg:items-center justify-center lg:border-l lg:border-white/[0.08] lg:pl-8 py-2">{
    /* Legal & Nav Links Row (Figma node 4129:45163) */
  }<div className="flex flex-wrap items-center justify-start lg:justify-center gap-x-6 gap-y-2 text-xs text-[#718096] mb-4"><Link to="/terms-and-conditions" className="hover:text-[#cbd5e1] transition-colors">
                                Terms of Service
                            </Link><Link to="/privacy-policy" className="hover:text-[#cbd5e1] transition-colors">
                                Privacy Policy
                            </Link><Link to="/cancellation-policy" className="hover:text-[#cbd5e1] transition-colors">
                                Cancellation Policy
                            </Link><Link to="/disclaimer" className="hover:text-[#cbd5e1] transition-colors">
                                Disclaimer
                            </Link><a
    href="/sitemap.xml"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-[#cbd5e1] transition-colors inline-flex items-center gap-1"
  ><span>Sitemap</span><span className="text-xs">↗</span></a></div>{
    /* Copyright Row (Figma node 4129:45178) */
  }<div className="text-xs text-[#718096] text-left lg:text-center">
                            <p className="text-xs text-[#94a3b8] mb-2">No credit card required, encrypted data vaults, 24/7 support.</p>© {(/* @__PURE__ */ new Date()).getFullYear()} G A Hiresync. All rights reserved.
                        </div></div></div></div></footer>;
};
export default React.memo(Footer);
