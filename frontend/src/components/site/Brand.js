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

export const Logo = ({ light = false, className = "h-11" }) => (
  <img
    src={light ? "/images/logo-light.png" : "/images/logo-dark.png"}
    alt="NEWGEN DESIGNS"
    width="1334"
    height="566"
    className={`w-auto ${className}`}
  />
);
