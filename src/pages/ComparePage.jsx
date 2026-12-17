import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Icon } from "@iconify/react";
const competitorDataMap = {
  "hiresync-vs-ashby": {
    name: "Ashby",
    slug: "ashby",
    tagline: "Scale faster with 13 built-in autonomous AI Agents, dedicated candidate/client portals, and real-time BGV auto-sync.",
    description: "While Ashby is a modern ATS with good analytics, it operates as a single-organization tool and lacks multi-tenant agency portal integration, advanced AI agents, and built-in background verification (BGV) audits.",
    pros: [
      "Built-in 13 specialized AI Agents (Sourcing, Joining Probability, Negotiation, etc.)",
      "Free Unlimited Client Portals for recruitment agencies",
      "Universal profile auto-sync with background verification checks",
      "Automated placement invoicing & replacement credits tracker"
    ],
    cons: [
      "Expensive seat-based licensing limits collaboration",
      "Requires separate third-party integrations for background verification",
      "No dedicated portal interface for recruitment vendor clients"
    ],
    comparisonFeatures: [
      {
        feature: "13 Specialized AI Agents Suite",
        hiresync: { status: "yes", detail: "Autonomous sourcing, negotiation recommender, joining probability & job processors." },
        competitor: { status: "no", detail: "Basic text generation templates." }
      },
      {
        feature: "Free Client Portal Dashboard",
        hiresync: { status: "yes", detail: "Unlimited free client portal accounts for seamless requisitions approval." },
        competitor: { status: "no", detail: "Requires paid reviewer/guest seats or email communication." }
      },
      {
        feature: "Universal Profile & BGV Auto-Sync",
        hiresync: { status: "yes", detail: "Cross-vendor candidate background verification and document audit portal." },
        competitor: { status: "no", detail: "Requires external integration with manual document handling." }
      },
      {
        feature: "In-Platform Commercial T&Cs",
        hiresync: { status: "yes", detail: "Version-controlled margin negotiations and T&C approvals directly in app." },
        competitor: { status: "no", detail: "Managed offline via contract signing tools." }
      },
      {
        feature: "Automated Tenure Invoicing",
        hiresync: { status: "yes", detail: "Triggers invoicing alerts automatically once candidate guarantee tenure is met." },
        competitor: { status: "no", detail: "No placement timeline billing triggers." }
      },
      {
        feature: "Candidate Self-Service Slot Picking",
        hiresync: { status: "yes", detail: "Candidates pick slots based on real-time panel availability with SMS reminders." },
        competitor: { status: "yes", detail: "Good standard booking links." }
      },
      {
        feature: "Manual BGV Real/Fake Document Audit",
        hiresync: { status: "yes", detail: "Auditing workflow to mark documents as Real/Fake with verification logs." },
        competitor: { status: "no", detail: "No compliance document verification screens." }
      },
      {
        feature: "Replacement Credits Tracker",
        hiresync: { status: "yes", detail: "Maintains dropout guarantee records and applies credits automatically." },
        competitor: { status: "no", detail: "Manual offline management." }
      }
    ]
  },
  "hiresync-vs-greenhouse": {
    name: "Greenhouse",
    slug: "greenhouse",
    tagline: "Modernize legacy recruiting workflows with instant AI sourcing, automated billing, and zero third-party BGV bloat.",
    description: "Greenhouse is an industry veteran for structured hiring, but it suffers from high implementation complexity, dated portals, lack of automated invoicing, and zero support for cross-agency talent synchronization.",
    pros: [
      "13 Autonomous AI Co-Pilots automating workflows end-to-end",
      "Zero-friction collaborative requisitions builder and client approvals",
      "Real-time candidate profile syncing and instant deduplication",
      "Self-service candidate portal with automated account provisioning"
    ],
    cons: [
      "Extremely complex configuration and long onboarding times",
      "High price tag with rigid annual contracts",
      "No specialized tools for agency-client invoicing and replacements"
    ],
    comparisonFeatures: [
      {
        feature: "13 Specialized AI Agents Suite",
        hiresync: { status: "yes", detail: "Full pipeline automations: rejection analysis, thresholds, and role summary." },
        competitor: { status: "partial", detail: "Add-on features for basic AI suggestions." }
      },
      {
        feature: "Free Client Portal Dashboard",
        hiresync: { status: "yes", detail: "Clients log in to request JDs, inspect comparing matrices, and submit feedback." },
        competitor: { status: "no", detail: "Requires separate seat pricing and client email forwarding." }
      },
      {
        feature: "Universal Profile & BGV Auto-Sync",
        hiresync: { status: "yes", detail: "Documents and candidate updates sync in real-time across workspaces." },
        competitor: { status: "no", detail: "Data remains isolated within a single organization database." }
      },
      {
        feature: "In-Platform Commercial T&Cs",
        hiresync: { status: "yes", detail: "Agreements, fees, and client-specific parameters negotiated inside the platform." },
        competitor: { status: "no", detail: "Not supported." }
      },
      {
        feature: "Automated Tenure Invoicing",
        hiresync: { status: "yes", detail: "Invoices created and routed automatically after placement guarantee period." },
        competitor: { status: "no", detail: "Requires external billing/finance modules." }
      },
      {
        feature: "Candidate Self-Service Slot Picking",
        hiresync: { status: "yes", detail: "Direct calendar integration and reschedule workflow." },
        competitor: { status: "yes", detail: "Supported through calendar modules." }
      },
      {
        feature: "Manual BGV Real/Fake Document Audit",
        hiresync: { status: "yes", detail: "Interactive UI showing uploaded documents side-by-side with audit checklist." },
        competitor: { status: "no", detail: "Requires offline document viewing or paid API hooks." }
      },
      {
        feature: "Replacement Credits Tracker",
        hiresync: { status: "yes", detail: "Logs replacement guarantees and updates available credit balances." },
        competitor: { status: "no", detail: "No built-in replacement tracker." }
      }
    ]
  },
  "hiresync-vs-lever": {
    name: "Lever",
    slug: "lever",
    tagline: "Skip email ping-pong and manual tracking. Move to a synced, vendor-friendly operating system.",
    description: "Lever excels at relationship management for single-team sourcing, but it lacks collaborative tools for recruitment vendors, in-platform invoicing, and autonomous BGV audit tools.",
    pros: [
      "Fully unified vendor-client ecosystem with shared dashboards",
      "Advanced 3-candidate side-by-side profile comparison matrix",
      "13 Autonomous AI Agents for smart sourcing and skill taxonomy",
      "Automated drop-out replacement credits and billing notifications"
    ],
    cons: [
      "Limited support for external recruitment vendor recruiters",
      "Requires manual coordination for candidate background checks",
      "No structured negotiation and invoicing modules"
    ],
    comparisonFeatures: [
      {
        feature: "13 Specialized AI Agents Suite",
        hiresync: { status: "yes", detail: "Includes online sourcing, skill extractors, and joining probability." },
        competitor: { status: "no", detail: "No specialized AI agent suite." }
      },
      {
        feature: "Free Client Portal Dashboard",
        hiresync: { status: "yes", detail: "Dedicated portal for hiring managers with direct pipeline tracking." },
        competitor: { status: "no", detail: "Strict pricing per user seat limits external access." }
      },
      {
        feature: "Universal Profile & BGV Auto-Sync",
        hiresync: { status: "yes", detail: "Profile updates and BGV data auto-sync across authorized workspaces." },
        competitor: { status: "no", detail: "Siloed applicant profiles requiring manual updates." }
      },
      {
        feature: "In-Platform Commercial T&Cs",
        hiresync: { status: "yes", detail: "Track agreed fees and billing cycles within the system." },
        competitor: { status: "no", detail: "Requires separate document signing flow." }
      },
      {
        feature: "Automated Tenure Invoicing",
        hiresync: { status: "yes", detail: "Sends automated alerts and invoices after the placement guarantee period." },
        competitor: { status: "no", detail: "No built-in invoice triggers." }
      },
      {
        feature: "Candidate Self-Service Slot Picking",
        hiresync: { status: "yes", detail: "Dynamic scheduling with automatic panel allocation." },
        competitor: { status: "yes", detail: "Supported via LeverBook scheduling." }
      },
      {
        feature: "Manual BGV Real/Fake Document Audit",
        hiresync: { status: "yes", detail: "Quickly audit candidate credentials, identity, and background documentation." },
        competitor: { status: "no", detail: "Requires separate software integrations." }
      },
      {
        feature: "Replacement Credits Tracker",
        hiresync: { status: "yes", detail: "Calculates replacement credits instantly when candidate tenure fails." },
        competitor: { status: "no", detail: "Requires manual spreadsheets tracking." }
      }
    ]
  }
};
const ComparePage = () => {
  const { slug } = useParams();
  const currentSlug = slug || "hiresync-vs-ashby";
  const comparison = competitorDataMap[currentSlug] || competitorDataMap["hiresync-vs-ashby"];
  return <div className="min-h-screen bg-white pt-24 pb-20 font-sans"><Helmet><title>G A Hiresync vs {comparison.name} | Modern Synced Recruiting Platform</title><meta name="description" content={`Compare G A Hiresync vs ${comparison.name} side-by-side. Discover why recruitment agencies and HR teams sync candidate pipelines and automate placement invoicing with G A Hiresync.`} /></Helmet><div className="max-w-[1280px] mx-auto px-6">{
    /* Navigation Breadcrumb / Quick Selector */
  }<div className="flex flex-wrap gap-3 mb-10 mt-6 items-center"><span className="text-xs text-neutral-400 font-semibold uppercase tracking-wider mr-2">Compare:</span>{Object.keys(competitorDataMap).map((key) => {
    const active = key === currentSlug;
    return <Link
      key={key}
      to={`/compare/${key}`}
      className={`px-4 py-2 text-xs font-semibold rounded-sm border transition-all ${active ? "bg-neutral-900 border-neutral-900 text-white" : "bg-neutral-50 border-neutral-200 text-neutral-600 hover:bg-neutral-100 hover:border-neutral-300"}`}
    >
                vs {competitorDataMap[key].name}</Link>;
  })}</div>{
    /* Hero Section */
  }<div className="max-w-4xl mb-16"><div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border border-neutral-200 bg-neutral-50 text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-6"><span className="w-1.5 h-1.5 rounded-full bg-neutral-900 animate-pulse" />
            Competitor Comparison
          </div><h1 className="text-[36px] md:text-[36px] font-semibold tracking-tight text-neutral-900 mb-6">
            G A Hiresync vs <span className="text-neutral-500">{comparison.name}</span></h1><p className="text-xl text-neutral-600 font-medium leading-relaxed mb-6">{comparison.tagline}</p><p className="text-neutral-500 leading-relaxed max-w-3xl">{comparison.description}</p></div>{
    /* Side-by-Side Pros/Cons Overview */
  }<div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20"><div className="bg-neutral-50 border border-neutral-200 rounded-sm p-8"><div className="flex items-center gap-2 text-neutral-900 font-bold mb-6 text-lg"><Icon icon="solar:check-circle-bold" className="text-2xl text-emerald-600" />
              Why G A Hiresync Wins
            </div><ul className="space-y-4">{comparison.pros.map((pro, index) => <li key={index} className="flex items-start gap-3"><Icon icon="solar:double-alt-arrow-right-bold-duotone" className="text-lg text-emerald-600 mt-1 flex-shrink-0" /><span className="text-neutral-700 font-medium text-sm leading-relaxed">{pro}</span></li>)}</ul></div><div className="bg-neutral-50 border border-neutral-200 rounded-sm p-8"><div className="flex items-center gap-2 text-neutral-900 font-bold mb-6 text-lg"><Icon icon="solar:close-circle-bold" className="text-2xl text-red-600" />
              Where {comparison.name} Falls Short
            </div><ul className="space-y-4">{comparison.cons.map((con, index) => <li key={index} className="flex items-start gap-3"><Icon icon="solar:double-alt-arrow-right-bold-duotone" className="text-lg text-red-600 mt-1 flex-shrink-0" /><span className="text-neutral-700 font-medium text-sm leading-relaxed">{con}</span></li>)}</ul></div></div>{
    /* Comparison Table */
  }<div className="mb-20"><h2 className="text-[36px] font-semibold text-neutral-900 mb-8 tracking-tight">Feature-by-Feature Comparison</h2><div className="border border-neutral-200 rounded-sm overflow-hidden overflow-x-auto"><table className="w-full text-left border-collapse min-w-[700px]"><thead><tr className="bg-neutral-900 text-white text-xs font-semibold uppercase tracking-wider"><th className="p-5 border-r border-neutral-800 w-[250px]">Capabilities / Feature</th><th className="p-5 border-r border-neutral-800 bg-neutral-800 text-white w-[350px]"><div className="flex items-center gap-2"><div className="w-5 h-5 bg-white rounded flex items-center justify-center"><Icon icon="solar:box-minimalistic-bold" className="text-neutral-950 text-xs" /></div><span>G A Hiresync</span></div></th><th className="p-5">{comparison.name}</th></tr></thead><tbody className="divide-y divide-neutral-200">{comparison.comparisonFeatures.map((item, index) => <tr key={index} className="hover:bg-neutral-50/50 transition-colors"><td className="p-5 font-semibold text-neutral-900 text-sm border-r border-neutral-200">{item.feature}</td><td className="p-5 text-sm border-r border-neutral-200 bg-neutral-50/30"><div className="flex items-start gap-3"><div className="mt-0.5">{item.hiresync.status === "yes" && <Icon icon="solar:check-circle-bold-duotone" className="text-emerald-600 text-lg" />}{item.hiresync.status === "partial" && <Icon icon="solar:info-circle-bold-duotone" className="text-amber-500 text-lg" />}{item.hiresync.status === "no" && <Icon icon="solar:close-circle-bold-duotone" className="text-neutral-300 text-lg" />}</div><div><p className="text-neutral-900 font-medium text-sm leading-relaxed">{item.hiresync.detail}</p></div></div></td><td className="p-5 text-sm"><div className="flex items-start gap-3"><div className="mt-0.5">{item.competitor.status === "yes" && <Icon icon="solar:check-circle-bold-duotone" className="text-emerald-600 text-lg" />}{item.competitor.status === "partial" && <Icon icon="solar:info-circle-bold-duotone" className="text-amber-500 text-lg" />}{item.competitor.status === "no" && <Icon icon="solar:close-circle-bold-duotone" className="text-neutral-400 text-lg" />}</div><div><p className="text-neutral-600 text-sm leading-relaxed">{item.competitor.detail}</p></div></div></td></tr>)}</tbody></table></div></div>{
    /* Global CTA Section */
  }<div className="bg-[#181d26] text-white p-12 rounded-sm text-center max-w-4xl mx-auto"><h3 className="text-3xl font-semibold mb-4 tracking-tight">Ready to experience the Synced Recruitment OS?</h3><p className="text-white/70 max-w-xl mx-auto mb-8 text-sm md:text-base leading-relaxed">
            Consolidate your multi-vendor recruitment workloads, automate compliance background verification, and manage T&C payouts inside G A Hiresync.
          </p><div className="flex justify-center gap-4"><Link to="/signup" className="px-6 py-3 bg-white text-neutral-900 font-bold rounded-sm hover:bg-neutral-100 transition-all">
              Start Free Trial
            </Link><Link to="/contact-us" className="px-6 py-3 bg-white/10 text-white font-bold border border-white/20 rounded-sm hover:bg-white/25 transition-all">
              Talk to Sales
            </Link></div></div></div></div>;
};
export default ComparePage;
