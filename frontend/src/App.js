import { useEffect, useRef } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "@/App.css";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { Process } from "@/components/site/Process";
import { Showreel } from "@/components/site/Showreel";
import { ToolsMarquee } from "@/components/site/ToolsMarquee";
import { Portfolio } from "@/components/site/Portfolio";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
import { Toaster } from "@/components/ui/sonner";
import { AboutPage, ServicesPage, PricingPage, PortfolioPage, ContactPage } from "@/pages/SitePages";

const SmoothScroll = () => {
  const lenis = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    lenis.current = new Lenis({ lerp: 0.09 });
    let id;
    const raf = (t) => {
      lenis.current.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.current.destroy();
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    lenis.current?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
};

const Home = () => {
  useEffect(() => {
    document.title = "NEWGEN DESIGNS | Web Design, Branding & Maintenance — South Africa";
  }, []);
  return (
    <>
      <Hero />
      <ToolsMarquee />
      <Showreel />
      <Services />
      <Portfolio home />
      <Process />
    </>
  );
};

function App() {
  return (
    <BrowserRouter>
      <SmoothScroll />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#FF751F] focus:px-4 focus:py-2 focus:text-[#1a1a1a]">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloat />
      <Toaster position="bottom-center" />
    </BrowserRouter>
  );
}

export default App;
