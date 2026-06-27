import { useState, useRef, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";

interface TooltipProps {
  content: string;
  children: ReactNode;
  position?: "top" | "bottom" | "left" | "right";
  delay?: number;
}

export default function Tooltip({
  content,
  children,
  position = "top",
  delay = 150,
}: TooltipProps) {
  const [active, setActive] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const showTooltip = () => {
    timeoutRef.current = setTimeout(() => {
      setActive(true);
    }, delay);
  };

  const hideTooltip = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setActive(false);
  };

  // Position specific class sets and slide coordinates
  const positionClasses = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2.5",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2.5",
    left: "right-full top-1/2 -translate-y-1/2 mr-2.5",
    right: "left-full top-1/2 -translate-y-1/2 ml-2.5",
  };

  // Arrow alignment triangles
  const arrowClasses = {
    top: "top-full left-1/2 -translate-x-1/2 -mt-1 border-t-accent-green/80 border-x-transparent border-b-transparent",
    bottom: "bottom-full left-1/2 -translate-x-1/2 -mb-1 border-b-accent-green/80 border-x-transparent border-t-transparent",
    left: "left-full top-1/2 -translate-y-1/2 -ml-1 border-l-accent-green/80 border-y-transparent border-r-transparent",
    right: "right-full top-1/2 -translate-y-1/2 -mr-1 border-r-accent-green/80 border-y-transparent border-l-transparent",
  };

  const animateOffsets = {
    top: { opacity: 1, y: 0, scale: 1 },
    bottom: { opacity: 1, y: 0, scale: 1 },
    left: { opacity: 1, x: 0, scale: 1 },
    right: { opacity: 1, x: 0, scale: 1 },
  };

  const initialOffsets = {
    top: { opacity: 0, y: 5, scale: 0.95 },
    bottom: { opacity: 0, y: -5, scale: 0.95 },
    left: { opacity: 0, x: 5, scale: 0.95 },
    right: { opacity: 0, x: -5, scale: 0.95 },
  };

  return (
    <div
      className="relative inline-block"
      onMouseEnter={showTooltip}
      onMouseLeave={hideTooltip}
      onFocus={showTooltip}
      onBlur={hideTooltip}
    >
      {children}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={initialOffsets[position]}
            animate={animateOffsets[position]}
            exit={initialOffsets[position]}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className={`absolute z-[100] px-2.5 py-1.5 rounded bg-dark-deep/95 border border-accent-green/40 shadow-xl pointer-events-none whitespace-nowrap ${positionClasses[position]}`}
          >
            <span className="text-[10px] font-mono tracking-widest text-light-highlight uppercase font-bold">
              {content}
            </span>
            {/* Tooltip caret arrow element */}
            <div className={`absolute border-[4px] w-0 h-0 ${arrowClasses[position]}`} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
