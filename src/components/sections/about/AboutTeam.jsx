import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
const team = [
  {
    name: "Chris Garcia",
    role: "Head of Infrastructure & Reliability",
    bio: "Former Principal SRE with 12+ years scaling high-availability enterprise cloud platforms and secure multi-tenant architectures.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop",
    focus: "SOC2 & Cloud Uptime",
    linkedIn: "https://www.linkedin.com/company/gahiresync"
  },
  {
    name: "Sarah Chen",
    role: "Head of Product & AI Architecture",
    bio: "Previously led talent intelligence systems at scale. Dedicated to building explainable matching algorithms that recruiters trust.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1200&auto=format&fit=crop",
    focus: "Explainable Matching",
    linkedIn: "https://www.linkedin.com/company/gahiresync"
  },
  {
    name: "Marcus Johnson",
    role: "VP of Recruiter Experience & Delivery",
    bio: "14-year veteran in executive search and tech staffing. Oversees our customer advisory council and recruiter training workflows.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop",
    focus: "Recruiter Workflows",
    linkedIn: "https://www.linkedin.com/company/gahiresync"
  }
];
export const AboutTeam = () => {
  return <section className="py-24 bg-white text-slate-900 border-b border-slate-200/80"><div className="max-w-[1240px] mx-auto px-6 sm:px-8">{
    /* Section Header */
  }<div className="max-w-2xl mb-16"><h2 className="text-[36px] md:text-[36px] font-extrabold text-slate-900 tracking-[-0.035em] leading-[1.15] mb-4">
                        The People Behind the Platform
                    </h2><p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
                        Our leadership team bridges frontline recruitment operations with modern software engineering.
                    </p></div>{
    /* Team Grid */
  }<div className="grid grid-cols-1 md:grid-cols-3 gap-8">{team.map((member, index) => <motion.div
    key={member.name}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1, duration: 0.5 }}
    className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-md hover:border-slate-300 transition-all group flex flex-col justify-between"
  ><div><div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 relative"><img
    src={member.image}
    alt={member.name}
    className="w-full h-full object-cover object-top group-hover:scale-102 transition-transform duration-500"
    loading="lazy"
  /></div><div className="p-6 sm:p-7"><h3 className="text-xl font-bold text-slate-900 tracking-tight mb-1">{member.name}</h3><p className="text-xs font-semibold text-blue-600 mb-4">{member.role}</p><p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">{member.bio}</p></div></div><div className="px-6 pb-6 pt-0 flex items-center justify-between border-t border-slate-100 pt-4 mt-2"><span className="text-xs text-slate-400 font-medium flex items-center gap-1.5"><Icon icon="solar:shield-check-bold" className="text-slate-400 text-sm" /><span>Leadership Team</span></span><a
    href={member.linkedIn}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`${member.name} on LinkedIn`}
    className="w-8 h-8 rounded-full bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-[#0A66C2] flex items-center justify-center text-sm transition-colors border border-slate-200/60"
  ><Icon icon="ri:linkedin-fill" /></a></div></motion.div>)}</div></div></section>;
};
export default AboutTeam;
