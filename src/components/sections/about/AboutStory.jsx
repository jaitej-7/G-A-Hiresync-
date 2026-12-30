import { motion } from "framer-motion";
const milestones = [
  {
    year: "2022",
    title: "Recruitment Support Services",
    tag: "Foundation",
    description: "Initiated Recruitment Support Services by 'G. A. Consulting Services'."
  },
  {
    year: "2023",
    title: "Platform Vision & Micro-Automation",
    tag: "Idea",
    description: "Based on operational challenges, visualised the need for a platform where all stakeholders can sync. Initiated selective micro steps automation."
  },
  {
    year: "2024",
    title: "Recruitment Tracking & Management",
    tag: "Proof of Concept",
    description: "Built proof of concept for a Recruitment Tracking and Management Platform."
  },
  {
    year: "2025",
    title: "Stakeholder-Tested Models",
    tag: "Prototype",
    description: "With dedicated resources, built wireframes, clickable mockups, and rough models tested with stakeholders and target users."
  },
  {
    year: "2026",
    title: "Internal Live Release",
    tag: "MVP",
    description: "Smallest live release with basic reliability and analytics with our internal team to understand if real users adopt, retain, and pay for the core value."
  },
  {
    year: "2027",
    title: "Controlled Cohort Rollout",
    tag: "Pilot",
    description: "Gearing for controlled rollout to a specific cohort, client, or site in Q1 2027 for going wide in Q2/Q3 2027 incorporating the changes required."
  }
];
const AboutStory = () => {
  return <section className="py-24 bg-white text-neutral-900 border-b border-neutral-200/60"><div className="max-w-[1240px] mx-auto px-6 sm:px-8"><div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">{
    /* Left Sticky Column: Editorial Narrative */
  }<div className="lg:col-span-5 lg:sticky lg:top-28"><span className="text-xs font-bold uppercase tracking-widest text-brand-purple bg-purple-50 border border-purple-200/60 px-3 py-1 rounded-full mb-4 inline-block">
                            Our Origins
                        </span><h2 className="text-[36px] sm:text-[36px] font-serif font-bold text-neutral-900 tracking-tight leading-tight mb-6">
                            Born inside a recruitment business
                        </h2><div className="space-y-4 text-neutral-600 text-sm sm:text-base leading-relaxed font-normal"><p>
                                GA HireSync is a product of G.A. Consulting Services. It grew out of everyday recruiting problems: resumes spread across inboxes, spreadsheets that could not keep up, candidates who went quiet and follow-ups that depended on someone remembering.
                            </p><p>
                                The platform is designed around those moments. A recruiter needs to know whom to call next. A hiring manager needs a shortlist to compare. An agency and its client need agreed terms before a dispute begins.
                            </p></div></div>{
    /* Right Column: Milestones Timeline */
  }<div className="lg:col-span-7 space-y-8 pl-0 lg:pl-6">{milestones.map((item, idx) => <motion.div
    key={item.year}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: idx * 0.1, duration: 0.5 }}
    className="relative pl-8 sm:pl-10 border-l-2 border-neutral-200 hover:border-brand-purple transition-colors duration-300 group"
  >{
    /* Milestone Dot Indicator */
  }<div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-white border-2 border-neutral-400 group-hover:border-brand-purple group-hover:bg-brand-purple transition-all duration-300" /><div className="flex items-center gap-3 mb-2"><span className="text-xl sm:text-2xl font-bold font-serif text-neutral-900">{item.year}</span><span className="text-xs font-bold uppercase tracking-wider text-brand-purple bg-purple-50 px-3 py-0.5 rounded-full border border-purple-100">{item.tag}</span></div><h3 className="text-base sm:text-lg font-bold text-neutral-900 mb-2">{item.title}</h3><p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-normal">{item.description}</p></motion.div>)}</div></div></div></section>;
};
export default AboutStory;
