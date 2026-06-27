import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import { BENEFITS_DATA } from "../data";
import DynamicIcon from "./DynamicIcon";
import { Sparkles, Trophy } from "lucide-react";

// Micro count-up module triggered when section enters viewport
function ScrollAnimateCounter({ targetValue, suffix }: { targetValue: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const isCurrentlyInView = useInView(elementRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isCurrentlyInView) return;

    let startTimestamp: number | null = null;
    const durationMs = 1500; // 1.5s animation

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / durationMs, 1);
      
      // Calculate current value based on progress deceleration (easeOutQuad)
      const easedProgress = progress * (2 - progress);
      const calculatedValue = easedProgress * targetValue;
      
      // Control fractional precision based on integer state
      if (targetValue % 1 === 0) {
        setCount(Math.floor(calculatedValue));
      } else {
        setCount(Number(calculatedValue.toFixed(1)));
      }

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(targetValue);
      }
    };

    window.requestAnimationFrame(step);
  }, [isCurrentlyInView, targetValue]);

  return (
    <span ref={elementRef} className="text-4xl sm:text-5xl font-display font-extrabold text-white text-neon-glow">
      {count}
      {suffix}
    </span>
  );
}

export default function WhyQueryMetric() {
  return (
    <section className="py-24 bg-dark-deep relative">
      {/* Visual background lights */}
      <div className="absolute top-1/2 left-10 w-[300px] h-[300px] bg-accent-green/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-5 right-10 w-[300px] h-[300px] bg-mid-tone/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Intro header */}
        <div className="max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-[#28C76F]/10 border border-[#28C76F]/20 rounded-full py-1 px-3 text-xs font-mono text-accent-green">
            <Trophy className="w-3.5 h-3.5" />
            <span>Proven Benchmarks across Shard Sets</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight">
            Why High-Growth Teams <br />
            <span className="bg-gradient-to-r from-accent-green via-light-highlight to-white bg-clip-text text-transparent">
              Standardize on QueryMetric.one
            </span>
          </h2>
          
          <p className="text-sm font-light text-light-highlight/70 max-w-xl mx-auto">
            We bypass heavy ETL software. Our semantic neural compiler answers complex analytical questions in milliseconds over multi-terabyte data streams.
          </p>
        </div>

        {/* Benefits Cards Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {BENEFITS_DATA.map((benefit, i) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.08, type: "spring", stiffness: 85 }}
              whileHover={{
                y: -10,
                scale: 1.05,
                borderColor: "rgba(142, 182, 155, 0.45)",
                boxShadow: "0 25px 50px rgba(142, 182, 155, 0.15)",
                backgroundColor: "rgba(11, 43, 38, 0.4)"
              }}
              className="bg-primary-dark border border-accent-green/10 rounded-2xl p-6 transition-colors duration-300 flex flex-col items-center text-center shadow-lg relative overflow-hidden group cursor-pointer"
            >
              {/* Pulsing neon point light that triggers on hover */}
              <div className="absolute -right-6 -bottom-6 w-16 h-16 rounded-full bg-accent-green/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none blur-md"></div>
              {/* Subtle top neon decorative border line */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent-green/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

              {/* Dynamic Icons */}
              <div className="w-12 h-12 rounded-xl bg-accent-dark-green/30 border border-accent-green/15 flex items-center justify-center text-accent-green mb-4 group-hover:scale-105 duration-300">
                <img src={benefit.iconName} alt={benefit.label} className="w-12 h-12" />
              </div>

              {/* Animated Counters */}
              <div className="mb-2">
                <ScrollAnimateCounter targetValue={benefit.value} suffix={benefit.suffix} />
              </div>

              {/* Label & description */}
              <h3 className="text-base font-display font-bold text-white mb-2 group-hover:text-accent-green transition-colors">
                {benefit.label}
              </h3>
              
              <p className="text-xs text-light-highlight/65 font-light leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Footnote callout badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-16 inline-flex items-center space-x-2.5 bg-accent-dark-green/15 border border-accent-green/20 rounded-full py-2 px-5 text-xs text-light-highlight"
        >
          <Sparkles className="w-4 h-4 text-accent-green animate-spin-slow" />
          <span>Experience absolute zero platform lock-in. Export standard compliant SQL at any second.</span>
        </motion.div>

      </div>
    </section>
  );
}
