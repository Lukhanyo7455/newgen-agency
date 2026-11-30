import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SantaHat } from "./SantaHat";
import { WEB_PACKAGES, MAINTENANCE_PACKAGES, wa, salePrice, SALE_PERCENT, SALE_ACTIVE, SALE_END_LABEL } from "@/lib/site";
import { Eyebrow, MaskLines } from "./Motion";

const TABS = [
  { id: "web", label: "Website packages", data: WEB_PACKAGES, cols: "lg:grid-cols-4" },
  { id: "maintenance", label: "Maintenance", data: MAINTENANCE_PACKAGES, cols: "lg:grid-cols-3" },
];

const PriceCard = ({ p, i, group }) => {
  const f = p.featured;
  const slug = p.name.toLowerCase().replace(/\s+/g, "-");
  const now = salePrice(p.price);
  return (
    <motion.article
      data-testid={`pricing-card-${slug}`}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative flex flex-col rounded-[1.75rem] border p-7 transition-[transform,border-color] duration-500 hover:-translate-y-1.5 sm:p-8 ${
        f ? "border-[#FF751F] bg-[#FF751F] text-[#1a1a1a]" : "border-white/10 bg-[#2c2c2c] text-white hover:border-white/30"
      }`}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{p.name}</h3>
        {f && <span className="rounded-full bg-[#242424] px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-white">Most popular</span>}
      </div>
      {SALE_ACTIVE ? (
        <div className="mt-8 flex items-center gap-3">
          <span className={`text-lg font-semibold line-through decoration-2 ${f ? "text-[#2a1a10]/70 decoration-[#242424]" : "text-zinc-400 decoration-[#FF751F]"}`} data-testid={`pricing-was-${slug}`}>{p.price}</span>
          <span className={`relative inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${f ? "bg-[#242424] text-white" : "bg-[#FF751F] text-[#1a1a1a]"}`}><SantaHat className="absolute -left-2 -top-3 h-4 w-4 -rotate-12" />-{SALE_PERCENT}%</span>
        </div>
      ) : <div className="mt-8" />}
      <p className="mt-1 flex items-baseline gap-2">
        <span className="text-5xl font-extrabold tracking-[-0.04em]" data-testid={`pricing-price-${slug}`}>{now}</span>
      </p>
      <p className={`mt-1 font-mono text-xs uppercase tracking-widest ${f ? "text-[#2a1a10]" : "text-zinc-400"}`}>{p.note}</p>
      <p className={`mt-6 text-sm leading-relaxed ${f ? "text-[#2a1a10]" : "text-zinc-300"}`}>{p.blurb}</p>
      <ul className={`mt-7 flex-1 space-y-3 border-t pt-7 text-sm ${f ? "border-[#242424]/20" : "border-white/10"}`}>
        {p.items.map((it) => (
          <li key={it} className="flex gap-3">
            <Check className={`mt-0.5 h-4 w-4 shrink-0 ${f ? "text-[#242424]" : "text-[#FF751F]"}`} />
            <span className={f ? "text-[#1a1a1a]" : "text-zinc-200"}>{it}</span>
          </li>
        ))}
      </ul>
      <a
        href={wa(`Hi NEWGEN DESIGNS, I'd like a quote for the ${p.name} ${group} package (${SALE_ACTIVE ? `festive sale price ${now}, ${SALE_PERCENT}% off ${p.price}` : p.price}).`)}
        target="_blank"
        rel="noopener noreferrer"
        data-testid={`pricing-quote-btn-${slug}`}
        className={`mt-9 inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold transition-colors duration-300 ${
          f ? "bg-[#242424] text-white hover:bg-black" : "bg-white text-[#242424] hover:bg-[#FF751F]"
        }`}
      >
        Get a Quote
      </a>
    </motion.article>
  );
};

export const Pricing = () => {
  const [tab, setTab] = useState("web");
  const active = TABS.find((t) => t.id === tab);
  return (
    <section id="pricing" data-testid="pricing-section" className="relative bg-[#242424] py-28 text-white sm:py-36 lg:py-48">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow light>Pricing · ZAR</Eyebrow>
            <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
              <MaskLines inView delay={0} lines={[{ text: "Transparent pricing." }, { text: "Premium results.", className: "text-[#FF751F]" }]} />
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-zinc-300">Clear starting prices in Rand. Tell us what you need and we'll send a quote tailored to your goals.</p>
            {SALE_ACTIVE && (
              <p className="mt-6 inline-flex items-center gap-3 rounded-full border border-[#FF751F]/50 bg-[#FF751F]/10 px-5 py-2.5 text-sm font-semibold text-white" data-testid="pricing-sale-banner">
                <SantaHat className="h-5 w-5" />
                Festive Season Sale: {SALE_PERCENT}% off all packages until {SALE_END_LABEL}
              </p>
            )}
          </div>
          <div role="tablist" aria-label="Pricing categories" className="relative flex self-start rounded-full border border-white/15 p-1.5 lg:self-auto">
            {TABS.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                data-testid={`pricing-tab-${t.id}`}
                onClick={() => setTab(t.id)}
                className={`relative z-10 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300 sm:px-6 ${tab === t.id ? "text-[#1a1a1a]" : "text-zinc-300 hover:text-white"}`}
              >
                {tab === t.id && <motion.span layoutId="pricing-pill" className="absolute inset-0 -z-10 rounded-full bg-white" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <div key={tab} className={`mt-16 grid gap-5 sm:grid-cols-2 lg:gap-6 ${active.cols}`} data-testid={`pricing-grid-${tab}`}>
          {active.data.map((p, i) => <PriceCard key={p.name} p={p} i={i} group={tab === "web" ? "website" : "maintenance"} />)}
        </div>
        <p className="mt-8 font-mono text-xs uppercase tracking-widest text-zinc-400">
          {tab === "maintenance" ? "Monthly maintenance · hosting included" : "Once-off project fees · hosting included in monthly maintenance"}
        </p>
      </div>
    </section>
  );
};
