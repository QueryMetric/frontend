import { motion, useScroll, useSpring } from "motion/react";

export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();

  // Create a spring physics wrapper for high-refresh fluid scaling
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <motion.div
      id="viewport-scroll-progress"
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-accent-green via-[#8EB69B] to-[#DAF1DE] origin-left z-[100] pointer-events-none shadow-[0_1px_10px_rgba(142,182,155,0.4)]"
      style={{ scaleX }}
    />
  );
}
