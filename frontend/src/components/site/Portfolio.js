import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow, MaskLines, Reveal } from "./Motion";
import { PrimaryBtn, GhostBtn } from "./Buttons";
import { HexMark } from "./Brand";

const SIBZY_CARD =
  "https://customer-assets-4nw71qhi.emergentagent.net/job_newgen-agency--1v7f0hti/artifacts/900287c4da5c1bc3_Business%20card-2.png";

const PROJECTS = [
  {
    id: "uhambo",
    name: "Uhambo Lwam",
    type: "Website Design & Development",
    text: "An arts-based youth wellbeing project in Cape Town, using drama and music to help young people reflect, create and grow.",
    url: "https://uhambolwam.com",
    label: "uhambolwam.com",
    img: "/images/work-uhambo.webp",
    tone: "bg-[#1f2b26]",
  },
  {
    id: "zandile",
    name: "Zandile Mqwathi",
    type: "Personal Brand Website",
    text: "A portfolio website for a drama therapist, social artivist and facilitator working at the meeting point of creativity and social change.",
    url: "https://zandilemqwathi.co.za",
    label: "zandilemqwathi.co.za",
    img: "/images/work-zandile.webp",
    tone: "bg-[#123b2c]",
  },
];

const Tag = ({ children, live }) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-[#242424]/15 px-3 py-1 text-xs font-medium text-[#3a3a3a]">
    {live && (
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="ng-ping absolute inset-0 rounded-full bg-[#22C55E]" />
        <span className="relative h-2 w-2 rounded-full bg-[#16A34A]" />
      </span>
    )}
    {children}
  </span>
);

const SiteCover = ({ p }) => (
  <div className={`relative overflow-hidden px-6 pt-8 sm:px-10 sm:pt-12 ${p.tone}`}>
    <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,117,31,0.22),transparent_70%)]" />
    <div className="relative translate-y-2 overflow-hidden rounded-t-xl border border-white/10 bg-[#1b1b1b] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] transition-transform duration-700 ease-out group-hover:translate-y-0">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2.5">
        <span className="h-2 w-2 rounded-full bg-white/25" />
        <span className="h-2 w-2 rounded-full bg-white/25" />
        <span className="h-2 w-2 rounded-full bg-white/25" />
        <span className="ml-2 truncate rounded bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-white/70">{p.label}</span>
      </div>
      <img src={p.img} alt={`${p.name} website homepage`} loading="lazy" width="1200" height="750" className="block aspect-[16/10] w-full object-cover object-top" />
    </div>
  </div>
);

const SiteCard = ({ p, i }) => (
  <motion.a
    href={p.url}
    target="_blank"
    rel="noopener noreferrer"
    data-testid={`portfolio-card-${p.id}`}
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.9, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
    className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-[#242424]/10 bg-white transition-shadow duration-500 hover:shadow-[0_40px_80px_-40px_rgba(36,36,36,0.45)]"
  >
    <SiteCover p={p} />
    <div className="flex flex-1 flex-col p-7 sm:p-9">
      <div className="flex flex-wrap gap-2"><Tag>{p.type}</Tag><Tag live>Live website</Tag></div>
      <h3 className="mt-5 text-2xl font-bold tracking-tight text-[#242424]">{p.name}</h3>
      <p className="mt-3 flex-1 text-base leading-relaxed text-[#545454]">{p.text}</p>
      <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#242424] transition-colors group-hover:text-[#C2500B]">
        Visit {p.label}
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </div>
  </motion.a>
);

const SibzyCard = () => (
  <motion.a
    href={SIBZY_CARD}
    target="_blank"
    rel="noopener noreferrer"
    data-testid="portfolio-card-sibzy"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    className="group grid overflow-hidden rounded-[1.75rem] border border-[#242424]/10 bg-white transition-shadow duration-500 hover:shadow-[0_40px_80px_-40px_rgba(36,36,36,0.45)] lg:col-span-8 lg:grid-cols-5"
  >
    <div className="relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#1d3f7a] to-[#0f2347] px-8 py-14 sm:px-12 lg:col-span-3" style={{ perspective: 1200 }}>
      <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,117,31,0.28),transparent_70%)]" />
      <img
        src={SIBZY_CARD}
        alt="Sibzy Tours and Adventure Cape Town business card"
        loading="lazy"
        className="relative w-full max-w-[460px] rounded-lg shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)] transition-transform duration-700 ease-out [transform:rotateX(8deg)_rotateY(-10deg)_rotateZ(-2deg)] group-hover:[transform:rotateX(0deg)_rotateY(0deg)_rotateZ(0deg)]"
      />
    </div>
    <div className="flex flex-col p-7 sm:p-9 lg:col-span-2 lg:justify-center">
      <div className="flex flex-wrap gap-2"><Tag>Branding & Graphic Design</Tag><Tag>Print</Tag></div>
      <h3 className="mt-5 text-2xl font-bold tracking-tight text-[#242424]">Sibzy Tours and Adventure Cape Town</h3>
      <p className="mt-3 text-base leading-relaxed text-[#545454]">
        A business card design for a Cape Town tour and adventure company, built around its logo, Table Mountain views and clear contact details.
      </p>
      <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#242424] transition-colors group-hover:text-[#C2500B]">
        View full design
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </div>
  </motion.a>
);

const ComingSoon = () => (
  <Reveal className="lg:col-span-4" delay={0.15}>
    <div data-testid="portfolio-coming-soon" className="ng-grain relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-[1.75rem] bg-[#242424] p-8 text-white sm:p-10">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="self-start">
        <HexMark className="h-12 w-12" />
      </motion.div>
      <div className="relative">
        <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">More projects<br /><span className="text-[#FF751F]">coming soon.</span></h3>
        <p className="mt-4 text-base leading-relaxed text-zinc-300">New work is on the way. Want your business to be next?</p>
        <PrimaryBtn href="/contact" testid="portfolio-start-project-btn" className="mt-8">Start Your Project</PrimaryBtn>
      </div>
    </div>
  </Reveal>
);

export const Portfolio = ({ home = false }) => (
  <section id="portfolio" data-testid="portfolio-section" className="bg-[#EDECE8] py-28 sm:py-36 lg:py-44">
    <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Eyebrow>{home ? "Latest work" : "Selected work"}</Eyebrow>
          <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-tight text-[#242424] sm:text-4xl lg:text-5xl">
            <MaskLines inView delay={0} lines={[{ text: "Work we're" }, { text: "proud of.", className: "text-[#545454]" }]} />
          </h2>
        </div>
        {home && <GhostBtn href="/portfolio" testid="home-view-all-work-btn" className="self-start lg:self-auto">View all work</GhostBtn>}
      </div>
      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {PROJECTS.map((p, i) => <SiteCard key={p.id} p={p} i={i} />)}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <SibzyCard />
        <ComingSoon />
      </div>
    </div>
  </section>
);
