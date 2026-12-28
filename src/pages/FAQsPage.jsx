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
    answer: "Anvesha supports candidate discovery through AI-assisted sourcing via LinkedIn Boolean and X-Ray searches, while Drishti helps recruiters search and filter candidate profiles within the associated G A Hiresync database using relevant skills, experience, and job requirements. The Public Job Board provides an additional channel for attracting candidates through published job openings, bringing relevant talent into a central recruitment workflow."
  },
  {
    question: "How do Pratibha and Prashna work together?",
    answer: "Pratibha assists with resume screening by checking whether a candidate's profile aligns with the job description, while Prashna helps recruiters evaluate candidate technical skills with structured questions and skill-set ratings."
  },
  {
    question: "How many Collaborative JD Edit Requests are allowed?",
    answer: "Collaborative JD edit requests are limited to 3 requests per job description. Users can review their remaining request count directly within their workspace or contact the G A Hiresync support team for assistance."
  },
  {
    question: "What does Nipuna AI do?",
    answer: "Nipuna AI provides market and talent intelligence, including salary benchmarks, skill availability, and hiring market insights to help teams calibrate requisitions."
  },
  {
    question: "What does Vivarna AI do?",
    answer: "Vivarana AI generates automated candidate and interview summaries, giving recruiters and hiring managers structured highlights of profiles, screening notes, and interview takeaways."
  },
  {
    question: "What does Mithwa AI do?",
    answer: "Mithwa AI acts as your global workspace assistant—answering questions, drafting communications, and guiding recruitment actions across G A Hiresync."
  },
  {
    question: "What does the 3-Candidate Compare Matrix (Samiksha) evaluate?",
    answer: "Samiksha helps hiring teams evaluate up to three shortlisted candidates side-by-side against relevant job criteria—including skills, experience, qualifications, compensation, notice period, and assessment feedback."
  },
  {
    question: "Do interviewers need to install a separate video app? (Gatherly)",
    answer: "No. Interviewers can conduct live interviews directly inside G A Hiresync using built-in Gatherly video rooms, complete with live transcriptions, AI summaries, and 1–10 Prashna skill scoring."
  },
  {
    question: "How are Agency–Enterprise connections, T&C (Yuktha AI), and Replacements managed?",
    answer: "Companies connect with agencies via unique partner codes while agencies invite clients, formalize fees and replacement clauses in-app with Yuktha AI Negotiation Analysis, notify past applicants by email when jobs reopen, collect post-offer documents, and monitor replacements strictly under agreed terms."
  },
  {
    question: "How do AI Credits Monitoring and Support Ticketing work?",
    answer: "Teams can monitor how many AI credits are spent and which actions consume them in real time, while Support Ticketing with G A GRID lets customer and operations teams track and resolve issues cleanly."
  }
];
const excludedModuleQuestions = new Set([
  "How many Collaborative JD Edit Requests are allowed?",
  "What does Nipuna, Vivarna, and Mithwa AI do?",
  "What does the 3-Candidate Compare Matrix evaluate?",
  "Do interviewers need to install a separate video app?"
]);
const moduleFaqs = [
  ...(menuData.platform?.items || []).flatMap((item) => item.faqs || []),
  ...(menuData.solutions?.items || []).flatMap((item) => item.faqs || []),
].filter((faq) => !excludedModuleQuestions.has(faq.question));
const faqs = [...baseFaqs, ...moduleFaqs];
const AccordionItem = ({ faq, isOpen, onClick }) => {
  return <div className="border-b border-neutral-200/60 last:border-0"><button
    className="w-full flex justify-between items-center gap-3 py-4 sm:py-6 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-10/40 rounded-lg"
    onClick={onClick}
    aria-expanded={isOpen}
  ><span className={`text-base sm:text-lg font-medium transition-colors ${isOpen ? "text-accent-10" : "text-neutral-900 group-hover:text-accent-10"}`}>{faq.question}</span><motion.div
    animate={{ rotate: isOpen ? 180 : 0 }}
    transition={{ duration: 0.3, ease: "easeInOut" }}
    className="flex items-center justify-center h-8 w-8 shrink-0 rounded-full bg-neutral-50 text-neutral-400 group-hover:bg-neutral-100 group-hover:text-neutral-600 transition-colors"
  ><Icon icon="solar:alt-arrow-down-linear" aria-hidden="true" className="text-xl" /></motion.div></button><AnimatePresence initial={false}>{isOpen && <motion.div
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
