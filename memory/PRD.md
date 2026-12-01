# NEWGEN DESIGNS — PRD

## Original problem statement
Redesign the existing NEWGEN DESIGNS website into a premium, modern digital agency website. Charcoal/dark grey (#242424, #545454), off-white backgrounds, orange accents (#FF751F). Headline "Your Vision. Our Digital Expertise." + supporting text. Services: Website design & development, Website redesign, Branding & graphic design, Social media management, Digital solutions for NPOs, AI-assisted special features. Pricing: Launch R2,500, Business R5,500, Business Plus R8,500, NPO Website R4,500; Social: Starter R1,500/m, Growth R2,500/m, Professional R4,000/m; separate additional services & maintenance section. Structure: Home, About, Services, Pricing, Portfolio, Contact (WhatsApp, enquiry form, contact details). High-end creative tech agency feel, "Get a Quote" and "Start Your Project" CTAs throughout, no generic template, mobile responsive, fast, SEO, accessible. Don't invent testimonials/clients/projects. Font Poppins; colours from the attached logo.

User answers: no existing site (fresh start); WhatsApp 0754660909, email mdunyelwalukhanyo@gmail.com; enquiry form sends straight to WhatsApp; Portfolio = "Projects coming soon" panel.

## Architecture
- Frontend-only React single-page site (CRA + Tailwind + framer-motion + lenis). No backend used.
- Content/data: /app/frontend/src/lib/site.js (contact, services, packages, extras)
- Components: /app/frontend/src/components/site/*
- Logo served from public asset URL; favicon.svg custom hex mark; about photo saved locally /public/images/studio.jpg

## Implemented (2026-11-30)
- Dark kinetic hero: masked line reveal, animated hex circuit field (from logo), 3D mouse-tilt device mockup, scroll parallax
- Slow editorial marquee, About with parallax clipped photo + 4 principles
- 12-col services bento (6 services), each opens WhatsApp prefilled
- Pricing tabs (website / social), featured cards, Get a Quote → WhatsApp with package prefilled
- Additional services & maintenance list (priced on quote)
- Portfolio coming-soon panel
- Contact: WhatsApp/call/email links + enquiry form → wa.me/27754660909 prefilled
- SEO: title, description, OG, JSON-LD ProfessionalService, robots.txt; skip link, reduced-motion support

## Iteration 19 (2026-12-01)
- Mobile menu: moved overlay outside header (header backdrop-filter was trapping the fixed overlay when scrolled); opens instantly (0.18s fade, no stagger)
- Performance for phones: removed SVG-noise grain overlays and large CSS blur glows (replaced with radial gradients); lighter header blur

## Iteration 18 (2026-12-01)
- Contact: enquiry form bottom-aligned with contact details (lg:items-end)
- Bank card: Capitec logo now a cropped local file /public/images/capitec-logo.png (loads reliably); added Account type: Savings account

## Iteration 17 (2026-12-01)
- Founder name "Lukhanyo Luceata Mdunyelwa" + signature line (Founder & Web Developer) on Portfolio founder section; compact founder card on About page
- Contact page bottom: formal Banking Details card (Capitec logo, account name NewGen Designs, acc 2632210050, universal branch code 470010, reference, copy buttons, proof-of-payment note); Toaster mounted

## Iteration 16 (2026-12-01)
- Portfolio page: "Meet the founder" profile section (user photo via public asset URL, framed with orange corners), bio (28, self-taught, Cape Town, founder), WhatsApp + email links

## Iteration 15 (2026-11-30)
- Compare table: single compact responsive table; all 4 packages fit side by side at 390px (no horizontal scroll), full size on desktop
- Festive theme: snowflakes/snow replaced with custom Santa hat icon (sale bar, hero 30% badge, pricing banner, -30% badges, footer greeting) and warm gold twinkles in sale bar

## Iteration 14 (2026-11-30)
- Footer: address (Cape Town, South Africa), separate "Website made by NEWGEN DESIGNS" strip, festive season's greetings line (auto-hides when sale ends); JSON-LD address added
- Contact page: Address row (opens Google Maps); email wraps on mobile instead of truncating

## Iteration 13 (2026-11-30)
- Subtle Christmas touches on festive specials only: falling snow + snowflake in sale bar, gift icon in hero sale pill, snowflake on pricing sale banner and -30% badges
- Desktop menu links right-aligned next to Get a Quote

## Iteration 12 (2026-11-30)
- Removed orange dots site-wide (eyebrow dots, hero circuit node dots/pulses, pricing banner dot, about pillar dots, orange browser-chrome dots); hero mockup screenshots retaken (?v=2)
- Portfolio "Live website" tags have a pulsing green dot
- Showreel music plays automatically with the video (no sound button); starts on first click/tap/key if browser blocks autoplay audio

## Iteration 11 (2026-11-30)
- Showreel optional sound: original AI instrumental (fal.ai cassetteai/music-generator via Universal Key, one-off script /app/scripts/gen_music.py) → /public/videos/showreel-music.m4a (48s, fades, loudness-normalised); Sound on/off pill synced to video, pauses with video, off by default

## Iteration 10 (2026-11-30)
- Tools marquee now: HTML, CSS, JavaScript, React, Figma, Adobe Illustrator, Cloudflare, AI-assisted development
- Home shows latest work (Portfolio home variant + View all work)
- Sale bar has live countdown (d/h/m/s) to 15 Feb 2027 23:59 SAST; hides at zero

## Iteration 9 (2026-11-30)
- Thin "Technology & Tools" marquee on Home (after hero): JavaScript, React (Simple Icons, saved to /public/logos), Figma (official multicolour mark), AI-assisted development (sparkle icon); slow 60s loop
- FAQ section now titled with a big "FAQ" heading (Pricing + Contact pages)

## Iteration 8 (2026-11-30)
- Portfolio now shows real work: Uhambo Lwam (uhambolwam.com) and Zandile Mqwathi (zandilemqwathi.co.za) with browser-frame screenshot covers (/public/images/work-*.webp), Sibzy Tours and Adventure Cape Town business card (public asset URL, 3D tilt cover), plus "More projects coming soon" tile

## Iteration 7 (2026-11-30)
- Services re-laid out: featured Website Design & Development row (branded mockup image + points + From price + CTA) and 3 equal cards (points, price line, Get a Quote) — on Home and Services page
- Festive Season Sale 30% off until 15 Feb 2027: top sale bar (all pages), hero promo pill, pricing banner; auto-ends via SALE_ACTIVE date check in site.js
- Hero device mockup now shows real NEWGEN site screenshots (site-desktop.webp / site-mobile.webp)
- Package comparison table on Pricing page (COMPARE_ROWS in site.js)
- Video: NEWGEN DESIGNS logo title scene (~1.8s, slow zoom) inserted where old name was; src ?v=3

## Iteration 6 (2026-11-30)
- Removed mid-video "MR. WEB SOLUTIONS" title (≈40.1–41.65s) with a soft crossfade; showreel now 46.9s, src cache-busted (?v=2)

## Iteration 5 (2026-11-30)
- Rebranded user's screen-recording ad: brand colour grade (charcoal/orange), sharpened Lanczos HD 1080x1400 @30fps, vignette + grain, NEWGEN logo watermark, removed third-party "MR Web Solutions" outro, new NEWGEN end card → /public/videos/newgen-showreel.mp4 (18.6MB) + poster
- Home: cinematic Showreel section after hero (autoplays muted in view, play/pause toggle, scroll scale/parallax)
- Limit: burned-in words in the video can't be replaced; 8K not used (load speed)

## Iteration 4 (2026-11-30)
- Rebranded user's laptop/phone mockup to NEWGEN colours (AI edit; removed Omnix logo + rating stats) → /public/images/web-mockup.webp, shown on Home in the Website Design & Development card
- 30% sale on all website + maintenance packages (SALE_PERCENT in site.js; was/now prices, badge, sale banner, WhatsApp messages, FAQ, contact options)
- Floating WhatsApp button on every page

## Iteration 3 (2026-11-30)
- Removed marquee and AI services (service card, add-on, package inclusion)
- Multi-page site with routes: / (Hero, Services, Process), /about, /services, /pricing (+ add-ons + FAQ), /portfolio, /contact (+ FAQ)
- Final prices from owner: Maintenance Launch R350/m, Business R450/m, NPO R350/m (hosting included); Domain setup from R150; Business email R99; Logo from R450; Extra pages from R139
- FAQ: timelines (Launch ~1 week, NPO 1–2 weeks, Business Plus 2 weeks–1 month), 50% deposit then design preview before build, client-provided materials, hosting, NPO rates
- Open: Business Plus maintenance price, Business website timeline, Google Business Profile & content update prices (shown "On request")

## Iteration 2 (2026-11-30)
- Real logo (transparent light/dark versions in /public/images) in navbar + footer
- Removed all numbering; removed social media service everywhere
- Pricing tab switch: Website packages / Maintenance (Basic R350, Standard R650, Premium R1,200 per month)
- Additional services now show prices (From R250–R1,500, extra pages R400)
- New How We Work 4-step section; more spacing, less visual clutter (hero list, scroll cue, card circuits, portfolio tiles removed)

## Backlog
- P0: Confirm package inclusions, maintenance plan prices and add-on prices (placeholders in site.js)
- P1: Real portfolio case studies once available; sitemap.xml once domain is known; OG share image
- P2: Process/how-we-work section, FAQ section
