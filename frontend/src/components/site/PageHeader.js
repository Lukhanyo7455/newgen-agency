import { useEffect } from "react";
import { CircuitField } from "./CircuitField";
import { Eyebrow, MaskLines } from "./Motion";
import { Reveal } from "./Motion";

export const PageHeader = ({ eyebrow, lines, text, title }) => {
  useEffect(() => {
    document.title = `${title} | NEWGEN DESIGNS`;
  }, [title]);

  return (
    <section data-testid="page-header" className="ng-grain relative overflow-hidden bg-[#242424] text-white">
      <CircuitField className="pointer-events-none absolute -right-[30%] top-0 h-full w-[110%] opacity-25 lg:-right-[10%] lg:w-[60%]" />
      <div className="relative mx-auto max-w-[1400px] px-5 pb-24 pt-40 sm:px-8 sm:pb-32 sm:pt-48 lg:px-12">
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1 className="mt-7 text-[2.5rem] font-extrabold leading-[1.04] tracking-[-0.035em] sm:text-5xl lg:text-6xl" data-testid="page-title">
          <MaskLines lines={lines} />
        </h1>
        {text && (
          <Reveal delay={0.5}>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-zinc-300 md:text-lg">{text}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
};
