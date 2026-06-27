import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { STEPS_DATA } from "../data";
import { Activity, Database, Sparkles, Send, Bell, CheckCircle2 } from "lucide-react";

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(1);

  // Dynamic iconography matching timeline stages
  const getStepIcon = (id: number) => {
    switch (id) {
      case 1:
        return "/images/connect  nd Index.webp";
      case 2:
        return "/images/Translate &.webp";
      case 3:
        return "/images/Visualize.webp";
      default:
        return <Activity className="w-5 h-5 text-accent-green" />;
    }
  };

  return (
    <section id="how-it-works" className="py-24 bg-dark-deep border-t border-accent-green/5 relative">
      <div className="absolute inset-0 bg-radial-gradient opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono uppercase tracking-widest text-accent-green">
            Procedural Architecture
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white mt-2">
            The Flow of 
            <span className="bg-gradient-to-r from-accent-green to-light-highlight bg-clip-text text-transparent">
              {" "}Query Intelligence
            </span>
          </h2>
          <p className="text-sm font-light text-light-highlight/70 mt-4">
            How our semantic compiler maps query models to secure local query executions in three simple phases.
          </p>
        </div>

        {/* Timeline body columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Timeline Cards Listing Column */}
          <div className="lg:col-span-6 space-y-6 relative">
            
            {/* Advanced Responsive SVG Core Data-Flow Pipeline */}
            <div 
              className="absolute top-[52px] bottom-[52px] w-[80px] pointer-events-none select-none z-0"
              style={{ left: "27px", transform: "translateX(-50%)" }}
            >
              <svg
                className="w-full h-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <defs>
                  {/* High fidelity core neon glow filters */}
                  <filter id="svg-neon-glow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="3.5" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                  <filter id="svg-packet-glow" x="-100%" y="-100%" width="300%" height="300%">
                    <feGaussianBlur stdDeviation="5.5" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>

                  {/* Core linear color gradients */}
                  <linearGradient id="activeStreamGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#8EB69B" stopOpacity="1" />
                    <stop offset="50%" stopColor="#DAF1DE" stopOpacity="1" />
                    <stop offset="100%" stopColor="#163832" stopOpacity="0.8" />
                  </linearGradient>
                  
                  <linearGradient id="packetGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#DAF1DE" stopOpacity="1" />
                    <stop offset="100%" stopColor="#8EB69B" stopOpacity="0.4" />
                  </linearGradient>
                </defs>

                {/* 1. Underlying passive neural circuit waveguide */}
                <path
                  d="M 50,0 C 95,20 5,30 50,50 C 95,70 5,80 50,100"
                  fill="none"
                  stroke="rgba(142, 182, 155, 0.12)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* 2. Micro cyber-logic branching sub-circuits */}
                <path
                  d="M 50,25 L 85,28 L 85,38 L 50,42"
                  fill="none"
                  stroke="rgba(142, 182, 155, 0.08)"
                  strokeWidth="1.5"
                  strokeDasharray="3 4"
                />
                <path
                  d="M 50,70 L 15,73 L 15,83 L 50,88"
                  fill="none"
                  stroke="rgba(142, 182, 155, 0.08)"
                  strokeWidth="1.5"
                  strokeDasharray="3 4"
                />

                {/* 3. Real-time dynamic compiling light steam */}
                <motion.path
                  d="M 50,0 C 95,20 5,30 50,50 C 95,70 5,80 50,100"
                  fill="none"
                  stroke="url(#activeStreamGrad)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  filter="url(#svg-neon-glow)"
                  initial={{ pathLength: 0.05 }}
                  animate={{
                    pathLength: activeStep === 1 ? 0.05 : activeStep === 2 ? 0.5 : 1
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 70,
                    damping: 14,
                    restDelta: 0.001
                  }}
                />

                {/* 4. Speeding telemetry data stream dashes */}
                <motion.path
                  d="M 50,0 C 95,20 5,30 50,50 C 95,70 5,80 50,100"
                  fill="none"
                  stroke="url(#activeStreamGrad)"
                  strokeWidth="2.5"
                  strokeDasharray="14 18"
                  animate={{ strokeDashoffset: [0, -100] }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />

                {/* 5. Transmitting high-velocity state packets */}
                <motion.path
                  d="M 50,0 C 95,20 5,30 50,50 C 95,70 5,80 50,100"
                  fill="none"
                  stroke="#DAF1DE"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray="5 300"
                  filter="url(#svg-packet-glow)"
                  animate={{ strokeDashoffset: [0, -305] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />

                <motion.path
                  d="M 50,0 C 95,20 5,30 50,50 C 95,70 5,80 50,100"
                  fill="none"
                  stroke="#8EB69B"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray="3 300"
                  filter="url(#svg-neon-glow)"
                  animate={{ strokeDashoffset: [150, -155] }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "linear",
                    delay: 0.8
                  }}
                />

                {/* Decorative terminal nodes directly on the flow curve */}
                <circle cx="50" cy="0" r="3" fill="#DAF1DE" filter="url(#svg-neon-glow)" />
                <circle cx="50" cy="50" r="3" fill="#8EB69B" filter="url(#svg-neon-glow)" />
                <circle cx="50" cy="100" r="3" fill="#163832" />
              </svg>
            </div>

            {STEPS_DATA.map((step) => {
              const isActive = activeStep === step.id;
              return (
                <div
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  className={`flex items-start space-x-6 p-6 rounded-2xl cursor-pointer transition-all duration-300 relative group select-none ${
                    isActive
                      ? "bg-primary-dark border border-accent-green/20 shadow-lg shadow-accent-green/5"
                      : "bg-transparent border border-transparent hover:bg-primary-dark/40"
                  }`}
                >
                  {/* Glowing Node Button */}
                  <div
                    className={`relative z-10 flex-shrink-0 w-14 h-14 rounded-full border flex items-center justify-center transition-all duration-300 ${
                      isActive
                        ? "bg-accent-dark-green border-accent-green text-white shadow-md shadow-accent-green/25"
                        : "bg-dark-deep border-accent-green/20 text-light-highlight/60 group-hover:border-accent-green/45 group-hover:text-accent-green"
                    }`}
                  >
                    <span className="absolute -left-10 text-xs font-mono font-bold text-accent-green/40">
                      0{step.id}
                    </span>
                   <img src={getStepIcon(step.id)} alt={step.title} className="w-12 h-12" />
                  </div>

                  {/* Copy values */}
                  <div className="flex-grow text-left space-y-1">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-accent-green">
                      {step.subtitle}
                    </span>
                    <h3
                      className={`text-lg font-display font-bold transition-all duration-200 ${
                        isActive ? "text-white text-neon-glow" : "text-light-highlight/85"
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="text-xs text-light-highlight/70 leading-relaxed font-light">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sync Data Stream Simulation Terminal Panel Column */}
          <div className="lg:col-span-6">
            <div className="border border-accent-green/15 rounded-2xl glass-panel overflow-hidden shadow-2xl relative min-h-[360px] flex flex-col justify-between">
              
              {/* Header */}
              <div className="bg-darker-accent/80 border-b border-accent-green/10 px-5 py-4 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-accent-green animate-pulse"></div>
                  <span className="text-xs font-mono text-light-highlight">Active Pipeline Node: Phase_0{activeStep}</span>
                </div>
                <div className="text-[9px] uppercase tracking-wider font-mono text-accent-green bg-accent-green/10 border border-accent-green/20 px-2 py-0.5 rounded">
                  Live State Sync
                </div>
              </div>

              {/* Core Terminal workspace */}
              <div className="p-5 flex-grow font-mono text-left text-xs text-light-highlight space-y-5">
                <AnimatePresence mode="wait">
                  {STEPS_DATA.map((step) => {
                    if (step.id !== activeStep) return null;
                    return (
                      <motion.div
                        key={step.id}
                        initial={{ opacity: 0, x: 15 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -15 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-4"
                      >
                        {/* Terminal input query */}
                        <div className="space-y-1.5">
                          <span className="text-[10px] text-accent-green font-bold uppercase tracking-wider">
                            {step.id === 1 ? "🔗 Database Connection URI" : "💬 Natural English Statement"}
                          </span>
                          <div className="bg-dark-deep/90 border border-accent-green/10 rounded-lg p-3 text-white">
                            <span className="text-accent-green select-none">{"$ "}</span>
                            {step.mockQuery}
                          </div>
                        </div>

                        {/* Pipeline activity feedback logs */}
                        <div className="space-y-1.5 pt-2">
                          <span className="text-[10px] text-light-highlight/40 uppercase tracking-widest block">
                            Platform Compilation Action logs
                          </span>
                          <div className="bg-dark-deep/50 border border-accent-green/5 rounded-lg p-4 space-y-2 text-[11px] text-light-highlight/80">
                            <div className="flex items-center space-x-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-accent-green animate-ping"></span>
                              <span>Initializing compiling thread...</span>
                            </div>
                            <div className="pl-4 text-accent-green font-mono">
                              {step.mockAction}
                            </div>
                            <div className="text-[10px] text-light-highlight/40 pl-4">
                              Trace ID: qm_trace_7893_2026
                            </div>
                          </div>
                        </div>

                        {/* Complete Status visual banner */}
                        <div className="flex items-center space-x-2.5 bg-accent-dark-green/20 border border-accent-green/25 p-3 rounded-lg text-[11px] text-accent-green max-w-fit mt-2">
                          <CheckCircle2 className="w-4 h-4 text-accent-green flex-shrink-0" />
                          <span>{step.mockOutcome}</span>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

              {/* Technical footnote */}
              <div className="bg-darker-accent/40 border-t border-accent-green/5 px-5 py-3 text-[10px] text-light-highlight/40 font-mono text-left">
                * Zero data persists. Compilations run locally in-memory inside custom sandbox.
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
