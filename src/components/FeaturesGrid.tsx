import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FEATURES_DATA } from "../data";
import DynamicIcon from "./DynamicIcon";
import { Sparkles, ArrowRight, CornerDownRight } from "lucide-react";
import Tooltip from "./Tooltip";

export default function FeaturesGrid() {
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  // Framer Motion staggered entrance animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 15,
      },
    },
  };

  return (
    <section id="features" className="py-20 sm:py-32 bg-primary-dark relative overflow-hidden">
      {/* Dynamic ambient localized grids / glow overlays */}
      <div className="absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-accent-green/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[25%] left-[5%] w-[450px] h-[450px] bg-accent-dark-green/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Behind background circuit line */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-0.5 bg-gradient-to-r from-transparent via-accent-green/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Features Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-20 px-2">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="inline-flex items-center space-x-2 bg-accent-dark-green/30 border border-accent-green/25 rounded-full py-1.5 px-4 mb-4 text-xs font-mono text-accent-green uppercase tracking-wider"
          >
            <Sparkles className="w-3.5 h-3.5 text-neon-glow" />
            <span>Analytical Core Features</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white tracking-tight"
          >
            Sovereign Pipeline <br />
            <span className="bg-gradient-to-r from-accent-green via-[#DAF1DE] to-white bg-clip-text text-transparent">
              Decoupling Capabilities
            </span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="text-light-highlight/70 mt-4 text-sm sm:text-sm font-light leading-relaxed max-w-2xl mx-auto px-2"
          >
            Explore our state-synchronized database frameworks. Hover over each compiled module card to activate micro-telemetry simulations.
          </motion.p>
        </div>

        {/* Hexagonal Interactive Responsive Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-8 sm:gap-y-12 gap-x-4 sm:gap-x-8 justify-items-center"
        >
          {FEATURES_DATA.map((feature) => {
            const isHovered = hoveredCardId === feature.id;

            return (
              <motion.div
                key={feature.id}
                variants={cardVariants}
                onMouseEnter={() => setHoveredCardId(feature.id)}
                onMouseLeave={() => setHoveredCardId(null)}
                whileHover={{ y: -8 }}
                className="relative w-full max-w-[320px] sm:max-w-[340px] aspect-[1/1.02] sm:aspect-[1/1.12] cursor-pointer group select-none flex items-center justify-center"
              >
                {/* 1. Underlying dynamic glowing shadow overlay strictly matched to polygon bounds */}
                <div 
                  className="absolute inset-0 bg-accent-green/5 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ transform: "scale(0.85)" }}
                />

                {/* 2. Actual high-performance Hexagon Card Shell with CSS clipPath */}
                <div
                  className="absolute inset-0 bg-gradient-to-b from-[#132c25] to-[#04120e] transition-colors duration-300 z-1"
                  style={{
                    clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                    transform: isHovered ? "scale(1.02)" : "scale(1)",
                    transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                >
                  {/* Subtle vector mesh layer visible on hover */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(142,182,155,0.06)_1px,transparent_1px)] bg-[size:1rem_1rem] opacity-40 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  {/* Absolute positioning wrapper for content alignment */}
                  <div className="absolute inset-0 flex flex-col justify-between px-5 sm:px-7 py-6 sm:py-9 pt-8 sm:pt-11 text-center">
                    
                    {/* Animated Feature Visual (Top Half of Hexagon) */}
                    <div className="h-[72px] sm:h-[95px] flex items-center justify-center relative w-full overflow-hidden">
                      <AnimatePresence mode="popLayout">
                        {/* Custom Micro Vector Simulations to increase user attraction */}
                        {feature.id === "feat-nlq" && (
                          <div id="vector-nlq-stream" className="w-full h-full flex flex-col items-center justify-center space-y-1">
                            <motion.div 
                              animate={{ y: [0, -4, 0] }}
                              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                              className="font-mono text-[8px] sm:text-[9px] text-[#DAF1DE] bg-accent-dark-green/45 border border-accent-green/20 px-2 py-0.5 rounded"
                            >
                              SELECT * FROM churn_users;
                            </motion.div>
                            <div className="flex space-x-1.5 items-center pt-1.5 text-accent-green">
                              <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity }} className="font-mono text-[8px] sm:text-[9px]">0110</motion.span>
                              <CornerDownRight className="w-3 h-3 animate-pulse" />
                              <span className="text-[8px] sm:text-[9px] font-mono font-bold text-white bg-accent-green/10 px-1.5 rounded">AUTO_SQL</span>
                            </div>
                          </div>
                        )}

                        {feature.id === "feat-realtime" && (
                          <div id="vector-realtime-bars" className="w-full h-full flex items-end justify-center space-x-2 pb-2">
                            {[0.7, 0.4, 0.9, 0.5, 0.8].map((mul, idx) => (
                              <motion.div
                                key={idx}
                                initial={{ height: "15%" }}
                                animate={{ height: isHovered ? [`${15 * mul}%`, `${85 * mul}%`, `${15 * mul}%`] : `${45 * mul}%` }}
                                transition={{ duration: 1.2 + idx * 0.25, repeat: Infinity, ease: "easeInOut" }}
                                className="w-2.5 rounded-full bg-gradient-to-t from-[#163832] to-accent-green"
                              />
                            ))}
                            {/* Scanning dynamic indicator sweep */}
                            {isHovered && (
                              <motion.div
                                initial={{ x: -60, opacity: 0 }}
                                animate={{ x: 60, opacity: [0, 1, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-y-0 w-0.5 bg-accent-green/60 shadow-[0_0_10px_rgba(142,182,155,0.7)]"
                              />
                            )}
                          </div>
                        )}

                        {feature.id === "feat-insights" && (
                          <div id="vector-insights-node" className="relative w-20 h-20 flex items-center justify-center">
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                              className="absolute inset-0 rounded-full border border-dashed border-accent-green/20"
                            />
                            <motion.div
                              animate={{ rotate: -360 }}
                              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                              className="absolute inset-2 rounded-full border border-dashed border-[#DAF1DE]/30"
                            />
                            <motion.div 
                              animate={{ scale: [1, 1.15, 1] }}
                              transition={{ duration: 2, repeat: Infinity }}
                              className="w-5.5 h-5.5 rounded-full bg-[#163832] border border-accent-green flex items-center justify-center z-10"
                            >
                              <div className="w-2 h-2 rounded-full bg-accent-green animate-ping" />
                            </motion.div>
                          </div>
                        )}

                        {feature.id === "feat-predictive" && (
                          <div id="vector-predictive-sine" className="w-full h-full flex items-center justify-center">
                            <svg className="w-5/6 h-5/6 overflow-visible" viewBox="0 0 100 40">
                              <motion.path
                                d="M 0,20 Q 25,5 50,20 T 100,20"
                                fill="none"
                                stroke="#163832"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                              />
                              <motion.path
                                d="M 0,20 Q 25,5 50,20 T 100,20"
                                fill="none"
                                stroke="#8EB69B"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeDasharray="50"
                                animate={{ strokeDashoffset: isHovered ? [100, 0] : 0 }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                              />
                              {/* Glowing forecast confidence envelope bounds */}
                              {isHovered && (
                                <motion.path
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 0.15 }}
                                  d="M 50,20 Q 75,10 100,5 L 100,35 Q 75,30 50,20 Z"
                                  fill="#DAF1DE"
                                />
                              )}
                            </svg>
                          </div>
                        )}

                        {feature.id === "feat-connectors" && (
                          <div id="vector-connectors-laser" className="relative w-24 h-24 flex items-center justify-center">
                            <div className="w-7 h-7 rounded-xl bg-accent-green/15 border border-accent-green/45 flex items-center justify-center z-10 text-accent-green">
                              <DynamicIcon name= {feature.iconName} className="w-4 h-4 animate-pulse" />
                            </div>
                            {/* Outer satelliting data terminals */}
                            {[-60, 60, 180].map((deg, idx) => {
                              const rad = (deg * Math.PI) / 180;
                              const x = Math.cos(rad) * 32;
                              const y = Math.sin(rad) * 32;
                              return (
                                <div key={idx} style={{ transform: `translate(${x}px, ${y}px)` }} className="absolute w-3.5 h-3.5 rounded-full bg-dark-deep border border-accent-green/20 flex items-center justify-center">
                                  <motion.span
                                    animate={{ scale: isHovered ? [1, 1.4, 1] : 1 }}
                                    transition={{ duration: 1.5, repeat: Infinity, delay: idx * 0.4 }}
                                    className="w-1.5 h-1.5 rounded-full bg-accent-green"
                                  />
                                </div>
                              );
                            })}
                          </div>
                        )}

                        {feature.id === "feat-collab" && (
                          <div id="vector-collab-cursor" className="relative w-28 h-20 overflow-hidden rounded bg-dark-deep/40 border border-accent-green/5 flex items-center justify-center">
                            <motion.div
                              animate={{
                                x: isHovered ? [15, -15, 30, 0, 15] : 0,
                                y: isHovered ? [-5, 10, -12, 5, -5] : 0,
                              }}
                              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                              className="absolute w-3 h-3 bg-accent-green transform rotate-12 flex items-center justify-center"
                              style={{ clipPath: "polygon(0 0, 100% 50%, 40% 60%, 10% 100%)" }}
                            >
                              {/* Micro halo effect */}
                              <span className="absolute w-6 h-6 rounded-full border border-accent-green/30 animate-ping pointer-events-none" />
                            </motion.div>
                            <span className="text-[8px] font-mono text-light-highlight/30 absolute bottom-1 right-2">
                              COL_SESSION_LIVE
                            </span>
                          </div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Feature Information (Bottom Half of Hexagon) */}
                    <div className="flex flex-col items-center justify-center space-y-2 sm:space-y-2.5">
                      <div className="flex items-center gap-2 justify-center flex-wrap">
                        <div className="w-7 h-7 rounded-lg bg-accent-dark-green/0 border border-accent-green/15 flex items-center justify-center text-accent-green group-hover:text-dark-deep group-hover:shadow-[0_0_10px_rgba(142,182,155,0.4)] transition-all">
                          <img src={feature.iconName} alt={feature.title} className="w-6 h-6" />
                        </div>
                        <h3 className="text-xs sm:text-sm font-display font-bold text-white tracking-tight group-hover:text-accent-green duration-200">
                          {feature.title}
                        </h3>
                      </div>
                      
                      <p className="text-[10px] sm:text-[11px] text-light-highlight/65 font-light leading-relaxed max-w-[220px] sm:max-w-[240px] px-1">
                        {feature.description}
                      </p>

                      <div className="pt-2">
                        <Tooltip content="Launch pipeline compiler" position="bottom">
                          {/* <span className="inline-flex items-center gap-1 text-[9px] font-mono font-bold tracking-wider text-accent-green opacity-40 group-hover:opacity-100 transition-opacity duration-300">
                            DEPLOY CORE <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                          </span> */}
                        </Tooltip>
                      </div>
                    </div>

                  </div>
                </div>

                {/* 3. Gorgeous SVG tracing perfect outer border, resolving standard CSS clipPath border failures */}
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none z-2"
                  viewBox="0 0 100 112"
                  preserveAspectRatio="none"
                >
                  {/* Neon active tracing line drawing automatically on hover */}
                  <motion.polygon
                    points="50,0 100,28 100,84 50,112 0,84 0,28"
                    fill="none"
                    stroke={isHovered ? "#8EB69B" : "rgba(142, 182, 155, 0.15)"}
                    strokeWidth={isHovered ? "1.8" : "1"}
                    vectorEffect="non-scaling-stroke"
                    style={{ transition: "stroke 0.3s ease, stroke-width 0.3s ease" }}
                  />
                  
                  {/* Decorative glowing trace light node */}
                  {isHovered && (
                    <motion.circle
                      r="1.5"
                      fill="#DAF1DE"
                      filter="drop-shadow(0 0 4px #8EB69B)"
                      animate={{
                        cx: [50, 100, 100, 50, 0, 0, 50],
                        cy: [0, 28, 84, 112, 84, 28, 0]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                    />
                  )}
                </svg>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
