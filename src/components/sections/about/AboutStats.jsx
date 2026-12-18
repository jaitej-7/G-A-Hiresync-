import { motion } from "framer-motion";
import gaConsultingLogo from "../../../assets/logos/ga-consulting.webp";
import gaDigitalLogo from "../../../assets/logos/ga-digital-solutions.webp";
const stats = [
  { value: "48 hrs", label: "Average Time-to-Offer", subtext: "Down from 18 days on legacy ATS setups" },
  { value: "14 hrs", label: "Saved Weekly per Recruiter", subtext: "Less administrative data entry and manual follow-ups" },
  { value: "94%", label: "Candidate Submission Fit", subtext: "First-pass hiring manager interview approval rate" },
  { value: "25k+", label: "Vetted Candidates Indexed", subtext: "Pre-qualified talent ready in deduplicated vaults" }
];
const partners = [
  { name: "Apex Financial", sector: "Fintech", icon: "solar:banknote-bold-duotone" },
  { name: "Novacure Health", sector: "Healthcare", icon: "solar:shield-star-bold-duotone" },
  { name: "Synthetix Cloud", sector: "Cloud Systems", icon: "solar:cloud-bold-duotone" },
  { name: "OmniGlobal Retail", sector: "Commerce", icon: "solar:cart-large-4-bold-duotone" }
];
const AboutStats = () => {
  return <section className="py-24 bg-white text-secondary-30 border-b border-neutral-200/60"><div className="max-w-[1240px] mx-auto px-6 sm:px-8">{
    /* Section Subhead */
  }<div className="text-center max-w-2xl mx-auto mb-14"><span className="text-xs font-semibold uppercase tracking-widest text-secondary-muted-30 mb-3 inline-block">
                        Measurable Impact
                    </span><h2 className="font-bold text-secondary-30 tracking-tight leading-tight">
                        Real outcomes for teams that care about candidate experience.
                    </h2></div>{
    /* 4 Outcome Metrics Strip */
  }<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">{stats.map((stat, index) => <motion.div
    key={stat.label}
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.06, duration: 0.4 }}
    className="pt-5 border-t-2 border-slate-200 hover:border-accent-10 transition-colors flex flex-col justify-between"
  ><div><div className="text-3xl font-semibold text-secondary-30 mb-2 tracking-tight tabular-nums">{stat.value}</div><h3 className="font-bold text-secondary-30 mb-1">{stat.label}</h3><p className="text-secondary-muted-30 leading-relaxed font-normal">{stat.subtext}</p></div></motion.div>)}</div>{
    /* Verified Partners */
  }<div className="pt-10 border-t border-neutral-100 flex flex-col md:flex-row items-center justify-between gap-6"><p className="text-xs font-semibold text-secondary-muted-30 uppercase tracking-wider">
                        Trusted by talent operations at scale:
                    </p><div className="flex flex-wrap items-center gap-8 sm:gap-12">
                      <img src={gaConsultingLogo} alt="G. A. Consulting Services" className="h-10 sm:h-12 w-auto object-contain" loading="lazy" />
                      <img src={gaDigitalLogo} alt="GA Digital Solutions" className="h-10 sm:h-12 w-auto object-contain" loading="lazy" />
                    </div></div></div></section>;
};
export default AboutStats;
