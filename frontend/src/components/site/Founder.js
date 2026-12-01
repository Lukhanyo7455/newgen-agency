import { Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { CONTACT, wa } from "@/lib/site";
import { Eyebrow, MaskLines, Reveal } from "./Motion";

const PHOTO = "https://customer-assets-4nw71qhi.emergentagent.net/job_newgen-agency--1v7f0hti/artifacts/c154754a4cb74905_IMG_3785.jpg";
export const FOUNDER_NAME = "Lukhanyo Luceata Mdunyelwa";

export const FounderCompact = () => (
  <section data-testid="founder-compact" className="bg-[#F6F5F2] pb-24 sm:pb-32">
    <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
      <Reveal className="flex flex-col gap-6 rounded-[1.75rem] border border-[#242424]/10 bg-white p-6 sm:flex-row sm:items-center sm:gap-8 sm:p-8">
        <img src={PHOTO} alt={FOUNDER_NAME} loading="lazy" className="h-24 w-24 shrink-0 rounded-full object-cover object-[52%_25%] ring-4 ring-[#FF751F]/30 sm:h-28 sm:w-28" />
        <div className="flex-1">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C2500B]">Who you'll work with</p>
          <h3 className="mt-2 text-xl font-bold tracking-tight text-[#242424] sm:text-2xl">{FOUNDER_NAME}</h3>
          <p className="mt-1 text-sm text-[#545454] sm:text-base">Founder & self-taught web developer, Cape Town. Trusted, hands-on and fast to deliver.</p>
        </div>
        <Link to="/portfolio" data-testid="founder-compact-link" className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#242424]/20 px-5 py-3 text-sm font-semibold text-[#242424] transition-colors hover:bg-[#242424] hover:text-white sm:self-center">
          Meet the founder <ArrowUpRight className="h-4 w-4" />
        </Link>
      </Reveal>
    </div>
  </section>
);

export const Founder = () => (
  <section id="founder" data-testid="founder-section" className="bg-[#F6F5F2] py-24 sm:py-32">
    <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
      <Reveal className="relative mx-auto w-full max-w-[420px] lg:col-span-5">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[#242424] shadow-[0_40px_80px_-40px_rgba(36,36,36,0.6)]">
          <img src={PHOTO} alt={`${FOUNDER_NAME}, founder of NEWGEN DESIGNS, working on a laptop`} loading="lazy" className="h-full w-full object-cover object-[52%_30%]" data-testid="founder-photo" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#242424]/70 to-transparent" />
          <span className="absolute bottom-5 left-5 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-[#242424] backdrop-blur">
            Founder · NEW<span className="text-[#FF751F]">GEN</span> DESIGNS
          </span>
        </div>
        <span className="absolute -right-3 -top-3 h-12 w-12 border-r-2 border-t-2 border-[#FF751F]" />
        <span className="absolute -bottom-3 -left-3 h-12 w-12 border-b-2 border-l-2 border-[#FF751F]" />
      </Reveal>

      <div className="lg:col-span-7">
        <Eyebrow>Meet the founder</Eyebrow>
        <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-tight text-[#242424] sm:text-4xl lg:text-5xl">
          <MaskLines inView delay={0} lines={[{ text: "The developer behind" }, { text: "NEWGEN DESIGNS.", className: "text-[#FF751F]" }]} />
        </h2>
        <Reveal delay={0.1}>
          <div className="mt-6 border-l-2 border-[#FF751F] pl-4" data-testid="founder-name">
            <p className="text-xl font-semibold tracking-tight text-[#242424] sm:text-2xl">{FOUNDER_NAME}</p>
            <p className="mt-1 text-sm text-[#545454]">Founder & Web Developer, NEWGEN DESIGNS</p>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Self-taught web developer", "28 · Cape Town", "Founder"].map((t) => (
              <span key={t} className="rounded-full border border-[#242424]/15 px-3 py-1 text-xs font-medium text-[#3a3a3a]">{t}</span>
            ))}
          </div>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-[#4a4a4a] md:text-lg" data-testid="founder-bio">
            I'm a 28-year-old, self-taught website developer from Cape Town and the founder of NEWGEN DESIGNS. I build modern websites with honesty and care, keep you updated every step of the way, and get the job done fast without cutting corners.
          </p>
          <p className="mt-5 max-w-xl text-base font-semibold text-[#242424] md:text-lg">
            Have a project in mind? WhatsApp us and I'll gladly assist you.
          </p>
          <div className="mt-8 flex flex-col gap-3 text-sm sm:flex-row sm:flex-wrap sm:gap-6">
            <a href={wa("Hi NEWGEN DESIGNS, I saw your portfolio and I'd like some help with a project.")} target="_blank" rel="noopener noreferrer" data-testid="founder-whatsapp-link" className="inline-flex items-center gap-2 font-semibold text-[#242424] transition-colors hover:text-[#C2500B]">
              <MessageCircle className="h-4 w-4 text-[#FF751F]" /> WhatsApp {CONTACT.phoneDisplay}
            </a>
            <a href={`mailto:${CONTACT.email}`} data-testid="founder-email-link" className="inline-flex items-center gap-2 break-all font-semibold text-[#242424] transition-colors hover:text-[#C2500B]">
              <Mail className="h-4 w-4 shrink-0 text-[#FF751F]" /> {CONTACT.email}
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);
