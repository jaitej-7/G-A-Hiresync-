import { Link, useLocation } from "react-router-dom";
import { Icon } from "@iconify/react";
import { SEOHead } from "../components/common/SEOHead";
import InteractiveCtaButton from "../components/common/InteractiveCtaButton";

const ThankYouPage = () => {
  const location = useLocation();
  const mode = location.state?.mode || "message";
  const isCall = mode === "call";

  return (
    <main className="min-h-screen bg-neutral-50/70 pt-28 pb-20 px-4 sm:px-6">
      <SEOHead
        title="Thank You | G A Hiresync"
        description="Your request has been received. Explore G A Hiresync while our team prepares your personalized walkthrough."
        canonicalPath="/thank-you"
      />

      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-3xl border border-neutral-200/80 shadow-sm p-8 sm:p-12 text-center">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center mx-auto mb-6">
            <Icon icon="solar:check-circle-bold" className="text-3xl" />
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200 mb-4">
            {isCall ? "Callback Request Confirmed" : "Request Received"}
          </span>

          <h1 className="text-3xl sm:text-4xl font-semibold text-neutral-900 tracking-tight mb-3">
            Thank you for reaching out
          </h1>
          <p className="text-neutral-600 text-base max-w-xl mx-auto leading-relaxed mb-8">
            {isCall
              ? "Our recruitment specialist will call you at your preferred time slot within 1 business day."
              : "An advisor will review your workflow requirements and reply to your email within 24 hours."}
          </p>

          {/* Primary Conversion CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
            <InteractiveCtaButton to="/app#signup" size="lg" ariaLabel="Start Freemium Free for 1 Month">
              Start Freemium Free for 1 Month
            </InteractiveCtaButton>
            <Link
              to="/pricing"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-800 text-sm font-medium transition-colors"
            >
              Compare Plans &amp; Pricing
            </Link>
          </div>

          {/* What Happens Next + Value Links */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left border-t border-neutral-200/80 pt-8">
            <Link
              to="/ai-agents"
              className="p-4 rounded-2xl border border-neutral-200/80 hover:border-blue-300 hover:bg-blue-50/30 transition-all group"
            >
              <div className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">
                11 AI Copilots
              </div>
              <div className="text-sm font-semibold text-neutral-900 group-hover:text-blue-700 mb-1">
                Meet Our Agents
              </div>
              <p className="text-xs text-neutral-500">
                See how Sarathi, Drishti, Pratibha &amp; Samiksha automate screening.
              </p>
            </Link>

            <Link
              to="/careers"
              className="p-4 rounded-2xl border border-neutral-200/80 hover:border-blue-300 hover:bg-blue-50/30 transition-all group"
            >
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 mb-1">
                Live Mandates
              </div>
              <div className="text-sm font-semibold text-neutral-900 group-hover:text-blue-700 mb-1">
                Explore Jobs Hub
              </div>
              <p className="text-xs text-neutral-500">
                Browse verified enterprise roles with transparent CTC brackets.
              </p>
            </Link>

            <Link
              to="/features/jobs"
              className="p-4 rounded-2xl border border-neutral-200/80 hover:border-blue-300 hover:bg-blue-50/30 transition-all group"
            >
              <div className="text-xs font-bold uppercase tracking-wider text-purple-600 mb-1">
                Product Tour
              </div>
              <div className="text-sm font-semibold text-neutral-900 group-hover:text-blue-700 mb-1">
                Platform Capabilities
              </div>
              <p className="text-xs text-neutral-500">
                Walk through JD creation, sourcing vaults, and replacement SLAs.
              </p>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ThankYouPage;
