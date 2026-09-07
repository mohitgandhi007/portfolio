export const SITE_CONFIG = {
  name: "Mohit Gandhi",
  title: "Computer Science @ VIT Vellore • Aspiring Quantum Researcher",
  description:
    "Personal notebook, published patent, and research home of Mohit Gandhi—Computer Science undergraduate at VIT Vellore exploring quantum computing, simulation, and post-quantum cryptography.",
  url: "https://mohitgandhi.dev",
  ogImage: "https://mohitgandhi.dev/og.png",
  author: {
    name: "Mohit Gandhi",
    url: "https://mohitgandhi.dev",
    twitter: "@mohitgandhi",
    github: "https://github.com/mohitgandhi007",
    linkedin: "https://www.linkedin.com/in/mohit-gandhi-aa8958392/",
  },
  keywords: [
    "Mohit Gandhi",
    "Quantum Computing",
    "Quantum Information",
    "Post Quantum Cryptography",
    "Quantum Simulation",
    "Kyber KEM",
    "VIT Vellore",
    "Computer Science",
  ],
  links: {
    github: "https://github.com/mohitgandhi007",
    twitter: "https://twitter.com/mohitgandhi",
    linkedin: "https://www.linkedin.com/in/mohit-gandhi-aa8958392/",
    email: "mailto:mohit.priyajgandhi2025@gmail.com",
  },
} as const;

export type SiteConfig = typeof SITE_CONFIG;
