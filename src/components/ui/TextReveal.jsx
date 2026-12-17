import { useRef } from "react";
import { motion, useInView } from "framer-motion";
export const TextReveal = ({
  children,
  className = "",
  delay = 0,
  as = "span"
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-5% 0px" });
  const words = children.split(" ");
  const Component = as;
  return <Component ref={ref} className={`inline-flex flex-wrap justify-center gap-x-[0.25em] text-center w-full ${className}`}>{words.map((word, i) => <span key={i} className="inline-block overflow-hidden py-1 -my-1"><motion.span
    initial={{
      y: "115%",
      opacity: 0,
      filter: "blur(8px)"
    }}
    animate={isInView ? {
      y: "0%",
      opacity: 1,
      filter: "blur(0px)"
    } : {}}
    transition={{
      duration: 0.8,
      delay: delay + i * 0.04,
      ease: [0.16, 1, 0.3, 1]
    }}
    className="inline-block will-change-transform"
  >{word}</motion.span></span>)}</Component>;
};
export default TextReveal;
