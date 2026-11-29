export type ServicePage = {
  slug: string;
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  linkText: string;
  sections: { h2: string; h3?: string[]; body: string[] }[];
};

export const servicesHub = {
  metaTitle: "Software Development Services in Nepal | Prasanna",
  metaDescription:
    "Frontend, MERN, and full-stack software development in Nepal. Free business website consultation with a software engineer in Lalitpur.",
  h1: "Software development services in Nepal",
};

export const servicesData: ServicePage[] = [
  {
    slug: "software-development",
    title: "Software Development",
    h1: "Software development in Nepal",
    metaTitle: "Software Development in Nepal | Prasanna Joshi",
    metaDescription:
      "Custom software development in Nepal with React, Next.js, and Node. Work with a software engineer in Nepal for product and business sites.",
    summary:
      "End-to-end web software for businesses that need a clear UI and maintainable code.",
    linkText: "developer in Nepal",
    sections: [
      {
        h2: "What software development covers",
        h3: ["Product sites", "Internal tools"],
        body: [
          "As a software engineer in Nepal, I help teams turn briefs into working web apps: marketing sites, portals, and admin tools. The goal is always the same: something a real user can finish on a phone, and something another developer can extend without reverse-engineering your intent.",
          "Stack choices stay practical: React or Next.js on the front, APIs when you need them, and TypeScript when the project will grow. I avoid trendy libraries that do not earn their keep, and I document decisions that matter for handoff.",
          "Typical deliverables include public marketing pages with solid SEO basics, authenticated dashboards, booking or inquiry flows, and content that editors can update without opening a pull request for every copy tweak.",
        ],
      },
      {
        h2: "Why hire a software expert in Nepal",
        body: [
          "Local collaboration, clear English communication, and delivery habits from real client work across e-commerce, healthcare, and public sites. Time-zone overlap with South Asia and evening availability for remote teams abroad makes iteration faster than handing a brief to a faceless agency queue.",
          "You also get a free first consultation to scope whether a simple site or a fuller product is the right next step. Many businesses only need a clear brochure plus contact; others need listings, chat, or admin tooling from day one. Naming that difference early saves budget.",
        ],
      },
      {
        h2: "Related services",
        body: [
          "Need UI-focused work? See frontend development. Building an API-backed product? Look at MERN developer in Nepal or full-stack development. For a broader introduction to who I am and what I have shipped, start on the software engineer in Nepal home page.",
        ],
      },
    ],
  },
  {
    slug: "frontend-development",
    title: "Frontend Development",
    h1: "Frontend development in Nepal",
    metaTitle: "Frontend Development in Nepal | React Specialist",
    metaDescription:
      "Frontend development in Nepal with React, Next.js, and TypeScript. Hire a React developer in Nepal for fast, accessible interfaces.",
    summary:
      "Interfaces that load quickly, read clearly on mobile, and stay easy to extend.",
    linkText: "React developer in Nepal",
    sections: [
      {
        h2: "React developer in Nepal for real products",
        h3: ["Component systems", "Performance"],
        body: [
          "I build frontend apps with React, Next.js, Tailwind, and typed forms, using patterns from Jobscater, Dubai Approvals, and other live sites. As a React developer in Nepal, I care about readable components, stable props, and forms that work with a keyboard.",
          "Performance basics (images, code splitting, Core Web Vitals) are part of the work, not an afterthought. If a hero image is the LCP candidate, we optimize format and dimensions before we add animation. Motion stays optional when prefers-reduced-motion is on.",
          "Design handoff is collaborative: I can work from Figma, tighten spacing and type scales, and leave a small set of reusable UI pieces so the next feature does not invent a new button every time.",
        ],
      },
      {
        h2: "When frontend-only is enough",
        body: [
          "If your backend already exists, a software engineer in Nepal focused on UI can ship screens, design systems, and SEO-friendly pages without rebuilding everything. That is often the right call for marketing sites, content-heavy pages, and admin UIs that sit on a stable API.",
          "When you later need MongoDB and Node in the same engagement, the MERN developer in Nepal service page explains how I connect those layers without rewriting the frontend from scratch.",
        ],
      },
    ],
  },
  {
    slug: "mern-developer",
    title: "MERN Development",
    h1: "MERN developer in Nepal",
    metaTitle: "MERN Developer in Nepal | MongoDB React Node",
    metaDescription:
      "Hire a MERN developer in Nepal for MongoDB, Express, React, and Node apps. Product features, APIs, and admin dashboards.",
    summary:
      "MongoDB, Express, React, and Node when your product needs a full JavaScript stack.",
    linkText: "MERN developer in Nepal",
    sections: [
      {
        h2: "MERN stack for business apps",
        h3: ["APIs", "Dashboards", "Auth flows"],
        body: [
          "As a MERN developer in Nepal, I connect React UIs to Node APIs and MongoDB when the product needs accounts, listings, or admin workflows. One language across the stack keeps hiring and onboarding simpler for small teams.",
          "Projects like job portals and HR tools benefit from clear API contracts, validation at the boundary, and dashboards that do not collapse on small screens. Express routes stay thin; business rules live where you can test them.",
          "Auth, roles, and file uploads are common asks. I scope them explicitly so security defaults are intentional, not copied from a random tutorial the night before launch.",
        ],
      },
      {
        h2: "Work with a software engineer in Nepal",
        body: [
          "You get scoped milestones, TypeScript where it helps, and documentation so the next developer is not guessing. Status updates stay short and concrete: what shipped, what is blocked, what is next.",
          "Start with a free consultation if you are comparing frontend-only vs full MERN delivery. Sometimes a static site plus a form is enough; sometimes you need a developer in Nepal who can own the API and the UI together.",
        ],
      },
    ],
  },
  {
    slug: "full-stack-development",
    title: "Full Stack Development",
    h1: "Full stack development in Nepal",
    metaTitle: "Full Stack Development in Nepal | Prasanna",
    metaDescription:
      "Full stack development in Nepal: UI, APIs, and data. Partner with a software expert in Nepal for end-to-end web products.",
    summary:
      "UI plus APIs and data when you need one person to own the feature end to end.",
    linkText: "software expert in Nepal",
    sections: [
      {
        h2: "Full stack delivery that stays clear",
        h3: ["Planning", "Shipping"],
        body: [
          "Full stack does not mean doing everything at once. It means owning a vertical slice (screen, API, and data) so users see progress sooner. As a software expert in Nepal, I cut scope aggressively on the first release and leave room for the second.",
          "I work as a software engineer in Nepal who can partner with designers and backend teams, or carry a smaller product alone. Communication stays in plain language: risks, estimates, and what “done” means for each milestone.",
        ],
      },
      {
        h2: "Next steps",
        body: [
          "Browse projects, read the blog, or book a free business website consultation from the contact section on the home page. If MERN is the right label for your stack, the mern-developer service page is the direct path; if you only need UI, start with frontend development.",
        ],
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServicePage | undefined {
  return servicesData.find((s) => s.slug === slug);
}
