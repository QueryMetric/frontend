import { useState, MouseEvent } from "react";
import { motion } from "motion/react";
import { PRICING_DATA } from "../data";
import { Check, Sparkles, AlertCircle } from "lucide-react";

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  // Navigate to checkout with plan & billing query params
  const handleCtaClick = (e: MouseEvent<HTMLAnchorElement>, tierName: string) => {
    e.preventDefault();
    const billing = isYearly ? "yearly" : "monthly";
    const url = `/checkout?plan=${encodeURIComponent(tierName)}&billing=${billing}`;
    window.location.href = url;
  };

  return (
    <section id="pricing" className="py-16 sm:py-24 bg-dark-deep border-y border-accent-green/5 relative">
      <div className="absolute inset-0 bg-radial-gradient opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Header content */}
        <div className="max-w-3xl mx-auto mb-8 sm:mb-12 px-2">
          <span className="text-xs font-mono uppercase tracking-widest text-accent-green">
            Transparent Pricing Structure
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white mt-2 leading-tight">
            Flexible Subscription Models for
            <span className="block sm:inline bg-gradient-to-r from-accent-green via-light-highlight to-white bg-clip-text text-transparent">
              {" "}Every Scale
            </span>
          </h2>
          <p className="text-sm font-light text-light-highlight/70 mt-4 px-2">
            Deploy in minutes. Test out full capabilities with our risk-free 14-day trial period on all tiers.
          </p>
        </div>

        {/* Plan Toggler (Monthly / Yearly) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-10 sm:mb-20 px-2">
          <span className={`text-sm ${!isYearly ? "text-white font-semibold" : "text-light-highlight/60"}`}>
            Billed Monthly
          </span>
          
          <button
            onClick={() => setIsYearly(!isYearly)}
            className="w-14 h-8 rounded-full bg-accent-dark-green border border-accent-green/30 p-1 flex items-center justify-start transition-all cursor-pointer shrink-0"
            aria-label="Toggle pricing period"
          >
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className={`w-6 h-6 rounded-full bg-accent-green shadow-md ${
                isYearly ? "ml-6" : "ml-0"
              }`}
            ></motion.div>
          </button>

          <span className={`text-sm flex items-center justify-center flex-wrap gap-2 ${isYearly ? "text-white font-semibold" : "text-light-highlight/60"}`}>
            <span>Billed Annually</span>
            <span className="bg-[#28C76F]/10 border border-[#28C76F]/35 text-[#28C76F] font-mono font-bold text-[9px] uppercase tracking-wide py-0.5 px-2 rounded-full animate-pulse">
              Save 20%
            </span>
          </span>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8 items-stretch max-w-6xl mx-auto text-left">
          {PRICING_DATA.map((tier) => {
            const price = isYearly ? tier.priceYearly : tier.priceMonthly;
            const isPopular = tier.isPopular;

            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                whileHover={{
                  y: -14,
                  scale: 1.04,
                  boxShadow: "0 25px 60px rgba(142, 182, 155, 0.22)",
                  transition: { type: "spring", stiffness: 140, damping: 15 }
                }}
                className={`rounded-3xl p-0.5 flex flex-col justify-between transition-shadow duration-300 ${
                  isPopular
                    ? "bg-gradient-to-b from-accent-green via-[#0B2B26] to-[#051F20] shadow-2xl shadow-accent-green/5 ring-1 ring-accent-green/20"
                    : "bg-gradient-to-b from-accent-green/10 to-transparent border border-accent-green/10 shadow-lg"
                }`}
              >
                <div className="bg-primary-dark/95 rounded-[22px] p-5 sm:p-8 h-full flex flex-col justify-between">
                  <div>
                    {/* Upper title header with Popular ribbon badge */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-mono text-accent-green uppercase font-semibold">
                        {tier.name}
                      </span>
                      {isPopular && (
                        <div className="flex items-center space-x-1.5 bg-accent-green/15 text-accent-green border border-accent-green/25 py-1 px-2 sm:px-3 rounded-full text-[8px] sm:text-[9px] uppercase font-mono font-bold whitespace-nowrap">
                          <Sparkles className="w-3 h-3 text-accent-green" />
                          <span>Most Selected</span>
                        </div>
                      )}
                    </div>

                    {/* Description */}
                    <p className="text-xs text-light-highlight/65 font-light leading-relaxed mb-6 min-h-[44px] sm:min-h-[40px]">
                      {tier.description}
                    </p>

                    {/* Numeric pricing structure */}
                    <div className="flex items-baseline mb-6 border-b border-accent-green/5 pb-6">
                      <span className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white text-neon-glow">
                        ${price}
                      </span>
                      <span className="text-xs text-light-highlight/50 font-light font-mono ml-2">
                        / month {isYearly ? "billed annual" : ""}
                      </span>
                    </div>

                    {/* Feature bullet listings */}
                    <ul className="space-y-3 sm:space-y-4 mb-8">
                      {tier.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start text-xs text-light-highlight/85 font-light">
                          <Check className="w-4 h-4 text-accent-green mr-3 flex-shrink-0 stroke-[2.5]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Core CTA button */}
                  <div>
                    <a
                      href={`/checkout?plan=${encodeURIComponent(tier.name)}&billing=${isYearly ? "yearly" : "monthly"}`}
                      onClick={(e) => handleCtaClick(e, tier.name)}
                      className={`inline-block w-full text-center py-3.5 sm:py-4 rounded-xl text-[11px] sm:text-xs font-mono uppercase font-bold tracking-wider transition-all duration-350 ${
                        isPopular
                          ? "bg-gradient-to-r from-accent-green to-mid-tone hover:opacity-90 text-white shadow-xl hover:shadow-accent-green/20 scale-100 hover:scale-[1.02] active:scale-95"
                          : "bg-darker-accent border border-accent-green/20 text-light-highlight hover:border-accent-green hover:bg-mid-tone/40"
                      }`}
                    >
                      {tier.ctaText}
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Security parameters warning check */}
        <div className="mt-10 sm:mt-14 inline-flex items-center space-x-2 text-xs text-light-highlight/50 bg-darker-accent/40 py-2 px-4 sm:px-6 rounded-full border border-accent-green/5 max-w-[92vw] sm:max-w-md mx-auto text-center">
          <AlertCircle className="w-4 h-4 text-accent-green" />
          <span>Need custom clusters or custom Fine-Tuning? Connect directly for enterprise SLAs.</span>
        </div>

      </div>
    </section>
  );
}
