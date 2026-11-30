import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const Anchor = ({ href, external, ...rest }) =>
  href.startsWith("/") ? (
    <Link to={href} {...rest} />
  ) : (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest} />
  );

export const PrimaryBtn = ({ href, children, testid, external, className = "", onClick }) => (
  <Anchor
    href={href}
    external={external}
    onClick={onClick}
    data-testid={testid}
    className={`group inline-flex items-center gap-3 rounded-full bg-[#FF751F] py-2 pl-6 pr-2 text-sm font-semibold text-[#1a1a1a] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[#ff8a3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF751F] ${className}`}
  >
    {children}
    <span className="grid h-9 w-9 place-items-center rounded-full bg-[#242424] text-white transition-transform duration-500 group-hover:rotate-45">
      <ArrowUpRight className="h-4 w-4" />
    </span>
  </Anchor>
);

export const GhostBtn = ({ href, children, testid, light = false, external, className = "" }) => (
  <Anchor
    href={href}
    external={external}
    data-testid={testid}
    className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full border px-6 py-3.5 text-sm font-semibold transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF751F] ${
      light
        ? "border-white/25 text-white hover:border-white hover:text-[#242424]"
        : "border-[#242424]/20 text-[#242424] hover:border-[#242424] hover:text-white"
    } ${className}`}
  >
    <span className={`absolute inset-0 -z-0 translate-y-full rounded-full transition-transform duration-500 ease-out group-hover:translate-y-0 ${light ? "bg-white" : "bg-[#242424]"}`} />
    <span className="relative z-10">{children}</span>
  </Anchor>
);
