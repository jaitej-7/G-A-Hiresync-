import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
const STORAGE_KEY = "gahiresync_cookie_consent";
export const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const consent = localStorage.getItem(STORAGE_KEY);
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);
  const handleAcceptAll = () => {
    localStorage.setItem(STORAGE_KEY, "accepted");
    setIsVisible(false);
  };
  const handleRejectAll = () => {
    localStorage.setItem(STORAGE_KEY, "rejected");
    setIsVisible(false);
  };
  const handleNecessaryOnly = () => {
    localStorage.setItem(STORAGE_KEY, "necessary");
    setIsVisible(false);
  };
  return <AnimatePresence>{isVisible && <motion.div
    initial={{ y: 80, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    exit={{ y: 80, opacity: 0 }}
    transition={{ duration: 0.3, ease: "easeOut" }}
    className="fixed bottom-5 left-5 right-5 sm:left-auto sm:right-6 sm:max-w-md z-50 bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-2xl p-5 shadow-[0_20px_50px_-10px_rgba(15,23,42,0.18)] text-slate-800"
    role="region"
    aria-label="Cookie consent banner"
  ><div className="flex items-start gap-4"><div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100"><Icon icon="solar:shield-check-bold-duotone" className="text-xl" /></div><div className="flex-1"><h4 className="text-sm font-bold text-slate-900 tracking-tight mb-1">
                                Privacy &amp; Cookie Preferences
                            </h4><p className="text-xs text-slate-600 leading-relaxed mb-4">
                                We use essential cookies to maintain secure sessions and evaluate aggregated platform traffic under GDPR &amp; CCPA guidelines. Learn more in our{" "}<Link to="/privacy-policy" className="text-blue-600 underline font-semibold hover:text-blue-700">
                                    Privacy Policy
                                </Link>.
                            </p><div className="flex flex-wrap items-center gap-2"><button
    onClick={handleNecessaryOnly}
    className="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors shadow-2xs cursor-pointer"
  >
                                    Accept Necessary Cookies
                                </button><button
    onClick={handleAcceptAll}
    className="px-3.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
  >
                                    Accept All
                                </button><button
    onClick={handleRejectAll}
    className="px-3.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
  >
                                    Reject All
                                </button></div></div></div></motion.div>}</AnimatePresence>;
};
export default CookieConsent;
