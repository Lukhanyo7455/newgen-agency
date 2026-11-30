export const CONTACT = {
  phoneDisplay: "075 466 0909",
  phoneIntl: "27754660909",
  email: "mdunyelwalukhanyo@gmail.com",
};

export const wa = (text = "Hi NEWGEN DESIGNS, I'd like to get a quote.") =>
  `https://wa.me/${CONTACT.phoneIntl}?text=${encodeURIComponent(text)}`;

export const SALE_PERCENT = 30;
export const SALE_END_LABEL = "15 February 2027";
export const SALE_ACTIVE = Date.now() <= new Date("2027-02-15T23:59:59+02:00").getTime();
export const salePrice = (price) => {
  if (!SALE_ACTIVE) return price;
  const n = Math.round(Number(price.replace(/[^\d]/g, "")) * (1 - SALE_PERCENT / 100));
  return `R${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
};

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
    points: ["Custom design to your brand", "Mobile-friendly and fast", "SEO foundations", "WhatsApp and enquiry forms"],
    price: () => `From ${salePrice("R2,500")}`,
  },
  {
    id: "redesign",
    title: "Website Redesign",
    text: "Give an outdated website a modern look, a clearer structure and a smoother experience on every device.",
    points: ["Modern look and layout", "Mobile-friendly rebuild", "Clearer structure for visitors"],
    price: () => "Quote on request",
  },
  {
    id: "branding",
    title: "Branding & Graphic Design",
    text: "Logos, colours and graphics that make your business instantly recognisable.",
    points: ["Logo design", "Colour palette and fonts", "Graphics for print and social"],
    price: () => "Logo from R450",
  },
  {
    id: "npo",
    title: "Digital Solutions for NPOs",
    text: "Purpose-built websites for non-profits, at a dedicated NPO rate, to tell your story and grow support.",
    points: ["Dedicated NPO rate", "Cause and impact storytelling", "Donate and volunteer calls-to-action"],
    price: () => `From ${salePrice("R4,500")}`,
  },
];

export const COMPARE_ROWS = [
  { label: "Pages", values: ["1 page", "Up to 5", "Up to 8", "Up to 5"] },
  { label: "Mobile-friendly design", values: [true, true, true, true] },
  { label: "WhatsApp & contact links", values: [true, true, true, true] },
  { label: "Custom design to your brand", values: [false, true, true, true] },
  { label: "Enquiry form", values: [false, true, true, false] },
  { label: "SEO setup", values: ["Basic", "On-page", "On-page", "Basic"] },
  { label: "Google Maps & business details", values: [false, true, true, false] },
  { label: "Custom animations & sections", values: [false, false, true, false] },
  { label: "Blog or gallery", values: [false, false, true, false] },
  { label: "Cause storytelling & donate buttons", values: [false, false, false, true] },
  { label: "Events or news page", values: [false, false, false, true] },
  { label: "Priority support", values: [false, false, true, false] },
  { label: "Monthly maintenance (hosting included)", values: ["R350", "R450", "On request", "R350"], sale: true },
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
    items: ["Up to 8 pages", "Everything in Business", "Custom animations & sections", "Blog or gallery", "Priority support"],
  },
  {
    name: "NPO Website",
    price: "R4,500",
    note: "once-off · NPO rate",
    blurb: "Designed for non-profits that need to share their cause and grow support.",
    items: ["Up to 5 pages", "Cause & impact storytelling", "Donate & volunteer calls-to-action", "Events or news page", "Accessible, mobile-friendly build"],
  },
];

// Maintenance inclusions are editable — hosting is included in every plan.
export const MAINTENANCE_PACKAGES = [
  {
    name: "Launch Maintenance",
    price: "R350",
    note: "per month",
    blurb: "Ongoing care for Launch websites, with hosting included.",
    items: ["Hosting included", "Security & software updates", "Regular backups", "Technical support"],
  },
  {
    name: "Business Maintenance",
    price: "R450",
    note: "per month",
    blurb: "Ongoing care for Business websites, with hosting included.",
    items: ["Hosting included", "Security & software updates", "Regular backups", "Technical support"],
    featured: true,
  },
  {
    name: "NPO Maintenance",
    price: "R350",
    note: "per month",
    blurb: "Ongoing care for NPO websites, with hosting included.",
    items: ["Hosting included", "Security & software updates", "Regular backups", "Technical support"],
  },
];

export const EXTRAS = [
  { title: "Domain setup", text: "We register and connect your domain. Hosting is included in your monthly maintenance fee.", price: "From R150" },
  { title: "Business email setup", text: "Professional email addresses on your own domain.", price: "R99" },
  { title: "Logo design", text: "A professional logo ready for print and digital.", price: "From R450" },
  { title: "Extra pages", text: "Grow your website beyond your package as your business grows.", price: "From R139 per page" },
  { title: "Google Business Profile", text: "Set up or refresh your listing so local customers can find you.", price: "On request" },
  { title: "Content updates", text: "New sections, images or copy added to an existing site.", price: "On request" },
];

export const STEPS = [
  { title: "Enquire", text: "Send us a WhatsApp message or the enquiry form with a few details about your business." },
  { title: "Quote & deposit", text: "We agree on your package and send a clear quote. A 50% deposit secures your project." },
  { title: "Design preview", text: "We show you how your design and website will look overall, so you can approve the direction." },
  { title: "Build & launch", text: "We build and launch your website, then stay on hand with maintenance and support." },
];

export const FAQS = [
  {
    q: "How long does a website take?",
    a: "A Launch website takes about one week. NPO websites take one to two weeks. Business Plus websites take from two weeks to one month, depending on the size and features of the site. Business website timelines are confirmed in your quote.",
  },
  {
    q: "How does payment work?",
    a: "A 50% deposit is paid before any work begins. Once your deposit is received, we present a preview of how your design and website will look overall. After you approve the direction, development starts.",
  },
  {
    q: "What do I need to provide?",
    a: "Your logo (if you have one), business details, the text you would like on your pages, and any photos you want to use. If you don't have everything yet, we'll guide you on what's needed.",
  },
  {
    q: "Is hosting included?",
    a: "Yes. Hosting is included in the monthly maintenance fee: normally R350 per month for Launch and NPO websites and R450 per month for Business websites. During our festive sale (until 15 February 2027) these are R245 and R315.",
  },
  {
    q: "Do you offer special rates for non-profits?",
    a: "Yes. Our NPO Website package is normally R4,500 and NPO maintenance R350 per month. During our festive sale (until 15 February 2027) they are R3,150 and R245.",
  },
];

