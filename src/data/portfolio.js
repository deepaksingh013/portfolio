/* =====================================================================
   📝  ALL YOUR PORTFOLIO CONTENT LIVES HERE
   ---------------------------------------------------------------------
   Every page on the site reads from this file. To update the website,
   just edit the values below — no need to touch any other code.
   Only real information belongs here. Lists left empty ([]) hide
   their section on the site until you add real entries.
   ===================================================================== */

export const profile = {
  name: "Deepak Singh",
  firstName: "Deepak",
  initials: "DS",
  role: "Full-Stack Developer",
  // Big statement in the home hero (words in headlineAccent get the italic accent style)
  headline: "I build web products that help businesses grow.",
  headlineAccent: ["products", "grow."],
  // Rotating words in the home hero ("Specialising in ...")
  roles: ["SaaS platforms", "Shopify stores", "CRM dashboards", "business websites", "web apps"],
  tagline:
    "Full-stack developer helping startups and brands ship reliable web apps, dashboards and storefronts — from first idea to launch.",
  bio: "I'm a full-stack developer who turns business goals into fast, dependable software. I combine clean engineering with thoughtful UX to build products that look sharp, load fast and are easy to use.",
  location: "India",
  timezone: "Asia/Kolkata", // used for the live clock in the footer
  email: "deepak89122@gmail.com",
  phone: "+91 88519 35832",
  whatsapp: "+91 88519 35832", // number with country code; powers every "WhatsApp" button
  responseTime: "within 24 hours", // shown next to every contact button
  bookingUrl: "", // e.g. your Calendly link; a "Book a call" option appears while set
  available: true, // shows the green "Available for work" badge
  resumeUrl: "", // e.g. "/resume.pdf" (put the file inside /public) — button hides while empty

  // Your real profile links. Social icons appear across the site once you add them, e.g.
  // { name: "LinkedIn", url: "https://www.linkedin.com/in/your-profile/", icon: "linkedin" }
  // (icons available: github, linkedin, twitter, instagram, dribbble)
  socials: [{ name: "GitHub", url: "https://github.com/deepaksingh013", icon: "github" }],

  // Your illustrated character — change colors to look like you!
  avatar: {
    skin: "#D99A6C",
    hair: "#22160F",
    shirt: "#4F46E5",
    glasses: true,
    beard: false,
  },
};

// Paragraphs on the About page (they light up word-by-word as you scroll)
export const story = [
  "I'm a full-stack developer based in India. I build SaaS platforms, business web apps and Shopify stores for startups and growing brands.",
  "My work ranges from AI-powered SaaS products like Supplymint, HelixtaHR and EazeeSign, to a lead-management CRM for a telecalling team, to Shopify storefronts for brands such as ThePerfume.ca, The Hatke, VRD Masale, Evor Beauty and Nishorama.",
  "I care about the details that make a product easy to use: clean code, fast pages and interfaces that feel effortless. And if you're not happy with the work, you get your money back.",
];

// Languages you speak, e.g. ["English", "Hindi"]. Shown on the About page once added.
export const languages = [];

export const services = [
  {
    icon: "code",
    title: "Web Applications",
    text: "Fast, scalable web apps built with React, Next.js and Node.js — from MVP to production.",
    color: "#8C7DFF",
  },
  {
    icon: "chart",
    title: "SaaS & Dashboards",
    text: "Admin panels, CRMs and SaaS platforms that make complex data simple to act on.",
    color: "#3CC6F5",
  },
  {
    icon: "cart",
    title: "Shopify & E-commerce",
    text: "High-converting storefronts with custom sections, smart offers and a smooth checkout.",
    color: "#34D399",
  },
  {
    icon: "sparkles",
    title: "Animated Websites",
    text: "Marketing sites with smooth GSAP and Three.js animation that explain your product and turn visitors into sign-ups.",
    color: "#F5B544",
  },
];

export const workProcess = [
  { step: "01", title: "Discover", text: "We talk goals, users and ideas. I ask lots of questions so nothing is left to guesswork." },
  { step: "02", title: "Design", text: "Wireframes and polished visuals you can click through before a single line of code." },
  { step: "03", title: "Develop", text: "Clean, tested, scalable code with regular demos so you always know where things stand." },
  { step: "04", title: "Deliver", text: "Launch, monitor and iterate. I stick around to make sure everything runs smoothly." },
];

// The team behind your projects. Roles are shown as cards on the Home and About pages.
// To show real people on a card, add their names, e.g. members: ["Rahul Verma", "Anita Rao"].
export const teamIntro =
  "You work directly with me from start to finish. Behind me is a dedicated team of frontend and backend developers, DevOps engineers and QA testers, so every part of your project is handled by a specialist and tested before it reaches you.";

export const teamLeadPoints = [
  "One person to talk to, from kickoff to launch",
  "Regular progress updates on WhatsApp or email",
  "Every release reviewed by me and tested by QA",
];

export const team = [
  {
    role: "Frontend Developers",
    icon: "code",
    color: "#8C7DFF",
    text: "Turn designs into fast, responsive interfaces that look right on every screen, from SaaS dashboards to Shopify storefronts.",
    skills: ["React", "Next.js", "Angular", "Shopify Liquid", "Tailwind CSS"],
    members: [],
  },
  {
    role: "Backend Developers",
    icon: "server",
    color: "#3CC6F5",
    text: "Build the APIs, databases, logins and third-party integrations behind your product, secure and ready to grow with your business.",
    skills: ["Node.js", "PHP", "REST APIs", "Databases", "Integrations"],
    members: [],
  },
  {
    role: "DevOps Engineers",
    icon: "cloud",
    color: "#34D399",
    text: "Handle hosting, deployments, domains and SSL, monitoring and backups, so launches go smoothly and your site stays online.",
    skills: ["AWS", "CI/CD", "Hosting", "Monitoring", "Backups"],
    members: [],
  },
  {
    role: "QA Engineers",
    icon: "bug",
    color: "#F472B6",
    text: "Test every feature on real browsers and devices before each release, so bugs are caught before your customers ever see them.",
    skills: ["Manual testing", "Cross-browser", "Mobile devices", "Regression", "UAT"],
    members: [],
  },
];

// Skills page: only technologies used in the projects below. Each name must match a
// project's `tech` entry; the page then links the projects that used it as proof.
export const skillGroups = [
  {
    title: "Frontend",
    icon: "layers",
    color: "#8C7DFF",
    text: "Interfaces and dashboards for SaaS products and web apps.",
    skills: ["React", "Next.js", "Angular", "TypeScript", "JavaScript", "Tailwind CSS", "Bootstrap", "Ant Design"],
  },
  {
    title: "Shopify & E-commerce",
    icon: "bag",
    color: "#34D399",
    text: "Custom Shopify storefronts, offers, tracking and integrations.",
    skills: ["Shopify", "Liquid", "Shiprocket", "Meta Pixel"],
  },
  {
    title: "Animation & Interaction",
    icon: "sparkles",
    color: "#F5B544",
    text: "Smooth scrolling, sliders and 3D motion that bring pages to life.",
    skills: ["GSAP", "Three.js", "Swiper", "Lenis"],
  },
  {
    title: "Backend & Platforms",
    icon: "server",
    color: "#3CC6F5",
    text: "Server-side logic, cloud hosting and content platforms.",
    skills: ["Node.js", "PHP", "AWS", "WordPress", "Vite"],
  },
];

// Scrolling ribbon + orbit (first 15 in the orbit): every item is used in at least one project
export const techStack = [
  "React", "Next.js", "Shopify", "JavaScript", "Angular", "TypeScript", "Node.js", "PHP",
  "Liquid", "Tailwind CSS", "GSAP", "Three.js", "AWS", "Bootstrap", "WordPress", "Ant Design", "Swiper",
];

export const projects = [
  {
    slug: "supplymint",
    title: "Supplymint",
    tagline: "AI-powered supply chain software for retail & D2C brands",
    category: "SaaS Platform",
    year: "2025",
    role: "Full-Stack Developer",
    duration: "Ongoing",
    client: "Supplymint",
    featured: true,
    layout: "dashboard",
    colors: ["#5D5FEF", "#32BEFF"],
    image: "/projects/supplymint.png",
    tech: ["React", "Next.js", "Ant Design", "AI Forecasting", "RFID"],
    summary:
      "One platform for procurement, inventory, warehousing and B2B sales — so every decision is backed by data, not instinct.",
    overview:
      "Supplymint brings purchasing, planning, warehousing and B2B sales for retail and D2C brands like V-Mart into one AI-powered platform. I worked on the web app teams use every day — from procurement flows to planning dashboards.",
    challenge:
      "Retailers were running procurement, planning and warehouses on separate tools and spreadsheets. Inventory planning took 2–3 days and often relied on last season's instinct, leaving dead stock in some stores and empty shelves in others.",
    solution:
      "One connected platform: procurement and purchase-order tracking, AI-assisted demand & OTB planning, smart allocation and replenishment, and an AI-powered, RFID-enabled warehouse system — so every team works from the same live data.",
    features: [
      "Procurement & purchase-order tracking",
      "AI demand & open-to-buy (OTB) planning",
      "Inventory allocation & replenishment across stores",
      "AI-powered, RFID-enabled warehouse management",
      "B2B sales management",
      "Vendor catalogue & supplier portal",
    ],
    results: [
      { value: 15, suffix: "%", label: "Lower procurement costs" },
      { value: 3, suffix: "x", label: "Faster approvals & decisions" },
      { value: 20, suffix: " min", label: "Planning cycle (was 2–3 days)" },
    ],
    liveUrl: "https://www.supplymint.com/",
    githubUrl: "",
  },
  {
    slug: "helixtahr",
    title: "HelixtaHR",
    tagline: "An AI-powered HRMS for Indian businesses",
    category: "SaaS Platform",
    year: "2025",
    role: "Full-Stack Developer",
    duration: "Ongoing",
    client: "HelixtaHR",
    featured: true,
    layout: "dashboard",
    colors: ["#FF6A00", "#EA4E89"],
    image: "/projects/helixtahr.jpg",
    tech: ["Angular", "TypeScript", "AWS", "Conversational AI", "WordPress"],
    summary:
      "Hiring, attendance, leave, payroll and performance in one HR platform — with an AI assistant you can simply ask.",
    overview:
      "HelixtaHR runs the whole employee lifecycle for 500+ organisations across India — from hiring and attendance to payroll and compliance — with Helix AI built right in. I worked on the web app HR teams and employees use every day.",
    challenge:
      "HR teams were chasing missed punches and shift changes, scrambling through payroll every month and answering the same questions about payslips and leave — with employee data scattered across five different places.",
    solution:
      "One connected HRMS where attendance, shifts, leave and payroll feed each other, PF, ESI, PT and TDS are calculated automatically, and employees get answers from self-service and Helix AI instead of waiting on HR.",
    features: [
      "Automated payroll with PF, ESI, PT & TDS compliance",
      "Attendance with geofencing & face recognition",
      "Leave & shift management",
      "Employee self-service on web, Android & iOS",
      "Recruitment & onboarding",
      "Helix AI — ask your HRMS in plain language",
    ],
    results: [
      { value: 500, suffix: "+", label: "Organisations on the platform" },
      { value: 99.9, suffix: "%", label: "Uptime SLA" },
      { value: 48, suffix: " hrs", label: "To go live" },
    ],
    liveUrl: "https://www.helixtahr.com/",
    githubUrl: "",
  },
  {
    slug: "eazeesign",
    title: "EazeeSign",
    tagline: "AI-powered eSignature: create, send, sign, track",
    category: "SaaS Platform",
    year: "2026",
    role: "Full-Stack Developer",
    duration: "Ongoing",
    client: "EazeeSign",
    featured: true,
    layout: "dashboard",
    colors: ["#6B3FE7", "#B65CF0"],
    image: "/projects/eazeesign.jpg",
    tech: ["PHP", "JavaScript", "GSAP", "Three.js", "Bootstrap", "Swiper"],
    summary:
      "An AI-first eSignature platform that reads contracts, flags risky clauses and gets them signed in minutes, with 1M+ documents signed.",
    overview:
      "EazeeSign is an AI-powered eSignature platform, built around AI and priced for India. I worked on its web experience: the animated site that walks visitors through AI review, risk detection, features, comparisons and pricing, and into sign-up.",
    challenge:
      "eSignature is a crowded market led by DocuSign, Adobe and Zoho. EazeeSign had to show in seconds why an AI-first platform priced for India is the smarter choice, and earn the trust of businesses handling sensitive contracts.",
    solution:
      "An interactive story: a hero that shows a live AI review with summary, risk flags and signer fields; tabs that demo each AI capability; a four-step how-it-works; a side-by-side comparison with DocuSign, Adobe Acrobat Sign and Zoho Sign; and clear pricing with a 7-day free trial.",
    features: [
      "AI summary, risk analysis & red-flag detection",
      "AI contract drafts and automatic signature-field placement",
      "Multi-party signing with real-time tracking & smart reminders",
      "Templates, bulk send, folders & tags",
      "Two-factor authentication and a complete audit trail",
      "SOC 2 compliant and ISO 27001 certified",
    ],
    results: [
      { value: 1, suffix: "M+", label: "Documents signed" },
      { value: 1, suffix: "K+", label: "Users" },
      { value: 350, prefix: "₹", suffix: "", label: "Plans starting from" },
    ],
    liveUrl: "https://www.eazeesign.com/",
    githubUrl: "",
  },
  {
    slug: "lead-management-crm",
    title: "Lead Management CRM",
    tagline: "A CRM that keeps a telecalling team on top of every lead",
    category: "Web App",
    year: "2026",
    role: "Full-Stack Developer",
    duration: "Client project",
    client: "Apna India",
    featured: true,
    layout: "dashboard",
    colors: ["#1D63FF", "#6A3DE8"],
    // Screenshot with customer names, phone numbers and staff names blurred.
    image: "/projects/lead-management-crm.jpg",
    tech: ["React", "Node.js", "Tailwind CSS", "Role-based access"],
    summary:
      "Import leads, assign them to tele-callers and track every call from pending to completed — all from one dashboard.",
    overview:
      "A custom CRM I built for Apna India's telecalling team. Admins import leads by campaign, assign or transfer them to tele-callers, and see the status and latest activity of every lead in one place.",
    challenge:
      "Each campaign brings in thousands of leads spread across many tele-callers. Without one shared system it was hard to know who was calling whom, what happened on each call, and which leads were slipping through.",
    solution:
      "A role-based CRM with campaign-wise lead import, bulk assign and transfer, six lead stages with live counts, filters by date, caller and mobile number, and an activity trail showing who updated each lead and when.",
    features: [
      "Campaign-wise lead import",
      "Bulk assign & transfer leads between tele-callers",
      "Lead stages: Pending, Not Connected, Completed, Rejected, Holding, New",
      "Filters by date range, tele-caller and mobile number",
      "Activity trail — who updated each lead, and when",
      "User approval, tele-caller list & reports",
    ],
    results: [
      { value: 15, suffix: "k+", label: "Leads in a single campaign" },
      { value: 6.4, suffix: "k+", label: "Leads completed" },
      { value: 6, suffix: "", label: "Lead stages tracked live" },
    ],
    liveUrl: "",
    githubUrl: "",
  },
  {
    slug: "theperfume-ca",
    title: "ThePerfume.ca",
    tagline: "A luxury fragrance store for Canada",
    category: "E-commerce",
    year: "2025",
    role: "Shopify Developer",
    duration: "Client project",
    client: "ThePerfume.ca",
    featured: true,
    layout: "shop",
    colors: ["#E58FB0", "#C9A04A"],
    image: "/projects/theperfume.jpg",
    tech: ["Shopify", "Liquid", "JavaScript", "CSS"],
    summary:
      "14,000+ authentic perfumes and colognes at up to 80% off retail — in a store that feels as premium as the bottles.",
    overview:
      "ThePerfume.ca is a Canadian online store for authentic designer perfumes and colognes. I built its Shopify storefront — from the hero banners and brand rows to collections like Under $30, Testers and local delivery.",
    challenge:
      "With thousands of fragrances across dozens of luxury brands, shoppers needed a quick way to find a scent they trust — and a discount store that still feels premium, not like a warehouse.",
    solution:
      "A soft pink-and-gold storefront with brand-first browsing, curated collections up front, clear delivery offers and Shopify's secure checkout.",
    features: [
      "Shop by top brands — Dior, Versace, Creed, Armani & more",
      "Women's perfume, Men's cologne & New arrivals",
      "Curated picks: Under $30, Testers, Best sellers, Clearance",
      "Free local delivery on orders over $99",
      "Promo banners & free-delivery announcement bar",
      "Search, customer accounts & secure checkout",
    ],
    results: [
      { value: 14000, suffix: "+", label: "Fragrances in stock" },
      { value: 80, suffix: "%", label: "Off retail, at most" },
      { value: 18, suffix: "", label: "Top brands on the homepage" },
    ],
    liveUrl: "https://theperfume.ca/",
    githubUrl: "",
  },
  {
    slug: "the-hatke",
    title: "The Hatke",
    tagline: "Phone cases & accessories for 660+ phone models",
    category: "E-commerce",
    year: "2025",
    role: "Shopify Developer",
    duration: "Client project",
    client: "The Hatke",
    featured: true,
    layout: "shop",
    colors: ["#F4A261", "#C8622F"],
    image: "/projects/the-hatke.jpg",
    tech: ["Shopify", "Liquid", "JavaScript", "Vite", "Shiprocket"],
    summary:
      "An Indian phone-case brand's store, with a finder that takes you to cases for your exact phone in two taps.",
    overview:
      "The Hatke is a Delhi-based brand selling phone cases and mobile accessories across India. I worked on its Shopify storefront — including the “Find cases for your phone” finder, combo offers and order tracking.",
    challenge:
      "With cases for 660+ phone models across a dozen brands, the hardest part for shoppers was simply finding the right case for their phone.",
    solution:
      "A brand-and-model phone finder at the top of the homepage, clear collections by brand and accessory type, bundle offers and Shiprocket order tracking.",
    features: [
      "“Find cases for your phone” — pick brand & model",
      "Cases for 660+ models across 12 phone brands",
      "Bundle offers — pick any 2, 3 or 4 cases",
      "Chargers, watch straps, stands & more accessories",
      "“Phone not listed? Tell us” requests",
      "Order tracking with Shiprocket",
    ],
    results: [
      { value: 660, suffix: "+", label: "Phone models covered" },
      { value: 1.5, suffix: "M+", label: "Happy customers" },
      { value: 24, suffix: " hrs", label: "Support response time" },
    ],
    liveUrl: "https://thehatke.com/",
    githubUrl: "",
  },
  {
    slug: "vrd-masale",
    title: "VRD Masale",
    tagline: "A D2C store for authentic Indian spices",
    category: "E-commerce",
    year: "2025",
    role: "Shopify Developer",
    duration: "Client project",
    client: "VRD Masale",
    featured: true,
    layout: "shop",
    colors: ["#D7263D", "#F2B33D"],
    image: "/projects/vrd-masale.jpg",
    imagePosition: "left top", // keep the logo in view when the frame crops the sides
    tech: ["Shopify", "Liquid", "JavaScript", "Meta Pixel"],
    summary:
      "A Delhi spice brand's online store: 51 pure, additive-free spices and blends, each a tap away from the cart.",
    overview:
      "VRD Masale is the spice brand of Delhi-based VRD Spice Private Limited, packed in an ISO 22000:2018 certified facility. I built its Shopify storefront, including the hero slideshow, quick-add product rows, category browsing, combo packs and the blog.",
    challenge:
      "A young spice brand had to win trust in a crowded, price-sensitive market. It needed to show quality and purity online and make it quick to restock everyday kitchen essentials.",
    solution:
      "A warm, product-first storefront: a hero slideshow that tells the brand story, one-tap quick add, shop-by-category tiles, value combo packs, and filters by price and availability, all on Shopify's secure checkout.",
    features: [
      "Hero slideshow telling the brand story",
      "Quick add to cart straight from product rows",
      "Shop by category: powdered, whole & blended spices",
      "Value combo packs of everyday spices",
      "Collection filters by price & availability",
      "Blog, newsletter sign-up & customer accounts",
    ],
    results: [
      { value: 51, suffix: "", label: "Products in the catalogue" },
      { value: 4, suffix: "", label: "Spice categories" },
      { value: 30, prefix: "₹", suffix: "", label: "Packs starting from" },
    ],
    liveUrl: "https://vrdfoods.com/",
    githubUrl: "",
  },
  {
    slug: "evor-beauty",
    title: "Evor Beauty",
    tagline: "Magnetic lashes for an effortless look",
    category: "E-commerce",
    year: "2026",
    role: "Shopify Developer",
    duration: "Client project",
    client: "Evor Beauty",
    featured: true,
    layout: "shop",
    colors: ["#7C4DDB", "#F0A6C8"],
    image: "/projects/evor-beauty.jpg",
    tech: ["Shopify", "Liquid", "JavaScript", "CSS"],
    summary:
      "An Indian beauty brand's store for 10-magnet lashes, trusted by 30,000+ customers, with bundle offers and how-to guides.",
    overview:
      "Evor is a new-age Indian beauty brand making magnetic eyelashes with ten magnets for a secure, glue-free look. I built its Shopify storefront, including the style collections, Buy 1 Get 1 Free offers, the Manga Lashes launch, how-to-apply guides and order tracking.",
    challenge:
      "Magnetic lashes are still new to most Indian shoppers. The store had to explain how they work and build trust in their safety, while making it easy to pick a style.",
    solution:
      "A soft lavender storefront that leads with real faces and the “lashes so light you’ll forget they’re on” message, followed by shoppable style rows, bundle offers, accessories, FAQs, Learn To Apply guides and WhatsApp support.",
    features: [
      "Shop by style: Magnetic Lashes, Manga Lashes & accessories",
      "Buy 1 Get 1 Free and sale pricing on product cards",
      "Learn To Apply guides and FAQs that build trust",
      "New-launch spotlight with add to cart on the homepage",
      "Order tracking and WhatsApp support",
      "Social-proof announcement bar: 30,000+ happy customers",
    ],
    results: [
      { value: 30000, suffix: "+", label: "Happy customers" },
      { value: 10, suffix: "", label: "Magnets in every lash" },
      { value: 100, suffix: "%", label: "Secure-wear promise" },
    ],
    liveUrl: "https://evorbeauty.com/",
    githubUrl: "",
  },
  {
    slug: "nishorama-global",
    title: "Nishorama Global",
    tagline: "Bold Indian ethnic wear, shipped worldwide",
    category: "E-commerce",
    year: "2026",
    role: "Shopify Developer",
    duration: "Client project",
    client: "Nishorama",
    featured: true,
    layout: "shop",
    colors: ["#3A1D17", "#C0533A"],
    image: "/projects/nishorama.jpg",
    imagePosition: "left top", // keep the logo in view when the frame crops the sides
    tech: ["Shopify", "Liquid", "JavaScript", "GSAP", "Swiper", "Lenis"],
    summary:
      "The global store of a bold Indian ethnic-wear label, with corset kurtis and co-ord sets for 20,000+ customers worldwide.",
    overview:
      "Nishorama is a bold, desi-at-heart fashion label known for corset kurtis, co-ord sets and men's kurtas. I built its global Shopify storefront for shoppers outside India, including the custom header and mega menu, the shop-by-category grid, product rows with add to bag, and smooth animated scrolling.",
    challenge:
      "Taking a desi brand worldwide meant international shoppers had to browse hundreds of styles across a dozen categories, see prices in their own currency, and trust that shipping, duties and returns were simple.",
    solution:
      "A bold, editorial storefront: a scrolling promise bar (free shipping, easy returns, taxes & duties included), a mega menu of collections, a category grid with live product counts, quick add to bag, local-currency pricing, and smooth GSAP and Lenis scrolling.",
    features: [
      "Promise bar: free shipping, easy returns, duties included",
      "Mega menu for kurtis, sets, tops, bottoms & collections",
      "Shop by category: 12 tiles with live product counts",
      "Product rows with quick add to bag and wishlist",
      "Prices shown in the shopper's local currency",
      "Smooth scrolling and animations with GSAP & Lenis",
    ],
    results: [
      { value: 20000, suffix: "+", label: "Customers worldwide" },
      { value: 12, suffix: "", label: "Shop-by-category tiles" },
      { value: 268, suffix: "", label: "Styles in Tops alone" },
    ],
    liveUrl: "https://row.nishorama.com/",
    githubUrl: "",
  },
];

// Experience is shown through `projects` above (Experience page timeline + About page journey).

// Numbers shown on the home page and hero, counted from your real projects
const shopifyCount = projects.filter((p) => p.tech.includes("Shopify")).length;
export const stats = [
  { value: projects.length, suffix: "", label: "Client projects delivered" },
  { value: shopifyCount, suffix: "", label: "Shopify stores built" },
  { value: projects.length - shopifyCount, suffix: "", label: "SaaS platforms & web apps" },
  { value: techStack.length, suffix: "", label: "Technologies used in these projects" },
];

// Your real education, e.g. { degree: "B.Tech in Computer Science", school: "…", period: "2018 — 2022", text: "…" }
// The Education section appears on the Experience page once you add entries.
export const education = [];

// Real certificates only, e.g. { title: "…", issuer: "…", year: "2024" }
export const certifications = [];

// Real client reviews only, e.g. { name: "…", title: "Founder, Brand", quote: "…", color: "#8C7DFF" }
// The testimonials slider appears on the home page once you add at least one.
export const testimonials = [];

export const values = [
  { icon: "target", title: "Detail-driven craft", text: "Every margin, color and interaction is there for a reason." },
  { icon: "zap", title: "Performance first", text: "Fast products keep users engaged — and engaged users convert." },
  { icon: "message", title: "Clear communication", text: "No jargon, no surprises. You always know where your project stands." },
];

// Your promises to clients: shown at the top of the home page, on the contact page,
// in every "Let's talk" banner and in the floating contact panel.
// These are commitments clients will hold you to, so edit the wording to match exactly what you offer.
export const guarantees = [
  {
    icon: "shield",
    title: "100% Money-back guarantee",
    short: "Don't love the work? You get your money back.",
    text: "If you're not happy with the work I deliver, you get your money back. No awkward questions.",
    featured: true,
  },
  {
    icon: "refresh",
    title: "Revisions until you're happy",
    text: "I keep refining the design and build until you're 100% satisfied with the result.",
  },
  {
    icon: "clock",
    title: "On-time delivery",
    text: "Clear timelines agreed upfront and work delivered on schedule, with regular progress updates.",
  },
  {
    icon: "headset",
    title: "Support after launch",
    text: "I stay available after go-live for bug fixes and small tweaks, so you're never left on your own.",
  },
];
export const guaranteeIntro =
  "Hiring a developer shouldn't feel like a gamble. I'm confident in my work, so I take the risk off your shoulders.";

export const faqs = [
  {
    q: "What if I'm not happy with the work?",
    a: "You're covered by my 100% money-back guarantee. If you don't love what I deliver, you get your money back. No awkward questions.",
  },
  {
    q: "Do you work alone or with a team?",
    a: "With a team. You talk to me directly the whole way through, and I bring in our frontend and backend developers, DevOps engineers and QA testers as your project needs, so work moves faster and every release is properly tested.",
  },
  {
    q: "What kind of projects do you take on?",
    a: "SaaS platforms, business web apps, dashboards, Shopify stores and business websites, from quick MVPs to large products.",
  },
  {
    q: "How long does a typical project take?",
    a: "It depends on the scope. Once I understand your requirements, I share a clear timeline before any work starts.",
  },
  {
    q: "Do you work with international clients?",
    a: "Yes. I work remotely, and I've built stores for brands selling in Canada and worldwide, like ThePerfume.ca and Nishorama Global.",
  },
  {
    q: "What do you need to get started?",
    a: "Just a short description of your idea and goals. We'll hop on a call and figure out the rest together.",
  },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/skills/", label: "Skills" },
  { href: "/projects/", label: "Projects" },
  { href: "/experience/", label: "Experience" },
  { href: "/contact/", label: "Contact" },
];
