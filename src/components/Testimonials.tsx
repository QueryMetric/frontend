import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TESTIMONIALS_DATA } from "../data";
import { Quote, ChevronLeft, ChevronRight, Star, TrendingUp } from "lucide-react";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [scrollParallax, setScrollParallax] = useState(0);
  const autoplayTimerRef = useRef<NodeJS.Timeout | null>(null);

  const totalReviews = TESTIMONIALS_DATA.length;

  const avatarUrls: { [key: string]: string } = {
    sarah: "/images/Sarah Jenkins.webp",
    marcus: "/images/Marcus Chen.webp",
    elena: "/images/Dr. Elena Rostova.webp",
    david: "/images/Dr. David Vance.webp"
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalReviews);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + totalReviews) % totalReviews);
  };

  // Autoplay loop setup
  useEffect(() => {
    autoplayTimerRef.current = setInterval(() => {
      handleNext();
    }, 5000); // Transitions reviews every 5 seconds

    return () => {
      if (autoplayTimerRef.current) {
        clearInterval(autoplayTimerRef.current);
      }
    };
  }, []);

  const resetAutoplay = () => {
    if (autoplayTimerRef.current) {
      clearInterval(autoplayTimerRef.current);
    }
    autoplayTimerRef.current = setInterval(() => {
      handleNext();
    }, 5000);
  };

  // Track window scroll to introduce a subtle parallax background node shift
  useEffect(() => {
    const handleScroll = () => {
      setScrollParallax(window.scrollY * 0.05); // Move slightly on scroll
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const active = TESTIMONIALS_DATA[currentIndex];

  return (
    <section className="py-24 bg-primary-dark relative overflow-hidden">
      
      {/* Subtle Parallax Background Node Element */}
      <div
        className="absolute right-10 w-[250px] env-glow h-[250px] bg-accent-green/5 rounded-full blur-[80px] pointer-events-none transition-transform duration-300 ease-out"
        style={{
          transform: `translateY(${scrollParallax}px)`
        }}
      ></div>

      <div
        className="absolute -left-10 w-[300px] h-[300px] bg-mid-tone/10 rounded-full blur-[90px] pointer-events-none transition-transform duration-350 ease-out"
        style={{
          transform: `translateY(${-scrollParallax * 0.7}px)`
        }}
      ></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Title elements */}
        <div className="mb-14">
          <span className="text-xs font-mono uppercase tracking-widest text-accent-green">
            Enterprise Endorsements
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white mt-2">
            Trusted Client 
            <span className="bg-gradient-to-r from-accent-green via-light-highlight to-white bg-clip-text text-transparent">
              {" "}Voices
            </span>
          </h2>
        </div>

        {/* Outer Testimonials Frame */}
        <div className="relative max-w-4xl mx-auto">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, scale: 0.98, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.98, x: -20 }}
              transition={{ duration: 0.4 }}
              className="p-1.5 rounded-3xl bg-gradient-to-br from-accent-dark-green via-[#0B2B26] to-accent-green/30"
            >
              <div className="bg-primary-dark px-6 py-10 sm:p-12 rounded-[22px] flex flex-col md:flex-row items-center gap-8 md:gap-10 text-left relative overflow-hidden">
                
                {/* High Contrast quotes background */}
                <Quote className="absolute right-8 top-8 w-24 h-24 text-accent-green/5 pointer-events-none stroke-[1.5]" />

                {/* Team photo and company metrics */}
                <div className="w-full md:w-1/3 flex flex-col items-center md:items-start text-center md:text-left flex-shrink-0">
                  <div className="relative">
                    {/* Glowing aura frame behind avatar */}
                    <div className="absolute inset-0 rounded-full bg-accent-green/20 blur-md"></div>
                    <img
                      src={avatarUrls[active.avatarSeed]}
                      alt={active.name}
                      referrerPolicy="no-referrer"
                      className="w-24 h-24 rounded-full border-2 border-accent-green object-cover relative z-10 shadow-xl"
                    />
                  </div>

                  <h3 className="text-xl font-display font-bold text-white mt-4">{active.name}</h3>
                  <p className="text-xs text-accent-green font-mono">{active.role}</p>
                  <p className="text-xs text-light-highlight/50">{active.company}</p>

                  <div className="flex gap-1.5 mt-3 justify-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current text-[#FFB400] stroke-transparent" />
                    ))}
                  </div>
                </div>

                {/* Quote details */}
                <div className="w-full md:w-2/3 flex flex-col justify-between space-y-6">
                  
                  {/* Actual User Review Quotation */}
                  <p className="text-sm sm:text-base text-light-highlight/90 font-light leading-relaxed italic relative">
                    "{active.quote}"
                  </p>

                  {/* Operational impact statistics */}
                  <div className="bg-darker-accent/40 border border-accent-green/10 rounded-xl p-4 flex items-center space-x-3 text-left">
                    <div className="w-8 h-8 rounded-lg bg-accent-green/15 flex items-center justify-center text-accent-green flex-shrink-0">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                    <div className="text-left">
                      <span className="text-[9px] font-mono uppercase text-accent-green/70">Verified ROI Metric</span>
                      <p className="text-xs text-white font-medium">{active.metric}</p>
                    </div>
                  </div>

                </div>

              </div>
            </motion.div>
          </AnimatePresence>

          {/* Pagination Indicators & Controls */}
          <div className="flex items-center justify-between mt-8 max-w-sm mx-auto">
            {/* Left selector */}
            <button
              onClick={() => {
                handlePrev();
                resetAutoplay();
              }}
              className="w-10 h-10 rounded-full border border-accent-green/20 bg-darker-accent/40 hover:bg-accent-dark-green hover:border-accent-green hover:text-white text-accent-green flex items-center justify-center transition-all shadow"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Middle slider pills */}
            <div className="flex items-center space-x-2">
              {TESTIMONIALS_DATA.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setCurrentIndex(i);
                    resetAutoplay();
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentIndex === i ? "w-6 bg-accent-green" : "w-2 bg-accent-green/20"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                ></button>
              ))}
            </div>

            {/* Right selector */}
            <button
              onClick={() => {
                handleNext();
                resetAutoplay();
              }}
              className="w-10 h-10 rounded-full border border-accent-green/20 bg-darker-accent/40 hover:bg-accent-dark-green hover:border-accent-green hover:text-white text-accent-green flex items-center justify-center transition-all shadow"
              aria-label="Next review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
