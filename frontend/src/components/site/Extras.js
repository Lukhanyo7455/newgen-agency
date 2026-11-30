import { EXTRAS, wa } from "@/lib/site";
import { Eyebrow, MaskLines, Reveal } from "./Motion";
import { PrimaryBtn } from "./Buttons";

export const Extras = () => (
  <section id="extras" data-testid="extras-section" className="bg-[#F6F5F2] py-28 sm:py-36 lg:py-48">
    <div className="mx-auto grid max-w-[1400px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <Eyebrow>Additional services</Eyebrow>
          <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-tight text-[#242424] sm:text-4xl">
            <MaskLines inView delay={0} lines={[{ text: "Add what you need," }, { text: "when you need it." }]} />
          </h2>
          <p className="mt-6 text-base leading-relaxed text-[#4a4a4a]">
            Simple add-ons to complete your setup or grow your website after launch. Looking for ongoing care? See the maintenance plans under Pricing.
          </p>
          <PrimaryBtn href={wa("Hi NEWGEN DESIGNS, I'd like a quote for additional services.")} external testid="extras-get-quote-btn" className="mt-8">
            Get a Quote
          </PrimaryBtn>
        </div>
      </div>
      <ul className="lg:col-span-8" data-testid="extras-list">
        {EXTRAS.map((e, i) => (
          <Reveal as="li" key={e.title} delay={(i % 4) * 0.05} className="group border-t border-[#242424]/12 last:border-b">
            <div className="flex flex-col gap-4 py-8 transition-[padding] duration-500 group-hover:pl-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
              <div>
                <h3 className="text-lg font-semibold text-[#242424] sm:text-xl">{e.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#545454]">{e.text}</p>
              </div>
              <span className="shrink-0 self-start whitespace-nowrap rounded-full border border-[#242424]/15 px-4 py-1.5 text-sm font-semibold text-[#242424] transition-colors duration-300 group-hover:border-[#FF751F] group-hover:bg-[#FF751F] group-hover:text-[#1a1a1a]" data-testid={`extra-price-${i}`}>
                {e.price}
              </span>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);
