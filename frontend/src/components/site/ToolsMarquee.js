import { Fragment } from "react";
import { Sparkles } from "lucide-react";

const TOOLS = [
  { name: "HTML", logo: "/logos/html5.svg" },
  { name: "CSS", logo: "/logos/css.svg" },
  { name: "JavaScript", logo: "/logos/javascript.svg" },
  { name: "React", logo: "/logos/react.svg" },
  { name: "Figma", logo: "/logos/figma.svg" },
  { name: "Adobe Illustrator", logo: "/logos/illustrator.svg" },
  { name: "Cloudflare", logo: "/logos/cloudflare.svg" },
  { name: "AI-assisted development", icon: true },
];

const Row = ({ hidden }) => (
  <ul className="flex shrink-0 items-center gap-14 pr-14 sm:gap-20 sm:pr-20" aria-hidden={hidden || undefined}>
    {TOOLS.map((t, i) => (
      <Fragment key={`${t.name}-${i}`}>
        <li className="flex items-center gap-3 whitespace-nowrap">
          {t.icon ? (
            <span className="grid h-7 w-7 place-items-center rounded-md bg-[#FF751F]/15 text-[#FF751F]">
              <Sparkles className="h-4 w-4" />
            </span>
          ) : (
            <img src={t.logo} alt={hidden ? "" : `${t.name} logo`} className="h-7 w-7 object-contain" loading="lazy" />
          )}
          <span className="text-sm font-medium tracking-wide text-zinc-200">{t.name}</span>
        </li>
      </Fragment>
    ))}
  </ul>
);

export const ToolsMarquee = () => (
  <section aria-label="Technology and tools" data-testid="tools-marquee" className="relative border-y border-white/10 bg-[#1c1c1c] py-5">
    <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-5 sm:flex-row sm:items-center sm:gap-6 sm:px-8 lg:px-12">
      <p className="shrink-0 font-mono text-[11px] uppercase tracking-[0.25em] text-[#FF9A5C]">Technology &amp; Tools</p>
      <span className="hidden h-5 w-px shrink-0 bg-white/15 sm:block" />
      <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="ng-marquee flex w-max">
          <Row />
          <Row hidden />
        </div>
      </div>
    </div>
  </section>
);
