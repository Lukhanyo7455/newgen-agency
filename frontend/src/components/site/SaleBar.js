import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { SALE_ACTIVE, SALE_END_LABEL, SALE_PERCENT } from "@/lib/site";

const END = new Date("2027-02-15T23:59:59+02:00").getTime();
const pad = (n) => String(n).padStart(2, "0");

const useCountdown = () => {
  const [left, setLeft] = useState(() => Math.max(0, END - Date.now()));
  useEffect(() => {
    const id = setInterval(() => setLeft(Math.max(0, END - Date.now())), 1000);
    return () => clearInterval(id);
  }, []);
  const s = Math.floor(left / 1000);
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), sec: s % 60, done: left <= 0 };
};

const Unit = ({ v, l }) => (
  <span className="inline-flex items-baseline gap-0.5 rounded bg-[#242424] px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-white sm:text-xs">
    {v}<span className="text-[#FF9A5C]">{l}</span>
  </span>
);

export const SaleBar = () => {
  const { d, h, m, sec, done } = useCountdown();
  if (!SALE_ACTIVE || done) return null;
  return (
    <Link
      to="/pricing"
      data-testid="festive-sale-bar"
      className="group relative z-50 flex h-9 items-center justify-center gap-2 bg-[#FF751F] px-3 text-center text-xs font-semibold text-[#1a1a1a] sm:gap-3 sm:text-sm"
    >
      <span className="hidden lg:inline">Festive Season Sale: {SALE_PERCENT}% off all packages until {SALE_END_LABEL}</span>
      <span className="lg:hidden">Festive Sale: {SALE_PERCENT}% off</span>
      <span className="flex items-center gap-1" data-testid="sale-countdown" aria-label={`${d} days ${h} hours ${m} minutes left`}>
        <Unit v={d} l="d" />
        <Unit v={pad(h)} l="h" />
        <Unit v={pad(m)} l="m" />
        <Unit v={pad(sec)} l="s" />
      </span>
      <span className="hidden underline decoration-[#242424]/40 underline-offset-4 transition-colors group-hover:decoration-[#242424] sm:inline">See prices</span>
    </Link>
  );
};
