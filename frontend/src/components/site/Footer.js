import { CONTACT, LOGO_URL, NAV, wa } from "@/lib/site";
import { PrimaryBtn } from "./Buttons";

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
                <li key={n.id}><a href={`#${n.id}`} data-testid={`footer-link-${n.id}`} className="text-sm text-zinc-200 transition-colors hover:text-[#FF751F]">{n.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">Contact</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><a href={wa()} target="_blank" rel="noopener noreferrer" data-testid="footer-whatsapp-link" className="text-zinc-200 hover:text-[#FF751F]">WhatsApp {CONTACT.phoneDisplay}</a></li>
              <li><a href={`mailto:${CONTACT.email}`} data-testid="footer-email-link" className="break-all text-zinc-200 hover:text-[#FF751F]">{CONTACT.email}</a></li>
              <li className="text-zinc-400">South Africa</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-20 aspect-[16/9] overflow-hidden rounded-t-[2rem] bg-[#545454] sm:aspect-[16/5]">
        <img src={LOGO_URL} alt="NEWGEN DESIGNS logo" loading="lazy" className="h-full w-full object-cover" data-testid="footer-logo" />
      </div>
    </div>
    <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-2 px-5 py-6 text-xs text-zinc-400 sm:flex-row sm:px-8 lg:px-12">
      <p>© {new Date().getFullYear()} NEWGEN DESIGNS. All rights reserved.</p>
      <p>Your Vision. Our Digital Expertise.</p>
    </div>
  </footer>
);
