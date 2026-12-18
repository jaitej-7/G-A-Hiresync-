import { Icon } from "@iconify/react";
import gaGridLogo from "../../assets/logos/ga-grid.webp";
const integrations = [
  { name: "Gatherly", icon: "solar:videocamera-record-bold-duotone", color: "#0EA5E9", tag: "Live Interviews & Huddles" },
  { name: "Mithwa AI", icon: "solar:chat-round-dots-bold-duotone", color: "#002266", tag: "Global AI Copilot Widget" },
  { name: "LinkedIn", icon: "logos:linkedin-icon", color: "#0077B5", tag: "OAuth2 & Direct Job Posting" },
  { name: "G A GRID", logo: gaGridLogo, color: "#4F46E5", tag: "External Support Ticketing" },
  { name: "Email (Resend)", icon: "solar:letter-bold-duotone", color: "#10B981", tag: "Transactional & Scheduled Email" },
  { name: "WhatsApp", icon: "logos:whatsapp-icon", color: "#25D366", tag: "Direct Candidate Outreach", comingSoon: true },
  { name: "SMS & Tel", icon: "solar:chat-square-like-bold", color: "#6366F1", tag: "Automated Reminders", comingSoon: true }
];
const Integrations = () => {
  return <section className="py-16 sm:py-20 lg:py-24 bg-slate-50 relative border-t border-slate-200/80 overflow-hidden"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left sm:text-center relative z-10">{
    /* Section Header */
  }<div className="max-w-3xl sm:mx-auto mb-12 sm:mb-16"><span className="text-xs font-bold uppercase tracking-widest text-slate-500 inline-block mb-4">
                        Connected Ecosystem
                    </span><h2 className="font-semibold tracking-tight text-secondary-30 mb-4 sm:mb-5 leading-[1.14]">
                        Works With Your Existing Stack
                    </h2><p className="text-slate-600 text-sm sm:text-base font-normal max-w-2xl sm:mx-auto leading-relaxed">
                        Zero disruption or rip-and-replace. G A Hiresync hooks directly into your preferred messaging, calendar, and identity tools.
                    </p></div>{
    /* Bento Grid - 2x2 Bento on mobile/tablet, 4 cols on desktop */
  }<div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-6 max-w-5xl mx-auto">{integrations.map((item) => <div
    key={item.name}
    className="group relative bg-white p-4 sm:p-6 lg:p-7 rounded-2xl border border-slate-200/80 hover:border-blue-200 flex flex-col items-start justify-between text-left sm:items-center sm:justify-center sm:text-center transition-all duration-300 shadow-[0_2px_10px_rgba(15,23,42,0.03)] hover:shadow-[0_12px_24px_rgba(15,23,42,0.08)] hover:-translate-y-1 min-h-[136px] sm:min-h-[164px]"
  >{
    /* Icon Container */
  }<div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">{item.logo ? <img src={item.logo} alt={item.name} className="w-8 h-8 sm:w-10 sm:h-10 object-contain" loading="lazy" /> : <Icon icon={item.icon} className="text-2xl sm:text-3xl" style={{ color: item.color }} />}</div>{
    /* Info */
  }<div><h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-accent-10 transition-colors">{item.name}</h3><p className="text-xs text-slate-500 mt-1 font-medium">{item.tag}</p>{item.comingSoon && <span className="inline-block mt-2 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-xs font-medium text-amber-700">Coming Soon</span>}</div></div>)}</div></div></section>;
};
export default Integrations;
