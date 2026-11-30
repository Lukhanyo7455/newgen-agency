export const CONTACT = {
  phoneDisplay: "075 466 0909",
  phoneIntl: "27754660909",
  email: "mdunyelwalukhanyo@gmail.com",
};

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
    title: "Website Design & Development",
    text: "Custom, mobile-first websites designed around your brand and built to load fast, rank well and turn visitors into enquiries.",
    tags: ["Custom design", "Responsive build", "SEO foundations"],
    span: "md:col-span-8 md:row-span-2",
    dark: true,
  },
  {
    id: "redesign",
    title: "Website Redesign",
    text: "Give an outdated site a modern look, clearer structure and a smoother experience on every device.",
    span: "md:col-span-4",
  },
  {
    id: "branding",
    title: "Branding & Graphic Design",
    text: "Logos, colour systems and graphics that make your business instantly recognisable.",
    span: "md:col-span-4",
  },
  {
    id: "npo",
    title: "Digital Solutions for NPOs",
    text: "Purpose-built websites and content for non-profits, at a dedicated NPO rate, to tell your story and grow support.",
    span: "md:col-span-6",
  },
  {
    id: "ai",
    title: "AI-Assisted Special Features",
    text: "Smart additions like FAQ assistants and automated enquiry handling, built in where they genuinely help.",
    span: "md:col-span-6",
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

// Maintenance prices are editable placeholders — confirm with NEWGEN DESIGNS.
export const MAINTENANCE_PACKAGES = [
  {
    name: "Basic Care",
    price: "R350",
    note: "per month",
    blurb: "Keep your website safe, backed up and running smoothly.",
    items: ["Monthly backups", "Security & software updates", "Uptime monitoring", "1 small content update"],
  },
  {
    name: "Standard Care",
    price: "R650",
    note: "per month",
    blurb: "Regular updates and checks for businesses that change often.",
    items: ["Everything in Basic Care", "Up to 3 content updates", "Speed checks", "Monthly report"],
    featured: true,
  },
  {
    name: "Premium Care",
    price: "R1,200",
    note: "per month",
    blurb: "Hands-on support so your website keeps growing with you.",
    items: ["Everything in Standard Care", "Up to 6 content updates", "Small design changes", "SEO check-ups", "Priority support"],
  },
];

// Add-on prices are editable placeholders — confirm with NEWGEN DESIGNS.
export const EXTRAS = [
  { title: "Domain & hosting setup", text: "We register your domain and get your site live on reliable hosting.", price: "From R450" },
  { title: "Business email setup", text: "Professional email addresses on your own domain.", price: "From R250" },
  { title: "Logo & brand kit", text: "A logo, colour palette and fonts ready for print and digital.", price: "From R1,200" },
  { title: "Google Business Profile", text: "Set up or refresh your listing so local customers can find you.", price: "From R350" },
  { title: "Content updates", text: "New sections, images or copy added to an existing site.", price: "From R250" },
  { title: "AI feature add-on", text: "Add a smart FAQ assistant or automated enquiry flow to any site.", price: "From R1,500" },
  { title: "Extra pages", text: "Grow your website beyond your package as your business grows.", price: "R400 per page" },
];

export const STEPS = [
  { title: "Enquire", text: "Send us a WhatsApp or the enquiry form with a few details about your business." },
  { title: "Plan & quote", text: "We agree on your goals, pages and features, then send a clear quote." },
  { title: "Design & build", text: "We design and develop your site, sharing progress so you can give feedback." },
  { title: "Launch & support", text: "Your site goes live, and we stay on hand for updates and maintenance." },
];

export const MARQUEE = [
  "Websites",
  "Redesigns",
  "Branding",
  "NPO Solutions",
  "AI Features",
];
