import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
export const GlassCard = ({
  children,
  className = "",
  spotlight = true,
  spotlightColor = "rgba(56, 189, 248, 0.12)",
  onClick,
  hoverEffect = true
}) => {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 300, damping: 25 });
  const smoothY = useSpring(mouseY, { stiffness: 300, damping: 25 });
  const handleMouseMove = (e) => {
    if (!cardRef.current || !spotlight) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };
  return <motion.div
    ref={cardRef}
    onMouseMove={handleMouseMove}
    onClick={onClick}
    whileHover={hoverEffect ? { y: -2, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } } : {}}
    className={`relative rounded-3xl bg-slate-950/70 border border-white/10 backdrop-blur-xl shadow-2xl overflow-hidden ${onClick ? "cursor-pointer" : ""} ${className}`}
  >{
    /* Interactive Spotlight Radial Gradient */
  }{spotlight && <motion.div
    className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 hover:opacity-100 transition-opacity duration-300"
    style={{
      background: useTransform(
        [smoothX, smoothY],
        ([x, y]) => `radial-gradient(350px circle at ${x}px ${y}px, ${spotlightColor}, transparent 70%)`
      )
    }}
  />}<div className="relative z-10 w-full h-full">{children}</div></motion.div>;
};
export default GlassCard;
