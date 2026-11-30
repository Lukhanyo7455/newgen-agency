import { motion } from "framer-motion";
import { Eyebrow, MaskLines, Reveal } from "./Motion";
import { PrimaryBtn } from "./Buttons";
import { HexMark } from "./Brand";

const Ghost = ({ className, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 1, delay }}
    className={`ng-shimmer relative overflow-hidden rounded-2xl border border-dashed border-white/15 bg-white/[0.03] p-5 ${className}`}
  >
    <div className="flex gap-1.5"><span className="h-2 w-2 rounded-full bg-white/20" /><span className="h-2 w-2 rounded-full bg-white/20" /><span className="h-2 w-2 rounded-full bg-white/20" /></div>
    <div className="mt-6 space-y-2"><div className="h-3 w-2/3 rounded-full bg-white/10" /><div className="h-3 w-1/2 rounded-full bg-white/10" /></div>
  </motion.div>
);

export const Portfolio = () => (
  <section id="portfolio" data-testid="portfolio-section" className="bg-[#EDECE8] px-3 py-3 sm:px-5 sm:py-5">
    <div className="ng-grain relative overflow-hidden rounded-[2rem] bg-[#1c1c1c] px-6 py-20 text-white sm:px-12 sm:py-28 lg:rounded-[2.5rem] lg:px-16">
      <div className="pointer-events-none absolute inset-0 grid grid-cols-6 gap-4 p-6 opacity-70 lg:grid-cols-12">
        <Ghost className="col-span-3 row-span-2 h-56 lg:col-span-4" delay={0.1} />
        <Ghost className="col-span-3 h-40 lg:col-span-3 lg:col-start-9" delay={0.25} />
        <Ghost className="col-span-2 hidden h-40 lg:col-start-6 lg:block" delay={0.4} />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#1c1c1c_35%,rgba(28,28,28,0.6)_80%)]" />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        <Eyebrow light>Portfolio</Eyebrow>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="mt-10"
        >
          <HexMark className="h-16 w-16" />
        </motion.div>
        <h2 className="mt-8 text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl lg:text-6xl" data-testid="portfolio-coming-soon-title">
          <MaskLines inView delay={0} lines={[{ text: "Projects" }, { text: "coming soon.", className: "text-[#FF751F]" }]} />
        </h2>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-zinc-300 md:text-lg">
            We're just getting started, and our first case studies will be showcased here. Want your business to be one of them?
          </p>
          <div className="mt-10 flex justify-center">
            <PrimaryBtn href="#contact" testid="portfolio-start-project-btn">Start Your Project</PrimaryBtn>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);
