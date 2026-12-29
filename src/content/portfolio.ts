export interface NavItem {
  label: string;
  href: string;
}

export interface ProjectItem {
  id: string;
  frameCode: string;
  title: string;
  category: string;
  tools: string[];
  summary: string;
  href: string;
  linkLabel: string;
  isFigmaLink: boolean;
  /** Preview theme for the typographic/artboard card before real screenshots are added */
  preview: {
    surface: string;
    ink: string;
    accent: string;
    muted: string;
    tag: string;
    layout: "training" | "solar" | "sustain" | "fashion" | "energy";
    dimensions: string;
  };
  /** Optional local screenshot path under /public/images/work/... */
  image?: string;
}

export interface CompactProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  tools: string;
  href: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  shortLabel: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  year: string;
  program: string;
  institution: string;
}

export interface ContactLink {
  label: string;
  value: string;
  href: string;
  external?: boolean;
}

export const portfolio = {
  siteUrl: "https://sruthisuresh.vercel.app",
  meta: {
    title: "Sruthi Suresh — UI/UX Designer | Website & Digital Experience Design",
    description:
      "UI/UX designer from Kochi with 1+ year of professional experience and contributions to 15+ website projects across e-commerce, corporate, education, finance, and services.",
    keywords: [
      "Sruthi Suresh",
      "UI/UX Designer",
      "Kochi",
      "Website Design",
      "Figma",
      "Digital Experience Design",
      "Responsive Design",
      "Portfolio",
    ],
  },

  nav: [
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavItem[],

  hero: {
    frameLabel: "Frame 01 · The designer",
    name: "Sruthi Suresh",
    title: "UI/UX Designer | Website & Digital Experience Design",
    headline: "I turn requirements into websites people find easy to use.",
    subline:
      "UI/UX designer from Kochi with 1+ year of professional experience and contributions to 15+ website projects.",
    primaryCta: {
      label: "View my work",
      href: "#work",
    },
    secondaryCta: {
      label: "Download resume",
      href: "/resume.pdf",
    },
    portrait: {
      src: "/images/sruthi-portrait.jpeg",
      alt: "Portrait of Sruthi Suresh, UI/UX Designer based in Kochi",
      caption: "Frame 01 · The designer",
      dimensions: "1024 × 1270",
    },
  },

  ribbon:
    "Website UI/UX · Responsive Layouts · Wireframes & Flows · Prototypes · Developer Handoff · Figma · WordPress",

  about: {
    frameLabel: "Frame 01.B · Overview",
    heading: "About",
    copy: "UI/UX Designer creating modern, responsive and user-friendly experiences for websites and mobile interfaces. Independently manages complete website design projects: requirements, content structure, wireframes, visual design, prototypes, responsive layouts and developer handoff.",
    sectorsLabel: "Sectors",
    sectors: ["E-commerce", "Corporate", "Education", "Finance", "Services"],
  },

  selectedWork: {
    frameLabel: "Frame 02 · Selected work",
    heading: "Selected work",
    subheading: "Live websites and Figma explorations across energy, education, sustainability, and retail.",
    items: [
      {
        id: "sdxprt",
        frameCode: "01",
        title: "SDXPRT",
        category: "Training institution",
        tools: ["Figma", "WordPress"],
        summary:
          "Professional website presenting services through a clean layout and intuitive navigation. Designed and developed.",
        href: "https://sdxprt.com/",
        linkLabel: "Visit live site",
        isFigmaLink: false,
        preview: {
          surface: "#0f172a",
          ink: "#f8fafc",
          accent: "#ffd21f",
          muted: "#94a3b8",
          tag: "TRAINING & CERTIFICATION",
          layout: "training",
          dimensions: "1440 × 900",
        },
      },
      {
        id: "tata-power-solar",
        frameCode: "02",
        title: "TATA Power Solar",
        category: "Solar energy website",
        tools: ["Figma"],
        summary:
          "Eco-friendly, vibrant design showcasing solar products, services and projects.",
        href: "https://www.figma.com/design/pccdaVCle9FVsxRNg3hgfe/works---tapclone?node-id=6-7&t=93RlzWIKviE3x3xC-1",
        linkLabel: "View Figma file",
        isFigmaLink: true,
        preview: {
          surface: "#124e2d",
          ink: "#f4fbf5",
          accent: "#ffd21f",
          muted: "#b7dfc3",
          tag: "CLEAN ENERGY · CONCEPT",
          layout: "solar",
          dimensions: "1440 × 900",
        },
      },
      {
        id: "sarv-sustain",
        frameCode: "03",
        title: "Sarv Sustain",
        category: "Environmental consultancy",
        tools: ["Figma"],
        summary:
          "Nature-inspired visuals and clean layouts highlighting core services.",
        href: "https://www.sarvsustain.com/",
        linkLabel: "Visit live site",
        isFigmaLink: false,
        preview: {
          surface: "#e6efe8",
          ink: "#153226",
          accent: "#2d6a4f",
          muted: "#4d6b5b",
          tag: "SUSTAINABILITY ADVISORY",
          layout: "sustain",
          dimensions: "1440 × 900",
        },
      },
      {
        id: "kloth",
        frameCode: "04",
        title: "Kloth",
        category: "Fashion e-commerce",
        tools: ["Figma"],
        summary:
          "Elegant layouts, refined typography and engaging product displays.",
        href: "https://www.klothonline.com/shop/",
        linkLabel: "Visit live site",
        isFigmaLink: false,
        preview: {
          surface: "#f5efe9",
          ink: "#1f1916",
          accent: "#1b2fd1",
          muted: "#6e625b",
          tag: "APPAREL STOREFRONT",
          layout: "fashion",
          dimensions: "1440 × 900",
        },
      },
      {
        id: "enegix-gas",
        frameCode: "05",
        title: "Enegix Gas",
        category: "Energy solutions",
        tools: ["Figma"],
        summary:
          "Strong typography and structured presentation of energy solutions.",
        href: "https://enegixgas.com/",
        linkLabel: "Visit live site",
        isFigmaLink: false,
        preview: {
          surface: "#1b2fd1",
          ink: "#ffffff",
          accent: "#ffd21f",
          muted: "#c7d2fe",
          tag: "INDUSTRIAL ENERGY",
          layout: "energy",
          dimensions: "1440 × 900",
        },
      },

      // Additional projects can be added here//
      
      {
        id: "aralia",
        frameCode: "06",
        title: "Aralia",
        category: "Fashion e-commerce",
        tools: ["Figma"],
        summary:
          "A polished fashion storefront concept with a clear product presentation and streamlined shopping experience.",
        href: "https://www.araliawears.com/",
        linkLabel: "Visit live site",
        isFigmaLink: false,
        preview: {
          surface: "#f5efe9",
          ink: "#1f1916",
          accent: "#1b2fd1",
          muted: "#6e625b",
          tag: "APPAREL STOREFRONT",
          layout: "fashion",
          dimensions: "1440 × 900",
        },
      },
      {
        id: "msquard",
        frameCode: "07",
        title: "Msquard",
        category: "UI/UX design",
        tools: ["Figma"],
        summary:
          "A modern interface exploration shaped around clear hierarchy, engaging layouts and focused user flows.",
        href: "https://www.figma.com/proto/orBUwBvkUYNMtwUaNau6Oz/Sruthi-FigMa--Works?page-id=14780%3A4386&node-id=14844-1630&viewport=485%2C-473%2C0.04&t=UlTNP0p3wA2uIlr5-1&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=14844%3A4773",
        linkLabel: "View Figma prototype",
        isFigmaLink: true,
        preview: {
          surface: "#1b2fd1",
          ink: "#ffffff",
          accent: "#ffd21f",
          muted: "#c7d2fe",
          tag: "DIGITAL EXPERIENCE",
          layout: "energy",
          dimensions: "1440 × 900",
        },
      },
      {
        id: "freezeech",
        frameCode: "08",
        title: "Freezeech",
        category: "Industrial website",
        tools: ["Figma"],
        summary:
          "A structured industrial website prototype presenting solutions and services with a clean, confident visual system.",
        href: "https://www.figma.com/proto/orBUwBvkUYNMtwUaNau6Oz/Sruthi-FigMa--Works?node-id=15170-642&viewport=717%2C-1553%2C0.03&t=1S6rYFluQbBVWpah-1&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=14989%3A1559&page-id=14939%3A8676",
        linkLabel: "View Figma prototype",
        isFigmaLink: true,
        preview: {
          surface: "#0f172a",
          ink: "#f8fafc",
          accent: "#ffd21f",
          muted: "#94a3b8",
          tag: "INDUSTRIAL SOLUTIONS",
          layout: "training",
          dimensions: "1440 × 900",
        },
      },
    ] satisfies ProjectItem[],
  },

  moreWork: {
    frameLabel: "Frame 03 · More work",
    heading: "More work",
    subheading: "Additional website UI/UX projects designed in Figma.",
    items: [
      {
        id: "comacon",
        index: "01",
        title: "Comacon",
        subtitle: "Website UI/UX",
        tools: "Figma",
        href: "https://www.comacon.ae/",
      },
      {
        id: "cas-college",
        index: "02",
        title: "CAS College",
        subtitle: "Website UI/UX",
        tools: "Figma",
        href: "https://www.caskozhikode.org/",
      },
      {
        id: "reliant",
        index: "03",
        title: "Reliant",
        subtitle: "Website UI/UX",
        tools: "Figma",
        href: "https://www.reliantelevators.com/",
      },
      {
        id: "metafab",
        index: "04",
        title: "Metafab",
        subtitle: "Website UI/UX",
        tools: "Figma",
        href: "https://www.metafab.in/",
      },
      {
        id: "blue-peak",
        index: "05",
        title: "Blue Peak",
        subtitle: "Website UI/UX",
        tools: "Figma",
        href: "https://www.bluepeakglob.com/",
      },
      {
        id: "areva",
        index: "06",
        title: "Areva",
        subtitle: "Website UI/UX",
        tools: "Figma",
        href: "https://www.arevabeverages.com/",
      },
      {
        id: "aralia",
        index: "07",
        title: "Aralia",
        subtitle: "Fashion e-commerce",
        tools: "Figma",
        href: "https://www.araliawears.com/",
      },
      {
        id: "msquard",
        index: "08",
        title: "Msquard",
        subtitle: "UI/UX",
        tools: "Figma",
        href: "https://www.figma.com/proto/orBUwBvkUYNMtwUaNau6Oz/Sruthi-FigMa--Works?page-id=14780%3A4386&node-id=14844-1630&viewport=485%2C-473%2C0.04&t=UlTNP0p3wA2uIlr5-1&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=14844%3A4773",
      },
      {
        id: "freezeech",
        index: "09",
        title: "Freezeech",
        subtitle: "Website UI/UX",
        tools: "Figma",
        href: "https://www.figma.com/proto/orBUwBvkUYNMtwUaNau6Oz/Sruthi-FigMa--Works?node-id=15170-642&viewport=717%2C-1553%2C0.03&t=1S6rYFluQbBVWpah-1&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=14989%3A1559&page-id=14939%3A8676",
      },
    ] satisfies CompactProject[],
  },

  process: {
    frameLabel: "Frame 04 · Design process",
    heading: "Design process",
    subheading: "A structured path from initial requirements to developer-ready handoff.",
    steps: [
      {
        number: "01",
        title: "Requirement understanding",
        shortLabel: "Discover",
      },
      {
        number: "02",
        title: "Content and page structure",
        shortLabel: "Structure",
      },
      {
        number: "03",
        title: "User flows and wireframes",
        shortLabel: "Wireframe",
      },
      {
        number: "04",
        title: "High-fidelity UI",
        shortLabel: "Visual UI",
      },
      {
        number: "05",
        title: "Responsive design",
        shortLabel: "Responsive",
      },
      {
        number: "06",
        title: "Prototype and developer handoff",
        shortLabel: "Handoff",
      },
    ] satisfies ProcessStep[],
  },

  experience: {
    frameLabel: "Frame 05 · Experience",
    heading: "Experience",
    items: [
      {
        period: "Jul 2025 – Present",
        role: "UI Designer",
        company: "Tapclone",
        location: "Kochi",
        highlights: [
          "Delivers responsive websites for e-commerce, corporate, education, finance and service businesses",
          "Manages projects from client requirements to polished UI",
          "Creates page structures, user flows, wireframes and desktop, tablet and mobile layouts",
          "Builds reusable components, prototypes and developer-ready handoffs",
        ],
      },
      {
        period: "2024",
        role: "UI/UX Designer",
        company: "SMEC Labs",
        location: "Kochi",
        highlights: [
          "Designed responsive interfaces for websites and digital platforms and worked with developers to implement them",
        ],
      },
      {
        period: "2024",
        role: "UI/UX Designer Intern",
        company: "The Coding Cult",
        location: "Remote / Hyderabad",
        highlights: [
          "Designed mobile app screens, wireframes, prototypes and high-fidelity UI in Figma",
        ],
      },
      {
        period: "2024",
        role: "WordPress Developer Intern",
        company: "SMEC Labs",
        location: "Kochi",
        highlights: [
          "Built and customized responsive WordPress sites using HTML and CSS",
        ],
      },
    ] satisfies ExperienceItem[],
  },

  skills: {
    frameLabel: "Frame 06 · Skills & tools",
    heading: "Skills & tools",
    groups: [
      {
        category: "UX and product",
        items: [
          "Requirement understanding",
          "User flows",
          "Information architecture",
          "Wireframing",
          "Prototyping",
          "Interaction design",
        ],
      },
      {
        category: "UI and visual",
        items: [
          "High-fidelity UI",
          "Visual hierarchy",
          "Typography",
          "Color systems",
          "Design consistency",
        ],
      },
      {
        category: "Web",
        items: ["Website design", "Responsive layouts", "Developer handoff"],
      },
      {
        category: "Tools",
        items: ["Figma", "Adobe Photoshop", "Canva", "AI design tools"],
      },
      {
        category: "Technical",
        items: ["WordPress", "HTML5", "CSS3"],
      },
    ] satisfies SkillGroup[],
  },

  education: {
    frameLabel: "Frame 07 · Education & languages",
    heading: "Education",
    items: [
      {
        year: "2024",
        program: "Python Full Stack Development",
        institution: "SMEC Labs, Kaloor",
      },
      {
        year: "2011",
        program: "Bachelor of Computer Applications",
        institution: "Union Christian College, Aluva, MG University",
      },
    ] satisfies EducationItem[],
    languagesLabel: "Languages",
    languages: ["English", "Malayalam"],
  },

  contact: {
    frameLabel: "Frame 08 · Contact",
    heading: "Have a website in mind? Let's design it.",
    email: "sruthi1000@gmail.com",
    phone: "+91 90481 33580",
    phoneHref: "tel:+919048133580",
    location: "Kochi, Kerala, India",
    links: [
      {
        label: "Email",
        value: "sruthi1000@gmail.com",
        href: "mailto:sruthi1000@gmail.com",
      },
      {
        label: "Phone",
        value: "+91 90481 33580",
        href: "tel:+919048133580",
      },
      {
        label: "Behance",
        value: "behance.net/sruthivinod2",
        href: "https://www.behance.net/sruthivinod2",
        external: true,
      },
      {
        label: "LinkedIn",
        value: "linkedin.com/in/sruthi-suresh6590",
        href: "https://www.linkedin.com/in/sruthi-suresh6590",
        external: true,
      },
    ] satisfies ContactLink[],
  },
} as const;
