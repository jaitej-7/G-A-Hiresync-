import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";
import { SEOHead } from "../components/common/SEOHead";
import { PageCTA } from "../components/common/PageCTA";
const PricingPage = () => {
  const [isYearly, setIsYearly] = useState(true);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const plans = [
    {
      name: "Freemium",
      price: "0",
      billingPeriod: "/mo",
      billingSubtext: "Free forever, 50 AI credits / mo",
      description: "Solo recruiters & early-stage teams testing the OS.",
      features: [
        "Up to 2 team seats & 2 active jobs",
        "Basic Candidate Pipeline & Resume Bank (up to 250 resumes)",
        "50 AI credits / mo (try Generative JD & Smart Search)",
        "Standard Email notifications",
        "Upgrade or buy Top-Up Packs anytime without losing data"
      ],
      cta: "Start Free",
      ctaLink: "/app#signup",
      highlight: false
    },
    {
      name: "Starter",
      price: isYearly ? "3,999" : "4,999",
      billingPeriod: "/seat/mo",
      billingSubtext: isYearly ? "billed annually, 500 AI credits / mo" : "billed monthly, 500 AI credits / mo",
      description: "Built for boutique agencies & small hiring teams (up to 5 seats).",
      features: [
        "Up to 5 team seats & 10 active jobs",
        "Core Pipeline, Centralized Resume Bank & Automatic Deduplication",
        "Generative JD & PDF/Word JD Parsing",
        "Plain-English Smart Search",
        "In-App Support Ticketing & Real-Time Chat"
      ],
      cta: "Start 14-Day Trial",
      ctaLink: "/app#signup",
      highlight: false
    },
    {
      name: "Professional",
      badge: "Most Popular",
      price: isYearly ? "9,999" : "12,499",
      billingPeriod: "/seat/mo",
      billingSubtext: isYearly ? "billed annually, 2,500 AI credits / mo" : "billed monthly, 2,500 AI credits / mo",
      description: "Scaling staffing agencies & multi-client teams.",
      features: [
        "Unlimited active jobs & client organizations",
        "All 6 Role Portals (Agency, Client, Recruiter, Interviewer, Candidate, Accountant)",
        "Manager & Bulk AI Credit Allotment",
        "AI Fitment, Joining Probability, Rejection Analysis & LinkedIn Sourcing",
        "Agency–Client T&C Management, Edit Requests & Multi-Role Invoicing",
        "Candidate Reconfirmations & Replacement SLA Tracking"
      ],
      cta: "Start 14-Day Free Trial",
      ctaLink: "/app#signup",
      highlight: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      billingPeriod: "",
      billingSubtext: "Annual contract, Custom AI credit pools",
      description: "Enterprise talent orgs & high-volume vendor networks.",
      features: [
        "Dedicated isolated Talent Vault & custom data retention",
        "Custom AI credit pools & Corporate PO billing",
        "SSO / SAML & custom ATS / HRIS webhooks",
        "Public Job Board & Zero-Login Shared Views",
        "Hiring Funnel Drop-Off & QBR Analytics",
        "Dedicated Customer Success Manager"
      ],
      cta: "Contact Enterprise Sales",
      ctaLink: "/contact-us",
      highlight: false
    }
  ];
  const pricingFaqs = [
    {
      question: "Can I switch plans or cancel at any time?",
      answer: "Yes, absolutely. You can upgrade, downgrade, or cancel your subscription at any time directly from your billing settings. Upgrades take effect immediately, while downgrades and cancellations take effect at the end of your current billing cycle."
    },
    {
      question: "How does Credit-Based AI Billing work?",
      answer: "G A Hiresync uses transparent, pay-as-you-use AI credits across generative JDs, resume comparison, and predictive agents. Agency managers can allot or bulk-allot AI credits across recruiters while tracking exact token/credit consumption in real time."
    },
    {
      question: "How does the 14-day free trial work?",
      answer: "The Professional tier comes with a complete 14-day risk-free trial. You get full access to AI copilot workflows, predictive agents, dedicated Interviewer/Accountant portals, and T&C management with zero upfront commitment."
    },
    {
      question: "What payment methods and currencies do you support?",
      answer: "We process secure subscription and AI credit payments via Razorpay (supporting major credit/debit cards, UPI, and netbanking). For Enterprise agreements, we also support bank wire transfers and corporate Purchase Orders (PO) with custom payment terms."
    },
    {
      question: "Are there any hidden onboarding or setup fees?",
      answer: "None. All listed prices are completely transparent with zero setup fees, activation charges, or surprise data export costs. Enterprise custom deployments include dedicated onboarding assistance at no extra cost."
    }
  ];
  const pricingSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "G A Hiresync Platform Subscription",
    "description": "Transparent SaaS pricing for AI recruitment infrastructure, vendor collaboration vaults, and automated screening.",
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
  };
  return <div className="min-h-screen bg-neutral-50/70 font-sans text-neutral-900"><SEOHead
    title="Transparent SaaS Pricing | G A Hiresync"
    description="Predictable subscription plans for boutique staffing agencies and enterprise talent teams. 14-day risk-free trial, zero hidden fees."
    canonicalPath="/pricing"
    keywords="recruitment software pricing, ATS cost, AI sourcing pricing, recruiter workspace plans"
    jsonLd={pricingSchema}
  />{
    /* ============================================================== */
  }{
    /* PRICING HEADER & TIERS SECTION                                 */
  }{
    /* ============================================================== */
  }<section className="pt-28 md:pt-32 pb-20 px-6"><div className="max-w-[1200px] mx-auto">{
    /* Header */
  }<div className="flex flex-col items-center text-center mb-16 w-full"><motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-neutral-200/90 bg-white text-[11px] font-bold text-neutral-700 uppercase tracking-widest mb-6 shadow-2xs mx-auto"
  ><span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                            Predictable & Transparent Pricing
                        </motion.div><motion.h1
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.08 }}
    className="text-4xl md:text-5xl font-extrabold tracking-tight text-neutral-900 mb-5 leading-[1.15] max-w-3xl mx-auto"
  >
                            Transparent pricing for <br /><span className="text-blue-600">
                                modern recruitment teams
                            </span></motion.h1><motion.p
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.16 }}
    className="text-neutral-600 max-w-xl mx-auto text-base md:text-lg leading-relaxed text-center"
  >
                            Choose the plan that fits your recruitment velocity. All plans include automated candidate scoring and zero setup fees.
                        </motion.p>{
    /* Monthly / Yearly Billing Toggle */
  }<motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.22 }}
    className="flex items-center justify-center gap-3.5 mt-8 select-none"
  ><span
    onClick={() => setIsYearly(false)}
    className={`text-sm cursor-pointer transition-colors ${!isYearly ? "text-neutral-900 font-bold" : "text-neutral-500 font-medium hover:text-neutral-700"}`}
  >
                                Monthly
                            </span><button
    type="button"
    role="switch"
    aria-checked={isYearly}
    onClick={() => setIsYearly(!isYearly)}
    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${isYearly ? "bg-blue-600" : "bg-neutral-300"}`}
    aria-label="Toggle annual billing discount"
  ><span
    aria-hidden="true"
    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${isYearly ? "translate-x-5" : "translate-x-0"}`}
  /></button><span
    onClick={() => setIsYearly(true)}
    className={`text-sm flex items-center gap-2 cursor-pointer transition-colors ${isYearly ? "text-neutral-900 font-bold" : "text-neutral-500 font-medium hover:text-neutral-700"}`}
  ><span>Yearly Billing</span><span className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200">
                                    Save 20%
                                </span></span></motion.div></div>{
    /* Pricing Cards Grid: Exactly aligned heights and button baselines */
  }<div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-stretch">{plans.map((plan, idx) => <motion.div
    key={plan.name}
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.08 * idx + 0.2 }}
    className={`group relative bg-white rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 ${plan.highlight ? "border-2 border-blue-600 shadow-xl ring-4 ring-blue-600/10 lg:-translate-y-1.5" : "border border-neutral-200/90 hover:border-neutral-300 hover:shadow-lg shadow-2xs"}`}
  >{
    /* Popular Pill Badge */
  }{plan.highlight && <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[11px] font-bold uppercase tracking-wider py-1 px-3.5 rounded-full shadow-md flex items-center gap-1.5 z-20"><Icon icon="solar:star-bold" className="text-amber-300 text-xs" /><span>{plan.badge}</span></div>}<div>{
    /* Header block with uniform fixed height */
  }<div className="min-h-[80px] mb-2 flex flex-col justify-start"><h3 className="text-xl font-bold text-neutral-900 mb-1.5 tracking-tight">{plan.name}</h3><p className="text-sm text-neutral-500 leading-relaxed">{plan.description}</p></div>{
    /* Price block with uniform height for guaranteed horizontal divider baseline */
  }<div className="h-[92px] mb-6 pb-2 flex flex-col justify-center"><div className="flex items-baseline gap-1.5"><span className="text-4xl md:text-5xl font-extrabold tracking-tight text-neutral-900">{plan.price === "Custom" ? plan.price : `₹${plan.price}`}</span>{plan.billingPeriod && <span className="text-base font-semibold text-neutral-500">{plan.billingPeriod}</span>}</div><div className="text-xs text-neutral-400 font-medium mt-1.5">{plan.billingSubtext}</div></div></div>{
    /* Call to action button: aligned along exact horizontal baseline */
  }<div className="pt-2 mt-auto"><Link to={plan.ctaLink} className="block w-full"><button className={`w-full h-12 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs ${plan.highlight ? "bg-blue-600 text-white hover:bg-blue-700 shadow-blue-500/25 shadow-md hover:shadow-lg" : "bg-accent-10 text-white hover:bg-accent-hover-10"}`}><span>{plan.cta}</span><Icon icon="solar:arrow-right-linear" className="text-base" /></button></Link></div></motion.div>)}</div>{
    /* ============================================================== */
  }{
  /* 4-TIER FEATURE COMPARISON TABLE (OORWIN-STYLE)                 */
  /* ============================================================== */
  }<div className="mt-20 max-w-5xl mx-auto">
    <div className="text-center mb-8">
      <h2 className="text-[28px] sm:text-[32px] font-bold text-neutral-900 tracking-tight mb-2">
        Compare Plans &amp; Capabilities
      </h2>
      <p className="text-neutral-500 text-sm">
        Side-by-side breakdown of limits, AI credits, and platform modules across all 4 tiers.
      </p>
    </div>

    <div className="overflow-x-auto bg-white rounded-2xl border border-neutral-200/80 shadow-2xs">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-neutral-200 bg-neutral-50/80 text-xs font-bold uppercase tracking-wider text-neutral-500">
            <th className="py-3.5 px-5">Feature</th>
            <th className="py-3.5 px-4 text-center">Freemium</th>
            <th className="py-3.5 px-4 text-center">Starter</th>
            <th className="py-3.5 px-4 text-center text-blue-600">Professional</th>
            <th className="py-3.5 px-4 text-center">Enterprise</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-200/70 text-sm text-neutral-700">
          {[
            ["Team Seats", "Up to 2", "Up to 5", "Unlimited", "Unlimited"],
            ["Active Jobs", "Up to 2", "Up to 10", "Unlimited", "Unlimited"],
            ["AI Credits / mo", "50", "500", "2,500", "Custom Pool"],
            ["Resume Bank & Deduplication", "Up to 250", "✓", "✓", "Isolated Vault"],
            ["Generative JD & Parsing", "✓", "✓", "✓", "✓"],
            ["Smart Search (Drishti)", "✓", "✓", "✓", "✓"],
            ["All 6 Role Portals", "—", "—", "✓", "✓"],
            ["AI Fitment & Joining Probability", "—", "—", "✓", "✓"],
            ["Agency–Client T&C & Invoicing", "—", "—", "✓", "✓"],
            ["In-App Support & Chat", "—", "✓", "✓", "✓"],
            ["SSO / SAML & Custom Webhooks", "—", "—", "Add-On", "✓"]
          ].map(([label, f, s, p, e], idx) => (
            <tr key={idx} className="hover:bg-neutral-50/60 transition-colors">
              <td className="py-3.5 px-5 font-semibold text-neutral-900">{label}</td>
              {[f, s, p, e].map((val, cIdx) => (
                <td
                  key={cIdx}
                  className={`py-3.5 px-4 text-center ${val === "✓" ? "text-emerald-600 font-bold text-base" : val === "—" ? "text-neutral-300" : "text-neutral-700 font-medium"} ${cIdx === 2 ? "bg-blue-50/30" : ""}`}
                >
                  {val}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>{
  /* ADD-ON MONETIZATION & TOP-UP PACKS TABLE                       */
  /* ============================================================== */
  }<div className="mt-20 max-w-5xl mx-auto">
    <div className="text-center mb-8">
      <h2 className="text-[28px] sm:text-[32px] font-bold text-neutral-900 tracking-tight mb-2">
        Add-On Monetization &amp; Top-Up Packs
      </h2>
      <p className="text-neutral-500 text-sm max-w-2xl mx-auto">
        All top-ups are additive. Existing application information, candidate history, and pipeline data are never altered or reset.
      </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {[
        { title: "1,000 AI Credits", price: "₹1,499", desc: "Sprint burst top-up (Cards, UPI, Netbanking)", cta: "Buy Pack", to: "/app#signup" },
        { title: "5,000 AI Credits", price: "₹6,499", desc: "Active multi-role hiring pack", cta: "Buy Pack", to: "/app#signup" },
        { title: "35,000 AI Credits", price: "₹34,999", desc: "High-volume agency & enterprise sourcing", cta: "Buy Pack", to: "/app#signup" },
        { title: "Team Strength (Seat)", price: isYearly ? "₹3,999 / seat / mo" : "₹4,999 / seat / mo", desc: "Add extra recruiter, interviewer, or accountant seats on demand", cta: "Add Seats", to: "/app#signup" },
        { title: "Active Jobs", price: "On-demand", desc: "Expand active job slots beyond your base tier limit", cta: "Get Pack", to: "/app#signup" },
        { title: "Bulk Emails", price: "On-demand", desc: "High-volume candidate & client email outreach packs", cta: "Get Pack", to: "/app#signup" },
        { title: "WhatsApp & SMS", price: "On-demand", desc: "Automated candidate messaging, reminders & reconfirmations", cta: "Get Pack", to: "/app#signup" },
        { title: "Resume Storage", price: "On-demand", desc: "Expand your private agency resume vault capacity", cta: "Get Pack", to: "/app#signup" },
        { title: "Interviewers Storage", price: "On-demand", desc: "Additional storage for interview recordings & transcriptions", cta: "Get Pack", to: "/app#signup" }
      ].map((addon, idx) => (
        <div
          key={idx}
          className="bg-white rounded-2xl border border-neutral-200/80 p-5 shadow-2xs hover:border-blue-200 hover:shadow-md transition-all flex flex-col justify-between"
        >
          <div>
            <h3 className="text-base font-bold text-neutral-900 mb-1.5">{addon.title}</h3>
            <p className="text-xs text-neutral-500 leading-relaxed mb-4">{addon.desc}</p>
          </div>
          <div className="pt-3 border-t border-neutral-100 flex items-center justify-between gap-2">
            <span className="text-sm font-extrabold text-blue-600">{addon.price}</span>
            <Link
              to={addon.to}
              className="px-3 py-1.5 rounded-lg bg-accent-10 hover:bg-accent-hover-10 text-white text-xs font-semibold transition-colors"
            >
              {addon.cta}
            </Link>
          </div>
        </div>
      ))}
    </div>
  </div>{
    /* PRICING FAQ ACCORDION                                          */
  }{
    /* ============================================================== */
  }<div className="mt-20 max-w-3xl mx-auto"><div className="text-center mb-10"><h2 className="text-[36px] font-bold text-neutral-900 tracking-tight mb-3">
                                Frequently Asked Pricing Questions
                            </h2><p className="text-neutral-500 text-sm">
                                Everything you need to know about billing, trials, and subscription terms.
                            </p></div><div className="divide-y divide-neutral-200/80 bg-white rounded-2xl border border-neutral-200/80 px-6 sm:px-8 shadow-2xs">{pricingFaqs.map((faq, index) => {
    const isOpen = openFaqIndex === index;
    return <div key={index} className="py-5"><button
      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
      className="w-full flex items-center justify-between text-left gap-4 group focus:outline-none cursor-pointer"
      aria-expanded={isOpen}
    ><span className={`text-base font-semibold transition-colors ${isOpen ? "text-blue-600" : "text-neutral-800 group-hover:text-blue-600"}`}>{faq.question}</span><div className="w-7 h-7 rounded-full bg-neutral-100 flex items-center justify-center shrink-0 text-neutral-500 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors"><Icon
      icon="solar:alt-arrow-down-linear"
      className={`text-base transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
    /></div></button><AnimatePresence initial={false}>{isOpen && <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className="overflow-hidden"
    ><p className="text-sm text-neutral-600 leading-relaxed pt-3 pr-6">{faq.answer}</p></motion.div>}</AnimatePresence></div>;
  })}</div></div></div></section>{
    /* ============================================================== */
  }{
    /* FULL-WIDTH STRATEGIC CONVERSION CTA                            */
  }{
    /* Edge-to-edge section transitioning seamlessly into the Footer  */
  }{
    /* ============================================================== */
  }<PageCTA
    badge="Enterprise & Custom Scale"
    title="Need custom recruitment volume or SLA guarantees?"
    description="Speak with our solutions team to configure multi-tenant vendor vaults, dedicated account managers, and custom milestone billing terms."
    primaryBtnText="Talk to Enterprise Sales"
    primaryBtnLink="/contact-us"
    secondaryBtnText="Compare All Features"
    secondaryBtnLink="/features/sourcing"
  /></div>;
};
export default PricingPage;
