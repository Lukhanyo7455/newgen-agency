import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, wa } from "@/lib/site";
import { Eyebrow, MaskLines, Reveal } from "./Motion";
import { PrimaryBtn } from "./Buttons";

const Card = ({ s, i, mockup }) => {
  const withImg = mockup && s.id === "web";
  const tone = s.dark
    ? "bg-[#242424] text-white"
    : s.accent
    ? "bg-[#FF751F] text-[#1a1a1a]"
    : "bg-white text-[#242424]";
  const body = s.dark ? "text-zinc-300" : s.accent ? "text-[#2a1a10]" : "text-[#545454]";
  return (
    <motion.a
      href={wa(`Hi NEWGEN DESIGNS, I'm interested in ${s.title}.`)}
      target="_blank"
      rel="noopener noreferrer"
      data-testid={`service-card-${s.id}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.9, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className={`group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[1.75rem] border border-[#242424]/10 p-7 sm:p-9 ${tone} ${s.span}`}
    >
      {withImg && (
        <div className="relative -mx-3 -mt-3 mb-8 aspect-[16/10] overflow-hidden rounded-[1.25rem] sm:-mx-5 sm:-mt-5" data-testid="web-design-mockup-image">
          <img
            src="/images/web-mockup.webp"
            alt="NEWGEN DESIGNS website shown on a laptop and phone"
            loading="lazy"
            className="h-full w-full object-cover object-[50%_62%] transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#242424]/60 via-transparent to-transparent" />
          <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-[#242424]/70 text-white backdrop-blur transition-[transform,background-color] duration-500 group-hover:rotate-45 group-hover:bg-[#FF751F] group-hover:text-[#1a1a1a]">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      )}
      {!withImg && (
      <div className="relative flex items-start justify-end">
        <span className={`grid h-11 w-11 place-items-center rounded-full border transition-[transform,background-color] duration-500 group-hover:rotate-45 ${s.dark ? "border-white/20 group-hover:bg-[#FF751F]" : s.accent ? "border-[#242424]/30 group-hover:bg-[#242424] group-hover:text-white" : "border-[#242424]/15 group-hover:bg-[#FF751F]"}`}>
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
      )}
      <div className={`relative ${withImg ? "" : "mt-10"}`}>
        <h3 className={`font-bold tracking-tight ${s.dark ? "text-3xl sm:text-4xl lg:text-5xl" : "text-xl sm:text-2xl"} max-w-xl`}>{s.title}</h3>
        <p className={`mt-4 max-w-lg text-sm leading-relaxed sm:text-base ${body}`}>{s.text}</p>
        {s.tags && (
          <div className="mt-8 flex flex-wrap gap-2">
            {s.tags.map((t) => (
              <span key={t} className="rounded-full border border-white/15 px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-300">{t}</span>
            ))}
          </div>
        )}
      </div>
    </motion.a>
  );
};

export const Services = ({ mockup = false }) => (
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
          <p className="text-base leading-relaxed text-[#4a4a4a]">Focused services, one studio. Pick what you need today and grow into the rest.</p>
          <PrimaryBtn href="/pricing" testid="services-view-pricing-btn" className="mt-6">See pricing</PrimaryBtn>
        </Reveal>
      </div>
      <div className="mt-20 grid auto-rows-[minmax(280px,auto)] grid-cols-1 gap-5 md:grid-cols-12 lg:gap-6">
        {SERVICES.map((s, i) => <Card key={s.id} s={s} i={i} mockup={mockup} />)}
      </div>
    </div>
  </section>
);
