import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { SERVICES, wa } from "@/lib/site";
import { Eyebrow, MaskLines, Reveal } from "./Motion";
import { PrimaryBtn } from "./Buttons";

const EASE = [0.22, 1, 0.36, 1];
const quote = (s) => wa(`Hi NEWGEN DESIGNS, I'd like a quote for ${s.title}.`);

const Points = ({ items, dark }) => (
  <ul className="space-y-3">
    {items.map((p) => (
      <li key={p} className={`flex gap-3 text-sm sm:text-base ${dark ? "text-zinc-200" : "text-[#3a3a3a]"}`}>
        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF751F]" aria-hidden="true" />
        {p}
      </li>
    ))}
  </ul>
);

const QuoteLink = ({ s, dark }) => (
  <a
    href={quote(s)}
    target="_blank"
    rel="noopener noreferrer"
    data-testid={`service-quote-${s.id}`}
    className={`group/q inline-flex items-center gap-2 text-sm font-semibold transition-colors ${dark ? "text-white hover:text-[#FF751F]" : "text-[#242424] hover:text-[#C2500B]"}`}
  >
    Get a Quote
    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/q:-translate-y-0.5 group-hover/q:translate-x-0.5" />
  </a>
);

const Featured = ({ s }) => (
  <motion.article
    data-testid={`service-card-${s.id}`}
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.9, ease: EASE }}
    className="group grid overflow-hidden rounded-[2rem] bg-[#242424] text-white lg:grid-cols-2"
  >
    <div className="relative aspect-[16/11] overflow-hidden lg:aspect-auto lg:min-h-[480px]" data-testid="web-design-mockup-image">
      <img
        src="/images/web-mockup.webp"
        alt="NEWGEN DESIGNS website shown on a laptop and phone"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-[50%_62%] transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
      />
    </div>
    <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF9A5C]">Core service</p>
      <h3 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{s.title}</h3>
      <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-300">{s.text}</p>
      <div className="mt-8"><Points items={s.points} dark /></div>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-8">
        <p className="text-lg font-semibold" data-testid={`service-price-${s.id}`}>{s.price()}</p>
        <PrimaryBtn href={quote(s)} external testid={`service-quote-${s.id}`}>Get a Quote</PrimaryBtn>
      </div>
    </div>
  </motion.article>
);

const Card = ({ s, i }) => (
  <motion.article
    data-testid={`service-card-${s.id}`}
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.9, delay: i * 0.1, ease: EASE }}
    className="flex flex-col rounded-[1.75rem] border border-[#242424]/10 bg-white p-8 transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(36,36,36,0.35)] sm:p-10"
  >
    <span className="block h-1 w-10 rounded-full bg-[#FF751F]" aria-hidden="true" />
    <h3 className="mt-7 text-xl font-bold tracking-tight text-[#242424] sm:text-2xl">{s.title}</h3>
    <p className="mt-4 text-base leading-relaxed text-[#545454]">{s.text}</p>
    <div className="mt-7 flex-1"><Points items={s.points} /></div>
    <div className="mt-9 flex items-center justify-between gap-4 border-t border-[#242424]/10 pt-6">
      <p className="text-base font-semibold text-[#242424]" data-testid={`service-price-${s.id}`}>{s.price()}</p>
      <QuoteLink s={s} />
    </div>
  </motion.article>
);

export const Services = () => {
  const [featured, ...rest] = SERVICES;
  return (
    <section id="services" data-testid="services-section" className="bg-[#EDECE8] py-28 sm:py-36 lg:py-48">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>Services</Eyebrow>
            <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-tight text-[#242424] sm:text-4xl lg:text-5xl">
              <MaskLines inView delay={0} lines={[{ text: "Everything your brand" }, { text: "needs to show up online." }]} />
            </h2>
          </div>
          <Reveal className="max-w-sm">
            <p className="text-base leading-relaxed text-[#4a4a4a]">Four focused services, one studio. Pick what you need today and grow into the rest.</p>
            <PrimaryBtn href="/pricing" testid="services-view-pricing-btn" className="mt-6">See pricing</PrimaryBtn>
          </Reveal>
        </div>
        <div className="mt-20 space-y-6">
          <Featured s={featured} />
          <div className="grid gap-6 md:grid-cols-3">
            {rest.map((s, i) => <Card key={s.id} s={s} i={i} />)}
          </div>
        </div>
      </div>
    </section>
  );
};
