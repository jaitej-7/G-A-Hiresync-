import { motion } from "framer-motion";

export const AboutTeam = () => {
  return (
    <section className="py-20 sm:py-24 bg-white text-slate-900 border-b border-slate-200/80">
      <div className="max-w-[1240px] mx-auto px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ background: "linear-gradient(135deg, #070E3A 0%, #0B175E 50%, #112485 100%)" }}
          className="relative rounded-3xl overflow-hidden text-white px-8 py-16 sm:px-16 sm:py-20 lg:py-24 text-center shadow-xl border border-blue-900/40"
        >
          <div
            className="absolute -top-28 -left-28 w-96 h-96 bg-blue-400/15 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-28 -right-28 w-96 h-96 bg-indigo-400/15 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
            <div className="flex items-center gap-2.5 mb-8">
              <span
                style={{ color: "#070E3A" }}
                className="px-3.5 py-1 rounded-full bg-white text-xs font-bold uppercase tracking-widest shadow-xs"
              >
                Voice of Our Team
              </span>
              <span className="px-3.5 py-1 rounded-full bg-white/15 border border-white/30 text-white text-xs font-bold uppercase tracking-widest">
                GA HireSync
              </span>
            </div>

            <blockquote className="text-2xl sm:text-3xl lg:text-[36px] font-serif font-normal text-white/90 leading-[1.25] tracking-tight mb-10">
              “We didn’t build GA HireSync to replace recruiters— <br className="hidden sm:inline" />
              we built it to give them their <span className="italic text-white">time back.</span>”
            </blockquote>

            <div className="text-sm sm:text-base font-semibold text-white tracking-wide">
              Team G A HireSync
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutTeam;
