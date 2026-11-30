import { motion } from "framer-motion";
import { Eyebrow, MaskLines, Reveal } from "./Motion";
import { PrimaryBtn } from "./Buttons";
import { HexMark } from "./Brand";

export const Portfolio = () => (
  <section id="portfolio" data-testid="portfolio-section" className="bg-[#EDECE8] px-3 py-3 sm:px-5 sm:py-5">
    <div className="ng-grain relative overflow-hidden rounded-[2rem] bg-[#1c1c1c] px-6 py-24 text-white sm:px-12 sm:py-36 lg:rounded-[2.5rem] lg:px-16">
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
            <PrimaryBtn href="/contact" testid="portfolio-start-project-btn">Start Your Project</PrimaryBtn>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);
