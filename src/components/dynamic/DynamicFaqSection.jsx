import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
export const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return <div className="border border-slate-200 rounded-xl bg-white overflow-hidden mb-4 transition-all hover:border-slate-300"><button
    onClick={() => setIsOpen(!isOpen)}
    className="w-full flex items-center justify-between gap-3 p-4 sm:p-6 text-left"
  ><span className="font-semibold text-secondary-30 text-base sm:text-lg">{question}</span><motion.div animate={{ rotate: isOpen ? 180 : 0 }} className="text-slate-600 shrink-0"><Icon icon="solar:alt-arrow-down-linear" className="text-xl sm:text-2xl" /></motion.div></button><AnimatePresence>{isOpen && <motion.div
    initial={{ height: 0, opacity: 0 }}
    animate={{ height: "auto", opacity: 1 }}
    exit={{ height: 0, opacity: 0 }}
    className="overflow-hidden"
  ><div className="px-4 sm:px-6 pb-4 sm:pb-6 text-sm sm:text-base text-secondary-muted-30 leading-relaxed font-normal">{answer}</div></motion.div>}</AnimatePresence></div>;
};
export const DynamicFaqSection = ({ faqs }) => {
  if (!faqs || faqs.length === 0) return null;
  return <section className="py-14 sm:py-24 bg-slate-50 border-t border-slate-200/80"><div className="max-w-4xl mx-auto px-4 sm:px-6"><div className="text-center mb-10 sm:mb-16"><h2 className="font-bold text-secondary-30 mb-4 tracking-tight">
            Frequently Asked Questions
          </h2><p className="text-slate-600 text-base max-w-xl mx-auto">
            Everything you need to know about this module and how it fits into your workflow.
          </p></div><div>{faqs.map((faq, index) => <FAQItem key={index} question={faq.question} answer={faq.answer} />)}</div></div></section>;
};
