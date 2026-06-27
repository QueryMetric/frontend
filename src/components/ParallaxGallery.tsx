import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { Shield, HardDrive, Cpu, Layers, Terminal, Sparkles, Activity } from "lucide-react";
import Tooltip from "./Tooltip";

export default function ParallaxGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const horizontalSectionRef = useRef<HTMLDivElement>(null);

  // Set up scroll hooks for the entire container to drive parallax effects
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Spring physics for buttery-smooth animations
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    restDelta: 0.001,
  });

  // Method A Parallax Valuators: Drives scale, offsets, and rotations relative to viewport progress
  const bgTranslateY = useTransform(smoothProgress, [0, 1], [-60, 60]);
  const fgTranslateY = useTransform(smoothProgress, [0, 1], [40, -40]);
  const imageScale = useTransform(smoothProgress, [0, 0.5, 1], [0.95, 1.05, 0.98]);
  const cardRotate = useTransform(smoothProgress, [0, 1], [-1.5, 1.5]);

  // Method B Parallax Valuators (Lateral offsets for grid elements)
  const leftCardX = useTransform(smoothProgress, [0.2, 0.8], [-40, 0]);
  const rightCardX = useTransform(smoothProgress, [0.2, 0.8], [40, 0]);
  const textFadeBg = useTransform(smoothProgress, [0.3, 0.7], ["rgba(22, 56, 50, 0.1)", "rgba(22, 56, 50, 0.35)"]);

  return (
    <div
      ref={containerRef}
      id="infrastructure"
      className="py-32 bg-dark-deep relative overflow-hidden flex flex-col space-y-36"
    >
      {/* Decorative Grid Mesh Cover */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(142,182,155,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(142,182,155,0.02)_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      {/* ----------------- METHOD A: VERTICAL SPLIT DEPTH PARALLAX ----------------- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Static/Responsive content column on the left */}
          <div className="lg:col-span-5 space-y-6 text-left relative z-10">
            <div className="inline-flex items-center space-x-2 bg-accent-dark-green/30 border border-accent-green/20 rounded-full px-4 py-1.5">
              <Cpu className="w-4 h-4 text-accent-green" />
              <span className="text-xs font-mono font-medium text-accent-green uppercase tracking-widest">
                Scroll-Linked Parallax Node
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white tracking-tight leading-tight">
              Physical-Layer <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-green to-white">
                Cluster Synthesis
              </span>
            </h2>

            <p className="text-sm sm:text-base font-light text-light-highlight/85 leading-relaxed">
              Experience depth in engineering. QueryMetric anchors its compilation pipelines to bare-metal server configurations, routing active telemetry with zero latency-overhead.
            </p>

            {/* Micro stats block with nice triggers */}
            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-accent-green/10">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-accent-green font-mono font-bold text-lg">
                  <Activity className="w-4 h-4" /> 12.4ms
                </div>
                <p className="text-[10px] font-mono uppercase tracking-wider text-light-highlight/40">
                  Avg Egress Handshake
                </p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-accent-green font-mono font-bold text-lg">
                  <Layers className="w-4 h-4" /> 99.999%
                </div>
                <p className="text-[10px] font-mono uppercase tracking-wider text-light-highlight/40">
                  Pipeline Integrity SLA
                </p>
              </div>
            </div>
          </div>

          {/* Depth Illusion-Layer on the right */}
          <div className="lg:col-span-7 flex justify-center relative">
            
            {/* Background glowing telemetry ring */}
            <div className="absolute top-[10%] left-[10%] w-[350px] h-[350px] rounded-full border border-accent-green/10 bg-accent-green/5 blur-[80px] pointer-events-none" />

            <div className="w-full max-w-[580px] aspect-[4/3] rounded-3xl border border-accent-green/15 relative overflow-hidden shadow-2xl p-1 bg-gradient-to-br from-[#163832]/80 to-[#235347]/30">
              
              {/* BACK layer of the parallax structure: Digital matrix grid moving slowly */}
              <motion.div
                style={{ y: bgTranslateY }}
                className="absolute inset-[15px] opacity-25 rounded-2xl bg-[radial-gradient(ellipse_at_center,rgba(142,182,155,0.45)_0%,transparent_70%)] bg-[size:1rem_1rem] pointer-events-none z-0"
              />

              {/* CORE dynamic image layer: The generated servers image */}
              <motion.div
                style={{ scale: imageScale, rotate: cardRotate }}
                className="w-full h-full rounded-[22px] overflow-hidden relative z-5"
              >
                <img
                  src="/images/18.webp"
                  alt="Physical-Layer Bare-Metal Clusters Mockup"
                  className="w-full h-full object-cover transition-opacity duration-300 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual sci-fi screen bezel cover */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#051F20] via-transparent to-transparent h-40" />
                <div className="absolute inset-0 ring-1 ring-inset ring-accent-green/20 pointer-events-none" />
              </motion.div>

              {/* FORE layer: Mini diagnostics widget traveling counter-directionally */}
              <motion.div
                style={{ y: fgTranslateY }}
                className="absolute bottom-6 right-6 z-10 bg-primary-dark/95 border border-accent-green/30 p-4 rounded-xl shadow-2xl max-w-[210px] backdrop-blur-md text-left pointer-events-none"
              >
                <div className="flex items-center gap-1.5 pb-2 mb-2 border-b border-accent-green/10">
                  <Terminal className="w-3.5 h-3.5 text-accent-green" />
                  <span className="text-[9px] font-mono tracking-widest text-[#DAF1DE] uppercase font-bold">
                    System Core Nodes
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="text-light-highlight/60">NODE_A1:</span>
                    <span className="text-accent-green">STABLE</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="text-light-highlight/60">SOCKET_TX:</span>
                    <span className="text-[#DAF1DE] animate-pulse">STREAMING</span>
                  </div>
                </div>
              </motion.div>

            </div>

          </div>

        </div>
      </div>

      {/* ----------------- METHOD B: MULTI-AXIAL DECK AND BENIO SCROLL GRID ----------------- */}
      <div ref={horizontalSectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Dynamic header row introducing grid */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left space-y-3">
            <div className="inline-flex items-center space-x-2 bg-accent-dark-green/30 border border-accent-green/20 rounded-full px-4 py-1.5">
              <Layers className="w-4 h-4 text-accent-green" />
              <span className="text-xs font-mono font-medium text-accent-green uppercase tracking-widest">
                Horizontal Matrix Entrance
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-white">
              Analytical Layer Decoupling
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-light text-light-highlight/60 max-w-md text-left md:text-right">
            Watch telemetry map compilation in real time. Scroll downwards to trigger dual-plane vector sliding entries for our database abstractions.
          </p>
        </div>

        {/* Symmetry-Oriented Double Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          
          {/* Node Pathway Mapping Card - Slides from Left */}
          <motion.div
            style={{ x: leftCardX, backgroundColor: textFadeBg }}
            className="border border-accent-green/10 rounded-3xl p-[1px] relative overflow-hidden hover:border-accent-green/35 duration-350 flex"
          >
            <div className="bg-primary-dark/80 rounded-[23px] p-6 sm:p-10 flex flex-col justify-between w-full">
              
              <div>
                <div className="w-10 h-10 rounded-xl bg-accent-dark-green/30 border border-accent-green/20 flex items-center justify-center text-accent-green mb-6">
                  <Shield className="w-5 h-5 text-neon-glow" />
                </div>
                <h3 className="text-xl font-display font-medium text-white mb-2 text-left">
                  Decentralized Datapaths
                </h3>
                <p className="text-xs sm:text-sm font-light text-light-highlight/70 text-left mb-6 leading-relaxed">
                  Isolate critical relational frameworks cleanly. QueryMetric ensures internal queries compile via airgapped TLS gateways, safeguarding secure telemetry lines completely.
                </p>
              </div>

              {/* Dynamic scroll-responsive card visual container */}
              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden border border-accent-green/10 relative mt-4 shadow-xl">
                <img
                  src="/images/Decentralized Datapaths (2).webp"
                  alt="Abstract Data Pathways Matrix"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Cyber-HUD details overlay overlay */}
                <div className="absolute top-4 left-4 bg-primary-dark/90 border border-accent-green/25 px-2.5 py-1 rounded font-mono text-[9px] text-[#DAF1DE]">
                  SECURE_LINE: GATE_TX_093
                </div>
              </div>

            </div>
          </motion.div>

          {/* Futuristic Matrix UI Display - Slides from Right */}
          <motion.div
            style={{ x: rightCardX, backgroundColor: textFadeBg }}
            className="border border-accent-green/10 rounded-3xl p-[1px] relative overflow-hidden hover:border-accent-green/35 duration-350 flex"
          >
            <div className="bg-primary-dark/80 rounded-[23px] p-6 sm:p-10 flex flex-col justify-between w-full">
              
              <div>
                <div className="w-10 h-10 rounded-xl bg-accent-dark-green/30 border border-accent-green/20 flex items-center justify-center text-accent-green mb-6">
                  <HardDrive className="w-5 h-5 text-neon-glow" />
                </div>
                <h3 className="text-xl font-display font-medium text-white mb-2 text-left">
                  Adaptive Synthesis Terminal
                </h3>
                <p className="text-xs sm:text-sm font-light text-light-highlight/70 text-left mb-6 leading-relaxed">
                  Review metrics on hardware-accelerated interactive modules. Our dynamic pipelines allow instant query translation directly with live visual indicators.
                </p>
              </div>

              {/* Dynamic visual dashboard layout container */}
              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden border border-accent-green/10 relative mt-4 shadow-xl">
                <img
                  src="/images/Adaptive Synthesis Terminal (2).webp"
                  alt="Futuristic Holographic Compiler Terminal"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />

                {/* Live telemetry visual state label */}
                <div className="absolute bottom-4 right-4 bg-accent-dark-green/95 border border-accent-green/30 px-3 py-1 rounded font-mono text-[9px] text-accent-green font-bold uppercase tracking-widest flex items-center gap-1.5 animate-pulse">
                  <span className="w-1.5 h-1.5 bg-accent-green rounded-full" /> Compiler Ready
                </div>
              </div>

            </div>
          </motion.div>

        </div>

      </div>

    </div>
  );
}
