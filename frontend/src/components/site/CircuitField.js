import { motion } from "framer-motion";

const R = 46;
const W = Math.sqrt(3) * R;
const hexPath = (cx, cy) => {
  const pts = [-90, -30, 30, 90, 150, 210].map((a) => {
    const t = (a * Math.PI) / 180;
    return `${(cx + R * Math.cos(t)).toFixed(1)},${(cy + R * Math.sin(t)).toFixed(1)}`;
  });
  return `M${pts.join("L")}Z`;
};

const CELLS = [];
for (let row = 0; row < 7; row++) {
  for (let col = 0; col < 9; col++) {
    const cx = col * W + (row % 2 ? W / 2 : 0) + 40;
    const cy = row * R * 1.5 + 40;
    const d = Math.hypot(cx - 560, cy - 250);
    if (d < 330) CELLS.push({ d: hexPath(cx, cy), k: `${row}-${col}`, dist: d, cx, cy });
  }
}
const NODES = CELLS.filter((_, i) => i % 5 === 1).map((c, i) => ({ x: c.cx, y: c.cy - R, up: 30 + (i % 3) * 18, k: c.k }));

export const CircuitField = ({ className = "" }) => (
  <svg viewBox="0 0 900 560" className={className} aria-hidden="true" fill="none" preserveAspectRatio="xMidYMid slice">
    {CELLS.map((c) => (
      <motion.path
        key={c.k}
        d={c.d}
        stroke="#FF751F"
        strokeWidth="1"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: Math.max(0.12, 0.7 - c.dist / 480) }}
        transition={{ duration: 1.8, delay: 0.3 + c.dist / 500, ease: "easeInOut" }}
      />
    ))}
    {NODES.map((n, i) => (
      <g key={n.k}>
        <motion.path
          d={`M${n.x},${n.y}V${n.y - n.up}`}
          stroke="#FF751F"
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 1.6 + i * 0.08 }}
        />
        <motion.circle
          cx={n.x}
          cy={n.y - n.up}
          r="4"
          fill={i % 2 ? "#fff" : "#FF751F"}
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.4, 1] }}
          transition={{ duration: 0.6, delay: 2.2 + i * 0.08 }}
        />
        <circle cx={n.x} cy={n.y - n.up} r="4" fill="none" stroke="#FF751F" className="ng-pulse" style={{ animationDelay: `${i * 0.7}s` }} />
      </g>
    ))}
  </svg>
);
