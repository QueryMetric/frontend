import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Logos from "./components/Logos";
import FeaturesGrid from "./components/FeaturesGrid";
import HowItWorks from "./components/HowItWorks";
import LiveDemo from "./components/LiveDemo";
import WhyQueryMetric from "./components/WhyQueryMetric";
import ParallaxGallery from "./components/ParallaxGallery";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import ScrollProgressBar from "./components/ScrollProgressBar";
import CookieBanner from "./components/CookieBanner";
import CheckoutSandbox from "./checkout";
import PrivacyPolicyPage from "./components/privacy";
import TermsPage from "./Terms";
import ProductPage from "./product";
import { useEffect, useState } from "react";

export default function App() {
  const [currentPath, setCurrentPath] = useState(() =>
    typeof window !== "undefined" ? window.location.pathname : "/"
  );

  useEffect(() => {
    const handlePopState = () => setCurrentPath(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [currentPath]);

  const navigateTo = (path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, "", path);
      setCurrentPath(path);
    }
  };

  const scrollToSection = (sectionId: string) => {
    window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  const navigateToHomeSection = (sectionId: string) => {
    if (window.location.pathname !== "/") {
      window.history.pushState({}, "", "/");
      setCurrentPath("/");
      scrollToSection(sectionId);
      return;
    }

    scrollToSection(sectionId);
  };

  const handleBackToHome = () => {
    if (window.location.pathname === "/") {
      document.getElementById("hero")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    window.history.pushState({}, "", "/");
    setCurrentPath("/");
    window.setTimeout(() => {
      document.getElementById("hero")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  const isCheckout = currentPath.startsWith("/checkout");
  const isPrivacyPage = currentPath === "/privacy" || currentPath === "/privacy-policy";
  const isTermsPage = currentPath === "/terms" || currentPath === "/terms-and-conditions";
  const isProductPage = currentPath === "/product";

  return (
    <div className="min-h-screen bg-primary-dark text-light-highlight selection:bg-accent-green/30 selection:text-white relative overflow-x-hidden">
      <ScrollProgressBar />
      <CustomCursor />
      <CookieBanner />
      {!isCheckout && !isPrivacyPage && !isTermsPage && <Navbar onNavigate={navigateTo} onNavigateToSection={navigateToHomeSection} />}

      <main>
        {isCheckout ? (
          <CheckoutSandbox />
        ) : isPrivacyPage ? (
          <PrivacyPolicyPage onBackToHome={handleBackToHome} />
        ) : isTermsPage ? (
          <TermsPage onBackToHome={handleBackToHome} />
        ) : isProductPage ? (
          <ProductPage />
        ) : (
          <>
            <Hero />
            <Logos />
            <FeaturesGrid />
            <HowItWorks />
            <LiveDemo />
            <WhyQueryMetric />
            <ParallaxGallery />
            <Testimonials />
            <Pricing />
            <FAQ />
            <About />
            <Contact />
          </>
        )}
      </main>

      {!isCheckout && !isPrivacyPage && !isTermsPage && <Footer onNavigate={navigateTo} onNavigateToSection={navigateToHomeSection} />}
    </div>
  );
}

