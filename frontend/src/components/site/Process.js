import { motion } from "framer-motion";
import { STEPS } from "@/lib/site";
import { Eyebrow, MaskLines } from "./Motion";

export const Process = () => (
  <section id="process" data-testid="process-section" className="bg-[#F6F5F2] py-28 sm:py-36 lg:py-48">
    <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
      <Eyebrow>How we work</Eyebrow>
      <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-tight text-[#242424] sm:text-4xl lg:text-5xl">
        <MaskLines inView delay={0} lines={[{ text: "From enquiry to launch," }, { text: "in four simple steps.", className: "text-[#545454]" }]} />
      </h2>
      <div className="relative mt-20">
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-0 right-0 top-[7px] hidden h-px origin-left bg-[#242424]/15 lg:block"
        />
        <ol className="grid gap-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {STEPS.map((s, i) => (
            <motion.li
              key={s.title}
              data-testid={`process-step-${i}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <span className="relative block h-[15px] w-[15px] rounded-full border-2 border-[#FF751F] bg-[#F6F5F2]" />
              <h3 className="mt-8 text-xl font-semibold text-[#242424]">{s.title}</h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#545454] sm:text-base">{s.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);
