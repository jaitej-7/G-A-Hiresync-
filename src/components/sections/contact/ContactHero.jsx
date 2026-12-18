import { motion } from "framer-motion";
const ContactHero = () => {
  return <section className="relative pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-clip flex flex-col justify-center bg-[#FAFAF9]">
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] bg-gradient-to-b from-blue-50/80 via-slate-50/40 to-transparent rounded-full blur-[110px]" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-slate-200/80 to-transparent" />
    </div>
    <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10"><div className="flex flex-col items-center text-center"><motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-slate-200 bg-white text-xs font-medium text-slate-600 uppercase tracking-wider mb-6 shadow-xs"
  ><span className="w-2 h-2 rounded-lg bg-accent-10" />
                        Get In Touch
                    </motion.div><motion.h1
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.08 }}
    className="text-[32px] sm:text-[36px] font-semibold leading-[1.2] text-slate-900 mb-4 tracking-tight lg:whitespace-nowrap"
  >
                        Connecting professionals and forging career paths</motion.h1><motion.p
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.16 }}
    className="text-base text-slate-600 max-w-2xl font-normal leading-relaxed"
  >
                        One connection at a time. Reach out to our team to discover how G A Hiresync can transform your hiring.
                    </motion.p></div></div></section>;
};
export default ContactHero;
