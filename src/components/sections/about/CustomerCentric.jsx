import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
const CustomerCentric = () => {
  return <section className="py-24 bg-neutral-50/60 border-t border-neutral-200/60 text-neutral-900"><div className="max-w-[840px] mx-auto px-6 text-center"><motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="flex flex-col items-center"
  ><span className="text-brand-purple font-semibold text-xs uppercase tracking-wider bg-brand-purple/10 px-3.5 py-1.5 rounded-full mb-5">
                        Start The Conversation
                    </span><h2 className="text-[36px] md:text-[36px] font-bold tracking-tight text-neutral-900 mb-6 leading-[1.2]">
                        Ready to see how G A Hiresync fits into your hiring team?
                    </h2><p className="text-neutral-600 text-base sm:text-lg leading-relaxed max-w-xl mb-10 font-normal">
                        Talk directly to an enterprise talent specialist. We'll map your existing ATS and sourcing workflows to our intelligent workspace in a 15-minute intro.
                    </p>{
    /* Unified Brand Button & Trust Chips */
  }<div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center"><Link to="/contact-us" className="w-full sm:w-auto"><motion.button
    whileHover={{ scale: 1.03 }}
    whileTap={{ scale: 0.97 }}
    transition={{ type: "spring", stiffness: 400, damping: 17 }}
    className="w-full sm:w-auto bg-neutral-900 hover:bg-neutral-800 text-white px-9 py-4 rounded-full font-semibold text-sm sm:text-base shadow-lg shadow-neutral-900/15 transition-all cursor-pointer flex items-center justify-center gap-2"
  ><span>Schedule a Friendly Chat</span><Icon icon="solar:arrow-right-linear" className="text-lg" /></motion.button></Link><Link to="/features/jobs" className="w-full sm:w-auto"><motion.button
    whileHover={{ scale: 1.03 }}
    whileTap={{ scale: 0.97 }}
    transition={{ type: "spring", stiffness: 400, damping: 17 }}
    className="w-full sm:w-auto border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-800 px-8 py-4 rounded-full font-semibold text-sm sm:text-base transition-all cursor-pointer"
  >
                                Self-Guided Tour
                            </motion.button></Link></div><div className="flex items-center gap-6 mt-8 text-xs text-neutral-500 font-medium"><span className="flex items-center gap-1.5"><Icon icon="solar:check-circle-bold" className="text-emerald-500 text-sm" />
                            No pushy sales calls
                        </span><span className="flex items-center gap-1.5"><Icon icon="solar:check-circle-bold" className="text-emerald-500 text-sm" />
                            Setup in under 48 hours
                        </span></div></motion.div></div></section>;
};
export default CustomerCentric;
