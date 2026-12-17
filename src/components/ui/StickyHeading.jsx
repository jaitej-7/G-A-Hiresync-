import { motion } from "framer-motion";
export const StickyHeading = ({
  title,
  badgeText,
  gradientWord,
  subtitle,
  className = "text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 max-w-4xl mx-auto text-center flex flex-col items-center justify-center leading-[1.15]"
}) => {
  return <div className="w-full relative z-20 mb-16 flex flex-col items-center text-center">{badgeText && <motion.div
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-200 bg-white text-xs font-semibold text-slate-700 mb-6 shadow-xs"
  ><span className="w-1.5 h-1.5 rounded-full bg-blue-600" aria-hidden="true" /><span>{badgeText}</span></motion.div>}<motion.h2
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    className={`relative w-full z-10 ${className}`}
  >{title.map((line, lineIndex) => <div key={lineIndex} className="inline-block w-full">{line.split(" ").map((word, wordIndex) => {
    const cleanWord = word.replace(/[^a-zA-Z0-9-]/g, "").toLowerCase();
    const gradWords = gradientWord ? gradientWord.split(" ").map((w) => w.replace(/[^a-zA-Z0-9-]/g, "").toLowerCase()) : [];
    const isGrad = gradWords.includes(cleanWord);
    return <span key={wordIndex} className="mr-[0.25em] inline-block">{isGrad ? <span className="text-blue-600">{word}</span> : word}</span>;
  })}</div>)}</motion.h2>{subtitle && <motion.div
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: 0.12, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed mt-5 text-center font-normal"
  >{subtitle}</motion.div>}</div>;
};
