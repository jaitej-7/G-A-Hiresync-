import { Suspense, lazy, useEffect, useState } from "react";
import { Routes, Route, useLocation, useParams, Navigate, Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import Lenis from "lenis";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/layout/ScrollToTop";
import SceneLayout from "./components/layout/SceneLayout";
import HomePage from "./pages/HomePage";
const JobBoardPage = lazy(() => import("./pages/JobBoardPage"));
const JobDetailPage = lazy(() => import("./pages/JobDetailPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ContactUsPage = lazy(() => import("./pages/ContactUsPage"));
const ThankYouPage = lazy(() => import("./pages/ThankYouPage"));
const FAQsPage = lazy(() => import("./pages/FAQsPage"));
const PricingPage = lazy(() => import("./pages/PricingPage"));
const CheckoutPage = lazy(() => import("./pages/CheckoutPage"));
const StandalonePlansPage = lazy(() => import("./pages/StandalonePlansPage"));
const ComingSoonPage = lazy(() => import("./pages/ComingSoonPage"));
const DynamicPage = lazy(() => import("./pages/DynamicPage"));
const SolutionPage = lazy(() => import("./pages/SolutionPage"));
const ResourcePage = lazy(() => import("./pages/ResourcePage"));
const BlogPage = lazy(() => import("./pages/BlogPage"));
const BlogPostPage = lazy(() => import("./pages/BlogPostPage"));
const PrivacyPolicyPage = lazy(() => import("./pages/PrivacyPolicyPage"));
const TermsConditionsPage = lazy(() => import("./pages/TermsConditionsPage"));
const CancellationPolicyPage = lazy(() => import("./pages/CancellationPolicyPage"));
const DisclaimerPage = lazy(() => import("./pages/DisclaimerPage"));
const ComparePage = lazy(() => import("./pages/ComparePage"));
const IntegrationsPage = lazy(() => import("./pages/IntegrationsPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));
import { AIChatBot } from "./components/ui/AIChatBot";
import AnimatedBackground from "./components/ui/AnimatedBackground";
import CookieConsent from "./components/common/CookieConsent";
const AnimatedCursor = lazy(() => import("./components/ui/AnimatedCursor"));
const ParticlesCanvas = lazy(() => import("./components/ui/ParticlesCanvas"));
const LoadingScreen = () => <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#030712]"><div className="w-10 h-10 border-2 border-slate-700 border-t-cyan-400 rounded-full animate-spin" /></div>;
const PlatformRedirect = () => {
  const { slug } = useParams();
  return <Navigate to={`/features/${slug}`} replace />;
};
const App = () => {
  const location = useLocation();
  const isComingSoonPage = location.pathname === "/coming-soon" || location.pathname === "/plans";
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      // Exponential deceleration
      orientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5
    });
    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsFooterVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, [location.pathname]);
  return <SceneLayout
    backgroundLayer={<AnimatedBackground />}
    uiLayer={<><ScrollToTop />{!isComingSoonPage && <Navbar />}<main className="flex-grow"><Suspense fallback={<LoadingScreen />}><Routes><Route path="/" element={<HomePage />} /><Route path="/careers" element={<JobBoardPage />} /><Route path="/careers/:id" element={<JobDetailPage />} /><Route path="/jobs/:id" element={<Navigate to="/careers" replace />} /><Route path="/jobs" element={<Navigate to="/careers" replace />} /><Route path="/careers/jobs" element={<Navigate to="/careers" replace />} /><Route path="/about" element={<AboutPage />} /><Route path="/ai-agents" element={<DynamicPage forcedSlug="ai-agents" />} /><Route path="/contact-us" element={<ContactUsPage />} /><Route path="/faqs" element={<FAQsPage />} /><Route path="/blog" element={<BlogPage />} /><Route path="/blog/:slug" element={<BlogPostPage />} /><Route path="/pricing" element={<PricingPage />} /><Route path="/plans" element={<StandalonePlansPage />} /><Route path="/checkout" element={<CheckoutPage />} /><Route path="/integrations" element={<ComingSoonPage />} /><Route path="/features" element={<Navigate to="/features/jobs" replace />} /><Route path="/coming-soon" element={<ComingSoonPage />} /><Route path="/features/:slug" element={<DynamicPage type="platform" />} /><Route path="/platform/:slug" element={<PlatformRedirect />} /><Route path="/solutions/:slug" element={<SolutionPage />} /><Route path="/industries/:slug" element={<SolutionPage />} /><Route path="/resources/:slug" element={<ResourcePage />} /><Route path="/compare" element={<Navigate to="/features/screening" replace />} /><Route path="/compare/:slug" element={<Navigate to="/features/screening" replace />} /><Route path="/book-demo" element={<Navigate to="/contact-us" replace />} />{
      /* Redirects for auth routes to DashboardApp */
    }<Route path="/login" element={<Navigate to="/app#login" replace />} /><Route path="/signup" element={<Navigate to="/app#signup" replace />} /><Route path="/agency-onboarding" element={<Navigate to="/app#agency-onboarding" replace />} /><Route path="/client-onboarding" element={<Navigate to="/app#client-onboarding" replace />} /><Route path="/showcase" element={<Navigate to="/app#showcase" replace />} />{
      /* Policy pages */
    }<Route path="/privacy-policy" element={<PrivacyPolicyPage />} /><Route path="/thank-you" element={<ThankYouPage />} /><Route path="/terms-and-conditions" element={<TermsConditionsPage />} /><Route path="/cancellation-policy" element={<CancellationPolicyPage />} /><Route path="/disclaimer" element={<DisclaimerPage />} />{
      /* Catch-all fallback */
    }<Route path="*" element={<NotFoundPage />} /></Routes></Suspense></main>{!isComingSoonPage && <Footer />}{!isComingSoonPage && !isFooterVisible && <Link to="/contact-us" className="fixed left-5 bottom-5 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-accent-10 hover:bg-accent-hover-10 text-white text-xs font-medium shadow-lg transition-colors"><Icon icon="solar:calendar-linear" width={16} height={16} className="text-base shrink-0" /><span>Book Demo</span></Link>}{!isComingSoonPage && <AIChatBot />}{!isComingSoonPage && <CookieConsent />}</>}
  />;
};
export default App;
