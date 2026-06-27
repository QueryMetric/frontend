import { useState, useEffect, MouseEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Terminal, ArrowRight, ShieldCheck, Cpu } from "lucide-react";
import Tooltip from "./Tooltip";

interface NavbarProps {
  onNavigate?: (path: string) => void;
  onNavigateToSection?: (sectionId: string) => void;
}

export default function Navbar({ onNavigate, onNavigateToSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "Live Demo", href: "#live-demo" },
    { name: "How it Works", href: "#how-it-works" },
    { name: "Infrastructure", href: "#infrastructure" },
    { name: "Pricing", href: "#pricing" },
    { name: "FAQ", href: "#faq" },
    { name: "About", href: "#about" }
  ];

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (href.startsWith("/")) {
      onNavigate?.(href);
      return;
    }

    if (!href.startsWith("#")) {
      return;
    }

    const sectionId = href.slice(1);
    const targetElement = document.getElementById(sectionId);

    if (targetElement) {
      const headerOffset = window.innerWidth < 768 ? 84 : 100;
      const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;

      window.setTimeout(() => {
        window.scrollTo({
          top: elementPosition - headerOffset,
          behavior: "smooth"
        });
      }, 60);
      return;
    }

    onNavigateToSection?.(sectionId);
  };

  return (
    <div className="fixed top-0 inset-x-0 z-50 flex justify-center pointer-events-none p-2">
      <motion.header
        id="navbar"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15 }}
        className={`w-full pointer-events-auto transition-all duration-500 ease-out flex flex-col ${
          isScrolled
            ? "max-w-4xl bg-primary-dark/80 backdrop-blur-xl border border-accent-green/35 shadow-[0_8px_32px_rgba(22,56,50,0.5)] rounded-2xl md:rounded-full py- px-4 sm:px-6 "
            : "max-w-7xl bg-transparent border border-transparent py-2 px-4 sm:px-8"
        }`}
      >
        <div className="flex items-center justify-between w-full">
          
          {/* Logo with Live Glow/Blink Animation with Top Scroll Tooltip */}
        
              {/* <div className="relative w-8 h-8 rounded-lg bg-gradient-to-tr from-accent-dark-green to-accent-green flex items-center justify-center shadow-lg group-hover:shadow-accent-green/35 duration-300">
                <Terminal className="w-4.5 h-4.5 text-light-highlight group-hover:rotate-6 duration-300" />
                
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-accent-green rounded-full border-2 border-primary-dark animate-pulse"></span>
              </div>
               */}
             <img src="/images/logo.svg" alt="Tunnel Logo" className="w-36 h-30 rounded-lg shadow-lg" />
          
      

          {/* Desktop Navigation - Glass Pill style */}
          <nav className={`hidden md:flex items-center transition-all duration-300 ${
            isScrolled ? "space-x-5 bg-dark-deep/40 px-5 py-1.5 rounded-full border border-accent-green/10" : "space-x-7"
          }`}>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-xs font-mono tracking-wide text-light-highlight/85 hover:text-accent-green hover:text-neon-glow transition-all duration-200 relative py-1"
              >
                {link.name}
                <motion.span 
                  className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-accent-green origin-left scale-x-0 group-hover:scale-x-100 transition-transform"
                />
              </a>
            ))}
          </nav>

          {/* Call to Action Button with Tooltip */}
          <div className="hidden md:flex items-center space-x-3">
            {/* {isScrolled && (
              <span className="text-[10px] font-mono text-accent-green bg-accent-green/10 border border-accent-green/20 px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse flex items-center gap-1">
                <Cpu className="w-2.5 h-2.5" /> SECURE_SSL
              </span>
            )} */}
            <Tooltip content="View product page" position="bottom">
              <a
                href="/product"
                onClick={(e) => handleNavClick(e, "/product")}
                className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-xs font-mono font-bold rounded-full group bg-gradient-to-br from-[#163832] via-[#235347] to-[#8EB69B] group-hover:from-[#163832] group-hover:to-[#8EB69B] text-white hover:text-dark-deep transition-all duration-350 shadow-md cursor-pointer"
              >
                <span className={`relative px-4 py-1.5 transition-all ease-in duration-200 rounded-full group-hover:text-dark-deep flex items-center gap-1.5 ${
                  isScrolled ? "bg-primary-dark/95" : "bg-primary-dark"
                }`}>
                 QuerySphere
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 duration-300" />
                </span>
              </a>
            </Tooltip>
          </div>

          {/* Mobile hamburger trigger with Tooltip */}
          <div className="md:hidden">
            <Tooltip content={mobileMenuOpen ? "Close Menu" : "Open Menu"} position="left">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-light-highlight/85 hover:text-accent-green hover:bg-accent-dark-green/30 transition-all duration-200 cursor-pointer"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </Tooltip>
          </div>
        </div>

        {/* Mobile Slide-in Drawer inside floating island */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="w-full mt-4 bg-darker-accent/95 border-t border-accent-green/20 overflow-hidden md:hidden rounded-b-xl"
            >
              <div className="px-4 py-5 space-y-3.5">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="block text-xs font-mono tracking-wider text-light-highlight/90 hover:text-accent-green py-2 border-b border-accent-dark-green/10"
                  >
                    {link.name}
                  </a>
                ))}
                <div className="pt-3 flex flex-col">
                  <a
                    href="/product"
                    onClick={(e) => handleNavClick(e, "/product")}
                    className="w-full text-center py-2.5 rounded-full bg-gradient-to-r from-accent-dark-green via-mid-tone to-accent-green text-white font-mono text-xs font-bold tracking-widest hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5"
                  >
                    QuerySphere
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </div>
  );
}
