import { Link } from "react-router-dom";
import { Snowflake } from "lucide-react";
import { CONTACT, NAV, wa, SALE_ACTIVE } from "@/lib/site";
import { PrimaryBtn } from "./Buttons";
import { Logo } from "./Brand";

export const Footer = () => (
  <footer data-testid="site-footer" className="relative overflow-hidden bg-[#242424] text-white">
    <div className="mx-auto max-w-[1400px] px-5 pt-24 sm:px-8 lg:px-12">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
            Ready when you are.<br /><span className="text-[#FF751F]">Let's build it.</span>
          </h2>
          <div className="mt-10 flex flex-wrap gap-4">
            <PrimaryBtn href={wa()} external testid="footer-get-quote-btn">Get a Quote</PrimaryBtn>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-10 lg:col-span-4 lg:col-start-9">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">Explore</p>
            <ul className="mt-5 space-y-3">
              {NAV.map((n) => (
                <li key={n.id}><Link to={`/${n.id}`} data-testid={`footer-link-${n.id}`} className="text-sm text-zinc-200 transition-colors hover:text-[#FF751F]">{n.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">Contact</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><a href={wa()} target="_blank" rel="noopener noreferrer" data-testid="footer-whatsapp-link" className="text-zinc-200 hover:text-[#FF751F]">WhatsApp {CONTACT.phoneDisplay}</a></li>
              <li><a href={`mailto:${CONTACT.email}`} data-testid="footer-email-link" className="break-all text-zinc-200 hover:text-[#FF751F]">{CONTACT.email}</a></li>
              <li data-testid="footer-address">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">Address</p>
                <address className="mt-1.5 not-italic text-zinc-200">Cape Town, South Africa</address>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-24 border-t border-white/10 pt-16" data-testid="footer-logo">
        <Logo light className="h-20 sm:h-28" />
      </div>
      {SALE_ACTIVE && (
        <p className="mt-10 flex items-start gap-3 text-sm leading-relaxed text-zinc-300 sm:items-center sm:text-base" data-testid="footer-festive-greeting">
          <Snowflake className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9A5C] sm:mt-0" aria-hidden="true" />
          <span>Season's greetings from the NEWGEN DESIGNS team. Thank you for your support, and we wish you a joyful festive season and a prosperous new year.</span>
        </p>
      )}
    </div>
    <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-2 px-5 py-6 text-xs text-zinc-400 sm:flex-row sm:px-8 lg:px-12">
      <p>© {new Date().getFullYear()} NEWGEN DESIGNS. All rights reserved.</p>
      <p>Your Vision. Our Digital Expertise.</p>
    </div>
    <div className="border-t border-white/10">
      <p className="mx-auto max-w-[1400px] px-5 py-5 text-center text-xs text-zinc-400 sm:px-8 lg:px-12" data-testid="footer-made-by">
        Website made by <Link to="/" className="font-semibold text-white hover:text-[#FF751F]">NEW<span className="text-[#FF751F]">GEN</span> DESIGNS</Link>
      </p>
    </div>
  </footer>
);
