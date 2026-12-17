import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import InteractiveCtaButton from "./InteractiveCtaButton";
export const PageCTA = ({
  badge = "Intelligent Recruitment Infrastructure",
  title,
  description,
  primaryBtnText = "Book Guided Demo",
  primaryBtnLink = "/contact-us",
  secondaryBtnText = "Sign up for free",
  secondaryBtnLink = "/signup",
  frictionText = "No credit card required \u2022 Instant workspace setup \u2022 100% private data isolation",
  className = ""
}) => {
  return <section className={`py-20 md:py-24 bg-white border-t border-slate-200/80 text-slate-900 relative overflow-hidden font-sans ${className}`}>{
    /* Subtle animated light sweep overlay */
  }<div className="absolute inset-0 -translate-x-[150%] hover:translate-x-[150%] bg-gradient-to-r from-transparent via-slate-100/60 to-transparent transition-transform duration-1000 ease-in-out pointer-events-none" /><div className="max-w-[960px] mx-auto px-6 relative z-10 flex flex-col items-start text-left sm:items-center sm:text-center">{
    /* Eyebrow label */
  }{badge && <span className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 inline-block">{badge}</span>}{
    /* Heading */
  }<h2 className="text-[36px] sm:text-[36px] lg:text-[44px] font-extrabold tracking-tight text-[#0B1120] mb-4 leading-[1.14] max-w-3xl">{title}</h2>{
    /* Description */
  }<p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal max-w-2xl mb-8">{description}</p>{
    /* CTA Button Pairing */
  }<div className="w-full sm:w-auto flex items-center justify-start sm:justify-center gap-3.5 flex-wrap sm:flex-nowrap">{
    /* Primary Interactive Button */
  }<div className="w-full sm:w-auto"><InteractiveCtaButton to={primaryBtnLink} fullWidth className="sm:w-auto">{primaryBtnText}</InteractiveCtaButton></div>{
    /* Secondary Button: Crisp Clean Border Outline Button */
  }<Link to={secondaryBtnLink} className="w-full sm:w-auto"><motion.button
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    transition={{ duration: 0.15, ease: "easeOut" }}
    className="w-full sm:w-auto px-6 py-3 rounded-full bg-white hover:bg-slate-50 text-slate-900 font-semibold text-sm border border-slate-300 hover:border-slate-800 transition-colors shadow-2xs flex items-center justify-center min-h-[46px] cursor-pointer"
  ><span>{secondaryBtnText}</span></motion.button></Link></div>{
    /* Friction removal disclaimer */
  }{frictionText && <div className="mt-6 flex items-center justify-start sm:justify-center gap-2 text-xs font-medium text-slate-500"><Icon icon="solar:shield-check-bold" className="text-emerald-500 text-sm" /><span>{frictionText}</span></div>}</div></section>;
};
export default PageCTA;
