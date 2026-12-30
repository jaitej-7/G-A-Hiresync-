import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { Icon } from "@iconify/react";
import Logo from "../../assets/Logo/logo.svg";
import MegaMenu from "./MegaMenu";
import { menuData } from "../../data/menuData";
const Navbar = () => {
  const location = useLocation();
  const isContactPage = location.pathname === "/contact-us";
  const isPricingPage = location.pathname === "/pricing";
  const isAboutPage = location.pathname === "/about";
  const isCareersPage = location.pathname === "/careers" || location.pathname === "/jobs";
  const isFeaturesPage = location.pathname.startsWith("/features");
  const isSolutionsPage = location.pathname.startsWith("/solutions");
  const isResourcesPage = location.pathname.startsWith("/resources") || location.pathname === "/blog" || location.pathname === "/faqs";
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileExpandedSection, setMobileExpandedSection] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);
  const hoverTimeout = useRef(null);
  const handleMouseEnter = (menu) => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    if (menu !== null) {
      setActiveMenu(menu);
    } else {
      setActiveMenu(null);
    }
  };
  const handleMouseLeave = () => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    hoverTimeout.current = window.setTimeout(() => {
      setActiveMenu(null);
    }, 180);
  };
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveMenu(null);
    setMobileExpandedSection(null);
  }, [location]);
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveMenu(null);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
  return <nav
    className="fixed top-0 left-0 right-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-[#E5E7EB] transition-all duration-200"
    onMouseLeave={handleMouseLeave}
  ><div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 relative">{
    /* Brand Logo */
  }<Link
    to="/"
    className="flex items-center gap-3 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 rounded-lg"
    onClick={() => setIsMobileMenuOpen(false)}
    aria-label="G A Hiresync Home"
  ><img src={Logo} alt="G A Hiresync" className="h-6 sm:h-7 md:h-8 w-auto max-w-[160px] sm:max-w-none object-contain shrink-0" /></Link>{
    /* Desktop Navigation Links */
  }<div className="hidden lg:flex items-center gap-1 text-[13.5px] font-medium text-[#475467] relative z-10 min-w-0">{
    /* Features MegaMenu Trigger */
  }<div
    className="relative group"
    onMouseEnter={() => handleMouseEnter("platform")}
    onClick={() => setActiveMenu(activeMenu === "platform" ? null : "platform")}
  ><button
    className={`hover:text-[#101828] transition-colors flex items-center gap-1.5 px-4 py-1.5 rounded-lg cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001738]/40 ${activeMenu === "platform" || isFeaturesPage ? "bg-[#F1F5F9] text-[#101828] font-semibold" : "hover:bg-[#F8FAFC]"}`}
    aria-haspopup="true"
    aria-expanded={activeMenu === "platform"}
    aria-controls="mega-menu"
    aria-label="Features menu"
  ><span>Features</span><Icon
    icon="solar:alt-arrow-down-linear"
    width={12}
    height={12}
    className={`text-xs shrink-0 transition-transform duration-150 ${activeMenu === "platform" ? "rotate-180 text-[#101828]" : "text-[#667085]"}`}
  /></button></div>{
    /* Solutions MegaMenu Trigger */
  }<div
    className="relative group"
    onMouseEnter={() => handleMouseEnter("solutions")}
    onClick={() => setActiveMenu(activeMenu === "solutions" ? null : "solutions")}
  ><button
    className={`hover:text-[#101828] transition-colors flex items-center gap-1.5 px-4 py-1.5 rounded-lg cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001738]/40 ${activeMenu === "solutions" || isSolutionsPage ? "bg-[#F1F5F9] text-[#101828] font-semibold" : "hover:bg-[#F8FAFC]"}`}
    aria-haspopup="true"
    aria-expanded={activeMenu === "solutions"}
    aria-controls="mega-menu"
    aria-label="Solutions menu"
  ><span>Solutions</span><Icon
    icon="solar:alt-arrow-down-linear"
    width={12}
    height={12}
    className={`text-xs shrink-0 transition-transform duration-150 ${activeMenu === "solutions" ? "rotate-180 text-[#101828]" : "text-[#667085]"}`}
  /></button></div>{
    /* Resources MegaMenu Trigger */
  }<div
    className="relative group"
    onMouseEnter={() => handleMouseEnter("resources")}
    onClick={() => setActiveMenu(activeMenu === "resources" ? null : "resources")}
  ><button
    className={`hover:text-[#101828] transition-colors flex items-center gap-1.5 px-4 py-1.5 rounded-lg cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001738]/40 ${activeMenu === "resources" ? "bg-[#F1F5F9] text-[#101828] font-semibold" : "hover:bg-[#F8FAFC]"}`}
    aria-haspopup="true"
    aria-expanded={activeMenu === "resources"}
    aria-controls="mega-menu"
    aria-label="Resources menu"
  ><span>Resources</span><Icon
    icon="solar:alt-arrow-down-linear"
    width={12}
    height={12}
    className={`text-xs shrink-0 transition-transform duration-150 ${activeMenu === "resources" ? "rotate-180 text-[#101828]" : "text-[#667085]"}`}
  /></button></div>{
    /* Direct Links */
  }<Link
    to="/careers"
    className={`hover:text-[#101828] px-4 py-1.5 rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001738]/40 ${isCareersPage ? "text-[#101828] bg-[#F1F5F9] font-semibold" : "hover:bg-[#F8FAFC]"}`}
    onMouseEnter={() => handleMouseEnter(null)}
  ><span>Jobs Hub</span><span className="px-2 py-0.5 rounded-full bg-[#EFF6FF] text-xs font-semibold text-[#1D4ED8] leading-none">
                            Hiring
                        </span></Link><Link
    to="/pricing"
    className={`hover:text-[#101828] px-4 py-1.5 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001738]/40 ${isPricingPage ? "text-[#101828] bg-[#F1F5F9] font-semibold" : "hover:bg-[#F8FAFC]"}`}
    onMouseEnter={() => handleMouseEnter(null)}
  >
                        Pricing
                    </Link></div>{
    /* Desktop Action CTAs (Sign up, Log in & Request Demo) */
  }<div className="hidden lg:flex items-center gap-2 relative z-10 shrink-0"><a
    href="/app#signup"
    className="relative z-10 inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-[13.5px] font-medium text-[#475467] hover:text-[#101828] hover:bg-[#F8FAFC] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001738]/40"
  >
                        Sign up
                    </a><a
    href="/app#login"
    className="relative z-10 inline-flex items-center justify-center px-4 py-1.5 rounded-lg border border-[#E2E8F0] hover:border-[#CBD5E1] hover:bg-[#F8FAFC] text-[13.5px] font-medium text-[#344054] hover:text-[#101828] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001738]/40"
  >
                        Log in
                    </a><Link
    to="/contact-us"
    className="relative z-10 inline-flex items-center justify-center px-4 py-2 rounded-lg bg-accent-10 hover:bg-accent-hover-10 text-white text-[13.5px] font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-10/40"
  >
                        Request Demo
                    </Link></div>{
    /* Mobile / Tablet Menu Controls */
  }<div className="flex lg:hidden items-center gap-1.5 sm:gap-2 relative z-10 shrink-0"><Link
    to="/contact-us"
    className="hidden sm:inline-flex relative z-10 items-center justify-center px-4 py-1.5 rounded-lg bg-accent-10 hover:bg-accent-hover-10 text-white text-xs font-bold border border-slate-900/10 transition-colors shadow-2xs cursor-pointer whitespace-nowrap"
  >
                        Request Demo
                    </Link><a
    href="/app#login"
    className="relative z-10 px-3 sm:px-4 py-1.5 rounded-full border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap"
  >
                        Login
                    </a><button
    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
    className="relative z-10 p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
    aria-label="Toggle navigation menu"
    aria-expanded={isMobileMenuOpen}
  ><Icon icon={isMobileMenuOpen ? "solar:close-circle-linear" : "solar:hamburger-menu-linear"} width={24} height={24} className="text-2xl shrink-0" /></button></div>{
    /* Mega Menu Overlay */
  }{activeMenu && <div
    id="mega-menu"
    className="absolute left-1/2 -translate-x-1/2 top-full w-[calc(100vw-2.5rem)] max-w-6xl z-[60]"
    onMouseEnter={() => {
      if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    }}
    onMouseLeave={handleMouseLeave}
  ><MegaMenu
    isOpen={activeMenu !== null}
    activeMenu={activeMenu}
    onMouseEnter={() => {
      if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    }}
    onMouseLeave={handleMouseLeave}
  /></div>}</div>{
    /* Mobile Drawer Navigation */
  }{typeof document !== "undefined" && createPortal(
    <AnimatePresence>{isMobileMenuOpen && (
    <>
      <div
        className="lg:hidden fixed inset-0 top-16 bg-slate-950/30 z-[998]"
        onClick={() => setIsMobileMenuOpen(false)}
        aria-hidden="true"
      />
      <motion.div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        style={{ zIndex: 999 }}
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="lg:hidden fixed top-16 right-0 bottom-0 h-[calc(100vh-4rem)] w-full max-w-sm overflow-hidden border-l border-slate-200 bg-white shadow-none"
      ><div className="px-4 sm:px-6 py-4 sm:py-5 flex flex-col gap-2 h-full overflow-y-auto overscroll-contain">{
    /* Features Accordion */
  }<div className="flex flex-col border border-slate-100 rounded-2xl overflow-hidden bg-slate-50/50"><button
    onClick={() => setMobileExpandedSection(mobileExpandedSection === "platform" ? null : "platform")}
    className="flex items-center justify-between p-3.5 text-left font-semibold text-sm text-slate-900 cursor-pointer"
  ><div className="flex items-center gap-3"><Icon icon="solar:database-bold-duotone" className="text-lg text-slate-700" /><span>Features</span></div><Icon icon="solar:alt-arrow-down-linear" className={`transition-transform duration-200 text-xs ${mobileExpandedSection === "platform" ? "rotate-180" : ""}`} /></button><AnimatePresence>{mobileExpandedSection === "platform" && <motion.div
    initial={{ height: 0, opacity: 0 }}
    animate={{ height: "auto", opacity: 1 }}
    exit={{ height: 0, opacity: 0 }}
    className="px-3 pb-3 flex flex-col gap-1 border-t border-slate-200/60 pt-2"
  >{menuData.platform.items.map((item) => <Link
    key={item.slug}
    to={`/features/${item.slug}`}
    onClick={() => setIsMobileMenuOpen(false)}
    className="flex items-center justify-between p-3 rounded-xl hover:bg-white text-xs font-medium text-slate-700 transition-colors"
  ><span className="truncate">{item.title}</span><Icon icon="solar:arrow-right-linear" className="text-slate-400 text-xs" /></Link>)}</motion.div>}</AnimatePresence></div>{
    /* Solutions Accordion */
  }<div className="flex flex-col border border-slate-100 rounded-2xl overflow-hidden bg-slate-50/50"><button
    onClick={() => setMobileExpandedSection(mobileExpandedSection === "solutions" ? null : "solutions")}
    className="flex items-center justify-between p-3.5 text-left font-semibold text-sm text-slate-900"
  ><div className="flex items-center gap-3"><Icon icon="solar:buildings-3-bold-duotone" className="text-lg text-slate-700" /><span>Solutions by Role</span></div><Icon icon="solar:alt-arrow-down-linear" className={`transition-transform duration-200 text-xs ${mobileExpandedSection === "solutions" ? "rotate-180" : ""}`} /></button><AnimatePresence>{mobileExpandedSection === "solutions" && <motion.div
    initial={{ height: 0, opacity: 0 }}
    animate={{ height: "auto", opacity: 1 }}
    exit={{ height: 0, opacity: 0 }}
    className="px-3 pb-3 flex flex-col gap-1 border-t border-slate-200/60 pt-2"
  >{menuData.solutions.items.map((item) => <Link
    key={item.slug}
    to={`/solutions/${item.slug}`}
    onClick={() => setIsMobileMenuOpen(false)}
    className="flex items-center justify-between p-3 rounded-xl hover:bg-white text-xs font-medium text-slate-700 transition-colors"
  ><span>{item.title}</span>{item.badge && <span className="text-xs px-1.5 py-0.5 rounded-full bg-slate-200 text-slate-700 font-semibold">{item.badge}</span>}</Link>)}</motion.div>}</AnimatePresence></div>{
    /* Resources Accordion */
  }<div className="flex flex-col border border-slate-100 rounded-2xl overflow-hidden bg-slate-50/50"><button
    onClick={() => setMobileExpandedSection(mobileExpandedSection === "resources" ? null : "resources")}
    className="flex items-center justify-between p-3.5 text-left font-semibold text-sm text-slate-900"
  ><div className="flex items-center gap-3"><Icon icon="solar:notes-bold-duotone" className="text-lg text-slate-700" /><span>Resources</span></div><Icon icon="solar:alt-arrow-down-linear" className={`transition-transform duration-200 text-xs ${mobileExpandedSection === "resources" ? "rotate-180" : ""}`} /></button><AnimatePresence>{mobileExpandedSection === "resources" && <motion.div
    initial={{ height: 0, opacity: 0 }}
    animate={{ height: "auto", opacity: 1 }}
    exit={{ height: 0, opacity: 0 }}
    className="px-3 pb-3 flex flex-col gap-1 border-t border-slate-200/60 pt-2"
  ><Link to="/blog" onClick={() => setIsMobileMenuOpen(false)} className="p-3 rounded-xl hover:bg-white text-xs font-medium text-slate-700">
                                                Recruitment Blog
                                            </Link><Link to="/faqs" onClick={() => setIsMobileMenuOpen(false)} className="p-3 rounded-xl hover:bg-white text-xs font-medium text-slate-700">
                                                Frequently Asked Questions
                                            </Link></motion.div>}</AnimatePresence></div>{
    /* Direct Mobile Links */
  }<div className="grid grid-cols-2 gap-2 mt-1"><Link
    to="/careers"
    onClick={() => setIsMobileMenuOpen(false)}
    className="flex items-center justify-center gap-1.5 p-3 rounded-xl border border-blue-200 bg-blue-50/50 text-xs font-semibold text-blue-900 hover:bg-blue-50"
  ><Icon icon="solar:case-round-linear" className="text-base text-accent-10" /><span>Jobs Hub</span></Link><Link
    to="/pricing"
    onClick={() => setIsMobileMenuOpen(false)}
    className="flex items-center justify-center gap-1.5 p-3 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 hover:bg-slate-50"
  ><Icon icon="solar:bill-list-linear" className="text-base" /><span>Pricing</span></Link></div>{
    /* Mobile CTA Footer */
  }<div className="pt-4 mt-auto border-t border-slate-100 flex flex-col gap-3"><Link
    to="/contact-us"
    onClick={() => setIsMobileMenuOpen(false)}
    className="w-full bg-accent-10 hover:bg-accent-hover-10 text-white font-medium px-5 py-3 rounded-lg text-center text-sm shadow-sm transition-colors"
  >
                                    Request Demo
                                </Link><div className="grid grid-cols-2 gap-2"><a
    href="/app#signup"
    onClick={() => setIsMobileMenuOpen(false)}
    className="w-full text-center py-2.5 text-xs font-medium text-slate-700 border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors"
  >
                                        Sign up
                                    </a><a
    href="/app#login"
    onClick={() => setIsMobileMenuOpen(false)}
    className="w-full text-center py-2.5 text-xs font-medium text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
  >
                                        Log in
                                    </a></div></div></div></motion.div></>
    )}</AnimatePresence>,
    document.body
  )}</nav>;
};
export default React.memo(Navbar);
