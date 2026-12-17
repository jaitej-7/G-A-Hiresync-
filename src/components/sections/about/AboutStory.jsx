import { motion } from "framer-motion";
const milestones = [
  {
    year: "2021",
    title: "The Spreadsheet Breaking Point",
    tag: "Inception",
    description: "Operating as GA Consulting, our team was juggling 60+ technical openings across 12 enterprises. Spreadsheets crashed, candidates slipped through the cracks, and recruiters burned out on repetitive manual data entry. We knew there had to be a better way."
  },
  {
    year: "2022",
    title: "Built in the Trenches",
    tag: "First Prototype",
    description: "Rather than buying yet another bulky legacy ATS, our senior recruiters sat side-by-side with engineers to build internal automation scripts. Sourcing velocity jumped 3x in 90 days."
  },
  {
    year: "2023",
    title: "Opening the Platform to Agencies",
    tag: "Scale",
    description: "Other recruitment agencies and enterprise partners asked to license our internal toolkit. We redesigned the engine with multi-tenant workspace isolation and automated milestone billing."
  },
  {
    year: "Today",
    title: "The AI-Powered Recruiter Workspace",
    tag: "Now Live",
    description: "Powering over 25,000 candidate evaluations every month with explainable fitment scores, automated interview loop orchestration, and zero recruiter burnout."
  }
];
const AboutStory = () => {
  return <section className="py-24 bg-white text-neutral-900 border-b border-neutral-200/60"><div className="max-w-[1240px] mx-auto px-6 sm:px-8"><div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">{
    /* Left Sticky Column: Editorial Narrative */
  }<div className="lg:col-span-5 lg:sticky lg:top-28"><span className="text-[11px] font-bold uppercase tracking-widest text-brand-purple bg-purple-50 border border-purple-200/60 px-3 py-1 rounded-full mb-4 inline-block">
                            Our Origins
                        </span><h2 className="text-[36px] sm:text-[36px] font-serif font-bold text-neutral-900 tracking-tight leading-tight mb-6">
                            Born out of real recruitment struggles, not a silicon valley whiteboard.
                        </h2><div className="space-y-4 text-neutral-600 text-sm sm:text-base leading-relaxed font-normal"><p>
                                Most recruitment platforms are designed by software developers who have never sourced a candidate, made an offer negotiation call, or endured a 6:00 PM candidate dropout.
                            </p><p>
                                G A Hiresync was born inside an active recruitment firm. Every button, scorecard matrix, and automated follow-up exists because our recruiters needed it yesterday.
                            </p></div>{
    /* Impact Quote Box */
  }<div className="mt-8 p-6 rounded-2xl bg-neutral-50 border border-neutral-200/80"><p className="text-neutral-800 text-sm italic font-serif leading-relaxed">
                                “We don't measure success by how many hours users spend inside our software. We measure success by how quickly they can close high-quality hires and close their laptops.”
                            </p><p className="text-xs font-bold text-neutral-900 mt-3">— G A Hiresync Product Philosophy</p></div></div>{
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
  }<div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-white border-2 border-neutral-400 group-hover:border-brand-purple group-hover:bg-brand-purple transition-all duration-300" /><div className="flex items-center gap-3 mb-2"><span className="text-xl sm:text-2xl font-bold font-serif text-neutral-900">{item.year}</span><span className="text-[10px] font-bold uppercase tracking-wider text-brand-purple bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-100">{item.tag}</span></div><h3 className="text-base sm:text-lg font-bold text-neutral-900 mb-2">{item.title}</h3><p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-normal">{item.description}</p></motion.div>)}</div></div></div></section>;
};
export default AboutStory;
