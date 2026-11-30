import { Fragment } from "react";
import { MARQUEE } from "@/lib/site";

const Row = () => (
  <div className="flex shrink-0 items-center gap-12 pr-12">
    {MARQUEE.map((m, i) => (
      <Fragment key={m}>
        <span className={`whitespace-nowrap text-5xl font-extrabold tracking-[-0.03em] sm:text-7xl lg:text-8xl ${i % 2 ? "ng-outline" : "text-[#242424]"}`}>{m}</span>
        <span className="h-3 w-3 shrink-0 rounded-full bg-[#FF751F]" />
      </Fragment>
    ))}
  </div>
);

export const Marquee = () => (
  <section aria-label="What we do" data-testid="editorial-marquee" className="overflow-hidden border-y border-[#242424]/10 bg-[#F6F5F2] py-10 sm:py-14">
    <div className="ng-marquee flex w-max opacity-90">
      <Row />
      <Row />
    </div>
  </section>
);
