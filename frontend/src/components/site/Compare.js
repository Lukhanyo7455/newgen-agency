import { Check, Minus } from "lucide-react";
import { COMPARE_ROWS, WEB_PACKAGES, SALE_ACTIVE, salePrice, wa } from "@/lib/site";
import { Eyebrow, MaskLines, Reveal } from "./Motion";

const Cell = ({ v, sale }) => {
  if (v === true) return <Check className="mx-auto h-4 w-4 text-[#FF751F] lg:h-5 lg:w-5" aria-label="Included" />;
  if (v === false) return <Minus className="mx-auto h-3.5 w-3.5 text-[#9a9a9a] lg:h-4 lg:w-4" aria-label="Not included" />;
  const isPrice = sale && v.startsWith("R");
  return <span className="font-medium leading-tight text-[#242424]">{isPrice ? `${salePrice(v)}/m` : v}</span>;
};

export const Compare = () => (
  <section id="compare" data-testid="compare-section" className="bg-[#EDECE8] py-28 sm:py-36">
    <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
      <Eyebrow>Compare packages</Eyebrow>
      <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-tight text-[#242424] sm:text-4xl">
        <MaskLines inView delay={0} lines={[{ text: "Find the right fit," }, { text: "side by side.", className: "text-[#545454]" }]} />
      </h2>
      <Reveal className="mt-14">
        <div className="overflow-hidden rounded-2xl border border-[#242424]/10 bg-white lg:rounded-[1.75rem]" data-testid="compare-table-wrap">
          <table className="w-full table-fixed border-collapse text-[11px] leading-snug sm:text-sm lg:table-auto lg:text-base" data-testid="compare-table">
            <caption className="sr-only">Website package comparison</caption>
            <colgroup>
              <col className="w-[32%] lg:w-auto" />
              {WEB_PACKAGES.map((p) => <col key={p.name} />)}
            </colgroup>
            <thead>
              <tr className="border-b border-[#242424]/10">
                <th scope="col" className="px-2 py-3 text-left text-[9px] font-medium uppercase tracking-[0.1em] text-[#545454] sm:px-4 sm:text-xs lg:px-6 lg:py-6 lg:tracking-[0.15em]">What's included</th>
                {WEB_PACKAGES.map((p) => (
                  <th key={p.name} scope="col" className={`px-1 py-3 text-center align-top sm:px-2 lg:px-4 lg:py-6 ${p.featured ? "bg-[#FF751F]/10" : ""}`}>
                    <span className="block text-[11px] font-bold leading-tight text-[#242424] sm:text-sm lg:text-base">{p.name}</span>
                    <span className="mt-1 block text-xs font-extrabold tracking-tight text-[#242424] sm:text-base lg:text-2xl">{salePrice(p.price)}</span>
                    {SALE_ACTIVE && <span className="block text-[9px] text-[#6b6b6b] line-through sm:text-xs">{p.price}</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((r) => (
                <tr key={r.label} className="border-b border-[#242424]/8 last:border-0">
                  <th scope="row" className="px-2 py-2.5 text-left font-medium text-[#3a3a3a] sm:px-4 lg:px-6 lg:py-4">{r.label}</th>
                  {r.values.map((v, i) => (
                    <td key={i} className={`px-1 py-2.5 text-center sm:px-2 lg:px-4 lg:py-4 ${WEB_PACKAGES[i].featured ? "bg-[#FF751F]/10" : ""}`}><Cell v={v} sale={r.sale} /></td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="px-2 py-4 lg:px-6 lg:py-6" />
                {WEB_PACKAGES.map((p) => (
                  <td key={p.name} className={`px-1 py-4 text-center sm:px-2 lg:px-4 lg:py-6 ${p.featured ? "bg-[#FF751F]/10" : ""}`}>
                    <a
                      href={wa(`Hi NEWGEN DESIGNS, I'd like a quote for the ${p.name} website package (${salePrice(p.price)}).`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`compare-quote-${p.name.toLowerCase().replace(/\s+/g, "-")}`}
                      className={`inline-flex rounded-full px-2 py-1.5 text-[10px] font-semibold transition-colors sm:px-4 sm:py-2 sm:text-sm lg:px-5 lg:py-2.5 ${p.featured ? "bg-[#242424] text-white hover:bg-black" : "border border-[#242424]/20 text-[#242424] hover:bg-[#242424] hover:text-white"}`}
                    >
                      <span className="lg:hidden">Quote</span><span className="hidden lg:inline">Get a Quote</span>                    </a>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </Reveal>
    </div>
  </section>
);
