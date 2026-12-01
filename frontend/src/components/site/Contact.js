import { useState } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CONTACT, WEB_PACKAGES, MAINTENANCE_PACKAGES, SERVICES, wa, salePrice, SALE_ACTIVE } from "@/lib/site";
import { Eyebrow, MaskLines, Reveal } from "./Motion";

const OPTIONS = [
  ...WEB_PACKAGES.map((p) => `${p.name} website (${salePrice(p.price)}${SALE_ACTIVE ? ", festive sale" : ""})`),
  ...MAINTENANCE_PACKAGES.map((p) => `${p.name} (${salePrice(p.price)}/month${SALE_ACTIVE ? ", festive sale" : ""})`),
  ...SERVICES.map((s) => s.title),
  "Additional services",
  "Not sure yet",
];

const field =
  "w-full border-0 border-b border-[#242424]/20 bg-transparent px-0 py-3.5 text-base text-[#242424] placeholder:text-[#6b6b6b] transition-colors focus:border-[#FF751F] focus:outline-none focus:ring-0";

const Field = ({ label, id, children }) => (
  <label htmlFor={id} className="block">
    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#545454]">{label}</span>
    {children}
  </label>
);

export const Contact = () => {
  const [f, setF] = useState({ name: "", business: "", service: "", message: "" });
  const [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!f.name.trim() || !f.message.trim()) {
      setErr("Please add your name and a short message.");
      return;
    }
    setErr("");
    const text = [
      "Hi NEWGEN DESIGNS, I'd like to start a project.",
      `Name: ${f.name.trim()}`,
      f.business.trim() && `Business: ${f.business.trim()}`,
      f.service && `Interested in: ${f.service}`,
      `Message: ${f.message.trim()}`,
    ].filter(Boolean).join("\n");
    window.open(wa(text), "_blank", "noopener,noreferrer");
  };

  const details = [
    { icon: MessageCircle, label: "WhatsApp", value: CONTACT.phoneDisplay, href: wa(), id: "whatsapp" },
    { icon: Phone, label: "Call", value: CONTACT.phoneDisplay, href: `tel:+${CONTACT.phoneIntl}`, id: "phone" },
    { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}`, id: "email" },
    { icon: MapPin, label: "Address", value: "Cape Town, South Africa", href: "https://www.google.com/maps/search/?api=1&query=Cape+Town,+South+Africa", id: "address" },
  ];

  return (
    <section id="contact" data-testid="contact-section" className="bg-[#EDECE8] py-28 sm:py-36 lg:py-48">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:items-end lg:gap-10 lg:px-12">
        <div className="min-w-0 lg:col-span-5">
          <Eyebrow>Contact</Eyebrow>
          <h2 className="mt-6 text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-[#242424] sm:text-5xl lg:text-6xl">
            <MaskLines inView delay={0} lines={[{ text: "Start Your" }, { text: "Project.", className: "text-[#FF751F]" }]} />
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-[#4a4a4a] md:text-lg">
            Tell us a little about what you need. Your enquiry opens straight in WhatsApp so we can reply quickly.
          </p>
          <ul className="mt-12 space-y-px overflow-hidden rounded-2xl border border-[#242424]/10 bg-[#242424]/10">
            {details.map((d) => (
              <li key={d.id}>
                <a
                  href={d.href}
                  {...(d.id === "whatsapp" || d.id === "address" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  data-testid={`contact-${d.id}-link`}
                  className="group flex items-center gap-5 bg-[#F6F5F2] px-6 py-5 transition-colors duration-300 hover:bg-white"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#242424] text-white transition-colors duration-300 group-hover:bg-[#FF751F] group-hover:text-[#1a1a1a]">
                    <d.icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#545454]">{d.label}</span>
                    <span className="block break-all text-base font-semibold text-[#242424]">{d.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <Reveal className="min-w-0 lg:col-span-6 lg:col-start-7">
          <form onSubmit={submit} noValidate data-testid="enquiry-form" className="rounded-[2rem] bg-[#F6F5F2] p-7 shadow-[0_30px_80px_-40px_rgba(36,36,36,0.35)] sm:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C2500B]">Enquiry form</p>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <Field label="Your name *" id="name">
                <input id="name" value={f.name} onChange={set("name")} placeholder="Full name" autoComplete="name" className={field} data-testid="enquiry-name-input" />
              </Field>
              <Field label="Business / organisation" id="business">
                <input id="business" value={f.business} onChange={set("business")} placeholder="Optional" autoComplete="organization" className={field} data-testid="enquiry-business-input" />
              </Field>
            </div>
            <div className="mt-8">
              <Field label="What are you interested in?" id="service">
                <select id="service" value={f.service} onChange={set("service")} className={`${field} cursor-pointer`} data-testid="enquiry-service-select">
                  <option value="">Choose a package or service</option>
                  {OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </Field>
            </div>
            <div className="mt-8">
              <Field label="Tell us about your project *" id="message">
                <textarea id="message" rows={4} value={f.message} onChange={set("message")} placeholder="Goals, timeline, anything we should know" className={`${field} resize-none`} data-testid="enquiry-message-input" />
              </Field>
            </div>
            {err && <p role="alert" className="mt-5 text-sm font-medium text-[#B3261E]" data-testid="enquiry-error">{err}</p>}
            <button
              type="submit"
              data-testid="enquiry-submit-btn"
              className="group mt-10 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#242424] px-8 py-4 text-sm font-semibold text-white transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[#FF751F] hover:text-[#1a1a1a] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              Send via WhatsApp
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
};
