import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";
import { SEOHead } from "../components/common/SEOHead";
import { PageCTA } from "../components/common/PageCTA";
const INTEGRATIONS_DATA = [
  {
    id: "whatsapp",
    name: "WhatsApp Business API",
    category: "Candidate Outreach & Messaging",
    icon: "logos:whatsapp-icon",
    color: "#25D366",
    status: "Live & Native",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200/60",
    tagline: "High-conversion candidate engagement & automated interview reminders.",
    purpose: "Directly dispatch interview confirmations, screening questionnaires, document collection requests, and real-time status updates to candidate phones over WhatsApp with a 98% open rate.",
    keyBenefits: [
      "Immediate response rates: candidates reply in 3 minutes vs 24 hours on email.",
      "Automated 24h and 1h interview panel reminders that drop interview no-show rates by 74%.",
      "One-tap candidate confirmations with direct calendar link dispatch.",
      "Multi-tenant number masking protecting recruiter and vendor personal mobile numbers."
    ],
    syncFrequency: "Real-time Webhook (Instant)",
    dataPoints: ["Candidate Phone", "Interview Time", "Meeting Link", "Doc Upload URLs", "Consent Log"],
    setupTime: "< 15 Minutes",
    faqs: [
      {
        question: "Can recruiters send WhatsApp messages from their personal numbers or a company line?",
        answer: "G A Hiresync connects to official Meta WhatsApp Business Cloud APIs or your enterprise Twilio account. Messages are sent from your verified corporate WhatsApp sender profile with your brand badge and logo, ensuring recruiter personal numbers stay strictly private."
      },
      {
        question: "Are candidate responses synced back into the G A Hiresync candidate profile?",
        answer: "Yes. Every incoming reply, interview time confirmation, or candidate dropout note is logged automatically into the candidate activity timeline, so panel coordinators and hiring managers have full visibility."
      },
      {
        question: "Does WhatsApp messaging comply with GDPR and opt-out regulations?",
        answer: "Yes. Every candidate communication includes automated opt-in tracking and one-touch STOP keywords that instantly suppress automated campaigns in compliance with GDPR and local telecom regulations."
      }
    ]
  },
  {
    id: "linkedin",
    name: "LinkedIn Talent & Recruiter",
    category: "Sourcing & Profile Extraction",
    icon: "logos:linkedin-icon",
    color: "#0077B5",
    status: "Live & Native",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200/60",
    tagline: "Instant X-Ray profile indexing and one-click requisition import.",
    purpose: "Surface pre-filtered, verified professional profiles directly from LinkedIn and LinkedIn Recruiter with automated experience parsing, skill tree extraction, and instant deduplicated vault matching.",
    keyBenefits: [
      "One-click candidate import from LinkedIn directly into private vendor or enterprise vaults.",
      "Automated career trajectory parsing, calculating years of relevant domain experience.",
      "Deduplication guardrails checking if the candidate has already been submitted by another agency.",
      "Automatic generation of candidate match score against active open requisitions."
    ],
    syncFrequency: "Bi-directional Real-time & Bulk",
    dataPoints: ["Work History", "Education", "Certified Skills", "Headline", "Tenure Durations"],
    setupTime: "Instant (Browser Extension & OAuth)",
    faqs: [
      {
        question: "Does G A Hiresync trigger profile scraping alerts on LinkedIn?",
        answer: "No. G A Hiresync integrates via standard OAuth partner channels and verified browser automation tools that adhere strictly to rate limits, ensuring account safety and compliance."
      },
      {
        question: "What happens if two agencies import the same LinkedIn profile?",
        answer: "Each agency retains a 100% private copy in their isolated vault with their own custom recruiter tags. Candidate contact details auto-refresh without leaking candidate ownership or agency client plans across competing vendors."
      },
      {
        question: "Can I export candidates back to LinkedIn Recruiter projects?",
        answer: "Yes, enterprise accounts can sync shortlist statuses and pipeline stages directly into LinkedIn Recruiter projects via the LinkedIn Talent API."
      }
    ]
  },
  {
    id: "google-workspace",
    name: "Google Workspace (Gmail & Calendar)",
    category: "Scheduling & Communication",
    icon: "logos:google-gmail",
    color: "#EA4335",
    status: "Live & Native",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200/60",
    tagline: "Zero-friction interviewer calendar slot sync and native email dispatch.",
    purpose: "Directly check internal interviewer free/busy calendars, schedule multi-round panel loops, generate Google Meet links automatically, and sync two-way candidate email threads into unified candidate cards.",
    keyBenefits: [
      "Live panelist availability detection preventing conflicting or double-booked interview slots.",
      "Automated generation of unique Google Meet video links attached to candidate invites.",
      "Automatic calendar rescheduling when candidates request alternative time slots.",
      "Two-way email syncing linking hiring manager feedback directly to candidate timeline cards."
    ],
    syncFrequency: "Live Google Calendar & Gmail Sync",
    dataPoints: ["Panel Availability", "Meeting Rooms", "RSVP Status", "Candidate Emails", "Attachments"],
    setupTime: "Under 5 Minutes (Single Sign-On)",
    faqs: [
      {
        question: "Does G A Hiresync read all emails in our team inboxes?",
        answer: "No. G A Hiresync uses scoped OAuth permissions that strictly monitor messages tagged with requisition IDs or candidate communication threads, leaving all other corporate emails completely untouched."
      },
      {
        question: "Can panel interviewers accept or decline from Google Calendar directly?",
        answer: "Yes. When an interviewer accepts, tentatively accepts, or declines an invitation in Google Calendar, their RSVP status updates immediately in the G A Hiresync candidate interview panel."
      },
      {
        question: "Does it support multi-interviewer panel loops across different timezones?",
        answer: "Yes. The scheduling engine auto-converts proposed slots into each panelist and candidate timezone, eliminating time-zone confusion."
      }
    ]
  },
  {
    id: "microsoft-teams",
    name: "Microsoft 365 & Teams",
    category: "Enterprise Video & Bot Alerts",
    icon: "logos:microsoft-teams",
    color: "#6264A7",
    status: "Live & Native",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200/60",
    tagline: "Real-time hiring manager approvals, interview rooms, and Outlook sync.",
    purpose: "Deliver instantaneous requisition approval prompts, candidate submission alerts, and automated MS Teams video interview generation directly inside your corporate Microsoft tenant.",
    keyBenefits: [
      "Hiring managers approve or reject candidate shortlists with one tap right inside MS Teams chat.",
      "Automated MS Teams interview room creation for technical, behavioral, and final interview rounds.",
      "Real-time submittal alerts dispatched to private client broadcast channels when agencies submit profiles.",
      "Native Outlook Calendar sync for enterprise executives and hiring committee members."
    ],
    syncFrequency: "Live Microsoft Graph API",
    dataPoints: ["Teams Channels", "Outlook Calendars", "Teams Meeting URLs", "Approval Actions"],
    setupTime: "< 10 Minutes (Azure AD Admin Consent)",
    faqs: [
      {
        question: "Can hiring managers submit candidate scorecards directly through Microsoft Teams?",
        answer: "Yes. The G A Hiresync Teams Bot posts a quick interactive scorecard card right into the interviewer\u2019s Teams chat immediately after their scheduled interview concludes."
      },
      {
        question: "Do we need Azure Active Directory admin privileges to enable this integration?",
        answer: "Yes, a one-time tenant admin consent in Microsoft Entra ID (Azure AD) is required to grant scoped permissions for Teams meeting creation and calendar availability."
      },
      {
        question: "Is multi-factor authentication (MFA) supported?",
        answer: "Yes. The integration relies entirely on Microsoft OAuth2 / Entra ID SSO with full support for conditional access policies and hardware token MFA."
      }
    ]
  },
  {
    id: "zoom",
    name: "Zoom Video Communications",
    category: "Virtual Interviews & Cloud Recording",
    icon: "logos:zoom-icon",
    color: "#2D8CFF",
    status: "Live & Native",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200/60",
    tagline: "High-definition virtual panel meetings with password protection and waiting rooms.",
    purpose: "Provision secure, dynamic Zoom interview rooms for every shortlisted candidate round with automated waiting room security, passcode generation, and panel calendar invites.",
    keyBenefits: [
      "Unique, password-protected Zoom links generated per interview round to prevent meeting bombing.",
      "Automatic host delegation ensuring the scheduled panel lead can start the meeting seamlessly.",
      "Configurable waiting room settings ensuring candidates are admitted only when panelists are ready.",
      "Direct link dispatch to candidate SMS, WhatsApp, and email with one-tap mobile joining."
    ],
    syncFrequency: "Real-time Zoom OAuth Webhook",
    dataPoints: ["Meeting ID", "Encrypted Passcode", "Host Key", "Meeting Attendance Timestamps"],
    setupTime: "< 5 Minutes",
    faqs: [
      {
        question: "Can interview recordings be stored automatically in candidate profiles?",
        answer: "Yes. For teams that conduct recorded technical or behavioral rounds, Zoom cloud recording links and AI transcripts can be automatically synced to the candidate file with configurable access controls."
      },
      {
        question: "What happens if an interview is cancelled or rescheduled?",
        answer: "G A Hiresync updates the existing Zoom meeting time or generates a fresh meeting room immediately, updating calendar invites for all attendees."
      }
    ]
  },
  {
    id: "enterprise-ats",
    name: "Workday, Greenhouse & Lever ATS",
    category: "Core HRIS & Pipeline Sync",
    icon: "solar:buildings-3-bold-duotone",
    color: "#071C50",
    status: "Webhook & API",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200/60",
    tagline: "Bi-directional synchronization of requisitions, candidates, and hiring stages.",
    purpose: "Eliminate duplicate data entry by keeping your primary enterprise applicant tracking system synchronized with G A Hiresync\u2019s intelligent vendor management and AI screening engine.",
    keyBenefits: [
      "Requisitions opened in Workday/Greenhouse auto-broadcast to calibrated G A Hiresync vendor pools.",
      "Approved candidate shortlists and panel scorecards export directly back to your enterprise ATS.",
      'Automated candidate status synchronization (e.g. "Offer Extended" in ATS updates the G A Hiresync billing ledger).',
      "Pre-built webhook triggers for immediate stage transition updates with zero polling delay."
    ],
    syncFrequency: "Continuous Bi-directional Webhooks",
    dataPoints: ["Requisition Metadata", "Candidate Stage", "Resume File", "Scorecard Ratings", "Offer Details"],
    setupTime: "1 - 3 Days (Managed Setup)",
    faqs: [
      {
        question: "Does G A Hiresync replace our enterprise ATS like Workday or Greenhouse?",
        answer: "No. G A Hiresync acts as the intelligent multi-agency sourcing, vendor collaboration, and AI pre-screening layer that sits on top of your ATS, pushing only calibrated, pre-screened finalists into your core system."
      },
      {
        question: "How do you prevent duplicate candidate profiles in our core ATS?",
        answer: "Before exporting any candidate to your ATS, G A Hiresync performs a deduplication query across email, phone, and name to link to existing historical records if they already exist."
      },
      {
        question: "Can we build custom endpoints using your REST API?",
        answer: "Yes. Enterprise plans include full API access, custom webhook subscriptions, and Swagger/OpenAPI documentation."
      }
    ]
  },
  {
    id: "razorpay-finance",
    name: "Razorpay & Accountant Billing",
    category: "SaaS Payments, AI Credits & Invoicing",
    icon: "solar:wallet-money-bold-duotone",
    color: "#10B981",
    status: "Live & Native",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200/60",
    tagline: "Secure Razorpay subscription checkout, AI credit allotment, and multi-role invoicing.",
    purpose: 'Power transparent SaaS plan upgrades and pay-as-you-use AI credit consumption via Razorpay, while connecting "Joined" placements directly to Accountant, Agency, and Client invoice portals.',
    keyBenefits: [
      "Instant subscription upgrades and AI credit top-ups powered by Razorpay Payment Gateway.",
      "Granular AI credit allocation, bulk manager allotment, deduction, settlement, and refund tracking.",
      "Dedicated Accountant Portal separating financial reconciliation from recruiting workflows.",
      "Multi-role invoice visibility across Accountant, Agency, and Client portals with replacement credit tracking."
    ],
    syncFrequency: "Real-time Payment & Credit Ledger",
    dataPoints: ["Invoice ID", "Payment Status", "AI Credit Balance", "Candidate Joining Date", "Replacement Credits"],
    setupTime: "Instant (Built-in)",
    faqs: [
      {
        question: "How does Credit-Based AI Billing work with Razorpay?",
        answer: "Teams purchase or upgrade plans through Razorpay, and agency managers allot or bulk-allot AI credits across recruiters while monitoring real-time token and credit usage in the header."
      },
      {
        question: "How are placement invoices handled when a candidate joins?",
        answer: "Once a candidate is marked Joined, placement billing flows directly to the Accountant Portal, allowing accountants to generate and track invoices while clients view and settle them transparently."
      }
    ]
  },
  {
    id: "slack",
    name: "Slack Workspaces",
    category: "Instant Recruiter Alerts",
    icon: "logos:slack-icon",
    color: "#4A154B",
    status: "Scheduled Q3",
    badgeColor: "bg-purple-50 text-purple-700 border-purple-200/60",
    tagline: "Team collaboration channels for rapid candidate feedback and submittal notices.",
    purpose: "Notify talent acquisition teams and hiring managers directly in dedicated Slack channels when high-match candidates are submitted or interview feedback is due.",
    keyBenefits: [
      "Dedicated role channels receiving real-time alerts when top-tier candidate matches arrive.",
      "One-click thumbs up/down actions to advance candidates to interview rounds directly from Slack.",
      "Instant notifications when an agency partner requests a commercial Change Request (CR)."
    ],
    syncFrequency: "Real-time Event Webhook",
    dataPoints: ["Match Summaries", "Channel Mentions", "Review Actions"],
    setupTime: "Coming in Q3 2026",
    faqs: [
      {
        question: "When will the native Slack app be available?",
        answer: "The native Slack integration is scheduled for Q3 2026. Teams currently receive instant notifications via email, WhatsApp, and Microsoft Teams."
      }
    ]
  }
];
const IntegrationsPage = () => {
  const [selectedToolId, setSelectedToolId] = useState("whatsapp");
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const activeTool = INTEGRATIONS_DATA.find((t) => t.id === selectedToolId) || INTEGRATIONS_DATA[0];
  const handleSelectTool = (id) => {
    setSelectedToolId(id);
    setOpenFaqIndex(0);
  };
  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };
  return <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-slate-900 selection:text-white"><SEOHead
    title="Integrations Directory | G A Hiresync"
    description="Connect G A Hiresync with your existing enterprise recruitment ecosystem: WhatsApp, LinkedIn, Google Workspace, Microsoft Teams, Zoom, Workday, and enterprise ERPs."
    canonicalPath="/integrations"
    keywords="recruitment integrations, ATS sync, WhatsApp recruiter, Google calendar hiring, Workday integration, hiring software integrations"
  />{
    /* 1. HERO HEADER SECTION */
  }<section className="relative pt-28 sm:pt-36 pb-16 md:pb-20 overflow-hidden bg-white border-b border-slate-200/80">{
    /* Top ambient glow dome matching Features & About Hero */
  }<div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[480px] bg-gradient-to-b from-blue-50/70 via-indigo-50/30 to-transparent rounded-full blur-[120px] pointer-events-none" /><div className="max-w-[1240px] mx-auto px-6 relative z-10 flex flex-col items-center text-center">{
    /* Badge */
  }<motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-200/70 bg-blue-50/80 text-xs font-semibold text-blue-700 mb-5 shadow-2xs"
  ><Icon icon="solar:widget-add-bold-duotone" className="text-sm text-blue-700" /><span>Connected Enterprise Ecosystem</span></motion.div>{
    /* Headline */
  }<motion.h1
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: 0.08 }}
    className="text-3xl sm:text-5xl md:text-6xl tracking-[-0.035em] font-extrabold text-slate-900 mb-5 leading-[1.14] max-w-4xl"
  >
                        Works Seamlessly with <br /><span className="bg-accent-10 text-white px-2.5 py-0.5 rounded-lg inline-block mt-1">
                            Your Existing Tech Stack
                        </span></motion.h1>{
    /* Subtitle */
  }<motion.p
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: 0.16 }}
    className="text-base md:text-lg text-slate-600 mb-8 font-normal leading-relaxed max-w-2xl mx-auto"
  >
                        No rip-and-replace. Connect G A Hiresync directly to candidate messaging channels, calendars, video rooms, and core ATS systems in minutes.
                    </motion.p>{
    /* Action Buttons */
  }<motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: 0.22 }}
    className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto"
  ><Link
    to="/contact-us"
    className="w-full sm:w-auto justify-center px-7 py-3.5 bg-neutral-900 hover:bg-neutral-800 text-white font-semibold text-sm rounded-full transition-all shadow-md hover:shadow-lg flex items-center gap-2.5 min-h-[46px]"
  ><span>Request Custom API Sync</span><span className="w-5 h-5 rounded-full bg-white/15 text-white flex items-center justify-center text-xs"><Icon icon="solar:arrow-right-linear" /></span></Link><a
    href="#integrations-catalog"
    className="w-full sm:w-auto justify-center px-6 py-3.5 bg-white text-slate-700 border border-slate-300 hover:border-slate-800 font-semibold text-xs rounded-full transition-colors shadow-2xs min-h-[46px] flex items-center"
  >
                            Browse All Tools
                        </a></motion.div></div></section>{
    /* 2. MAIN TWO-COLUMN INTEGRATION EXPLORER */
  }<section id="integrations-catalog" className="py-16 sm:py-20 bg-slate-50/60 border-b border-slate-200/80"><div className="max-w-[1240px] mx-auto px-6 sm:px-8">{
    /* Catalog Header */
  }<div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-6 border-b border-slate-200/70"><div><span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200/60 px-3 py-1 rounded-full mb-3 inline-block">
                                Interactive Catalog
                            </span><h2 className="text-[36px] font-extrabold text-slate-900 tracking-tight">
                                Select an Integration Tool
                            </h2><p className="text-xs sm:text-sm text-slate-600 mt-1">
                                Click any supported tool on the left to inspect its purpose, data sync points, and technical FAQs.
                            </p></div><div className="text-xs text-slate-500 font-medium">
                            Showing <strong className="text-slate-900">{INTEGRATIONS_DATA.length} verified connections</strong></div></div>{
    /* Split View: Left List of Tools / Right Detailed Purpose & FAQs */
  }<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">{
    /* ============================================================== */
  }{
    /* LEFT COLUMN: List of Integrations (Col span 5)                  */
  }{
    /* ============================================================== */
  }<div className="lg:col-span-5 space-y-3">{INTEGRATIONS_DATA.map((tool) => {
    const isSelected = tool.id === activeTool.id;
    return <button
      key={tool.id}
      onClick={() => handleSelectTool(tool.id)}
      className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer ${isSelected ? "bg-white border-blue-600 shadow-md ring-2 ring-blue-600/10" : "bg-white/80 hover:bg-white border-slate-200/80 hover:border-slate-300 shadow-2xs"}`}
    ><div className="flex items-center gap-3.5 min-w-0">{
      /* Tool Icon */
    }<div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center shrink-0"><Icon icon={tool.icon} className="text-2xl" /></div><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h3 className={`text-sm font-bold truncate ${isSelected ? "text-blue-600" : "text-slate-900"}`}>{tool.name}</h3></div><p className="text-[11px] text-slate-500 truncate mt-0.5">{tool.category}</p></div></div><div className="flex items-center gap-2 shrink-0"><span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${tool.badgeColor}`}>{tool.status}</span><Icon
      icon="solar:arrow-right-linear"
      className={`text-sm transition-transform ${isSelected ? "text-blue-600 translate-x-0.5" : "text-slate-300"}`}
    /></div></button>;
  })}</div>{
    /* ============================================================== */
  }{
    /* RIGHT COLUMN: Detailed Purpose, Specs, and FAQs (Col span 7)   */
  }{
    /* ============================================================== */
  }<div className="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-9 border border-slate-200/80 shadow-sm relative overflow-hidden">{
    /* Subtle Ambient Glow */
  }<div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-blue-50/80 to-transparent rounded-full blur-2xl pointer-events-none" /><div className="relative z-10">{
    /* Tool Header Bar */
  }<div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-slate-100 gap-4"><div className="flex items-center gap-3.5"><div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-center shadow-2xs"><Icon icon={activeTool.icon} className="text-3xl" /></div><div><div className="flex flex-wrap items-center gap-2"><h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">{activeTool.name}</h3><span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${activeTool.badgeColor}`}>{activeTool.status}</span></div><p className="text-xs text-slate-500 font-medium mt-0.5">{activeTool.category}</p></div></div><Link
    to="/contact-us"
    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors shrink-0 self-start sm:self-auto"
  ><span>Connect Tool</span><Icon icon="solar:link-circle-bold" className="text-sm" /></Link></div>{
    /* Purpose Statement */
  }<div className="mb-7"><div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                                        Purpose of this Integration
                                    </div><h4 className="text-base sm:text-lg font-bold text-slate-900 mb-2 leading-snug">{activeTool.tagline}</h4><p className="text-sm text-slate-600 leading-relaxed font-normal">{activeTool.purpose}</p></div>{
    /* Key Capabilities & Operational Benefits */
  }<div className="mb-8 p-5 rounded-2xl bg-slate-50/80 border border-slate-200/70"><div className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-1.5"><Icon icon="solar:check-circle-bold" className="text-blue-600 text-sm" /><span>Key Operational Benefits</span></div><ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">{activeTool.keyBenefits.map((benefit, bIdx) => <li key={bIdx} className="flex items-start gap-2.5"><span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 shrink-0" /><span>{benefit}</span></li>)}</ul></div>{
    /* Quick Spec Grid */
  }<div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-9 pb-8 border-b border-slate-100"><div className="p-3.5 rounded-xl bg-white border border-slate-200/70 shadow-2xs"><div className="text-[11px] font-semibold text-slate-400 uppercase">Sync Speed</div><div className="text-xs font-bold text-slate-800 mt-1">{activeTool.syncFrequency}</div></div><div className="p-3.5 rounded-xl bg-white border border-slate-200/70 shadow-2xs"><div className="text-[11px] font-semibold text-slate-400 uppercase">Setup Time</div><div className="text-xs font-bold text-slate-800 mt-1">{activeTool.setupTime}</div></div><div className="p-3.5 rounded-xl bg-white border border-slate-200/70 shadow-2xs"><div className="text-[11px] font-semibold text-slate-400 uppercase">Data Points</div><div className="text-xs font-bold text-slate-800 mt-1 truncate">{activeTool.dataPoints.slice(0, 2).join(", ")} +more</div></div></div>{
    /* ============================================================== */
  }{
    /* BELOW: Tool Specific FAQs                                       */
  }{
    /* ============================================================== */
  }<div><div className="flex items-center justify-between mb-4"><div><span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                                                Frequently Asked Questions
                                            </span><h5 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">{activeTool.name} FAQs
                                            </h5></div><span className="text-xs text-slate-400 font-medium">{activeTool.faqs.length} Questions
                                        </span></div><div className="space-y-3">{activeTool.faqs.map((faq, fIdx) => {
    const isOpen = openFaqIndex === fIdx;
    return <div
      key={fIdx}
      className="rounded-2xl border border-slate-200/80 bg-slate-50/60 overflow-hidden transition-all"
    ><button
      onClick={() => toggleFaq(fIdx)}
      className="w-full py-3.5 px-4 sm:px-5 text-left flex items-center justify-between gap-3 cursor-pointer focus:outline-none"
    ><span className="text-xs sm:text-sm font-bold text-slate-900">{faq.question}</span><span className={`w-6 h-6 rounded-full bg-white flex items-center justify-center text-slate-600 shrink-0 border border-slate-200/60 transition-transform duration-200 ${isOpen ? "rotate-180 bg-slate-900 text-white border-slate-900" : ""}`}><Icon icon="solar:alt-arrow-down-linear" className="text-xs" /></span></button><AnimatePresence>{isOpen && <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="overflow-hidden"
    ><div className="px-4 sm:px-5 pb-4 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-200/50">{faq.answer}</div></motion.div>}</AnimatePresence></div>;
  })}</div></div></div></div></div></div></section>{
    /* 3. CONVERSION CTA */
  }<PageCTA
    badge="Enterprise API & Connectors"
    title="Need a custom integration or internal ATS connector?"
    description="Our engineering solutions team builds custom bi-directional webhooks and SOC2-compliant connectors for enterprise talent suites."
    primaryBtnText="Talk to Integration Specialist"
    primaryBtnLink="/contact-us"
    secondaryBtnText="View Pricing Plans"
    secondaryBtnLink="/pricing"
  /></div>;
};
export default IntegrationsPage;
