import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { CONTACT } from "@/lib/site";
import { Eyebrow, Reveal } from "./Motion";

const CAPITEC_LOGO = "https://customer-assets-4nw71qhi.emergentagent.net/job_newgen-agency--1v7f0hti/artifacts/5e66b3e9e192c50c_capitec.jpg";

const ROWS = [
  { label: "Bank", value: "Capitec Bank" },
  { label: "Account name", value: "NewGen Designs" },
  { label: "Account number", value: "2632210050", copy: true },
  { label: "Branch code", value: "470010", copy: true, note: "Universal branch code" },
  { label: "Reference", value: "Your name or invoice number" },
];

const CopyBtn = ({ value, label }) => {
  const [done, setDone] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(value);
    setDone(true);
    toast.success(`${label} copied`);
    setTimeout(() => setDone(false), 1600);
  };
  return (
    <button type="button" onClick={copy} aria-label={`Copy ${label}`} data-testid={`bank-copy-${label.toLowerCase().replace(/\s+/g, "-")}`} className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#242424]/15 text-[#545454] transition-colors hover:border-[#242424] hover:text-[#242424]">
      {done ? <Check className="h-3.5 w-3.5 text-[#16A34A]" /> : <Copy className="h-3.5 w-3.5" />}
    </button>
  );
};

export const BankDetails = () => (
  <section id="banking" data-testid="bank-details-section" className="bg-[#EDECE8] py-24 sm:py-32">
    <div className="mx-auto max-w-[900px] px-5 sm:px-8">
      <Reveal className="overflow-hidden rounded-[1.75rem] border border-[#242424]/10 bg-white">
        <div className="flex flex-col gap-6 border-b border-[#242424]/10 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div>
            <Eyebrow>Payment information</Eyebrow>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#242424] sm:text-3xl">Banking Details</h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[#545454] sm:text-base">
              Please use the details below for EFT payments, including your 50% project deposit.
            </p>
          </div>
          <div className="relative h-[44px] w-[220px] shrink-0 self-start overflow-hidden sm:self-center" data-testid="capitec-logo">
            <img src={CAPITEC_LOGO} alt="Capitec Bank logo" loading="lazy" className="absolute left-[-15px] top-[-102px] w-[250px] max-w-none" />
          </div>
        </div>
        <dl className="divide-y divide-[#242424]/8 px-7 sm:px-10">
          {ROWS.map((r) => (
            <div key={r.label} className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:items-center sm:gap-4" data-testid={`bank-row-${r.label.toLowerCase().replace(/\s+/g, "-")}`}>
              <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#545454]">{r.label}</dt>
              <dd className="flex items-center justify-between gap-4 sm:col-span-2">
                <span>
                  <span className={`block text-base font-semibold text-[#242424] ${r.copy ? "tabular-nums tracking-wide" : ""}`}>{r.value}</span>
                  {r.note && <span className="block text-xs text-[#6b6b6b]">{r.note}</span>}
                </span>
                {r.copy && <CopyBtn value={r.value} label={r.label} />}
              </dd>
            </div>
          ))}
        </dl>
        <p className="border-t border-[#242424]/10 bg-[#F6F5F2] px-7 py-5 text-sm leading-relaxed text-[#4a4a4a] sm:px-10">
          Kindly send your proof of payment via WhatsApp to {CONTACT.phoneDisplay} or email{" "}
          <a href={`mailto:${CONTACT.email}`} className="break-all font-semibold text-[#242424] underline decoration-[#FF751F] underline-offset-4">{CONTACT.email}</a>.
        </p>
      </Reveal>
    </div>
  </section>
);
