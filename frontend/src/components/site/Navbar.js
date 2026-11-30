import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV, wa } from "@/lib/site";
import { Logo } from "./Brand";
import { PrimaryBtn } from "./Buttons";
import { SaleBar } from "./SaleBar";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const light = !scrolled && !open;

  return (
    <header
      data-testid="site-navbar"
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled ? "border-b border-[#242424]/10 bg-[#F6F5F2]/80 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <SaleBar />
      <nav className="mx-auto flex h-[84px] max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12" aria-label="Main">
        <Link to="/" data-testid="nav-logo" aria-label="NEWGEN DESIGNS home" className="relative z-50">
          <Logo light={light || open} className="h-12 sm:h-14" />
        </Link>
        <ul className="ml-auto mr-10 hidden items-center gap-9 lg:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <NavLink
                to={`/${n.id}`}
                data-testid={`nav-link-${n.id}`}
                className={({ isActive }) => `group relative text-sm font-medium transition-colors ${isActive ? (light ? "text-white" : "text-[#242424]") : light ? "text-white/75 hover:text-white" : "text-[#4a4a4a] hover:text-[#242424]"}`}
              >
                {({ isActive }) => (
                  <>
                    {n.label}
                    <span className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-[#FF751F] transition-transform duration-300 group-hover:scale-x-100 ${isActive ? "scale-x-100" : "scale-x-0"}`} />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="hidden lg:block">
          <PrimaryBtn href={wa()} external testid="nav-get-quote-btn">Get a Quote</PrimaryBtn>
        </div>
        <button
          type="button"
          data-testid="nav-mobile-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className={`relative z-50 grid h-11 w-11 place-items-center rounded-full border lg:hidden ${light || open ? "border-white/25 text-white" : "border-[#242424]/20 text-[#242424]"}`}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            data-testid="nav-mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#242424] px-6 pb-10 pt-40 lg:hidden"
          >
            <ul className="space-y-2">
              {NAV.map((n, i) => (
                <motion.li key={n.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.05 }}>
                  <Link
                    to={`/${n.id}`}
                    data-testid={`mobile-nav-link-${n.id}`}
                    className="block py-2 text-4xl font-bold tracking-tight text-white"
                  >
                    {n.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <PrimaryBtn href="/contact" testid="mobile-nav-start-project" className="self-start">
              Start Your Project
            </PrimaryBtn>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
