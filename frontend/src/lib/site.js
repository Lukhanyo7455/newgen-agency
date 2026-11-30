export const CONTACT = {
  phoneDisplay: "075 466 0909",
  phoneIntl: "27754660909",
  email: "mdunyelwalukhanyo@gmail.com",
};

export const LOGO_URL =
  "https://customer-assets-agu9un31.emergentagent.net/job_1e4d9058-df4f-48f0-b200-b9dec68b5195/artifacts/6253f561cca48452_Black%20and%20White%20Geometric%20Techworld%20Logo-5.png";

export const wa = (text = "Hi NEWGEN DESIGNS, I'd like to get a quote.") =>
  `https://wa.me/${CONTACT.phoneIntl}?text=${encodeURIComponent(text)}`;

export const NAV = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "pricing", label: "Pricing" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
];

export const SERVICES = [
  {
    id: "web",
    no: "01",
    title: "Website Design & Development",
    text: "Custom, mobile-first websites designed around your brand and built to load fast, rank well and turn visitors into enquiries.",
    tags: ["Custom design", "Responsive build", "SEO foundations"],
    span: "md:col-span-8 md:row-span-2",
    dark: true,
  },
  {
    id: "redesign",
    no: "02",
    title: "Website Redesign",
    text: "Give an outdated site a modern look, clearer structure and a smoother experience on every device.",
    span: "md:col-span-4",
  },
  {
    id: "branding",
    no: "03",
    title: "Branding & Graphic Design",
    text: "Logos, colour systems and graphics that make your business instantly recognisable.",
    span: "md:col-span-4",
  },
  {
    id: "social",
    no: "04",
    title: "Social Media Management",
    text: "Planned, designed and scheduled content that keeps your profiles active and your audience engaged.",
    span: "md:col-span-6",
  },
  {
    id: "npo",
    no: "05",
    title: "Digital Solutions for NPOs",
    text: "Purpose-built websites and content for non-profits, at a dedicated NPO rate, to tell your story and grow support.",
    span: "md:col-span-6",
  },
  {
    id: "ai",
    no: "06",
    title: "AI-Assisted Special Features",
    text: "Smart additions like FAQ assistants, automated enquiry handling and AI-supported content, built into your site where they genuinely help.",
    span: "md:col-span-12",
    accent: true,
  },
];

// Package inclusions are editable placeholders — confirm with NEWGEN DESIGNS.
export const WEB_PACKAGES = [
  {
    name: "Launch",
    price: "R2,500",
    note: "once-off",
    blurb: "A sharp, professional starting point for new businesses and personal brands.",
    items: ["One-page responsive website", "Mobile-friendly layout", "WhatsApp & contact links", "Basic SEO setup", "Social media links"],
  },
  {
    name: "Business",
    price: "R5,500",
    note: "once-off",
    blurb: "A complete multi-page site for growing businesses ready to win more enquiries.",
    items: ["Up to 5 pages", "Custom design to your brand", "Enquiry form & WhatsApp", "Google Maps & business details", "On-page SEO foundations", "Launch support"],
    featured: true,
  },
  {
    name: "Business Plus",
    price: "R8,500",
    note: "once-off",
    blurb: "Our most advanced build, with richer interactions and smart features.",
    items: ["Up to 8 pages", "Everything in Business", "Custom animations & sections", "One AI-assisted feature", "Blog or gallery", "Priority support"],
  },
  {
    name: "NPO Website",
    price: "R4,500",
    note: "once-off · NPO rate",
    blurb: "Designed for non-profits that need to share their cause and grow support.",
    items: ["Up to 5 pages", "Cause & impact storytelling", "Donate & volunteer calls-to-action", "Events or news page", "Accessible, mobile-friendly build"],
  },
];

export const SOCIAL_PACKAGES = [
  {
    name: "Starter",
    price: "R1,500",
    note: "per month",
    blurb: "Stay visible and consistent on the platforms that matter most.",
    items: ["Up to 2 platforms", "8 designed posts per month", "Captions & hashtags", "Monthly scheduling"],
  },
  {
    name: "Growth",
    price: "R2,500",
    note: "per month",
    blurb: "More content and more engagement for brands ready to build community.",
    items: ["Up to 3 platforms", "12 designed posts per month", "Stories included", "Basic engagement replies", "Monthly report"],
    featured: true,
  },
  {
    name: "Professional",
    price: "R4,000",
    note: "per month",
    blurb: "Full-service social management for maximum presence.",
    items: ["Up to 4 platforms", "20 designed posts per month", "Reels & short video edits", "Community management", "Monthly report & strategy call"],
  },
];

export const EXTRAS = [
  { title: "Website maintenance", text: "Monthly updates, backups, security checks and small content changes.", tag: "Monthly" },
  { title: "Domain & hosting setup", text: "We register your domain and get your site live on reliable hosting.", tag: "Once-off" },
  { title: "Business email setup", text: "Professional email addresses on your own domain.", tag: "Once-off" },
  { title: "Logo & brand kit", text: "A logo, colour palette and fonts ready for print and digital.", tag: "Once-off" },
  { title: "Google Business Profile", text: "Set up or refresh your listing so local customers can find you.", tag: "Once-off" },
  { title: "Content updates", text: "New pages, sections, images or copy added to an existing site.", tag: "As needed" },
  { title: "AI feature add-on", text: "Add a smart FAQ assistant or automated enquiry flow to any site.", tag: "Add-on" },
  { title: "Extra pages", text: "Grow your website beyond your package as your business grows.", tag: "Per page" },
];

export const MARQUEE = [
  "Websites",
  "Redesigns",
  "Branding",
  "Social Media",
  "NPO Solutions",
  "AI Features",
];
