export const siteConfig = {
  name: "BuilderAutomate",
  tagline: "Automate Your Build. Save 40+ Hours a Month.",
  description:
    "The #1 resource for construction professionals who want to automate tedious workflows with Power Automate, AI, and modern tools.",
  url: "https://builderautomate.com",

  nav: {
    links: [
      { label: "Home", href: "/" },
      { label: "Blog", href: "/blog" },
      { label: "Tools", href: "/tools" },
      { label: "About", href: "/about" },
    ],
  },

  footer: {
    tagline: "Helping construction professionals automate their way to efficiency.",
    sections: [
      {
        title: "Resources",
        links: [
          { label: "Blog", href: "/blog" },
          { label: "Tools Comparison", href: "/tools" },
          { label: "About", href: "/about" },
        ],
      },
      {
        title: "Categories",
        links: [
          { label: "Power Automate", href: "/blog?category=power-automate" },
          { label: "AI & Automation", href: "/blog?category=ai-automation" },
          { label: "Guides", href: "/blog?category=guides" },
        ],
      },
    ],
  },

  social: {
    linkedin: "https://linkedin.com/in/builderautomate",
    twitter: "https://twitter.com/builderautomate",
    youtube: "https://youtube.com/@builderautomate",
  },

  stats: [
    { label: "In-Depth Guides", value: "10+" },
    { label: "Hours Saved / Month", value: "40+" },
    { label: "Construction Pros", value: "5,000+" },
  ],

  tools: [
    {
      name: "Procore",
      description:
        "Enterprise construction management platform with project management, financials, and field productivity tools.",
      priceRange: "$375+/mo",
      category: "Project Management",
      affiliateUrl: "https://affiliate.example.com/procore",
    },
    {
      name: "Buildxact",
      description:
        "Estimating and job management software built specifically for residential builders.",
      priceRange: "$149+/mo",
      category: "Estimating",
      affiliateUrl: "https://affiliate.example.com/buildxact",
    },
    {
      name: "Monday.com",
      description:
        "Flexible work management platform that adapts to construction workflows with customizable boards.",
      priceRange: "$8+/seat/mo",
      category: "Work Management",
      affiliateUrl: "https://affiliate.example.com/monday",
    },
    {
      name: "Microsoft Power Automate",
      description:
        "Low-code automation platform that connects hundreds of services and automates repetitive tasks.",
      priceRange: "$15+/user/mo",
      category: "Automation",
      affiliateUrl: "https://affiliate.example.com/power-automate",
    },
    {
      name: "Zapier",
      description:
        "No-code automation tool that connects 6,000+ apps with simple trigger-action workflows.",
      priceRange: "$19.99+/mo",
      category: "Automation",
      affiliateUrl: "https://affiliate.example.com/zapier",
    },
    {
      name: "Make (Integromat)",
      description:
        "Visual automation platform with advanced branching logic and data transformation capabilities.",
      priceRange: "$9+/mo",
      category: "Automation",
      affiliateUrl: "https://affiliate.example.com/make",
    },
    {
      name: "PlanGrid",
      description:
        "Construction productivity software for blueprint management, punch lists, and field reports.",
      priceRange: "$39+/user/mo",
      category: "Field Management",
      affiliateUrl: "https://affiliate.example.com/plangrid",
    },
    {
      name: "Fieldwire",
      description:
        "Task management platform designed for construction field teams with real-time collaboration.",
      priceRange: "$39+/user/mo",
      category: "Field Management",
      affiliateUrl: "https://affiliate.example.com/fieldwire",
    },
    {
      name: "CoConstruct",
      description:
        "All-in-one construction management for custom builders and remodelers with client portal.",
      priceRange: "$99+/mo",
      category: "Builder Management",
      affiliateUrl: "https://affiliate.example.com/coconstruct",
    },
    {
      name: "Buildertrend",
      description:
        "Cloud-based construction project management for home builders, remodelers, and contractors.",
      priceRange: "$199+/mo",
      category: "Project Management",
      affiliateUrl: "https://affiliate.example.com/buildertrend",
    },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
