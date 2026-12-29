import { useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
import { Link, useNavigate } from "react-router-dom";
import { SEOHead } from "../components/common/SEOHead";
import { PageCTA } from "../components/common/PageCTA";
const PricingPage = () => {
  const navigate = useNavigate();
  const [isYearly, setIsYearly] = useState(true);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const [selectedPlanName, setSelectedPlanName] = useState("Business");
  const [planAddedToCart, setPlanAddedToCart] = useState(false);
  const [addonQty, setAddonQty] = useState({});
  const addonCatalog = [
    { id: "credits-1k", title: "1,000 AI Credits", unitPrice: 200, unitLabel: "₹200 / pack", desc: "₹2 per 10 credits • Sprint burst top-up" },
    { id: "recruiter", title: "Extra Recruiter Seat", unitPrice: 50, unitLabel: "₹50 / recruiter", desc: "Add extra recruiter seats on demand" },
    { id: "job", title: "Active Job Slot", unitPrice: 30, unitLabel: "₹30 / job", desc: "Expand active job slots beyond your base tier limit" },
    { id: "linkedin", title: "LinkedIn Post", unitPrice: 5, unitLabel: "₹5 / post", desc: "Expand monthly LinkedIn job postings beyond your base tier" },
    { id: "email", title: "Commercial Mail", unitPrice: 2, unitLabel: "₹2 / email", desc: "High-volume candidate & client email outreach" },
    { id: "whatsapp", title: "WhatsApp Message", unitPrice: 1.5, unitLabel: "₹1.50 / msg", desc: "Automated WhatsApp candidate messaging & reminders" },
    { id: "sms", title: "SMS Message", unitPrice: 1.5, unitLabel: "₹1.50 / msg", desc: "Automated SMS candidate alerts & updates" },
    { id: "storage", title: "Resume Storage (1 GB)", unitPrice: 10, unitLabel: "₹10 / GB", desc: "Expand your private agency resume vault capacity" }
  ];
  const updateQty = (id, delta) => {
    setAddonQty((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta)
    }));
  };
  const selectedAddons = addonCatalog
    .filter((a) => (addonQty[a.id] || 0) > 0)
    .map((a) => ({ ...a, qty: addonQty[a.id] }));
  const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.qty * a.unitPrice, 0);
  const basePlanPrice = !planAddedToCart
    ? 0
    : selectedPlanName === "Standard"
      ? isYearly ? 34499 : 2999
      : selectedPlanName === "Business"
        ? isYearly ? 56999 : 4999
        : 0;
  const handleCheckout = () => {
    const payload = {
      planName: planAddedToCart ? selectedPlanName : "Add-ons Only",
      billingCycle: !planAddedToCart ? "One-time add-ons" : isYearly ? "Annual (one-time)" : "Monthly",
      planPrice: basePlanPrice,
      addons: selectedAddons
    };
    try {
      sessionStorage.setItem("hiresync_checkout", JSON.stringify(payload));
    } catch {}
    const isAuthenticated = Boolean(
      localStorage.getItem("token") ||
        localStorage.getItem("access_token") ||
        sessionStorage.getItem("token")
    );
    if (!isAuthenticated) {
      window.location.href = "/app#login?redirect=/checkout";
      return;
    }
    navigate("/checkout", { state: payload });
  };
  const plans = [
    {
      name: "Freemium",
      price: "0",
      billingPeriod: "/mo",
      billingSubtext: "Monthly only • 1,000 AI credits",
      description: "Solo recruiters and early-stage teams testing the platform.",
      features: [
        "Roles: All 6 Role Portals (Agency, Client, Recruiter, Interviewer, Candidate, Accountant)",
        "Up to 2 active jobs & Resume Bank (up to 250 resumes)",
        "50 AI credits / mo (try Generative JD & Smart Search)",
        "Standard Email notifications",
        "Upgrade or buy Top-Up Packs anytime without losing data"
      ],
      cta: "Start Free",
      ctaLink: "/app#signup",
      highlight: false
    },
    {
      name: "Standard",
      price: isYearly ? "2,875" : "2,999",
      billingPeriod: "/mo",
      billingSubtext: isYearly ? "billed ₹34,499/yr one-time • 7,500 AI credits" : "billed monthly • 7,500 AI credits",
      description: "Boutique agencies and small hiring teams up to 5 seats.",
      features: [
        "Roles: All 6 Role Portals (Agency, Client, Recruiter, Interviewer, Candidate, Accountant)",
        "Up to 10 active jobs, Resume Bank & Automatic Deduplication",
        "Generative JD (Sarathi) & PDF/Word JD Parsing",
        "Plain-English Smart Search (Drishti)",
        "In-App Support Ticketing (G A GRID) & Real-Time Chat"
      ],
      cta: "Start 14-Day Trial",
      ctaLink: "/app#signup",
      highlight: false
    },
    {
      name: "Business",
      badge: "Most Popular",
      price: isYearly ? "4,750" : "4,999",
      billingPeriod: "/mo",
      billingSubtext: isYearly ? "billed ₹56,999/yr one-time • 12,500 AI credits" : "billed monthly • 12,500 AI credits",
      description: "Scaling staffing agencies and multi-client recruiting teams.",
      features: [
        "Roles: All 6 Role Portals (Agency, Client, Recruiter, Interviewer, Candidate, Accountant)",
        "Unlimited active jobs & client organizations",
        "Manager & Bulk AI Credit Allotment",
        "AI Fitment (Pratibha), Prashna Skill Scoring, Samiksha Compare & LinkedIn Sourcing (Anvesha)",
        "Agency–Client T&C (Yuktha), Edit Requests (up to 3) & Multi-Role Invoicing",
        "Candidate Reconfirmations, Gatherly & Replacement Tracking"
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
      description: "Enterprise talent orgs and high-volume vendor networks.",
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
    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-neutral-200/90 bg-white text-xs font-bold text-neutral-700 uppercase tracking-widest mb-6 shadow-2xs mx-auto"
  ><span className="w-1.5 h-1.5 rounded-lg bg-accent-10 " />
                            Predictable & Transparent Pricing
                        </motion.div><motion.h1
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.08 }}
    className="text-4xl md:text-5xl font-semibold tracking-tight text-neutral-900 mb-5 leading-[1.15] max-w-3xl mx-auto"
  >
                            Transparent pricing for <br /><span className="text-accent-10">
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
    className="flex items-center justify-center gap-4 mt-8 select-none"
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
    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-lg border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${isYearly ? "bg-accent-10" : "bg-neutral-300"}`}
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
  }<div className={`grid grid-cols-1 ${isYearly ? "lg:grid-cols-3" : "lg:grid-cols-4"} gap-8 items-stretch`}>{(isYearly ? plans.filter((p) => p.name !== "Freemium") : plans).map((plan, idx) => <motion.div
    key={plan.name}
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.08 * idx + 0.2 }}
    className={`group relative bg-white rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 ${plan.highlight ? "border-2 border-accent-10 shadow-xl ring-4 ring-blue-600/10 lg:-translate-y-1.5" : "border border-neutral-200/90 hover:border-neutral-300 hover:shadow-lg shadow-2xs"}`}
  >{
    /* Popular Pill Badge */
  }{plan.highlight && <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-accent-10 text-white text-xs font-medium uppercase tracking-wider py-1 px-4 rounded-lg shadow-md flex items-center gap-1.5 z-20"><Icon icon="solar:star-bold" className="text-amber-300 text-xs" /><span>{plan.badge}</span></div>}<div>{
    /* Header block with uniform fixed height */
  }<div className="mb-4 flex flex-col justify-start"><h3 className="text-[20px] font-medium text-neutral-900 mb-1.5 tracking-tight leading-[1.3]">{plan.name}</h3><p className="text-sm text-neutral-500 leading-relaxed line-clamp-2 min-h-[44px]">{plan.description}</p></div>{
    /* Price block */
  }<div className="mb-5 flex flex-col justify-center"><div className="flex items-baseline gap-1.5"><span className="text-[32px] font-semibold tracking-tight text-neutral-900 leading-[1.2]">{plan.price === "Custom" ? plan.price : `₹${plan.price}`}</span>{plan.billingPeriod && <span className="text-sm font-medium text-neutral-500">{plan.billingPeriod}</span>}</div><div className="text-xs text-neutral-400 font-medium mt-1.5">{plan.billingSubtext}</div></div></div>{
    /* Call to action button: aligned along exact horizontal baseline */
  }<div className="pt-2 mt-auto">{(plan.name === "Standard" || plan.name === "Business") ? (
    <button
      type="button"
      onClick={() => {
        setSelectedPlanName(plan.name);
        setPlanAddedToCart(true);
      }}
      className={`w-full h-12 rounded-xl font-medium text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs ${plan.highlight ? "bg-accent-10 text-white hover:bg-accent-hover-10 shadow-blue-500/25 shadow-md hover:shadow-lg" : "bg-accent-10 text-white hover:bg-accent-hover-10"}`}
    >
      <span>{planAddedToCart && selectedPlanName === plan.name ? "Added to Cart ✓" : plan.cta}</span>
      <Icon icon="solar:arrow-right-linear" aria-hidden="true" className="text-base" />
    </button>
  ) : (
    <Link to={plan.ctaLink} className="block w-full"><button className={`w-full h-12 rounded-xl font-medium text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs ${plan.highlight ? "bg-accent-10 text-white hover:bg-accent-hover-10 shadow-blue-500/25 shadow-md hover:shadow-lg" : "bg-accent-10 text-white hover:bg-accent-hover-10"}`}><span>{plan.cta}</span><Icon icon="solar:arrow-right-linear" aria-hidden="true" className="text-base" /></button></Link>
  )}</div></motion.div>)}</div>{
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
            <th className="py-4 px-5">Feature</th>
            <th className="py-4 px-4 text-center">Freemium</th>
            <th className="py-4 px-4 text-center">Standard</th>
            <th className="py-4 px-4 text-center text-accent-10">Business</th>
            <th className="py-4 px-4 text-center">Enterprise</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-200/70 text-sm text-neutral-700">
          {[
            {
              category: "Workspace & Quotas",
              rows: [
                ["Role Access", "All 6 Role Portals", "All 6 Role Portals", "All 6 Role Portals", "All 6 + Custom RBAC"],
                ["AI Credits", "1,000", "7,500", "12,500", "Custom"],
                ["Active Jobs", "2", "15", "30", "Custom"],
                ["Team Recruiters", "2", "5", "10", "Custom"],
                ["Storage", "512 MB", "10,240 MB (10 GB)", "20,480 MB (20 GB)", "Custom"]
              ]
            },
            {
              category: "Sourcing & Talent",
              rows: [
                ["Job Board Posting Access", "✓", "✓", "✓", "✓"],
                ["Resume Bank", "✓", "✓", "✓", "✓"],
                ["LinkedIn Posts", "—", "100", "250", "Custom"]
              ]
            },
            {
              category: "Collaboration & Interviews",
              rows: [
                ["In-App Chat", "✓", "✓", "✓", "✓"],
                ["Meeting (Gatherly)", "—", "✓", "✓", "✓"]
              ]
            },
            {
              category: "Outreach & Messaging",
              rows: [
                ["Commercial Mails (Notify Candidate)", "—", "1,500", "2,500", "Custom"],
                ["WhatsApp Messages", "—", "100", "150", "Custom"],
                ["SMS Messages", "—", "50", "100", "Custom"]
              ]
            }
          ].flatMap((group) => [
            <tr key={group.category} className="bg-neutral-50/90">
              <td colSpan={5} className="py-2.5 px-5 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                {group.category}
              </td>
            </tr>,
            ...group.rows.map(([label, f, s, p, e], idx) => (
              <tr key={`${group.category}-${idx}`} className="hover:bg-neutral-50/60 transition-colors">
                <td className="py-4 px-5 font-semibold text-neutral-900">{label}</td>
                {[f, s, p, e].map((val, cIdx) => (
                  <td
                    key={cIdx}
                    className={`py-4 px-4 text-center ${val === "✓" ? "text-emerald-600 font-bold text-base" : val === "—" ? "text-neutral-300" : "text-neutral-700 font-medium"} ${cIdx === 2 ? "bg-blue-50/30" : ""}`}
                  >
                    {val}
                  </td>
                ))}
              </tr>
            ))
          ])}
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
      <p className="text-xs font-semibold text-accent-10 mt-2">
        Note: All add-ons remain active until your active base plan expires.
      </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {addonCatalog.map((addon) => {
        const qty = addonQty[addon.id] || 0;
        return (
          <div
            key={addon.id}
            className={`bg-white rounded-2xl border p-5 shadow-2xs transition-all flex flex-col justify-between ${qty > 0 ? "border-accent-10 ring-1 ring-accent-10/20" : "border-neutral-200/80 hover:border-blue-200"}`}
          >
            <div>
              <h3 className="text-base font-bold text-neutral-900 mb-1.5">{addon.title}</h3>
              <p className="text-xs text-neutral-500 leading-relaxed mb-4">{addon.desc}</p>
            </div>
            <div className="pt-3 border-t border-neutral-100 flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-accent-10">
                {qty > 0 ? `₹${(qty * addon.unitPrice).toLocaleString("en-IN")}` : addon.unitLabel}
              </span>
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => updateQty(addon.id, -1)}
                  disabled={qty === 0}
                  aria-label={`Decrease ${addon.title}`}
                  className="w-7 h-7 rounded-lg border border-neutral-200 text-neutral-700 hover:bg-neutral-100 disabled:opacity-40 text-sm font-bold cursor-pointer"
                >
                  −
                </button>
                <input
                  type="number"
                  min={0}
                  value={qty}
                  aria-label={`${addon.title} quantity`}
                  onChange={(e) => {
                    const val = Math.max(0, parseInt(e.target.value || "0", 10) || 0);
                    setAddonQty((prev) => ({ ...prev, [addon.id]: val }));
                  }}
                  className="w-12 text-center text-xs font-bold text-neutral-900 border border-neutral-200 rounded-lg py-1 focus:outline-none focus:ring-2 focus:ring-accent-10/30 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                <button
                  type="button"
                  onClick={() => updateQty(addon.id, 1)}
                  aria-label={`Increase ${addon.title}`}
                  className="w-7 h-7 rounded-lg bg-accent-10 hover:bg-accent-hover-10 text-white text-sm font-bold cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>

    {(planAddedToCart || selectedAddons.length > 0) && createPortal(
      <div className="fixed bottom-20 sm:bottom-5 left-1/2 -translate-x-1/2 z-50 w-auto max-w-[calc(100%-2rem)] bg-white text-neutral-900 rounded-full px-4 py-2 shadow-xl ring-1 ring-black/5 border border-accent-10/30 flex items-center gap-3.5">
        <Icon icon="solar:bag-4-bold-duotone" aria-hidden="true" className="text-lg text-accent-10 shrink-0" />
        <div className="flex items-center gap-2 text-xs sm:text-sm whitespace-nowrap">
          <span className="font-semibold text-neutral-900">{planAddedToCart ? selectedPlanName : "Add-ons Only"}</span>
          <span className="text-neutral-500">+{selectedAddons.length} add-on{selectedAddons.length > 1 ? "s" : ""}</span>
          <span className="text-neutral-300">•</span>
          <span className="font-bold text-neutral-900">₹{(basePlanPrice + addonsTotal).toLocaleString("en-IN")}</span>
        </div>
        <button
          type="button"
          onClick={handleCheckout}
          className="px-4 py-1.5 rounded-full bg-accent-10 hover:bg-accent-hover-10 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
        >
          Checkout →
        </button>
      </div>,
      document.body
    )}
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
    ><span className={`text-base font-semibold transition-colors ${isOpen ? "text-accent-10" : "text-neutral-800 group-hover:text-accent-10"}`}>{faq.question}</span><div className="w-7 h-7 rounded-full bg-neutral-100 flex items-center justify-center shrink-0 text-neutral-500 group-hover:bg-blue-50 group-hover:text-accent-10 transition-colors"><Icon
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
