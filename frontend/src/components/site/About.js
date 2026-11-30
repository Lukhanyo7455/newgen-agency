import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Eyebrow, MaskLines, Reveal } from "./Motion";
import { GhostBtn } from "./Buttons";

const PILLARS = [
  { t: "Design with intent", d: "Every layout, colour and word is chosen to move your customer one step closer." },
  { t: "Built to perform", d: "Fast, responsive and search-ready from day one." },
  { t: "Transparent pricing", d: "Clear packages in Rand, so you know exactly what you're getting." },
  { t: "Support that stays", d: "We're here after launch for updates, maintenance and growth." },
];

export const About = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section id="about" ref={ref} data-testid="about-section" className="bg-[#F6F5F2] py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Eyebrow>About the studio</Eyebrow>
            <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-tight text-[#242424] sm:text-4xl lg:text-5xl">
              <MaskLines
                inView
                delay={0}
                lines={[
                  { text: "A modern digital" },
                  { text: "solutions studio for" },
                  { text: "businesses ready to grow.", className: "text-[#545454]" },
                ]}
              />
            </h2>
            <Reveal delay={0.15} className="mt-8 max-w-xl space-y-5 text-base leading-relaxed text-[#4a4a4a] md:text-lg">
              <p>
                NEWGEN DESIGNS blends design, technology and strategy to create websites, brands and social content that look premium and work hard for your business.
              </p>
              <p>
                From first-time founders to established companies and non-profits, we make professional digital presence affordable, clear and built for the next generation of customers.
              </p>
            </Reveal>
            <Reveal delay={0.25} className="mt-10">
              <GhostBtn href="#services" testid="about-explore-services-btn">Explore our services</GhostBtn>
            </Reveal>
          </div>

          <Reveal className="relative lg:col-span-5" delay={0.1}>
            <div className="ng-frame relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[#242424]">
              <motion.img
                style={{ y: imgY, scale: 1.18 }}
                src="/images/studio.jpg"
                alt="Clean modern design workspace with laptop"
                loading="lazy"
                className="h-full w-full object-cover grayscale transition-[filter] duration-700 hover:grayscale-0"
              />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,transparent_20%,rgba(36,36,36,0.55)_75%)]" />
              <span className="absolute bottom-5 left-5 rounded-full bg-[#242424]/80 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white backdrop-blur">
                Design · Build · Grow
              </span>
            </div>
            <span className="absolute -right-2 -top-2 h-10 w-10 border-r-2 border-t-2 border-[#FF751F]" />
            <span className="absolute -bottom-2 -left-2 h-10 w-10 border-b-2 border-l-2 border-[#FF751F]" />
          </Reveal>
        </div>

        <div className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-[#242424]/10 bg-[#242424]/10 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <Reveal key={p.t} delay={i * 0.08} className="group bg-[#F6F5F2] p-7 transition-colors duration-500 hover:bg-white sm:p-8">
              <span className="font-mono text-xs text-[#C2500B]">0{i + 1}</span>
              <h3 className="mt-6 text-lg font-semibold text-[#242424]">{p.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#545454]">{p.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
