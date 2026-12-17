import { useEffect, useState } from "react";
import { motion } from "framer-motion";
const AnimatedCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isTextHover, setIsTextHover] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    if ("ontouchstart" in window || navigator.maxTouchPoints > 0) {
      return;
    }
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };
    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;
      const isInteractive = target.tagName.toLowerCase() === "button" || target.tagName.toLowerCase() === "a" || target.tagName.toLowerCase() === "input" || target.tagName.toLowerCase() === "select" || target.tagName.toLowerCase() === "textarea" || target.tagName.toLowerCase() === "label" || target.getAttribute("role") === "button" || target.closest("button") || target.closest("a") || target.closest(".btn") || target.closest(".nav-link") || target.closest(".user-chip") || target.closest(".fab-button") || target.closest(".fab-item") || target.closest(".card") || target.closest(".clickable") || target.closest("[onClick]");
      const isInput = target.tagName.toLowerCase() === "input" || target.tagName.toLowerCase() === "textarea";
      setIsHovering(!!isInteractive);
      setIsTextHover(isInput);
    };
    const handleMouseLeave = () => {
      setIsVisible(false);
    };
    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mouseover", handleMouseOver);
    document.body.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isVisible]);
  if (!isVisible) return null;
  return <>{
    /* Small solid lead dot */
  }<motion.div
    className="fixed top-0 left-0 w-2.5 h-2.5 bg-blue-600 rounded-full pointer-events-none z-[99999] shadow-sm"
    animate={{
      x: mousePosition.x - 5,
      y: mousePosition.y - 5,
      scale: isTextHover ? 0.5 : isHovering ? 0 : 1,
      opacity: isHovering ? 0 : 1
    }}
    transition={{ type: "tween", ease: "backOut", duration: 0 }}
  />{
    /* Larger trailing interactive ring */
  }<motion.div
    className="fixed top-0 left-0 w-8 h-8 border-2 border-blue-500/80 rounded-full pointer-events-none z-[99998]"
    animate={{
      x: mousePosition.x - 16,
      y: mousePosition.y - 16,
      scale: isHovering ? 1.6 : 1,
      backgroundColor: isHovering ? "rgba(37, 99, 235, 0.12)" : "transparent",
      borderColor: isHovering ? "#2563eb" : "rgba(37, 99, 235, 0.4)"
    }}
    transition={{
      type: "spring",
      stiffness: 250,
      damping: 20,
      mass: 0.2
    }}
  /></>;
};
export default AnimatedCursor;
