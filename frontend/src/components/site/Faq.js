import { FAQS } from "@/lib/site";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Eyebrow, MaskLines, Reveal } from "./Motion";

export const Faq = () => (
  <section id="faq" data-testid="faq-section" className="bg-[#F6F5F2] py-28 sm:py-36 lg:py-48">
    <div className="mx-auto grid max-w-[1400px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
      <div className="lg:col-span-4">
        <Eyebrow>Common questions</Eyebrow>
        <h2 className="mt-6 text-6xl font-extrabold leading-none tracking-[-0.04em] text-[#242424] sm:text-7xl lg:text-8xl" data-testid="faq-title">
          <MaskLines inView delay={0} lines={[{ text: "FAQ" }]} />
        </h2>
        <p className="mt-6 max-w-xs text-base leading-relaxed text-[#545454] md:text-lg">Good to know before you start your project.</p>
      </div>
      <Reveal className="lg:col-span-8">
        <Accordion type="single" collapsible defaultValue="faq-0" className="border-t border-[#242424]/12">
          {FAQS.map((f, i) => (
            <AccordionItem key={f.q} value={`faq-${i}`} className="border-b border-[#242424]/12">
              <AccordionTrigger data-testid={`faq-trigger-${i}`} className="py-7 text-left text-lg font-semibold text-[#242424] hover:no-underline sm:text-xl [&>svg]:text-[#FF751F]">
                {f.q}
              </AccordionTrigger>
              <AccordionContent data-testid={`faq-answer-${i}`} className="max-w-2xl pb-7 text-base leading-relaxed text-[#4a4a4a]">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </div>
  </section>
);
