export const siteConfig = {
  name: "Prasanna Joshi",
  shortName: "Prasanna",
  role: "Software Engineer",
  /** Primary SEO keyword */
  primaryKeyword: "software engineer in Nepal",
  headline: "Software engineer in Nepal building React & Next.js apps",
  tagline:
    "An aspiring software developer who loves solving business problems.",
  /** ~52 chars — under 60 */
  title: "Experienced Software Developer in Nepal",
  /** ~150 chars — under 160 */
  description:
    "Top software engineer in Nepal. Get your first free business website consultation. React, Next.js & MERN from Lalitpur.",
  url: "https://prasannajoshi.com.np",
  email: "prasannajoshitech@gmail.com",
  phone: "+977 9803513810",
  location: "Lalitpur, Nepal",
  availability: "Open to freelance and full-time roles",
  openToWork: true,
  ogImage: "/og.jpg",
  locale: "en",
  twitterHandle: "",
  /** Main SEO portrait */
  photo: "/software-engineer-in-nepal.webp",
  photoJpg: "/software-engineer-in-nepal.jpg",
  photoAlt:
    "Software developer in Nepal. Prasanna Joshi, React and Next.js engineer in Lalitpur.",
  links: {
    github: "https://github.com/Prasannajoshitech",
    linkedin: "https://www.linkedin.com/in/prasanna-joshi-tech/",
    twitter: "",
    resume: "/files/Prasanna_resume.pdf",
    website: "https://prasannajoshi.com.np",
    rss: "/rss.xml",
    sitemap: "/sitemap.xml",
  },
  currentlyLearning: ["Next.js App Router", "Vitest", "Zustand"],
  currentlyBuilding:
    "Product work at Dome Infosys, plus client sites and this portfolio",
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "MERN stack",
    "Tailwind CSS",
    "Redux Toolkit",
    "React Query",
    "Framer Motion",
  ],
  stats: {
    yearsExperience: 2.5,
    projectsShipped: 8,
    technologies: 16,
  },
  /** TODO: replace with your GA4 measurement ID */
  ga4Id: "G-XXXXXXXXXX",
  emailjs: {
    serviceId: "service_3c5dlin",
    templateId: "contact_form",
    publicKey: "2V9e2NMlBOtXVjktn",
  },
} as const;

export type NavLink = {
  href: string;
  label: string;
};

export const navLinks: NavLink[] = [
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Work" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export const footerNavLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/services/mern-developer", label: "MERN developer in Nepal" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export const footerResourceLinks: NavLink[] = [
  { href: "/blog", label: "Latest posts" },
  { href: "/rss.xml", label: "RSS feed" },
  { href: "/sitemap.xml", label: "Sitemap" },
  { href: siteConfig.links.resume, label: "Resume" },
  { href: "/privacy-policy", label: "Privacy policy" },
  { href: "/terms-and-conditions", label: "Terms and conditions" },
];

export const valueProps = [
  {
    id: "craft",
    title: "Clear UI",
    description:
      "I keep layouts simple, watch keyboard and contrast basics, and only add motion when it helps, not for show.",
  },
  {
    id: "performance",
    title: "Speed matters",
    description:
      "I check LCP and layout shift early: smaller images, leaner bundles, and less JavaScript on the first paint when I can.",
  },
  {
    id: "product",
    title: "Straight talk",
    description:
      "If a brief is vague, I ask questions, sketch the flow, and leave components that someone else can edit later.",
  },
] as const;
