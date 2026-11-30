import { Check, Minus } from "lucide-react";
import { COMPARE_ROWS, WEB_PACKAGES, SALE_ACTIVE, salePrice, wa } from "@/lib/site";
import { Eyebrow, MaskLines, Reveal } from "./Motion";

const Cell = ({ v, sale }) => {
  if (v === true) return <Check className="mx-auto h-5 w-5 text-[#FF751F] md:mx-auto" aria-label="Included" />;
  if (v === false) return <Minus className="mx-auto h-4 w-4 text-[#9a9a9a]" aria-label="Not included" />;
  const isPrice = sale && v.startsWith("R");
  return <span className="font-medium text-[#242424]">{isPrice ? `${salePrice(v)}/m` : v}</span>;
};

const MobileCompare = () => (
  <div className="grid gap-5 md:grid-cols-2 lg:hidden" data-testid="compare-mobile">
    {WEB_PACKAGES.map((p, i) => (
      <article
        key={p.name}
        data-testid={`compare-mobile-${p.name.toLowerCase().replace(/\s+/g, "-")}`}
        className={`rounded-[1.5rem] border p-6 ${p.featured ? "border-[#FF751F] bg-[#FFF4EC]" : "border-[#242424]/10 bg-white"}`}
      >
        <div className="flex items-end justify-between gap-4 border-b border-[#242424]/10 pb-5">
          <h3 className="text-xl font-bold text-[#242424]">{p.name}</h3>
          <div className="text-right">
            {SALE_ACTIVE && <span className="block text-xs text-[#6b6b6b] line-through">{p.price}</span>}
            <span className="block text-2xl font-extrabold tracking-tight text-[#242424]">{salePrice(p.price)}</span>
          </div>
        </div>
        <ul className="divide-y divide-[#242424]/8">
          {COMPARE_ROWS.map((r) => (
            <li key={r.label} className="flex items-center justify-between gap-4 py-3 text-sm">
              <span className={r.values[i] === false ? "text-[#8a8a8a]" : "text-[#3a3a3a]"}>{r.label}</span>
              <span className="shrink-0 text-right"><Cell v={r.values[i]} sale={r.sale} /></span>
            </li>
          ))}
        </ul>
        <a
          href={wa(`Hi NEWGEN DESIGNS, I'd like a quote for the ${p.name} website package (${salePrice(p.price)}).`)}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-5 flex w-full justify-center rounded-full px-5 py-3 text-sm font-semibold ${p.featured ? "bg-[#242424] text-white" : "border border-[#242424]/20 text-[#242424]"}`}
        >
          Get a Quote
        </a>
      </article>
    ))}
  </div>
);

export const Compare = () => (
  <section id="compare" data-testid="compare-section" className="bg-[#EDECE8] py-28 sm:py-36">
    <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
      <Eyebrow>Compare packages</Eyebrow>
      <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-tight text-[#242424] sm:text-4xl">
        <MaskLines inView delay={0} lines={[{ text: "Find the right fit," }, { text: "side by side.", className: "text-[#545454]" }]} />
      </h2>
      <Reveal className="mt-14">
        <MobileCompare />
        <div className="hidden overflow-x-auto rounded-[1.75rem] border border-[#242424]/10 bg-white lg:block" data-testid="compare-table-wrap">
          <table className="w-full min-w-[760px] border-collapse text-sm sm:text-base" data-testid="compare-table">
            <caption className="sr-only">Website package comparison</caption>
            <thead>
              <tr className="border-b border-[#242424]/10">
                <th scope="col" className="sticky left-0 z-10 bg-white px-6 py-6 text-left text-xs font-medium uppercase tracking-[0.15em] text-[#545454]">What's included</th>
                {WEB_PACKAGES.map((p) => (
                  <th key={p.name} scope="col" className={`px-4 py-6 text-center ${p.featured ? "bg-[#FF751F]/10" : ""}`}>
                    <span className="block text-base font-bold text-[#242424]">{p.name}</span>
                    <span className="mt-1 block text-2xl font-extrabold tracking-tight text-[#242424]">{salePrice(p.price)}</span>
                    {SALE_ACTIVE && <span className="block text-xs text-[#6b6b6b] line-through">{p.price}</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((r) => (
                <tr key={r.label} className="border-b border-[#242424]/8 last:border-0">
                  <th scope="row" className="sticky left-0 z-10 bg-white px-6 py-4 text-left font-medium text-[#3a3a3a]">{r.label}</th>
                  {r.values.map((v, i) => (
                    <td key={i} className={`px-4 py-4 text-center ${WEB_PACKAGES[i].featured ? "bg-[#FF751F]/10" : ""}`}><Cell v={v} sale={r.sale} /></td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="sticky left-0 z-10 bg-white px-6 py-6" />
                {WEB_PACKAGES.map((p) => (
                  <td key={p.name} className={`px-4 py-6 text-center ${p.featured ? "bg-[#FF751F]/10" : ""}`}>
                    <a
                      href={wa(`Hi NEWGEN DESIGNS, I'd like a quote for the ${p.name} website package (${salePrice(p.price)}).`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`compare-quote-${p.name.toLowerCase().replace(/\s+/g, "-")}`}
                      className={`inline-flex rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${p.featured ? "bg-[#242424] text-white hover:bg-black" : "border border-[#242424]/20 text-[#242424] hover:bg-[#242424] hover:text-white"}`}
                    >
                      Get a Quote
                    </a>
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
