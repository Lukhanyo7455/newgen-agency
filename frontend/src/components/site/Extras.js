import { EXTRAS, wa } from "@/lib/site";
import { Eyebrow, MaskLines, Reveal } from "./Motion";
import { PrimaryBtn } from "./Buttons";

export const Extras = () => (
  <section id="extras" data-testid="extras-section" className="bg-[#F6F5F2] py-24 sm:py-32">
    <div className="mx-auto grid max-w-[1400px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <Eyebrow>Additional services & maintenance</Eyebrow>
          <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-tight text-[#242424] sm:text-4xl">
            <MaskLines inView delay={0} lines={[{ text: "Keep it running." }, { text: "Keep it growing." }]} />
          </h2>
          <p className="mt-6 text-base leading-relaxed text-[#4a4a4a]">
            Add-ons and ongoing care to keep your website secure, current and working for you long after launch. Priced to your needs.
          </p>
          <PrimaryBtn href={wa("Hi NEWGEN DESIGNS, I'd like a quote for additional services / maintenance.")} external testid="extras-get-quote-btn" className="mt-8">
            Get a Quote
          </PrimaryBtn>
        </div>
      </div>
      <ul className="lg:col-span-8" data-testid="extras-list">
        {EXTRAS.map((e, i) => (
          <Reveal as="li" key={e.title} delay={(i % 4) * 0.05} className="group border-t border-[#242424]/12 last:border-b">
            <div className="grid grid-cols-12 items-baseline gap-4 py-7 transition-[padding] duration-500 group-hover:pl-3">
              <span className="col-span-2 font-mono text-xs text-[#C2500B] sm:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <div className="col-span-10 sm:col-span-8">
                <h3 className="text-lg font-semibold text-[#242424] sm:text-xl">{e.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#545454]">{e.text}</p>
              </div>
              <span className="col-span-10 col-start-3 justify-self-start rounded-full border border-[#242424]/15 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#3a3a3a] transition-colors duration-300 group-hover:border-[#FF751F] group-hover:bg-[#FF751F] group-hover:text-[#1a1a1a] sm:col-span-3 sm:col-start-auto sm:justify-self-end">
                {e.tag}
              </span>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);
