export interface NavLink {
  href: string;
  label: string;
  future?: boolean;
}

export type NavItem =
  | { type: "link"; href: string; label: string }
  | { type: "dropdown"; label: string; items: NavLink[] };

export interface SpeakerItem {
  name: string;
  slug: string;
  designation: string;
  organisation: string;
  role: string;
  bio: string;
  image: string;
  roleTag: string;
  sessionTitle: string;
  featured: boolean;
  linkedin?: string;
  twitter?: string;
}

export interface ExpectItem {
  num: string;
  title: string;
  body: string;
}

export interface SessionItem {
  title: string;
  time: string;
  type: string;
  room: string;
  description: string;
  speaker: string;
  org: string;
  image: string;
}

export interface TicketTier {
  name: string;
  subtitle: string;
  price: string;
  original: string;
  features: string[];
  bg: string;
  ctaLabel: string;
  note: string;
}

export interface PartnerItem {
  name: string;
  logo: string;
  tier: string;
  large?: boolean;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface MarqueeImage {
  src: string;
  alt: string;
  size: "sm" | "md" | "lg";
}

export const siteContent = {
  brand: {
    name: "GES 2027",
    navTitle: "Global Entrepreneurship Summit",
    shortName: "GES",
    logos: {
      ecellHeader: "/assets/logos/ecell-iitkgp-header.png",
      ecellHeaderAlt:
        "IIT Kharagpur Platinum Jubilee, Entrepreneurship Cell IIT Kharagpur, and Rajendra Mishra School of Engineering Entrepreneurship",
      gesBanner: "/assets/logos/ges-logo-banner.png",
      gesBannerAlt:
        "Global Entrepreneurship Summit — Odyssey of Opulence, 30th Jan - 1st Feb",
    },
    eventName: "Global Entrepreneurship Summit 2027",
    conferenceName: "Entrepreneurship and Product Innovation Conference",
    tagline: "ODYSSEY OF OPULENCE",
    description:
      "Global Entrepreneurship Summit 2027 (GES 2027) — India's largest student-run entrepreneurial summit, alongside the Entrepreneurship and Product Innovation Conference. 30th January to 1st February 2027 · IIT Kharagpur, India.",
    url:
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
      "https://ges-2026.vercel.app",
    locale: "en_IN",
    keywords: [
      "GES 2027",
      "Global Entrepreneurship Summit",
      "IIT Kharagpur",
      "Entrepreneurship Cell",
      "Entrepreneurship and Product Innovation Conference",
      "Kharagpur",
      "2027",
      "keynotes",
      "startups",
    ],
    geo: {
      region: "IN-WB",
      placename: "Kharagpur, India",
      icbm: "22.3149, 87.3105",
    },
    event: {
      startDate: "2027-01-30T09:00:00+05:30",
      endDate: "2027-02-01T18:00:00+05:30",
      timeZone: "Asia/Kolkata",
      datesText: "30TH JANUARY TO 1ST FEBRUARY 2027",
      shortDatesText: "30 Jan – 1 Feb 2027",
      venue: "IIT Kharagpur",
      cityCountry: "Kharagpur, India",
    },
    contact: {
      email: "satakshi@ecell-iitkgp.in",
      phone: "+91 91133 76876",
      address: "Entrepreneurship Cell, IIT Kharagpur, West Bengal, India",
      coordinator: {
        name: "Satakshi Chauhan",
        role: "PUBLIC RELATIONS, EAD-LSM COORDINATOR",
      },
    },
    social: {
      facebook: "https://www.facebook.com/ecell.iitkgp",
      linkedin:
        "https://www.linkedin.com/company/entrepreneurship-cell-iit-kharagpur/",
      instagram: "https://www.instagram.com/ecell_iitkgp/",
      website: "https://www.ecell-iitkgp.in",
    },
  },

  nav: {
    ctaLabel: "REGISTER NOW",
    ctaHref: "/register",
    items: [
      { type: "link", href: "/about", label: "ABOUT" },
      { type: "link", href: "/#events", label: "EVENTS" },
      { type: "link", href: "/conference", label: "CONFERENCE" },
      { type: "link", href: "/speakers", label: "SPEAKERS" },
      { type: "link", href: "/sponsors", label: "SPONSORS" },
      { type: "link", href: "/login", label: "LOGIN" },
    ] satisfies NavItem[],
  },

  hero: {
    image: "/assets/legacy/assets/about1-XcE6sFxG.jpg",
    imageAlt:
      "Global Entrepreneurship Summit keynote and audience at IIT Kharagpur",
    headlineLine1: "GLOBAL ENTREPRENEURSHIP",
    headlineLine2: "SUMMIT 2027",
    tagline: "ODYSSEY OF OPULENCE",
    description:
      "Global Entrepreneurship Summit 2027 — India's largest student-run entrepreneurial summit, alongside the Entrepreneurship and Product Innovation Conference.",
    ctaLabel: "REGISTER NOW",
    ctaHref: "/register",
    locationLabel: "IIT Kharagpur, India",
    dateLabel: "30 Jan – 1 Feb 2027",
  },

  about: {
    headlineLine1: "About",
    headlineLine2: "GES?",
    bodyLead: "Global Entrepreneurship Summit (GES)",
    bodyText:
      "is IIT Kharagpur's annual international corporate summit, organized by the Entrepreneurship Cell. Since its inception in 2007, GES has become India's largest student-run entrepreneurial summit, attracting visionaries from across industries. GES brings together academicians, innovative entrepreneurs, industry leaders, venture capitalists, and ambitious students.",
    parallaxImages: [
      {
        src: "/assets/legacy/assets/about1-XcE6sFxG.jpg",
        alt: "Global Entrepreneurship Summit keynote and audience at IIT Kharagpur",
      },
      {
        src: "/assets/legacy/assets/about5-DxPTuv0v.JPG",
        alt: "Entrepreneurs and leaders networking during GES",
      },
    ],
    dateLabel: "30 Jan – 1 Feb 2027",
    venueLabel: "IIT Kharagpur",
    countdownTargetIso: "2027-01-30T09:00:00+05:30",
    impactCounters: [
      { value: 60, suffix: "+", decimals: 0, label: "SPEAKERS" },
      { value: 2700, suffix: "+", decimals: 0, label: "PARTICIPANTS" },
      { value: 300, suffix: "+", decimals: 0, label: "STARTUPS" },
      { value: 18, suffix: "M+", decimals: 0, label: "MILLION AT STAKE" },
      { value: 1.2, suffix: "CR+", decimals: 1, label: "EMPRESARIO" },
    ],
    bannerImage: "/assets/legacy/assets/about9-D55qqG5H.png",
    bannerAlt: "Startup showcase and innovation dialogue at GES",
  },

  speakersSection: {
    headlineLine1: "Past",
    headlineLine2: "Speakers",
    subtitle:
      "Global Entrepreneurship Summit, IIT Kharagpur — featured past speakers and industry leaders.",
    ctaLabel: "View Directory",
    ctaHref: "/speakers",
  },

  speakers: [
    {
      name: "Alakh Pandey",
      slug: "alakh-pandey",
      designation: "FOUNDER",
      organisation: "PhysicsWallah",
      role: "FOUNDER · PhysicsWallah",
      bio: "[Placeholder bio — not published on legacy 2026 site] Founder of PhysicsWallah, featured past speaker at Global Entrepreneurship Summit, IIT Kharagpur.",
      image: "/assets/speakers/alakh-pandey.png",
      roleTag: "KEYNOTE",
      sessionTitle: "Keynote Session — Global Entrepreneurship Summit",
      featured: true,
      linkedin: "https://www.linkedin.com/company/physicswallah",
      twitter: "https://x.com/PhysicswallahAP",
    },
    {
      name: "Anupam Mittal",
      slug: "anupam-mittal",
      designation: "CO-FOUNDER",
      organisation: "Shaadi.com",
      role: "CO-FOUNDER · Shaadi.com",
      bio: "[Placeholder bio — not published on legacy 2026 site] Co-Founder of Shaadi.com, featured past speaker at Global Entrepreneurship Summit, IIT Kharagpur.",
      image: "/assets/speakers/anupam-mittal.png",
      roleTag: "KEYNOTE",
      sessionTitle: "Keynote Session — Global Entrepreneurship Summit",
      featured: true,
      linkedin: "https://www.linkedin.com/in/anupammittal007",
      twitter: "https://x.com/AnupamMittal",
    },
    {
      name: "Sundar Pichai",
      slug: "sundar-pichai",
      designation: "CEO",
      organisation: "Google",
      role: "CEO · Google",
      bio: "[Placeholder bio — not published on legacy 2026 site] CEO of Google, featured past speaker at Global Entrepreneurship Summit, IIT Kharagpur.",
      image: "/assets/speakers/sundar-pichai.png",
      roleTag: "KEYNOTE",
      sessionTitle: "Keynote Session — Global Entrepreneurship Summit",
      featured: true,
      linkedin: "https://www.linkedin.com/in/sundarpichai",
      twitter: "https://x.com/sundarpichai",
    },
    {
      name: "Arjun Malhotra",
      slug: "arjun-malhotra",
      designation: "CO-FOUNDER",
      organisation: "HCL",
      role: "CO-FOUNDER · HCL",
      bio: "[Placeholder bio — not published on legacy 2026 site] Co-Founder of HCL, featured past speaker at Global Entrepreneurship Summit, IIT Kharagpur.",
      image: "/assets/legacy/speaker/ArjunMalhotra.cofounder.HCL.webp",
      roleTag: "KEYNOTE",
      sessionTitle: "Keynote Session — Global Entrepreneurship Summit",
      featured: false,
    },
    {
      name: "Kartik Kumar Marshan",
      slug: "kartik-kumar-marshan",
      designation: "FORMER CMO",
      organisation: "Mastercard",
      role: "FORMER CMO · Mastercard",
      bio: "[Placeholder bio — not published on legacy 2026 site] Former CMO at Mastercard, featured past speaker at Global Entrepreneurship Summit, IIT Kharagpur.",
      image: "/assets/legacy/speaker/KartiKumarMarshan.FormerCMO.Mastercard.webp",
      roleTag: "PANEL_MEMBER",
      sessionTitle: "Fireside Chat — Global Entrepreneurship Summit",
      featured: false,
    },
    {
      name: "Nitin Gadkari",
      slug: "nitin-gadkari",
      designation: "MINISTER",
      organisation: "Ministry of Road Transport and Highways",
      role: "MINISTER · Ministry of Road Transport and Highways",
      bio: "[Placeholder bio — not published on legacy 2026 site] Minister, Ministry of Road Transport and Highways, featured past speaker at GES.",
      image:
        "/assets/legacy/speaker/NitinGadkari.Minister.MinistryofRoadtransportandHighways.webp",
      roleTag: "KEYNOTE",
      sessionTitle: "Keynote Session — Global Entrepreneurship Summit",
      featured: false,
    },
    {
      name: "Rajat Sharma",
      slug: "rajat-sharma",
      designation: "CHAIRMAN",
      organisation: "India TV",
      role: "CHAIRMAN · India TV",
      bio: "[Placeholder bio — not published on legacy 2026 site] Chairman of India TV, featured past speaker at Global Entrepreneurship Summit.",
      image: "/assets/legacy/speaker/RajatSharma.Chairman.India.webp",
      roleTag: "PANEL_MEMBER",
      sessionTitle: "Fireside Chat — Global Entrepreneurship Summit",
      featured: false,
    },
    {
      name: "Rajni Hasija",
      slug: "rajni-hasija",
      designation: "FORMER DIRECTOR",
      organisation: "IRCTC",
      role: "FORMER DIRECTOR · IRCTC",
      bio: "[Placeholder bio — not published on legacy 2026 site] Former Director of IRCTC, featured past speaker at Global Entrepreneurship Summit.",
      image: "/assets/legacy/speaker/RajniHasija.FormerDirector.IRCTC.webp",
      roleTag: "PANEL_MEMBER",
      sessionTitle: "Panel Discussion — Global Entrepreneurship Summit",
      featured: false,
    },
    {
      name: "Ritesh Aggarwal",
      slug: "ritesh-aggarwal",
      designation: "CO-FOUNDER",
      organisation: "OYO",
      role: "CO-FOUNDER · OYO",
      bio: "[Placeholder bio — not published on legacy 2026 site] Co-Founder of OYO, featured past speaker at Global Entrepreneurship Summit.",
      image: "/assets/legacy/speaker/RiteshAggarwal.Cofounder.OYO.webp",
      roleTag: "KEYNOTE",
      sessionTitle: "Keynote Session — Global Entrepreneurship Summit",
      featured: false,
    },
    {
      name: "Sean Sohn",
      slug: "sean-sohn",
      designation: "CEO",
      organisation: "Krafton",
      role: "CEO · Krafton",
      bio: "[Placeholder bio — not published on legacy 2026 site] CEO of Krafton, featured past speaker at Global Entrepreneurship Summit.",
      image: "/assets/legacy/speaker/SeanSohn.CEO.Krafton.webp",
      roleTag: "KEYNOTE",
      sessionTitle: "Keynote Session — Global Entrepreneurship Summit",
      featured: false,
    },
    {
      name: "Smriti Irani",
      slug: "smriti-irani",
      designation: "FORMER MINISTER",
      organisation: "Ministry of Women and Child Development",
      role: "FORMER MINISTER · Ministry of Women and Child Development",
      bio: "[Placeholder bio — not published on legacy 2026 site] Former Minister, Ministry of Women and Child Development, featured past speaker at GES.",
      image:
        "/assets/legacy/speaker/Smritiirani.Formerminister.ministryofwomenandchilddev.webp",
      roleTag: "KEYNOTE",
      sessionTitle: "Keynote Session — Global Entrepreneurship Summit",
      featured: false,
    },
    {
      name: "Suresh Prabhu",
      slug: "suresh-prabhu",
      designation: "FORMER MINISTER",
      organisation: "Ministry of Railways",
      role: "FORMER MINISTER · Ministry of Railways",
      bio: "[Placeholder bio — not published on legacy 2026 site] Former Minister, Ministry of Railways, featured past speaker at GES.",
      image:
        "/assets/legacy/speaker/SureshPrabhu.FormerMinister.MinistryofRailways.webp",
      roleTag: "WORKSHOP_LEAD",
      sessionTitle: "Policy & Infrastructure Dialogue — GES",
      featured: false,
    },
  ] satisfies SpeakerItem[],

  whatToExpect: {
    eyebrow: "Attention - startups, students and faculty!",
    headlineLine1: "Why Attend",
    headlineLine2: "GES?",
    subtitle: "Forge Long Term Bonds: Associate with E-Cell IIT Kharagpur for:",
    groups: [
      {
        num: "01",
        title: "Startups",
        items: [
          "Mentorship, team-building, resource access and funding opportunities for selected student teams",
          "Access to free incubation and patenting support by IIT Kharagpur for selected startup teams",
        ],
      },
      {
        num: "02",
        title: "Partnering Institutes",
        items: [
          "Long term collaborations of partnering institutes with IIT Kharagpur for Entrepreneurship activities",
          "Collaboration with IIT Kharagpur labs for product development and Research",
          "Opportunities to co-host IIC activities",
        ],
      },
      {
        num: "03",
        title: "Students",
        items: [
          "Access to structured upskilling modules, projects and internship programs for students",
          "Exposure to global keynote sessions, hands-on workshops, and networking with founders and investors",
        ],
      },
    ],
    forStartupsTitle: "For Startups",
    items: [
      {
        num: "01",
        title: "Intern Carnival",
        body: "Intern Carnival is a curated event providing startups an exciting opportunity to hire interns from a pool of talented IIT Kharagpur students and enthusiastic GES '24 participants.",
      },
      {
        num: "02",
        title: "Investor Startup Connect",
        body: "Provides opportunities to startups for funding and mentoring by industry experts, with a chance to pitch to investors from varied sectors and top VCs from the country and even abroad!",
      },
      {
        num: "03",
        title: "Product Expo",
        body: "Showcase your innovative products in front of a vast audience comprising the tech-savvy generation of students, eminent entrepreneurs, industry leaders, and professors.",
      },
    ] satisfies ExpectItem[],
  },

  sessionsBanner: {
    src: "/assets/legacy/assets/about5-DxPTuv0v.JPG",
    alt: "Keynote Sessions at GES",
  },

  featuredSessions: {
    headlineLine1: "Flagship",
    headlineLine2: "Competitions",
    ctaLabel: "All Competitions",
    ctaHref: "/agenda",
    items: [
      {
        title: "Empresario",
        time: "Prize Money • 1Cr+",
        type: "Business Model",
        room: "IIT Kharagpur",
        description:
          "Empresario, IIT Kharagpur's annual business model competition, offers mentorship and a platform to pitch ideas to venture capitalists, angel investors, and industry leaders.",
        speaker: "E-Cell, IIT Kharagpur",
        org: "Annual Business Model Competition",
        image: "/assets/legacy/assets/empresario-D9MXCza-.jpg",
      },
      {
        title: "The Delhivery Way",
        time: "Prizes Worth • Rs 1.5 Lakhs",
        type: "Logistics & Ops",
        room: "In association with Delhivery",
        description:
          "Master the art of logistics with The Delhivery Way, presented by E-Cell, IIT Kharagpur in association with Delhivery. Solve high-stakes operational and customer experience challenges for a chance to win prizes worth Rs 1.5 Lakhs.",
        speaker: "Delhivery",
        org: "Presented by E-Cell, IIT Kharagpur",
        image: "/assets/legacy/assets/event2-CWSShDmY.png",
      },
      {
        title: "TrueFoundry GenAI ProdEdge",
        time: "Prizes Worth • Rs 1.5 Lakhs",
        type: "Product Management",
        room: "In association with TrueFoundry",
        description:
          "Solve high-impact product challenges and sharpen your positioning strategy with ProdEdge, presented by E-Cell, IIT Kharagpur in association with TrueFoundry. Step into the world of product leadership to bridge the gap between thinking and execution for a chance to win prizes worth Rs 1.5 Lakhs.",
        speaker: "TrueFoundry",
        org: "Presented by E-Cell, IIT Kharagpur",
        image: "/assets/legacy/assets/event3-COQfNM1A.png",
      },
      {
        title: "Business Game",
        time: "Prize Pool • Rs 50,000",
        type: "Strategy",
        room: "National Stage",
        description:
          "Unleash your entrepreneurial flair in Business Game, the ultimate test of strategic acumen where teams navigate complex market scenarios to build a winning venture. Compete on a national stage for a Rs 50,000 prize pool and prove your business brilliance.",
        speaker: "E-Cell, IIT Kharagpur",
        org: "Strategic Acumen Challenge",
        image: "/assets/legacy/assets/businessgame-CvpCMmf8.jpg",
      },
      {
        title: "Invest-O-Spective",
        time: "Prize Pool • Rs 1.5 Lakhs",
        type: "Case Study",
        room: "E-Cell IIT Kharagpur",
        description:
          "Step into the shoes of an investor to synthesize data, refine your logical reasoning, and pitch innovative startup solutions. Join this premier case study competition by E-Cell IIT Kharagpur to showcase your financial acumen and claim your share of Rs 1.5 Lakhs.",
        speaker: "E-Cell, IIT Kharagpur",
        org: "Premier Case Study Competition",
        image: "/assets/legacy/assets/invest-o-spective-DjJnBex5.jpg",
      },
    ] satisfies SessionItem[],
  },

  tickets: {
    headlineLine1: "Choose your",
    headlineLine2: "registration",
    tiers: [
      {
        name: "GES SUMMIT PASS",
        subtitle: "Free Admission (Default)",
        price: "Free",
        original: "",
        features: [
          "Single-page registration for keynotes",
          "Founder panels & ecosystem sessions",
          "Structured networking blocks",
          "Instant registration ID",
          "Email confirmation",
        ],
        bg: "bg-[#bae6fd]",
        ctaLabel: "Register for GES",
        note: "Summit Dates: 30TH JANUARY TO 1ST FEBRUARY 2027",
      },
      {
        name: "PRESENTER (AUTHOR)",
        subtitle: "Entrepreneurship and Product Innovation Conference",
        price: "₹4,500",
        original: "₹6,000",
        features: [
          "For authors presenting an accepted abstract",
          "Full paper, case study, or pitch deck",
          "All Entrepreneurship and Product Innovation Conference tracks",
          "Plenary sessions & proceedings",
          "USD rate: $90 early-bird / $120 regular",
        ],
        bg: "bg-[#fbcfe8]",
        ctaLabel: "Register Now",
        note: "Early bird deadline: [TBD]",
      },
      {
        name: "DELEGATE",
        subtitle: "Academic / Industry",
        price: "₹5,500",
        original: "₹7,500",
        features: [
          "Full access to all Entrepreneurship and Product Innovation Conference tracks",
          "Plenary sessions & proceedings",
          "Cross-sector networking blocks",
          "Student rate available (₹2,500 / ₹3,500)",
          "USD rate: $110 early-bird / $150 regular",
        ],
        bg: "bg-[#fef3c7]",
        ctaLabel: "Register Now",
        note: "Early bird deadline: [TBD]",
      },
    ] satisfies TicketTier[],
  },

  partners: {
    headlineLine1: "Meet Our",
    headlineLine2: "partners",
    ctaLabel: "Become a sponsor",
    ctaHref: "/#contact",
    group1Title: "Title & Associate Partners",
    group1: [
      {
        name: "Title Media Partner",
        logo: "/assets/legacy/sponsor26/Title_Media_Partner_2_2026.png",
        tier: "TITLE MEDIA PARTNER",
        large: true,
      },
      {
        name: "Co-Title Partner",
        logo: "/assets/legacy/sponsor26/C0_Title_Partner_2026.png",
        tier: "CO-TITLE PARTNER",
        large: true,
      },
      {
        name: "Title Media Partner (Legacy)",
        logo: "/assets/legacy/sponsors/Titlemediapartner.png.png",
        tier: "TITLE MEDIA PARTNER",
      },
      {
        name: "Associate Partner 1",
        logo: "/assets/legacy/sponsor26/Associate_Partner_1_2026.png",
        tier: "ASSOCIATE PARTNERS",
      },
      {
        name: "Associate Partner 2",
        logo: "/assets/legacy/sponsor26/Associate_partner_2_2026.jpg",
        tier: "ASSOCIATE PARTNERS",
      },
      {
        name: "Associate Partner 3",
        logo: "/assets/legacy/sponsor26/Associate_Partner_3_2026.jpeg",
        tier: "ASSOCIATE PARTNERS",
      },
      {
        name: "Associate Partner 4",
        logo: "/assets/legacy/sponsor26/Associate_partner_4_2026.png",
        tier: "ASSOCIATE PARTNERS",
      },
      {
        name: "Strategic Partner",
        logo: "/assets/legacy/sponsor26/Strategic_Partner_2026.jpg",
        tier: "STRATEGIC PARTNER",
      },
    ] satisfies PartnerItem[],
    group2Title: "CAP & Corporate Partners",
    group2: [
      {
        name: "CAP Title Partner",
        logo: "/assets/legacy/sponsor26/CAP_Title_Partner_7_2026.jpeg",
        tier: "CAP TITLE PARTNER",
      },
      {
        name: "Cap Partner 1",
        logo: "/assets/legacy/sponsor26/CAP_Title_Partner_1_2026.png",
        tier: "CAP PARTNER",
      },
      {
        name: "Cap Partner 2",
        logo: "/assets/legacy/sponsor26/CAP_Title_Partner_2_2026.png",
        tier: "CAP PARTNER",
      },
      {
        name: "Cap Partner 3",
        logo: "/assets/legacy/sponsor26/CAP_Title_Partner_3_2026.png",
        tier: "CAP PARTNER",
      },
      {
        name: "Cap Partner 4",
        logo: "/assets/legacy/sponsor26/CAP_Title_Partner_4_2026.png",
        tier: "CAP PARTNER",
      },
      {
        name: "Cap Partner 5",
        logo: "/assets/legacy/sponsor26/CAP_Title_Partner_5_2026.png",
        tier: "CAP PARTNER",
      },
      {
        name: "Cap Partner 6",
        logo: "/assets/legacy/sponsor26/CAP_Title_Partner_6_2026.jpeg",
        tier: "CAP PARTNER",
      },
      {
        name: "Corporate Partner 1",
        logo: "/assets/legacy/sponsor26/Corporate_Partner_1_2026.svg",
        tier: "CORPORATE PARTNERS",
      },
      {
        name: "Corporate Partner 2",
        logo: "/assets/legacy/sponsor26/Corporate_Partner_2_2026.png",
        tier: "CORPORATE PARTNERS",
      },
      {
        name: "Corporate Partner 3",
        logo: "/assets/legacy/sponsor26/Corporate_Partner_3_2026.jpeg",
        tier: "CORPORATE PARTNERS",
      },
      {
        name: "Automobile Partner",
        logo: "/assets/legacy/sponsor26/Automobile_Partner_2026.png",
        tier: "AUTOMOBILE PARTNERS",
      },
      {
        name: "Technology Partner",
        logo: "/assets/legacy/sponsor26/Technology_Partner_2026.png",
        tier: "TECHNOLOGY PARTNER",
      },
      {
        name: "Incubation Partner",
        logo: "/assets/legacy/sponsor26/Incubation_Partner_2026.jpeg",
        tier: "INCUBATION PARTNER",
      },
      {
        name: "Knowledge Partner",
        logo: "/assets/legacy/sponsor26/Knowledge_Partner_2026.webp",
        tier: "KNOWLEDGE PARTNER",
      },
    ] satisfies PartnerItem[],
    group3Title: "Ecosystem & Media Partners",
    group3: [
      {
        name: "Exclusive Experience Partner",
        logo: "/assets/legacy/sponsor26/Klook-Logo.png",
        tier: "EXCLUSIVE EXPERIENCE PARTNER",
        large: true,
      },
      {
        name: "Accommodation Partner",
        logo: "/assets/legacy/sponsor26/Accomodation_partner_2026.PNG",
        tier: "ACCOMMODATION PARTNER",
      },
      {
        name: "Merchandise Partner",
        logo: "/assets/legacy/sponsor26/Merchandise_Partner_2026.jpeg",
        tier: "MERCHANDISE PARTNER",
      },
      {
        name: "Ticketing Partner",
        logo: "/assets/legacy/sponsor26/Ticketing_Partner_2026.svg",
        tier: "TICKETING PARTNER",
      },
      {
        name: "Study Abroad Partner",
        logo: "/assets/legacy/sponsor26/Study_Abroad_Partner_2026.jpeg",
        tier: "STUDY ABROAD PARTNERS",
      },
      {
        name: "Official Beverage Partner",
        logo: "/assets/legacy/sponsor26/Official_Beverage_Partner_2026.png",
        tier: "OFFICIAL BEVERAGE PARTNER",
      },
      {
        name: "Entertainment Partner",
        logo: "/assets/legacy/sponsor26/Entertainment_Partner_2026.png",
        tier: "ENTERTAINMENT PARTNER",
      },
      {
        name: "Gaming Partner",
        logo: "/assets/legacy/sponsor26/Gaming_Partner_2026.png",
        tier: "GAMING PARTNER",
      },
      {
        name: "Hospitality Partner",
        logo: "/assets/legacy/sponsor26/Hospitality_Partner_2026.png",
        tier: "HOSPITALITY PARTNER",
      },
      {
        name: "Hydration Partner 1",
        logo: "/assets/legacy/sponsor26/Hydration_Partner_2026.png",
        tier: "HYDRATION PARTNER",
      },
      {
        name: "Hydration Partner 2",
        logo: "/assets/legacy/sponsor26/Hydration_Partner_2026_1.png",
        tier: "HYDRATION PARTNER",
      },
      {
        name: "Luxury Partner",
        logo: "/assets/legacy/sponsor26/Luxury_Partner_2026.jpeg",
        tier: "LUXURY PARTNER",
      },
      {
        name: "Media Partner 1",
        logo: "/assets/legacy/sponsor26/Media_Partner_1_2026.png",
        tier: "MEDIA PARTNERS",
      },
      {
        name: "Media Partner 2",
        logo: "/assets/legacy/sponsor26/Media_Partner_2_2026.jpg",
        tier: "MEDIA PARTNERS",
      },
      {
        name: "Media Partner 3",
        logo: "/assets/legacy/sponsor26/Media_Partner_3_2026.jpeg",
        tier: "MEDIA PARTNERS",
      },
      {
        name: "Media Partner 4",
        logo: "/assets/legacy/sponsor26/Media_Partner_4_2026.jpeg",
        tier: "MEDIA PARTNERS",
      },
      {
        name: "Media Partner 5",
        logo: "/assets/legacy/sponsor26/Media_Partner_5_2026.png",
        tier: "MEDIA PARTNERS",
      },
      {
        name: "Media Partner 6",
        logo: "/assets/legacy/sponsor26/Media_Partner_6_2026.jpg",
        tier: "MEDIA PARTNERS",
      },
    ] satisfies PartnerItem[],
  },

  faq: {
    items: [
      {
        q: "When and where is GES 2027 held?",
        a: "30TH JANUARY TO 1ST FEBRUARY 2027 at IIT Kharagpur, Kharagpur, India (Asia/Kolkata). Start Time: 09:00 IST [TBD].",
      },
      {
        q: "What is included in GES 2027 Summit Registration vs Conference Registration?",
        a: "GES 2027 Summit Registration offers Free Admission (Default) for keynotes, founder panels, ecosystem sessions, and networking. Conference Registration is for presenters, academic delegates, doctoral scholars, and accompanying guests of the Entrepreneurship and Product Innovation Conference.",
      },
      {
        q: "What formats can be submitted to the Entrepreneurship and Product Innovation Conference?",
        a: "Authors may submit Abstracts (up to 300 words), Full Papers (recommended 4,000–7,000 words including references [TBD]), Case Studies, or Pitch Decks in PDF (.pdf) or Word (.docx), maximum 10 MB.",
      },
      {
        q: "When is the Early Bird Registration Deadline?",
        a: "[TBD] — Early-bird fees apply automatically until the published Early Bird Registration Deadline.",
      },
      {
        q: "What is the substitution and cancellation policy? [Placeholder]",
        a: "[Placeholder — Delegate substitutions and refund windows follow the secretariat policy [TBD].]",
      },
      {
        q: "How do I contact the Secretariat?",
        a: "Email satakshi@ecell-iitkgp.in or call +91 91133 76876 (Entrepreneurship Cell, IIT Kharagpur, West Bengal, India).",
      },
    ] satisfies FaqItem[],
  },

  cta: {
    headlineLine1: "Fostering the spirit of",
    headlineLine2: "entrepreneurship in the",
    headlineLine3: "campus and beyond.",
    description:
      "Join us to inspire innovation, foster entrepreneurship, and create a future without limits through marquee keynotes, hands-on workshops, intimate fireside chats, and global networking.",
    buttonLabel: "REGISTER",
    buttonHref: "/#tickets",
  },

  marqueeImages: [
    {
      src: "/assets/legacy/poster/ph1.png",
      alt: "GES Event Moment 1",
      size: "md",
    },
    {
      src: "/assets/legacy/poster/ph2.png",
      alt: "GES Event Moment 2",
      size: "lg",
    },
    {
      src: "/assets/legacy/poster/ph3.png",
      alt: "GES Event Moment 3",
      size: "sm",
    },
    {
      src: "/assets/legacy/poster/ph4.png",
      alt: "GES Event Moment 4",
      size: "lg",
    },
    {
      src: "/assets/legacy/poster/ph5.png",
      alt: "GES Event Moment 5",
      size: "md",
    },
    {
      src: "/assets/legacy/poster/ph6.png",
      alt: "GES Event Moment 6",
      size: "sm",
    },
    {
      src: "/assets/legacy/poster/ph7.png",
      alt: "GES Event Moment 7",
      size: "lg",
    },
  ] satisfies MarqueeImage[],

  footer: {
    brandLabel: "GES 2027",
    contactTitle: "Contact us",
    email: "satakshi@ecell-iitkgp.in",
    navigation: [
      { href: "/", label: "Home" },
      { href: "/about", label: "About" },
      { href: "/#events", label: "Events" },
      { href: "/speakers", label: "Speakers" },
      { href: "/sponsors", label: "Sponsors" },
      { href: "/contact", label: "Contact" },
    ],
    quickLinks: [
      { href: "/conference", label: "Conference" },
      { href: "/submission", label: "Submission" },
      { href: "/gallery", label: "Gallery" },
      { href: "/account", label: "My Account" },
    ],
    resources: [
      { href: "/register", label: "Register" },
      { href: "/policies", label: "Policies" },
      { href: "/faq", label: "FAQs" },
      { href: "/admin", label: "Admin" },
    ],
    copyright: "© 2027 GES Entrepreneurship Cell",
  },

  pages: {
    privacy: {
      title: "Privacy Policy",
      summary:
        "How we collect, process, store, and honour data export/deletion requests for participants.",
      sections: [
        {
          heading: "1. Data We Collect",
          body: "We collect only the personal information you explicitly provide during account creation, event registration, paper submission, or contact enquiries.",
        },
        {
          heading: "2. Purpose & Legal Basis",
          body: "Your data is processed solely to administer GES 2027 and the Entrepreneurship and Product Innovation Conference, issue receipts and submission updates, and maintain event safety.",
        },
        {
          heading: "3. Payment Security",
          body: "Card and UPI payment credentials are handled exclusively by our PCI-DSS compliant payment gateway (Razorpay). No card numbers are stored on our servers.",
        },
        {
          heading: "4. Data Retention & Your Rights",
          body: "You may request a copy (JSON/CSV export) or permanent deletion of your personal data at any time by contacting the Secretariat at satakshi@ecell-iitkgp.in.",
        },
      ],
    },
    blog: {
      title: "Updates",
      description:
        "[Placeholder — No blog posts were published on the source GES site.]",
    },
    login: {
      title: "Login",
      description:
        "Sign in to your GES 2027 account (authentication provider can be connected here).",
    },
    signup: {
      title: "Sign Up",
      description:
        "Create your GES 2027 account (registration can be connected to your auth provider).",
    },
  },
} as const;
