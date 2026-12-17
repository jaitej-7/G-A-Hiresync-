import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
const InitialLoader = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 300);
          return 100;
        }
        const increment = Math.floor(Math.random() * 15) + 10;
        return Math.min(prev + increment, 100);
      });
    }, 120);
    return () => clearInterval(interval);
  }, []);
  return <AnimatePresence>{isLoading && <motion.div
    initial={{ opacity: 1 }}
    exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
    className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#FDFBF7]"
  >{
    /* Brand Logo Container */
  }<motion.div
    initial={{ scale: 0.9, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ duration: 0.4 }}
    className="flex flex-col items-center gap-6"
  >{
    /* Logo Icon with subtle pulse */
  }<div className="relative flex items-center justify-center"><motion.div
    animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    className="absolute -inset-3 bg-purple-200/50 rounded-2xl blur-md"
  /><div className="w-14 h-14 bg-neutral-900 rounded-xl flex items-center justify-center shadow-2xl relative z-10"><Icon icon="solar:box-minimalistic-bold" className="text-white text-2xl" /></div></div>{
    /* Title */
  }<div className="flex items-center gap-2"><span className="font-sans font-bold text-2xl tracking-tight text-neutral-900">
                                G A Hiresync
                            </span><span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 text-[10px] font-bold uppercase tracking-wider">
                                AI 2.0
                            </span></div>{
    /* Minimal Progress Bar */
  }<div className="w-48 h-1 bg-neutral-200/80 rounded-full overflow-hidden mt-4 relative"><motion.div
    className="h-full bg-neutral-900 rounded-full"
    initial={{ width: "0%" }}
    animate={{ width: `${progress}%` }}
    transition={{ ease: "easeOut", duration: 0.2 }}
  /></div>{
    /* Percentage */
  }<span className="font-mono text-xs text-neutral-400 font-medium">{progress}%
                        </span></motion.div></motion.div>}</AnimatePresence>;
};
export default InitialLoader;
