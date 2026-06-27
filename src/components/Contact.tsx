import { useState, FormEvent, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, CheckCircle2, Sparkles, Terminal, Mail, MessageSquare, ShieldCheck, MapPin, Globe, ArrowRight, User, Building } from "lucide-react";
import Tooltip from "./Tooltip";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [activeInput, setActiveInput] = useState<string | null>(null);

  const RECAPTCHA_SITE_KEY = "6Lf3iictAAAAAPuzuaZ3oVMXgXkfSBrD440As-xv";
  const recaptchaContainerRef = useRef<HTMLDivElement | null>(null);
  const recaptchaWidgetIdRef = useRef<number | null>(null);
  const recaptchaWrapperRef = useRef<HTMLDivElement | null>(null);
  const [recaptchaLoaded, setRecaptchaLoaded] = useState(false);
  const [recaptchaError, setRecaptchaError] = useState<string | null>(null);
  const [recaptchaDebug, setRecaptchaDebug] = useState<string | null>(null);
  const FORMSPREE_ENDPOINT = "https://formspree.io/f/mjgdqdpd";
  const [isSending, setIsSending] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    // Validate inputs
    if (!formData.name.trim()) {
      setErrorMessage("Agent identifier (Name) is required.");
      return;
    }
    if (!formData.email || !formData.email.includes("@") || !formData.email.includes(".")) {
      setErrorMessage("Please enter a valid active business email.");
      return;
    }
    if (!formData.message.trim()) {
      setErrorMessage("Please compile your core query or message before broadcasting.");
      return;
    }
    
    // Validate reCAPTCHA v2
    const grecaptcha = (window as any).grecaptcha;
    const recaptchaResponse =
      grecaptcha && recaptchaWidgetIdRef.current !== null
        ? grecaptcha.getResponse(recaptchaWidgetIdRef.current)
        : "";
    if (!recaptchaResponse) {
      setErrorMessage("Please complete the CAPTCHA verification.");
      return;
    }

    // Submit to Formspree
    setIsSending(true);
    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        company: formData.company,
        message: formData.message,
        "g-recaptcha-response": recaptchaResponse,
      };

      const resp = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (resp.ok) {
        setIsSubmitted(true);
        setErrorMessage("");
        // Reset widget after successful submission
        if (grecaptcha && recaptchaWidgetIdRef.current !== null) {
          try { grecaptcha.reset(recaptchaWidgetIdRef.current); } catch {}
        }
      } else {
        const txt = await resp.text().catch(() => "");
        setErrorMessage("Submission failed. Please try again later.");
        setRecaptchaDebug(txt || `status:${resp.status}`);
      }
    } catch (err: any) {
      setErrorMessage("Network error. Please try again.");
      setRecaptchaDebug(String(err));
    } finally {
      setIsSending(false);
    }
  };

  useEffect(() => {
    let pollInterval: number | null = null;
    let scriptEl: HTMLScriptElement | null = null;
    let attempts = 0;
    const maxAttempts = 40;

    const renderRecaptcha = () => {
      const win = window as any;
      if (!win.grecaptcha || !recaptchaContainerRef.current) return;
      if (recaptchaWidgetIdRef.current !== null) {
        setRecaptchaLoaded(true);
        return;
      }

      try {
        // Ensure a fresh inner wrapper so grecaptcha doesn't think the element was previously used
        if (recaptchaWrapperRef.current && recaptchaWrapperRef.current.parentNode) {
          try { recaptchaWrapperRef.current.parentNode.removeChild(recaptchaWrapperRef.current); } catch {}
          recaptchaWrapperRef.current = null;
        }

        const wrapper = document.createElement("div");
        wrapper.id = `recaptcha-${Date.now()}-${Math.random().toString(36).slice(2,6)}`;
        wrapper.style.minHeight = "74px";
        wrapper.style.minWidth = "304px";
        wrapper.style.display = "inline-block";
        recaptchaContainerRef.current.appendChild(wrapper);
        recaptchaWrapperRef.current = wrapper;

        const doRender = (el: Element) => {
          if (typeof win.grecaptcha.render === "function") {
            recaptchaWidgetIdRef.current = win.grecaptcha.render(el, {
              sitekey: RECAPTCHA_SITE_KEY,
              theme: "light",
            });
            setRecaptchaLoaded(true);
            setRecaptchaError(null);
            return true;
          }
          return false;
        };

        if (doRender(wrapper)) return;

        if (typeof win.grecaptcha.ready === "function") {
          win.grecaptcha.ready(() => {
            try {
              if (doRender(wrapper)) return;
              const maybe = win.grecaptcha.default || win.grecaptcha;
              if (maybe && typeof maybe.render === "function") {
                recaptchaWidgetIdRef.current = maybe.render(wrapper, {
                  sitekey: RECAPTCHA_SITE_KEY,
                  theme: "light",
                });
                setRecaptchaLoaded(true);
                setRecaptchaError(null);
                return;
              }
              console.error("grecaptcha.render not available after ready", win.grecaptcha);
              setRecaptchaError("reCAPTCHA render not available");
              setRecaptchaDebug(JSON.stringify({ type: typeof win.grecaptcha, keys: Object.keys(win.grecaptcha || {}) }));
            } catch (err) {
              console.error("reCAPTCHA render error in ready callback:", err);
              setRecaptchaError("reCAPTCHA render error");
              setRecaptchaDebug(String(err));
            }
          });
          return;
        }

        if (typeof win.grecaptcha.then === "function") {
          win.grecaptcha.then((g: any) => {
            if (g && typeof g.render === "function") {
              recaptchaWidgetIdRef.current = g.render(wrapper, {
                sitekey: RECAPTCHA_SITE_KEY,
                theme: "light",
              });
              setRecaptchaLoaded(true);
              setRecaptchaError(null);
              return;
            }
            console.error("grecaptcha promise resolved but render missing", g);
            setRecaptchaError("reCAPTCHA render not available");
            setRecaptchaDebug(JSON.stringify({ type: typeof g, keys: Object.keys(g || {}) }));
          }).catch((err: any) => {
            console.error("grecaptcha promise error", err);
            setRecaptchaError("greCAPTCHA promise error");
            setRecaptchaDebug(String(err));
          });
          return;
        }

        console.error("render function not found on grecaptcha", win.grecaptcha);
        setRecaptchaError("reCAPTCHA render not available");
        setRecaptchaDebug(JSON.stringify({ type: typeof win.grecaptcha, keys: Object.keys(win.grecaptcha || {}) }));
      } catch (err) {
        console.error("reCAPTCHA render error:", err);
        setRecaptchaError("reCAPTCHA render error");
        setRecaptchaDebug(String(err));
      }
    };

    // global onload callback for the API script
    (window as any).__recaptchaOnload = () => {
      renderRecaptcha();
    };

    const tryRenderNow = () => {
      if ((window as any).grecaptcha) {
        renderRecaptcha();
        return true;
      }
      return false;
    };

    if (tryRenderNow()) {
      return () => {
        (window as any).__recaptchaOnload = undefined;
      };
    }

    const existing = document.querySelector('script[src^="https://www.google.com/recaptcha/api.js"]') as HTMLScriptElement | null;
    if (existing) {
      pollInterval = window.setInterval(() => {
        attempts++;
        if ((window as any).grecaptcha) {
          renderRecaptcha();
          if (pollInterval !== null) { clearInterval(pollInterval); pollInterval = null; }
        } else if (attempts >= maxAttempts) {
          if (pollInterval !== null) { clearInterval(pollInterval); pollInterval = null; }
          setRecaptchaError("reCAPTCHA failed to initialize.");
        }
      }, 250);
      return () => {
        if (pollInterval !== null) clearInterval(pollInterval);
        (window as any).__recaptchaOnload = undefined;
      };
    }

    scriptEl = document.createElement("script");
    scriptEl.src = "https://www.google.com/recaptcha/api.js?onload=__recaptchaOnload&render=explicit";
    scriptEl.async = true;
    scriptEl.defer = true;
    scriptEl.onerror = () => {
      console.error("Failed to load reCAPTCHA script");
      setRecaptchaError("Failed to load reCAPTCHA script.");
    };
    document.body.appendChild(scriptEl);

    // Poll as a fallback in case onload doesn't trigger in some environments
    pollInterval = window.setInterval(() => {
      attempts++;
      if ((window as any).grecaptcha) {
        renderRecaptcha();
        if (pollInterval !== null) { clearInterval(pollInterval); pollInterval = null; }
      } else if (attempts >= maxAttempts) {
        if (pollInterval !== null) { clearInterval(pollInterval); pollInterval = null; }
        setRecaptchaError("reCAPTCHA failed to initialize.");
      }
    }, 250);

    return () => {
      if (pollInterval !== null) clearInterval(pollInterval);
      if (scriptEl && scriptEl.parentNode) scriptEl.parentNode.removeChild(scriptEl);
      try {
        const win = window as any;
        if (win.grecaptcha && typeof win.grecaptcha.reset === "function" && recaptchaWidgetIdRef.current !== null) {
          try { win.grecaptcha.reset(recaptchaWidgetIdRef.current); } catch {}
        }
      } catch {}
      if (recaptchaWrapperRef.current && recaptchaWrapperRef.current.parentNode) {
        try { recaptchaWrapperRef.current.parentNode.removeChild(recaptchaWrapperRef.current); } catch {}
        recaptchaWrapperRef.current = null;
      }
      (window as any).__recaptchaOnload = undefined;
    };
  }, []);

  return (
    <section id="contact" className="py-16 sm:py-24 bg-primary-dark relative overflow-hidden">
      {/* Visual glowing space gradients */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#8EB69B]/5 to-transparent pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[400px] bg-accent-green/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[300px] bg-accent-dark-green/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 px-2">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-accent-dark-green/30 border border-accent-green/20 rounded-full px-4.5 py-1.5 mb-4"
          >
            <Sparkles className="w-4 h-4 text-accent-green" />
            <span className="text-xs font-mono font-medium text-accent-green uppercase tracking-widest">Global Ingress Socket</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-display font-black tracking-tight text-white leading-tight"
          >
            Ready to Compile <br className="hidden sm:block" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-green via-[#DAF1DE] to-white">
              Your Custom Pipeline?
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base font-light text-light-highlight/75 max-w-2xl mx-auto mt-4 leading-relaxed px-2"
          >
            Connect directly with system developers, setup enterprise trials, or stream live queries into high-availability cluster instances.
          </motion.p>
        </div>

        {/* Dynamic Multi-Column Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-stretch">
          
          {/* Left Column: Direct Query Compiler Card */}
          <div className="lg:col-span-7 flex">
            <div className="w-full p-[1px] rounded-3xl bg-gradient-to-br from-[#163832] via-[#235347] to-accent-green/40 shadow-2xl relative overflow-hidden flex">
              <div className="bg-primary-dark/95 w-full rounded-[23px] p-5 sm:p-10 relative overflow-hidden flex flex-col justify-between">
                
                {/* Visual mesh blueprint backdrop */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#1638320b_1px,transparent_1px),linear-gradient(to_bottom,#1638320b_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] pointer-events-none" />
                
                <div className="relative z-10 w-full">
                  <div className="flex items-center justify-between mb-8 pb-4 border-b border-accent-green/10">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-accent-green" />
                      <span className="text-[11px] font-mono tracking-wider text-accent-green">query_metric_compiler.sh</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/30" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/30" />
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500/30 border border-green-500/50" />
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    {!isSubmitted ? (
                      <motion.form
                        key="contact-form"
                        onSubmit={handleSubscribe}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="space-y-4 sm:space-y-5"
                      >
                        {/* Grid Fields */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                          {/* Name Input */}
                          <div className="space-y-1 text-left">
                            <label className="block text-[11px] font-mono tracking-wider text-light-highlight/60 uppercase">
                              Identifier / Name
                            </label>
                            <div className={`relative flex items-center rounded-xl bg-dark-deep border transition-all duration-300 ${
                              activeInput === "name" ? "border-accent-green shadow-[0_0_15px_rgba(142,182,155,0.15)]" : "border-accent-green/15 hover:border-accent-green/45"
                            }`}>
                              <User className="absolute left-4 w-4 h-4 text-light-highlight/30" />
                              <input
                                type="text"
                                value={formData.name}
                                onFocus={() => setActiveInput("name")}
                                onBlur={() => setActiveInput(null)}
                                onChange={(e) => handleInputChange("name", e.target.value)}
                                placeholder="Jane Doe"
                                className="w-full bg-transparent py-3.5 pl-11 pr-4 text-xs sm:text-sm text-white outline-none rounded-xl"
                              />
                            </div>
                          </div>

                          {/* Company Input */}
                          <div className="space-y-1 text-left">
                            <label className="block text-[11px] font-mono tracking-wider text-light-highlight/60 uppercase">
                              Enterprise / Org
                            </label>
                            <div className={`relative flex items-center rounded-xl bg-dark-deep border transition-all duration-300 ${
                              activeInput === "company" ? "border-accent-green shadow-[0_0_15px_rgba(142,182,155,0.15)]" : "border-accent-green/15 hover:border-accent-green/45"
                            }`}>
                              <Building className="absolute left-4 w-4 h-4 text-light-highlight/30" />
                              <input
                                type="text"
                                value={formData.company}
                                onFocus={() => setActiveInput("company")}
                                onBlur={() => setActiveInput(null)}
                                onChange={(e) => handleInputChange("company", e.target.value)}
                                placeholder="Acme Labs"
                                className="w-full bg-transparent py-3.5 pl-11 pr-4 text-xs sm:text-sm text-white outline-none rounded-xl"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Email Input */}
                        <div className="space-y-1 text-left">
                          <label className="block text-[11px] font-mono tracking-wider text-light-highlight/60 uppercase">
                            Direct Business Mail
                          </label>
                          <div className={`relative flex items-center rounded-xl bg-dark-deep border transition-all duration-300 ${
                            activeInput === "email" ? "border-accent-green shadow-[0_0_15px_rgba(142,182,155,0.15)]" : "border-accent-green/15 hover:border-accent-green/45"
                          }`}>
                            <Mail className="absolute left-4 w-4 h-4 text-light-highlight/30" />
                            <input
                              type="email"
                              value={formData.email}
                              onFocus={() => setActiveInput("email")}
                              onBlur={() => setActiveInput(null)}
                              onChange={(e) => handleInputChange("email", e.target.value)}
                              placeholder="jane@organization.com"
                              className="w-full bg-transparent py-3.5 pl-11 pr-4 text-xs sm:text-sm text-white outline-none rounded-xl"
                            />
                          </div>
                        </div>

                        {/* Inquiry Area Message */}
                        <div className="space-y-1 text-left">
                          <label className="block text-[11px] font-mono tracking-wider text-light-highlight/60 uppercase">
                            Inquiry Payload (Message)
                          </label>
                          <div className={`relative rounded-xl bg-dark-deep border transition-all duration-300 ${
                            activeInput === "message" ? "border-accent-green shadow-[0_0_15px_rgba(142,182,155,0.15)]" : "border-accent-green/15 hover:border-accent-green/45"
                          }`}>
                            <textarea
                              rows={4}
                              value={formData.message}
                              onFocus={() => setActiveInput("message")}
                              onBlur={() => setActiveInput(null)}
                              onChange={(e) => handleInputChange("message", e.target.value)}
                              placeholder="Describe your current compiler requirements, databases, or enterprise objectives..."
                              className="w-full bg-transparent p-4 text-xs sm:text-sm text-white outline-none rounded-xl resize-none"
                            />
                          </div>
                        </div>

                        {/* Error Diagnostic panel */}
                        {errorMessage && (
                          <motion.div
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-red-500/10 border border-red-500/35 p-3 rounded-xl text-left"
                          >
                            <p className="text-[10px] font-mono text-red-400">
                              * COMPILE_ERROR: {errorMessage}
                            </p>
                          </motion.div>
                        )}

                        {/* reCAPTCHA v2 widget */}
                        <div className="mt-2">
                          <div
                            ref={recaptchaContainerRef}
                            className="g-recaptcha"
                            style={{ minHeight: "74px", minWidth: "304px", display: "inline-block", zIndex: 50 }}
                          />
                          {!recaptchaLoaded && !recaptchaError && (
                            <p className="text-[10px] font-mono text-light-highlight/40 mt-2">Loading CAPTCHA...</p>
                          )}
                          {recaptchaError && (
                            <motion.div
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="bg-red-500/10 border border-red-500/35 p-3 rounded-xl text-left mt-2"
                            >
                              <p className="text-[10px] font-mono text-red-400">CAPTCHA Error: {recaptchaError}</p>
                              <p className="text-[10px] font-mono text-light-highlight/40 mt-1">Check browser console for details.</p>
                                  {recaptchaDebug && (
                                    <pre className="text-[10px] font-mono text-light-highlight/40 mt-2 whitespace-pre-wrap break-words">{recaptchaDebug}</pre>
                                  )}
                            </motion.div>
                          )}
                        </div>

                        {/* Action submission row */}
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 w-full">
                          <span className="text-[10px] font-mono text-light-highlight/40 flex items-center gap-1.5 uppercase">
                            <ShieldCheck className="w-3.5 h-3.5 text-accent-green" /> Shared via SSH/TLS end-to-end
                          </span>
                          
                          <Tooltip content="Execute Broadcast Packet" position="top">
                            <motion.button
                              whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(142, 182, 155, 0.45)" }}
                              whileTap={{ scale: 0.95 }}
                              type="submit"
                              disabled={isSending}
                              aria-busy={isSending}
                              className={`w-full sm:w-auto px-6 sm:px-8 py-3.5 rounded-full bg-gradient-to-r from-accent-green to-accent-dark-green text-xs font-mono font-bold tracking-widest text-white uppercase flex items-center justify-center gap-2 shadow-lg ${isSending ? "opacity-60 pointer-events-none" : "cursor-pointer"}`}
                            >
                              {isSending ? "Sending..." : "Compile & Broadcast"}
                              <Send className="w-3.5 h-3.5" />
                            </motion.button>
                          </Tooltip>
                        </div>
                      </motion.form>
                    ) : (
                      <motion.div
                        key="success-card"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-dark-deep/90 border border-accent-green/20 rounded-2xl p-6 sm:p-10 text-center max-w-lg mx-auto shadow-2xl relative"
                      >
                        <div className="w-16 h-16 rounded-full bg-accent-green/10 border border-accent-green/30 flex items-center justify-center text-accent-green mx-auto mb-4">
                          <CheckCircle2 className="w-8 h-8 text-neon-glow" />
                        </div>
                        <h3 className="text-xl font-display font-bold text-white">Broadcast Transmission Secured</h3>
                        <p className="text-xs sm:text-sm text-light-highlight/65 mt-2 font-light leading-relaxed">
                          Your query compiler payload has successfully bypassed egress validation and has been logged on the active listener.
                        </p>

                        {/* CLI Pipeline Debug Feedback */}
                        <div className="bg-primary-dark border border-accent-green/10 mt-6 p-4 rounded-xl text-left text-xs font-mono text-accent-green space-y-1.5 relative overflow-hidden select-all">
                          <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-accent-green/10 border border-accent-green/20 text-[8px] tracking-wide text-accent-green font-bold">
                            SUCCESS_CODE_201
                          </div>
                          
                          <div className="flex items-center gap-1.5 border-b border-accent-green/5 pb-2">
                            <Terminal className="w-4 h-4 text-accent-green" />
                            <span className="text-[10px]">SSH_LOG_SECURED_PIPELINE</span>
                          </div>
                          <p className="text-[10px]">HOST: dev_mesh_querymetric.one</p>
                          <p className="text-[10px]">CLIENT: {formData.name}</p>
                          <p className="text-[10px] truncate">TARGET_TUNNEL: {formData.email}</p>
                          <p className="text-[10px]">STATUS: HANDSHAKE_ESTABLISHED ✓</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <p className="text-[9px] text-light-highlight/30 font-mono mt-8 uppercase tracking-wide">
                  * Zero cold starts. Secure socket listener operates in continuous SOC-2 environments.
                </p>

              </div>
            </div>
          </div>

          {/* Right Column: Live Hub Gateways */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
            
            {/* Enterprise Trial Socket Card */}
            <motion.div
              whileHover={{ x: 6, borderColor: "rgba(142, 182, 155, 0.4)", backgroundColor: "rgba(22, 56, 50, 0.2)" }}
              transition={{ type: "spring", stiffness: 150, damping: 15 }}
              className="bg-primary-dark/60 border border-accent-green/10 rounded-2xl p-6.5 flex flex-col justify-between text-left group cursor-pointer relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent-green/5 rounded-full blur-2xl pointer-events-none" />
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-accent-dark-green/30 border border-accent-green/20 flex items-center justify-center text-accent-green">
                    <Mail className="w-5 h-5 text-neon-glow" />
                  </div>
                  <span className="text-[10px] sm:text-xs font-mono text-accent-green bg-accent-dark-green/30 border border-accent-green/20 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    &lt; 15 mins sla
                  </span>
                </div>
                <h3 className="text-base font-display font-medium text-white mb-1.5 group-hover:text-accent-green transition-colors">
                  Enterprise Support Hub
                </h3>
                <p className="text-xs font-light text-light-highlight/65 leading-relaxed">
                  Fast-path deployment, SLA custom compiling rules, and workspace coordination.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-accent-green/5 flex items-center justify-between">
                <span className="text-xs font-mono text-accent-green/80">connect@querymetric.one</span>
                <ArrowRight className="w-4 h-4 text-light-highlight/20 group-hover:text-accent-green group-hover:translate-x-1 transition-all" />
              </div>
            </motion.div>

            {/* Technical Systems Node Card */}
            <motion.div
              whileHover={{ x: 6, borderColor: "rgba(142, 182, 155, 0.4)", backgroundColor: "rgba(22, 56, 50, 0.2)" }}
              transition={{ type: "spring", stiffness: 150, damping: 15 }}
              className="bg-primary-dark/60 border border-accent-green/10 rounded-2xl p-6.5 flex flex-col justify-between text-left group cursor-pointer relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent-green/5 rounded-full blur-2xl pointer-events-none" />
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-accent-dark-green/30 border border-accent-green/20 flex items-center justify-center text-accent-green">
                    <MessageSquare className="w-5 h-5 text-neon-glow" />
                  </div>
                  <span className="text-[10px] sm:text-xs font-mono text-green-400 bg-green-500/10 border border-green-500/20 px-2.5 py-0.5 rounded-full uppercase tracking-wider animate-pulse flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" /> System Live
                  </span>
                </div>
                <h3 className="text-base font-display font-medium text-white mb-1.5 group-hover:text-accent-green transition-colors">
                  Engineering Hotline
                </h3>
                <p className="text-xs font-light text-light-highlight/65 leading-relaxed">
                  Submit analytical pipeline bugs, custom database integrations, or request API keys.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-accent-green/5 flex items-center justify-between">
                <span className="text-xs font-mono text-accent-green/80">connect@querymetric.one</span>
                <ArrowRight className="w-4 h-4 text-light-highlight/20 group-hover:text-accent-green group-hover:translate-x-1 transition-all" />
              </div>
            </motion.div>

            {/* Global Office Node Coordinates Card */}
            <div className="p-5.5 rounded-2xl border border-accent-green/10 bg-dark-deep/40 flex items-center gap-4 text-left">
              <div className="w-10 h-10 rounded-xl bg-accent-dark-green/25 border border-accent-green/15 flex items-center justify-center text-accent-green flex-shrink-0 animate-bounce">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h4 className="text-[11px] font-mono tracking-wider text-light-highlight/40 uppercase">HQ Coordinates</h4>
                <p className="text-xs font-medium text-white mt-0.5 truncate">
                  193 Judge John Aiso St, Los Angeles, CA 90012, United States
                </p>
                <div className="flex items-center gap-3 mt-1 text-[10px] font-mono text-accent-green/60">
                  <span className="flex items-center gap-1"><Globe className="w-3 h-3" /> US_WEST_1 NODE</span>
                  <span>•</span>
                  <span>UTC -8h ZONE</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
