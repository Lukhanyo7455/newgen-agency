import { Link } from "react-router-dom";
import { SALE_ACTIVE, SALE_END_LABEL, SALE_PERCENT } from "@/lib/site";

export const SaleBar = () =>
  SALE_ACTIVE ? (
    <Link
      to="/pricing"
      data-testid="festive-sale-bar"
      className="group relative z-50 flex h-9 items-center justify-center gap-2 bg-[#FF751F] px-4 text-center text-xs font-semibold text-[#1a1a1a] sm:text-sm"
    >
      <span className="hidden sm:inline">Festive Season Sale: {SALE_PERCENT}% off all packages until {SALE_END_LABEL}</span>
      <span className="sm:hidden">Festive Sale: {SALE_PERCENT}% off until 15 Feb 2027</span>
      <span className="underline decoration-[#242424]/40 underline-offset-4 transition-colors group-hover:decoration-[#242424]">See prices</span>
    </Link>
  ) : null;
