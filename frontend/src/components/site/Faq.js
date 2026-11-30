import { FAQS } from "@/lib/site";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Eyebrow, MaskLines, Reveal } from "./Motion";

export const Faq = () => (
  <section id="faq" data-testid="faq-section" className="bg-[#F6F5F2] py-28 sm:py-36 lg:py-48">
    <div className="mx-auto grid max-w-[1400px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
      <div className="lg:col-span-4">
        <Eyebrow>Common questions</Eyebrow>
        <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-tight text-[#242424] sm:text-4xl">
          <MaskLines inView delay={0} lines={[{ text: "Good to know" }, { text: "before you start.", className: "text-[#545454]" }]} />
        </h2>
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
