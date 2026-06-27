import { useEffect, useState, MouseEvent } from "react";
import { ArrowUp, Github, Twitter, Linkedin, Youtube, Facebook,Terminal } from "lucide-react";
import Tooltip from "./Tooltip";

interface FooterProps {
  onNavigate?: (path: string) => void;
  onNavigateToSection?: (sectionId: string) => void;
}

export default function Footer({ onNavigate, onNavigateToSection }: FooterProps) {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScrollVisibility = () => {
      if (window.scrollY > 400) {
        setShowTopBtn(true);
      } else {
        setShowTopBtn(false);
      }
    };

    window.addEventListener("scroll", handleScrollVisibility);
    return () => window.removeEventListener("scroll", handleScrollVisibility);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const footerLinks = {
    Product: [
      { name: "Query Intelligence", href: "#how-it-works" },
      { name: "Anomaly Analytics", href: "#features" },
      { name: "Interactive Hub", href: "#live-demo" }
    ],
    Platform: [
      { name: "Pricing Tiers", href: "#pricing" },
      { name: "Database Sandbox", href: "#live-demo" },
      { name: "Encryption Protocols", href: "#faq" }
    ],
    Company: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms and Conditions", href: "/terms" }
    ]
  };

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href === "#") return;

    if (href.startsWith("/")) {
      e.preventDefault();
      onNavigate?.(href);
      return;
    }

    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    onNavigateToSection?.(href.slice(1));
  };

  return (
    <footer className="bg-dark-deep border-t border-accent-green/10 pt-20 pb-10 relative overflow-hidden">
      {/* Oversized ghost wordmark watermark — signature element */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[18vw] leading-none font-display font-bold text-light-highlight/[0.025] tracking-tight"
      >
        QueryMetric
      </span>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Top row: huge wordmark left, socials right — asymmetric, not centered/boxed */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10">
          <div className="space-y-3 text-left">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleScrollToTop();
              }}
              className="inline-flex items-center gap-3 group"
            >
    
             <img src="/images/logo.svg" alt="Tunnel Logo" className="w-36 h-30 rounded-lg shadow-lg" />
            </a>
            <p className="text-sm text-light-highlight/55 leading-relaxed font-light max-w-md">
              Premium analytical compiler — bridge corporate databases, query
              metrics in plain English, ship real-time collaborative
              workspaces.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Tooltip content="Follow on X / Twitter" position="top">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-accent-green/15 bg-primary-dark flex items-center justify-center text-light-highlight/60 hover:text-accent-green hover:border-accent-green/50 hover:-translate-y-0.5 transition-all"
                aria-label="OAuth Twitter Link"
              >
                <Twitter className="w-3.5 h-3.5" />
              </a>
            </Tooltip>
            <Tooltip content="LinkedIn Profile" position="top">
              <a
                href="https://www.linkedin.com/company/querymetric-ai"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-accent-green/15 bg-primary-dark flex items-center justify-center text-light-highlight/60 hover:text-accent-green hover:border-accent-green/50 hover:-translate-y-0.5 transition-all"
                aria-label="OAuth Professional Profile"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
            </Tooltip>
              <Tooltip content="YouTube Channel" position="top">
              <a
                href="https://www.youtube.com/@QueryMetric"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-accent-green/15 bg-primary-dark flex items-center justify-center text-light-highlight/60 hover:text-accent-green hover:border-accent-green/50 hover:-translate-y-0.5 transition-all"
                aria-label="OAuth Professional Profile"
              >
                <Youtube className="w-3.5 h-3.5" />
              </a>
            </Tooltip>
              <Tooltip content="Facebook Page" position="top">
              <a
                href="https://www.facebook.com/querymetric/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-accent-green/15 bg-primary-dark flex items-center justify-center text-light-highlight/60 hover:text-accent-green hover:border-accent-green/50 hover:-translate-y-0.5 transition-all"
                aria-label="OAuth Professional Profile"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
            </Tooltip>
          </div>
        </div>

        {/* Link rows as an inline flowing manifest, not boxed columns */}
        <div className="border-t border-accent-green/10 pt-10 grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-8 text-left">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
              <span className="text-[11px] uppercase font-mono tracking-widest text-accent-green/70 shrink-0">
                {category}
              </span>
              {links.map((link, i) => (
                <span key={link.name} className="flex items-baseline">
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-xs text-light-highlight/70 hover:text-accent-green transition-colors"
                  >
                    {link.name}
                  </a>
                  {i < links.length - 1 && (
                    <span className="text-light-highlight/20 mx-2 font-mono text-xs">/</span>
                  )}
                </span>
              ))}
            </div>
          ))}
        </div>

        {/* Status readout bar — replaces the plain copyright line */}
        <div className="mt-10 pt-6 border-t border-accent-green/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left">
          <p className="text-[11px] font-mono text-light-highlight/40 flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse" />
            status: operational · uptime 99.98% · managed in safe client sandboxes
          </p>
          <p className="text-[11px] font-mono text-light-highlight/40">
            &copy; {new Date().getFullYear()} QueryMetric.one
          </p>
        </div>

      </div>

      {showTopBtn && (
        <button
          onClick={handleScrollToTop}
          className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-accent-dark-green border border-accent-green/35 hover:bg-mid-tone text-accent-green hover:text-white flex items-center justify-center shadow-2xl hover:scale-115 active:scale-90 transition-all cursor-pointer"
          aria-label="Scroll straight back to top of viewport"
        >
          <ArrowUp className="w-5 h-5 animate-bounce-slow" />
        </button>
      )}

    </footer>
  );
}