export const en = {
  promo: "Atlantic Canada · Building ventures with purpose",

  navAbout: "About",
  navPortfolio: "Portfolio",
  navApproach: "Approach",
  navContact: "Contact",
  navCta: "Get in Touch",
  langSwitch: "FRANÇAIS",

  heroBadge: "Venture Studio · New Brunswick",
  heroTitle: "We Build\nVentures That\nSolve Real Problems.",
  heroSub:
    "Acadia Venture Studio is the parent company behind purpose-built products for Atlantic Canadian businesses — starting with operational software that turns compliance into a competitive advantage.",
  heroCta: "Start a Conversation",
  heroCtaSecondary: "See Our Work",
  heroTrust: ["Founder-Led", "Built in NB", "Bilingual FR/EN"],

  stats: [
    { val: "1", label: "Live Venture" },
    { val: "100%", label: "Founder-Owned" },
    { val: "NB", label: "Based in Dieppe" },
    { val: "∞", label: "Room to Grow" },
  ],

  aboutLabel: "About Us",
  aboutTitle: "A studio built to launch, not just ideate",
  aboutSub:
    "We identify operational gaps in regional industries, then build and operate the products ourselves — with the same rigour we'd expect as customers.",
  aboutPoints: [
    {
      icon: "🎯",
      title: "Problem-First",
      desc: "Every venture starts with a real pain point we've seen firsthand in Atlantic Canadian businesses — not a pitch deck hypothesis.",
    },
    {
      icon: "🏗️",
      title: "Build & Operate",
      desc: "We don't hand off MVPs and walk away. We ship, sell, support, and iterate on the products we create.",
    },
    {
      icon: "🌊",
      title: "Regional Roots",
      desc: "Based in Dieppe, NB — we understand bilingual requirements, local compliance, and the pace of business here.",
    },
  ],

  approachLabel: "Our Approach",
  approachTitle: "From insight to live product",
  approachSteps: [
    {
      num: "01",
      icon: "🔍",
      title: "Identify the Gap",
      desc: "We look for recurring operational problems where software can replace friction — compliance, reporting, visibility.",
    },
    {
      num: "02",
      icon: "⚡",
      title: "Build Fast",
      desc: "Lean teams, modern stack, direct customer feedback loops. Ship a working product, not a prototype.",
    },
    {
      num: "03",
      icon: "🚀",
      title: "Launch & Learn",
      desc: "Go live with real businesses, measure what matters, and refine based on field use — not assumptions.",
    },
    {
      num: "04",
      icon: "📈",
      title: "Scale What Works",
      desc: "Double down on ventures that prove product-market fit. Kill or pivot what doesn't.",
    },
  ],

  portfolioLabel: "Portfolio",
  portfolioTitle: "Ventures we've built",
  portfolioSub: "Each product is independently operated under the Acadia umbrella.",
  portfolioLive: "Live",
  portfolioVisit: "Visit Site",
  ventures: [
    {
      name: "Acadia CleanIQ",
      tagline: "Digital Washroom Compliance",
      desc: "QR-verified cleaning logs, instant manager alerts, and audit-ready PDF reports for food service and hospitality businesses across Atlantic Canada.",
      url: "https://www.acadiacleaniq.ca",
      tags: ["SaaS", "Compliance", "Hospitality"],
    },
  ],

  whyLabel: "Why Acadia",
  whyTitle: "Built here. Built to last.",
  why: [
    {
      icon: "🇨🇦",
      title: "Atlantic Canadian",
      desc: "We're not importing Silicon Valley playbooks. We build for the businesses and regulations in our own backyard.",
    },
    {
      icon: "🤝",
      title: "Founder Accessible",
      desc: "When you work with an Acadia venture, you're talking to the people who built it — not a support queue three time zones away.",
    },
    {
      icon: "🗣️",
      title: "Bilingual by Default",
      desc: "Every product we launch supports French and English from day one — because that's how business works in New Brunswick.",
    },
  ],

  faqTitle: "Common Questions",
  faqItems: [
    {
      q: "What is Acadia Venture Studio?",
      a: "We're a New Brunswick-based venture studio — a parent company that identifies business problems and builds software products to solve them. Our first venture, Acadia CleanIQ, is live and serving food service businesses across Atlantic Canada.",
    },
    {
      q: "Are you accepting outside ideas or partnerships?",
      a: "We're primarily focused on building our own ventures right now, but we're always open to conversations with operators who see the same problems we do. Reach out through the contact form.",
    },
    {
      q: "How is this different from a typical startup?",
      a: "A venture studio builds multiple products under one roof, sharing infrastructure, expertise, and capital. Instead of betting everything on one idea, we launch focused products and scale the ones that prove themselves.",
    },
    {
      q: "Where are you located?",
      a: "Dieppe, New Brunswick — part of Greater Moncton in Atlantic Canada.",
    },
  ],

  contactLabel: "Contact",
  contactTitle: "Let's talk",
  contactSub:
    "Whether you're interested in our products, exploring a partnership, or just curious about what we're building — we'd love to hear from you.",
  labelName: "Your Name",
  labelCompany: "Company / Organization",
  labelPhone: "Phone (optional)",
  labelEmail: "Email",
  labelMessage: "Message",
  submitBtn: "Send Message",
  sendingBtn: "Sending…",
  successTitle: "Message sent!",
  successSub: "Thanks for reaching out. Somebody from the Team will get back to you shortly.",
  backBtn: "Send another message",

  footerLoc: "Dieppe, New Brunswick",
  footerTagline: "Building ventures for Atlantic Canada",
  footerRights: "All rights reserved.",
  madeIn: "Made in New Brunswick 🇨🇦",
  mobileCta: "Get in Touch",
};

export type Translation = typeof en;
