import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

export const Reveal = ({ children, delay = 0, y = 28, className = "", as = "div" }) => {
  const C = motion[as];
  return (
    <C
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </C>
  );
};

const lineV = {
  hidden: { y: "110%" },
  show: (d) => ({ y: "0%", transition: { duration: 1.1, delay: d, ease: EASE } }),
};

export const MaskLines = ({ lines, className = "", delay = 0.2, inView = false }) => (
  <motion.span
    className={`block ${className}`}
    initial="hidden"
    {...(inView ? { whileInView: "show", viewport: { once: true, amount: 0.1 } } : { animate: "show" })}
  >
    {lines.map((l, i) => (
      <span key={i} className="block overflow-hidden pb-[0.08em]">
        <motion.span className={`block ${l.className || ""}`} variants={lineV} custom={delay + i * 0.12}>
          {l.text}
        </motion.span>
      </span>
    ))}
  </motion.span>
);

export const Eyebrow = ({ children, light = false }) => (
  <p className={`flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.25em] ${light ? "text-[#FF9A5C]" : "text-[#C2500B]"}`}>
    <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#FF751F]" />
    {children}
  </p>
);
