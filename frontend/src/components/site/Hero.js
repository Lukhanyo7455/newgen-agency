import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { wa, SALE_ACTIVE, SALE_PERCENT, SALE_END_LABEL } from "@/lib/site";
import { Link } from "react-router-dom";
import { Gift } from "lucide-react";
import { SantaHat } from "./SantaHat";
import { CircuitField } from "./CircuitField";
import { DeviceMockup } from "./DeviceMockup";
import { MaskLines, Eyebrow } from "./Motion";
import { PrimaryBtn, GhostBtn } from "./Buttons";

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const fieldY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const mockY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 4]), { stiffness: 80, damping: 18 });
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [10, -4]), { stiffness: 80, damping: 18 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={onMove}
      data-testid="hero-section"
      className="ng-grain relative overflow-hidden bg-[#242424] text-white"
    >
      <motion.div style={{ y: fieldY }} className="pointer-events-none absolute inset-0">
        <CircuitField className="absolute -right-[20%] top-0 h-full w-[120%] opacity-40 lg:-right-[8%] lg:w-[75%]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_60%,#242424_30%,transparent_70%)]" />
      </motion.div>

      <div className="relative mx-auto grid min-h-[100svh] max-w-[1400px] items-center gap-16 px-5 pb-24 pt-40 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:pt-36">
        <div className="lg:col-span-7">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.8 }}>
            <Eyebrow light>Digital solutions studio · South Africa</Eyebrow>
          </motion.div>
          <h1 className="mt-7 text-[2.65rem] font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[5.2rem]" data-testid="hero-headline">
            <MaskLines
              lines={[
                { text: "Your Vision." },
                { text: "Our Digital" },
                { text: "Expertise.", className: "text-[#FF751F]" },
              ]}
            />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.9 }}
            className="mt-8 max-w-xl text-base leading-relaxed text-zinc-300 md:text-lg"
            data-testid="hero-supporting-text"
          >
            We design and develop modern digital experiences that help businesses build their online presence, connect with customers and grow.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.9 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <PrimaryBtn href="/contact" testid="hero-start-project-btn">Start Your Project</PrimaryBtn>
            <GhostBtn href={wa()} external light testid="hero-get-quote-btn">Get a Quote</GhostBtn>
          </motion.div>
          {SALE_ACTIVE && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.9 }}>
              <Link
                to="/pricing"
                data-testid="hero-sale-promo"
                className="mt-10 inline-flex items-center gap-3 rounded-full border border-[#FF751F]/40 bg-[#FF751F]/10 py-2 pl-2 pr-5 text-sm text-white transition-colors hover:border-[#FF751F]"
              >
                <span className="relative rounded-full bg-[#FF751F] px-3 py-1 text-xs font-bold text-[#1a1a1a]"><SantaHat className="absolute -left-2.5 -top-3.5 h-5 w-5 -rotate-12" />{SALE_PERCENT}% OFF</span>
                <Gift className="h-4 w-4 shrink-0 text-[#FF9A5C]" aria-hidden="true" />
                Festive sale on all packages until {SALE_END_LABEL}
              </Link>
            </motion.div>
          )}
        </div>

        <motion.div style={{ y: mockY }} className="lg:col-span-5" >
          <motion.div
            initial={{ opacity: 0, y: 60, rotateX: 18 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ delay: 0.5, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ perspective: 1400 }}
            className="mx-auto max-w-[560px] pl-4"
          >
            <motion.div style={{ rotateY: rotY, rotateX: rotX, transformStyle: "preserve-3d" }}>
              <DeviceMockup />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

    </section>
  );
};
