import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Cookie } from "lucide-react";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const cookieConsent = localStorage.getItem("cookieConsent");
    if (!cookieConsent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "accepted");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("cookieConsent", "declined");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          className="fixed bottom-4 left-4 right-4 z-40 md:max-w-md md:left-auto md:right-6"
        >
          <div className="bg-primary-dark/95 backdrop-blur-xl border border-accent-green/40 rounded-2xl shadow-[0_8px_32px_rgba(22,56,50,0.6)] p-5 space-y-4">
            
            {/* Header with Icon */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-accent-dark-green/30 border border-accent-green/25 flex items-center justify-center flex-shrink-0">
                  <Cookie className="w-4.5 h-4.5 text-accent-green" />
                </div>
                <h3 className="text-sm font-display font-bold text-white tracking-tight">Cookie Policy</h3>
              </div>
              
              <button
                onClick={handleDecline}
                className="text-light-highlight/60 hover:text-light-highlight transition-colors duration-200 flex-shrink-0"
                aria-label="Close cookie banner"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Description */}
            <p className="text-xs text-light-highlight/70 leading-relaxed font-light">
              We use cookies to enhance your experience, analyze site traffic, and personalize content. Your privacy is important to us.
            </p>

            {/* Buttons */}
            <div className="flex items-center gap-2.5 pt-2">
              <button
                onClick={handleDecline}
                className="flex-1 px-4 py-2 text-xs font-mono font-bold text-light-highlight border border-accent-green/30 rounded-lg hover:bg-accent-dark-green/15 transition-all duration-200 tracking-wider uppercase"
              >
                Decline
              </button>
              
              <button
                onClick={handleAccept}
                className="flex-1 px-4 py-2 text-xs font-mono font-bold text-white bg-gradient-to-r from-accent-dark-green via-mid-tone to-accent-green rounded-lg hover:opacity-90 transition-opacity duration-200 tracking-wider uppercase shadow-md"
              >
                Accept
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
