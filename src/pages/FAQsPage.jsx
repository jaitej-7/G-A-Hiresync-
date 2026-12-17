import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
import { SEOHead } from "../components/common/SEOHead";
import { PageCTA } from "../components/common/PageCTA";
import { menuData } from "../data/menuData";
const baseFaqs = [
  {
    question: "What is G A Hiresync?",
    answer: "G A Hiresync is an AI-powered recruitment operating system connecting recruitment agencies, enterprise talent teams, recruiters, interviewers, and candidates—complete with real-time in-app chat, notifications, and Support Ticketing with G A GRID."
  },
  {
    question: "How do G A Hiresync's AI Agents work?",
    answer: "Sarathi drafts complete JDs in 3–5 minutes (with doc parsing), Yogya allocates jobs to best-fit recruiters, Nipuna provides market compensation & supply insights, Vivarna summarizes job pipelines, and Mithwa AI acts as your global assistant."
  },
  {
    question: "How do Anvesha, Drishti, and the Public Job Board handle sourcing?",
    answer: "Anvesha extracts external LinkedIn profiles using automated X-Ray and Boolean strings, Drishti runs plain-English Smart Search across your agency resume bank with adjustable skill thresholds, and Public Job Board applications route straight to the dedicated recruiter board."
  },
  {
    question: "How do Pratibha, Prashna, Samiksha, and Gatherly work together?",
    answer: "Pratibha scores resume-to-JD alignment, Prashna generates AI interview questions and 1–10 manual skill rubrics, Samiksha compares 3 candidates side-by-side, and Gatherly runs live interviews inside G A Hiresync with full transcriptions and AI summaries."
  },
  {
    question: "How are Agency–Enterprise connections, T&C, and Replacements managed?",
    answer: "Companies connect with agencies via unique partner codes while agencies invite clients, formalize fees and replacement clauses in-app with Yuktha AI Negotiation Analysis, notify past applicants by email when jobs reopen, collect post-offer documents, and monitor replacements strictly under agreed terms."
  },
  {
    question: "How do AI Credits Monitoring and Support Ticketing work?",
    answer: "Teams can monitor how many AI credits are spent and which actions consume them in real time, while Support Ticketing with G A GRID lets customer and operations teams track and resolve issues cleanly."
  }
];
const moduleFaqs = [
  ...(menuData.platform?.items || []).flatMap((item) => item.faqs || []),
  ...(menuData.solutions?.items || []).flatMap((item) => item.faqs || []),
];
const faqs = [...baseFaqs, ...moduleFaqs];
const AccordionItem = ({ faq, isOpen, onClick }) => {
  return <div className="border-b border-neutral-200/60 last:border-0"><button
    className="w-full flex justify-between items-center gap-3 py-4 sm:py-6 text-left group focus:outline-none"
    onClick={onClick}
    aria-expanded={isOpen}
  ><span className={`text-base sm:text-lg font-medium transition-colors ${isOpen ? "text-accent-10" : "text-neutral-900 group-hover:text-accent-10"}`}>{faq.question}</span><motion.div
    animate={{ rotate: isOpen ? 180 : 0 }}
    transition={{ duration: 0.3, ease: "easeInOut" }}
    className="flex items-center justify-center h-8 w-8 shrink-0 rounded-full bg-neutral-50 text-neutral-400 group-hover:bg-neutral-100 group-hover:text-neutral-600 transition-colors"
  ><Icon icon="solar:alt-arrow-down-linear" className="text-xl" /></motion.div></button><AnimatePresence initial={false}>{isOpen && <motion.div
    initial={{ height: 0, opacity: 0 }}
    animate={{ height: "auto", opacity: 1 }}
    exit={{ height: 0, opacity: 0 }}
    transition={{ duration: 0.3, ease: "easeInOut" }}
    className="overflow-hidden"
  ><div className="pb-5 sm:pb-6 text-sm sm:text-base text-neutral-600 font-light leading-relaxed pr-2 sm:pr-12">{faq.answer}</div></motion.div>}</AnimatePresence></div>;
};
const FAQsPage = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
  return <div className="min-h-screen flex flex-col bg-transparent font-sans"><SEOHead
    title="Frequently Asked Questions (FAQs) | G A Hiresync"
    description="Find answers to common questions about G A Hiresync's AI candidate matching, ATS integrations, multi-tenant security, and enterprise onboarding."
    canonicalPath="/faqs"
    keywords="recruitment platform FAQs, ATS integration questions, AI screening security, hiring automation help"
    jsonLd={faqSchema}
  /><main className="flex-grow pt-24 pb-24 px-6 md:px-12 relative z-10"><div className="max-w-3xl mx-auto">{
    /* Header */
  }<div className="mb-16 text-center"><motion.h1
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="text-4xl md:text-5xl font-semibold text-neutral-900 tracking-tight mb-6"
  >
                            Frequently Asked Questions
                        </motion.h1><motion.p
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.1 }}
    className="text-lg text-neutral-500 font-light max-w-xl mx-auto"
  >
                            Everything you need to know about the product, ATS integrations, and data isolation. Can’t find what you’re looking for? Reach out to our solutions team.
                        </motion.p></div>{
    /* Accordion Container */
  }<motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.2 }}
    className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-4 md:p-8"
  >{faqs.map((faq, index) => <AccordionItem
    key={index}
    faq={faq}
    isOpen={openIndex === index}
    onClick={() => setOpenIndex(openIndex === index ? null : index)}
  />)}</motion.div></div></main>{
    /* Strategic FAQ Conversion CTA */
  }<PageCTA
    badge="Have custom technical or ATS requirements?"
    title="Still have questions? We're here to help."
    description="Speak directly with our engineering and recruitment architecture specialists about security, API access, or custom workflows."
    primaryBtnText="Book Guided Demo"
    primaryBtnLink="/contact-us"
    secondaryBtnText="Contact Support Desk"
    secondaryBtnLink="/contact-us"
  /></div>;
};
export default FAQsPage;
