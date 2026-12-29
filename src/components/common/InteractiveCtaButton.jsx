import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
export const InteractiveCtaButton = ({
  children,
  to,
  onClick,
  type = "button",
  disabled = false,
  icon = "solar:arrow-right-linear",
  size = "md",
  fullWidth = false,
  className = "",
  ariaLabel
}) => {
  const btnRef = useRef(null);
  const [magnet, setMagnet] = useState({ x: 0, y: 0 });
  const handleMouseMove = (e) => {
    if (disabled) return;
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setMagnet({ x: relX * 4.5, y: relY * 3 });
  };
  const resetMagnet = () => setMagnet({ x: 0, y: 0 });
  const sizeClasses = size === "sm" ? "px-4 py-2 text-xs gap-2" : size === "lg" ? "px-6 py-3 text-sm gap-2" : "px-4 py-2 text-[13.5px] gap-2";
  const circleClasses = size === "sm" ? "w-5 h-5 text-xs" : "w-6 h-6 text-xs";
  const buttonElement = <motion.button
    ref={btnRef}
    type={to ? "button" : type}
    disabled={disabled}
    onClick={onClick}
    onMouseMove={handleMouseMove}
    onMouseLeave={resetMagnet}
    animate={disabled ? { x: 0, y: 0 } : { x: magnet.x, y: magnet.y }}
    whileHover={disabled ? void 0 : { scale: 1.03 }}
    whileTap={disabled ? void 0 : { scale: 0.96 }}
    transition={{ type: "spring", stiffness: 380, damping: 22 }}
    aria-label={ariaLabel}
    className={`group relative overflow-hidden rounded-lg bg-accent-10 hover:bg-accent-hover-10 text-white font-medium transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-10/40 ${sizeClasses} ${fullWidth ? "w-full" : ""} ${className}`}
  ><span className="relative z-10 flex items-center gap-2">{children}</span><span
    className={`relative z-10 rounded-full bg-white/20 text-white flex items-center justify-center overflow-hidden shrink-0 transition-transform duration-300 group-hover:scale-105 ${circleClasses}`}
  ><Icon
    icon={icon}
    className="transition-transform duration-300 group-hover:translate-x-5"
  /><Icon
    icon={icon}
    className="absolute -translate-x-5 transition-transform duration-300 group-hover:translate-x-0"
  /></span></motion.button>;
  if (to) {
    if (to.startsWith("/app")) {
      return <a href={to} className={fullWidth ? "block w-full" : "inline-block"} aria-label={ariaLabel}>{buttonElement}</a>;
    }
    return <Link to={to} className={fullWidth ? "block w-full" : "inline-block"} aria-label={ariaLabel}>{buttonElement}</Link>;
  }
  return buttonElement;
};
export default InteractiveCtaButton;
