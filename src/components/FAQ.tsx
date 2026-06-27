import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FAQ_DATA } from "../data";
import { Plus, Minus, HelpCircle, MessageCircle } from "lucide-react";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>("faq-1"); // Open first card by default for aesthetics

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-16 sm:py-24 bg-primary-dark relative">
      <div className="absolute top-[15%] left-[5%] w-[400px] h-[400px] bg-accent-green/5 rounded-full blur-[110px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header content */}
        <div className="text-center mb-10 sm:mb-16 space-y-4 px-2">
          <span className="text-xs font-mono uppercase tracking-widest text-accent-green">
            Direct Analytical Clarifications
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white leading-tight">
            The AI Business Intelligence
            <span className="block sm:inline bg-gradient-to-r from-accent-green to-light-highlight bg-clip-text text-transparent">
              {" "}FAQ Center
            </span>
          </h2>
          <p className="text-sm font-light text-light-highlight/70 px-2">
            Everything you need to understand about security, query latency, data compliance, and warehouse configurations.
          </p>
        </div>

        {/* Accordions listing */}
        <div className="space-y-4 text-left">
          {FAQ_DATA.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <motion.div
                key={faq.id}
                whileHover={{
                  scale: 1.015,
                  borderColor: "rgba(142, 182, 155, 0.3)",
                  boxShadow: "0 10px 20px rgba(142, 182, 155, 0.05)"
                }}
                transition={{ type: "spring", stiffness: 180, damping: 15 }}
                className={`rounded-2xl border transition-colors duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-darker-accent/80 border-accent-green/30 shadow-lg shadow-accent-green/5"
                    : "bg-darker-accent/20 border-accent-green/10"
                }`}
              >
                {/* Accordion Trigger header */}
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-3 text-left focus:outline-none select-none"
                >
                  <div className="flex items-center space-x-2.5 sm:space-x-3.5 pr-2 sm:pr-4 min-w-0">
                    <HelpCircle className="w-4 h-4 sm:w-5 sm:h-5 text-accent-green/70 flex-shrink-0" />
                    <span className="text-sm sm:text-base font-display font-bold text-white group-hover:text-accent-green transition-colors leading-snug text-left">
                      {faq.question}
                    </span>
                  </div>
                  
                  {/* Rotating Toggle icon */}
                  <div
                    className={`w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-300 flex-shrink-0 ${
                      isOpen
                        ? "bg-accent-green/15 border-accent-green/40 text-accent-green rotate-180"
                        : "bg-dark-deep border-accent-green/10 text-light-highlight/50"
                    }`}
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {/* Unfolding panel with AnimatePresence */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                    >
                      <div className="px-4 sm:px-6 pb-5 sm:pb-6 pt-1 text-xs sm:text-sm text-light-highlight/75 font-light leading-relaxed border-t border-accent-green/5">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Live Help Desk footnote link */}
        <div className="mt-10 sm:mt-14 inline-flex items-center gap-2 bg-darker-accent/40 border border-accent-green/10 py-3 px-4 sm:py-3.5 sm:px-6 rounded-2xl max-w-[92vw] sm:max-w-lg mx-auto text-left">
          <MessageCircle className="w-4 h-4 text-accent-green flex-shrink-0" />
          <span className="text-xs text-light-highlight/60 leading-relaxed">
            Have a hyper-customized corporate data setup or query protocol?
            <a href="#contact" className="text-accent-green font-medium hover:underline pl-1.5">
              Contact our engineering staff.
            </a>
          </span>
        </div>

      </div>
    </section>
  );
}
