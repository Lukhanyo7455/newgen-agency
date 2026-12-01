import { PageHeader } from "@/components/site/PageHeader";
import { About } from "@/components/site/About";
import { Process } from "@/components/site/Process";
import { Services } from "@/components/site/Services";
import { Pricing } from "@/components/site/Pricing";
import { Extras } from "@/components/site/Extras";
import { Compare } from "@/components/site/Compare";
import { Faq } from "@/components/site/Faq";
import { Portfolio } from "@/components/site/Portfolio";
import { Founder, FounderCompact } from "@/components/site/Founder";
import { BankDetails } from "@/components/site/BankDetails";
import { Contact } from "@/components/site/Contact";

export const AboutPage = () => (
  <>
    <PageHeader title="About" eyebrow="About" lines={[{ text: "Design, technology" }, { text: "and strategy.", className: "text-[#FF751F]" }]} text="Meet the modern digital solutions studio behind your next website." />
    <About />
    <FounderCompact />
    <Process />
  </>
);

export const ServicesPage = () => (
  <>
    <PageHeader title="Services" eyebrow="Services" lines={[{ text: "What we" }, { text: "create for you.", className: "text-[#FF751F]" }]} text="Websites, redesigns, branding and dedicated solutions for non-profits." />
    <Services />
    <Process />
  </>
);

export const PricingPage = () => (
  <>
    <PageHeader title="Pricing" eyebrow="Pricing" lines={[{ text: "Clear prices." }, { text: "No surprises.", className: "text-[#FF751F]" }]} text="Website packages, monthly maintenance with hosting included, and simple add-ons." />
    <Pricing />
    <Compare />
    <Extras />
    <Faq />
  </>
);

export const PortfolioPage = () => (
  <>
    <PageHeader title="Portfolio" eyebrow="Portfolio" lines={[{ text: "Our work," }, { text: "so far.", className: "text-[#FF751F]" }]} text="A selection of websites and designs we've created, with more on the way." />
    <Founder />
    <Portfolio />
  </>
);

export const ContactPage = () => (
  <>
    <PageHeader title="Contact" eyebrow="Contact" lines={[{ text: "Let's talk about" }, { text: "your project.", className: "text-[#FF751F]" }]} />
    <Contact />
    <Faq />
    <BankDetails />
  </>
);
