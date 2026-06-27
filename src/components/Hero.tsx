import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { Play, Sparkles, ChevronDown, Check, Terminal, Code, BarChart2 } from "lucide-react";

export default function Hero() {
  const [typedQuery, setTypedQuery] = useState("");
  const [animationStep, setAnimationStep] = useState(0); // 0: typing, 1: processing, 2: SQL output, 3: Chart output

  const queryExamples = [
    {
      text: "Compare organic vs paid subscriber lifetime value trends over the last 6 months",
      sql: `-- Compiled by QueryMetric AI Engine\nSELECT \n  EXTRACT(MONTH FROM u.created_at) AS cohorts_month,\n  u.signup_channel AS marketing_channel,\n  SUM(p.amount_usd) / COUNT(DISTINCT u.user_id) AS average_ltv_usd\nFROM core_users u\nJOIN gateway_payments p ON u.user_id = p.user_id\nWHERE p.status = 'completed'\n  AND u.created_at >= NOW() - INTERVAL '6 months'\nGROUP BY 1, 2\nORDER BY 1 ASC;`,
      chartData: [45, 62, 58, 88, 71, 95]
    },
    {
      text: "Show active trial users who have not queried in the past week grouped by plan",
      sql: `-- Compiled by QueryMetric AI Engine\nSELECT \n  sub.tier_level AS subscription_tier,\n  COUNT(DISTINCT u.id) AS stagnant_user_count\nFROM accounts u\nLEFT JOIN queries q ON u.id = q.user_id \n                  AND q.executed_at >= NOW() - INTERVAL '7 days'\nJOIN billing_profiles sub ON u.id = sub.user_id\nWHERE u.status = 'active_trial'\n  AND q.id IS NULL\nGROUP BY 1\nORDER BY 2 DESC;`,
      chartData: [22, 45, 12, 34, 18, 29]
    }
  ];

  const currentExampleIndex = 0; // We keep it stable or cycle, stable with high detail is gorgeous

  // Live Typing & State Cycle effect
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const fullText = queryExamples[currentExampleIndex].text;

    if (animationStep === 0) {
      // Typing Phase
      if (typedQuery.length < fullText.length) {
        timeout = setTimeout(() => {
          setTypedQuery(fullText.slice(0, typedQuery.length + 1));
        }, 45);
      } else {
        // Stop typed, wait, then transit to compiling
        timeout = setTimeout(() => {
          setAnimationStep(1);
        }, 1200);
      }
    } else if (animationStep === 1) {
      // "Compiling... " phase
      timeout = setTimeout(() => {
        setAnimationStep(2);
      }, 1800);
    } else if (animationStep === 2) {
      // SQL Compilation Output phase
      timeout = setTimeout(() => {
        setAnimationStep(3);
      }, 2500);
    } else if (animationStep === 3) {
      // Finalized interactive chart showing phase. 
      // Reset after a long hold so it loops elegantly!
      timeout = setTimeout(() => {
        setTypedQuery("");
        setAnimationStep(0);
      }, 8000);
    }

    return () => clearTimeout(timeout);
  }, [typedQuery, animationStep]);

  const handleScrollToSection = (id: string) => {
    const sectionId = id.startsWith("#") ? id.slice(1) : id;
    const target = document.getElementById(sectionId);

    if (target) {
      const headerOffset = window.innerWidth < 768 ? 84 : 100;
      const elementPosition = target.getBoundingClientRect().top + window.scrollY;

      window.scrollTo({
        top: elementPosition - headerOffset,
        behavior: "smooth"
      });
    }
  };

  // --- Parallax setup ---
  // sectionRef tracks scroll progress across the hero's own height (0 = top of
  // section at top of viewport, 1 = bottom of section at top of viewport).
  // The static background image translates upward more slowly than normal
  // scroll speed, so it appears to recede behind the foreground content as
  // the user scrolls past it. Foreground content scrolls at native speed,
  // which is what creates the speed difference and resulting depth illusion.
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  // Background image moves only ~25% as far as a normal scroll would carry
  // it, and is scaled up slightly so the slower-moving edges never reveal
  // empty space.
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  // Foreground content fades + drifts up slightly faster than native scroll,
  // reinforcing that it sits in front of (closer to the viewer than) the bg.
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <>
      {/* ============ HERO ============ */}
      <section
        id="hero"
        ref={sectionRef}
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-primary-dark pt-24 md:pt-32 pb-28 md:pb-36"
      >
        {/* Background image layer — parallax: drifts slower than scroll, creating depth */}
        <motion.div
          className="absolute inset-0 z-0 overflow-hidden"
          style={{ y: bgY }}
        >
          <div
            className="absolute inset-0 w-full h-full scale-110 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('/images/Heros Section image.webp')"
            }}
            role="img"
            aria-label="Abstract data network backdrop"
          />

          {/* Scrim system: keeps copy legible regardless of imagery.
              Vertical gradient anchors the dark UI chrome at top/bottom,
              radial darkens the center where the headline sits. */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary-dark via-primary-dark/55 to-primary-dark" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/80 via-primary-dark/35 to-primary-dark/80" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_42%,rgba(0,0,0,0.5),transparent)]" />
        </motion.div>

        {/* Foreground content — scrolls at native speed; the speed gap vs. the
            background above is what produces the parallax depth effect */}
        <motion.div
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col items-center text-center"
          style={{ y: contentY, opacity: contentOpacity }}
        >
          {/* Soft high-tech badge / eyebrow icon */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center space-y-3"
          >
            <div className="w-14 h-14 rounded-full bg-dark-deep/70 backdrop-blur-md border border-accent-green/25 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-accent-green" />
            </div>
            <span className="font-display italic text-xl sm:text-2xl text-accent-green/90 tracking-wide">
              Discover the
            </span>
          </motion.div>

          {/* Bold main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-3 text-4xl sm:text-5xl lg:text-7xl font-display font-extrabold tracking-tight text-white leading-[1.02] sm:leading-[1.05] drop-shadow-[0_2px_20px_rgba(0,0,0,0.5)] max-w-[94vw] sm:max-w-4xl"
          >
            Query Your Data.{" "}
            <span className="bg-gradient-to-r from-accent-green via-light-highlight to-white bg-clip-text text-transparent">
              Unlock Intelligence.
            </span>
          </motion.h1>

          {/* Subheading text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 text-sm sm:text-lg text-light-highlight/90 max-w-[90vw] sm:max-w-lg font-light leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]"
          >
            Securely bridge your databases, query in plain English, and ship reports your whole team can read — instantly.
          </motion.p>

          {/* Single centered primary CTA, matching reference's one-button pattern */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-8 w-full flex justify-center"
          >
            <a href="/product">
              <button
                className="w-full max-w-[280px] sm:w-auto px-7 py-3.5 sm:px-9 sm:py-4 rounded-full bg-white text-primary-dark font-semibold font-display shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 text-sm sm:text-base"
              >
                QuerySphere
              </button>
            </a>
            
          </motion.div>

          {/* Secondary link-style action, kept quiet beneath the primary pill */}
          {/* <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            onClick={() => handleScrollToSection("#live-demo")}
            className="mt-5 inline-flex items-center gap-2 text-sm text-light-highlight/80 hover:text-white transition-colors duration-300"
          >
            <div className="w-6 h-6 rounded-full bg-accent-green/10 border border-accent-green/30 flex items-center justify-center text-accent-green">
              <Play className="fill-current w-2.5 h-2.5 ml-0.5" />
            </div>
            <span>Watch the live query demo</span>
          </motion.button> */}

          {/* Micro value props highlights */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.55 }}
            className="grid grid-cols-1 gap-4 pt-8 mt-8 border-t border-light-highlight/15 w-full max-w-[85vw] sm:grid-cols-3 sm:gap-6 sm:max-w-md"
          >
            <div className="flex flex-col items-center">
              <span className="text-xl font-display font-bold text-white">100%</span>
              <span className="text-xs text-light-highlight/70">Data Privacy</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-xl font-display font-bold text-white">Zero</span>
              <span className="text-xs text-light-highlight/70">SQL Required</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-xl font-display font-bold text-white">&lt; 0.1s</span>
              <span className="text-xs text-light-highlight/70">Query Compile</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll prompt with elegant floating action */}
        <motion.div
          style={{ opacity: contentOpacity }}
          className="absolute bottom-16 md:bottom-28 left-0 right-0 z-10 flex flex-col items-center justify-center select-none px-4"
        >
          <button
            onClick={() => handleScrollToSection("#logos")}
            className="group flex flex-col items-center space-y-2 text-xs text-light-highlight/70 hover:text-accent-green transition-all"
          >
            <span>Explore Architecture</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            >
              <ChevronDown className="w-4 h-4 group-hover:scale-125 transition-transform" />
            </motion.div>
          </button>
        </motion.div>

        {/* Torn-paper wavy edge transitioning into the next section */}
        <div className="absolute bottom-0 left-0 right-0 z-10 leading-[0]">
          <svg
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
            className="w-full h-[70px] sm:h-[100px] block"
          >
            <path
              d="M0,40 C60,10 120,70 180,55 C240,40 300,5 360,30 C420,55 480,80 540,60 C600,40 660,5 720,25 C780,45 840,80 900,65 C960,50 1020,10 1080,30 C1140,50 1200,75 1260,55 C1320,35 1380,15 1440,40 L1440,100 L0,100 Z"
              fill="currentColor"
              className="text-bg-page"
            />
          </svg>
        </div>
      </section>

      {/* ============ LIVE QUERY DEMO (moved below the fold) ============ */}
      <section id="live-demo" className="relative bg-bg-page py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <span className="text-xs font-mono tracking-widest text-accent-green uppercase">
              Live Demo
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-display font-extrabold text-primary-dark">
              Watch a plain-English question become a query
            </h2>
            <p className="mt-3 text-base text-primary-dark/70">
              Type a business question, and QueryMetric compiles it to verified SQL and renders the result — live.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="relative rounded-2xl border border-light-highlight/15 bg-dark-deep/90 backdrop-blur-xl p-4 overflow-hidden shadow-2xl shadow-black/30"
            >
              {/* Title bar of the mock application client */}
              <div className="flex items-center justify-between border-b border-accent-green/10 pb-3 mb-3">
                <div className="flex items-center space-x-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#EA5455]"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FFB400]"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#28C76F]"></div>
                  <span className="text-[11px] text-light-highlight/50 font-mono pl-2">query_intel_agent.v2.bin</span>
                </div>
                <div className="hidden sm:flex items-center bg-accent-dark-green/30 text-accent-green text-[10px] font-mono py-0.5 px-2 rounded-full border border-accent-green/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-green inline-block mr-1.5 animate-pulse"></span>
                  sandbox_ready
                </div>
              </div>

              {/* Natural language query typing slot */}
              <div className="space-y-3">
                <div className="bg-dark-deep/90 border border-accent-green/15 rounded-xl p-3">
                  <div className="flex items-center space-x-2 text-xs text-accent-green font-mono mb-1.5">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>USER_PROMPT</span>
                  </div>
                  <div className="text-sm font-sans text-white min-h-[40px] flex items-center relative pl-1">
                    <span>
                      {typedQuery}
                      {animationStep === 0 && (
                        <span className="inline-block w-2 sm:w-2.5 h-5 bg-accent-green ml-0.5 animate-pulse"></span>
                      )}
                    </span>
                    {typedQuery === "" && animationStep === 0 && (
                      <span className="text-light-highlight/30 absolute left-1">Ask QueryMetric any business question...</span>
                    )}
                  </div>
                </div>

                {/* Processing Step Indicator */}
                <div className="min-h-[130px] relative transition-all duration-300">
                  <AnimatePresence mode="wait">
                    {/* Phase 0: Idle/Typing */}
                    {animationStep === 0 && (
                      <motion.div
                        key="type-state"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center justify-center py-7 text-light-highlight/40 space-y-2 font-mono text-xs"
                      >
                        <Sparkles className="w-6 h-6 text-accent-green/30 animate-pulse" />
                        <span>Awaiting custom plain English query...</span>
                      </motion.div>
                    )}

                    {/* Phase 1: Compiling */}
                    {animationStep === 1 && (
                      <motion.div
                        key="compile-state"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex flex-col items-center justify-center py-5 space-y-3 font-mono"
                      >
                        <div className="relative flex items-center justify-center">
                          <div className="absolute w-12 h-12 border-2 border-accent-green border-t-transparent rounded-full animate-spin"></div>
                          <Sparkles className="w-5 h-5 text-accent-green animate-pulse" />
                        </div>
                        <div className="text-center space-y-1">
                          <span className="text-sm text-white">Compiling AI Semantic Map...</span>
                          <p className="text-[10px] text-accent-green/70">Matching business rules glossary & columns</p>
                        </div>
                      </motion.div>
                    )}

                    {/* Phase 2: Transpiled SQL */}
                    {animationStep === 2 && (
                      <motion.div
                        key="sql-state"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="bg-dark-deep/95 border border-accent-green/10 rounded-xl p-3 font-mono text-left"
                      >
                        <div className="flex items-center justify-between border-b border-accent-green/5 pb-2 mb-2">
                          <span className="text-[10px] text-light-highlight/50 flex items-center gap-1">
                            <Code className="w-3 h-3 text-accent-green" />
                            COMPILED_SQL_CODE
                          </span>
                          <span className="text-[9px] text-accent-green font-mono bg-accent-green/10 py-0.5 px-2 rounded">
                            Verified Safe
                          </span>
                        </div>
                        <pre className="text-[10px] leading-relaxed text-light-highlight overflow-x-auto max-h-[100px] whitespace-pre select-all">
                          <code>{queryExamples[currentExampleIndex].sql}</code>
                        </pre>
                      </motion.div>
                    )}

                    {/* Phase 3: Visual Output (Interactive Chart mockup) */}
                    {animationStep === 3 && (
                      <motion.div
                        key="chart-state"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="bg-dark-deep/95 border border-accent-green/15 rounded-xl p-3"
                      >
                        <div className="flex items-center justify-between border-b border-accent-green/5 pb-2 mb-3">
                          <span className="text-[10px] text-light-highlight/50 flex items-center gap-1.5 font-mono">
                            <BarChart2 className="w-3.5 h-3.5 text-accent-green" />
                            DYNAMIC_CHART_INTERACTIVE
                          </span>
                          <span className="text-[9px] text-accent-green font-mono flex items-center gap-1">
                            <Check className="w-3 h-3" />
                            Output in 0.08s
                          </span>
                        </div>

                        {/* Beautiful simple animated pure SVG bar chart based on array */}
                        <div className="flex items-end justify-between h-[70px] px-3 pt-1">
                          {queryExamples[currentExampleIndex].chartData.map((val, idx) => (
                            <div key={idx} className="flex flex-col items-center flex-1 mx-1.5 group">
                              {/* Glowing Tooltip */}
                              <span className="text-[8px] text-accent-green font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-accent-dark-green/50 px-1 rounded mb-1">
                                {val}%
                              </span>
                              {/* Animating tall bar */}
                              <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: `${val * 0.6}px` }}
                                transition={{ type: "spring", stiffness: 60, delay: idx * 0.05 }}
                                className="w-full bg-gradient-to-t from-accent-dark-green via-mid-tone to-accent-green rounded-t shadow-lg shadow-accent-green/10 hover:brightness-125 duration-200"
                              ></motion.div>
                              <span className="text-[8px] text-light-highlight/40 font-mono mt-1.5">
                                M+{idx + 1}
                              </span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}