export const HexMark = ({ className = "h-8 w-8" }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true" fill="none">
    <path d="M17 9l8 4.6v9.2l-8 4.6-8-4.6v-9.2z" stroke="#FF751F" strokeWidth="2" />
    <path d="M31 17l8 4.6v9.2l-8 4.6-8-4.6v-9.2z" stroke="#FF751F" strokeWidth="2" />
    <path d="M17 27.4V37h-6M31 17V6M39 30.8l5 3" stroke="#FF751F" strokeWidth="2" />
    <circle cx="10" cy="37" r="2.4" fill="#fff" stroke="#FF751F" strokeWidth="1.5" />
    <circle cx="31" cy="5" r="2.4" fill="#FF751F" />
    <circle cx="44.5" cy="34" r="2.4" fill="#fff" stroke="#FF751F" strokeWidth="1.5" />
  </svg>
);

export const Wordmark = ({ light = false, className = "" }) => (
  <span className={`inline-flex items-center gap-2.5 ${className}`}>
    <HexMark className="h-9 w-9 shrink-0" />
    <span className="flex flex-col leading-none">
      <span className="text-lg font-extrabold tracking-tight">
        <span className={light ? "text-white" : "text-[#242424]"}>NEW</span>
        <span className="text-[#FF751F]">GEN</span>
      </span>
      <span className="mt-1 text-[9px] font-bold tracking-[0.55em] text-[#FF751F]">DESIGNS</span>
    </span>
  </span>
);
