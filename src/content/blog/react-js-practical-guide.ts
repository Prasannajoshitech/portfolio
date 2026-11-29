import type { BlogPost } from "./index";

export const reactJsPracticalGuide: BlogPost = {
  slug: "react-js-practical-guide",
  title: "React.js: A Practical Guide From Folder Structure to Forms",
  description:
    "Pillar guide to React.js for production apps: structure, TypeScript, re-renders, forms, and performance. Written by a software engineer in Nepal.",
  excerpt:
    "A map of the React topics I write about most: structure, TypeScript components, re-renders, accessible forms, and motion that does not hurt LCP.",
  coverImage: "/blog/covers/react-folder-structure.svg",
  coverAlt: "Cover graphic for React.js practical guide",
  tags: ["React", "TypeScript", "Frontend"],
  datePublished: "2026-03-22",
  dateModified: "2026-03-22",
  readingTimeMinutes: 8,
  tldr: "React skill is not memorizing every API. It is structuring apps, typing props, controlling re-renders, building accessible forms, and shipping performance basics. Use the cluster posts below as deep dives.",
  content: `## Why another React overview

React.js is still the default UI library for many product teams. This pillar ties together the posts I keep pointing people to when they ask how to get productive without drowning in abstractions.

I write these as a [software engineer in Nepal](/) shipping React and Next.js at work, not as a course syllabus.

## Cluster: structure and types

- [Building a scalable folder structure for React apps](/blog/scalable-react-folder-structure)
- [React + TypeScript: patterns for cleaner components](/blog/react-typescript-cleaner-components)

## Cluster: performance and correctness

- [Debugging React re-renders](/blog/debugging-react-rerenders)
- [Core Web Vitals checklist](/blog/core-web-vitals-checklist)

## Cluster: UI quality

- [Accessible React forms](/blog/accessible-react-forms)
- [Framer Motion production patterns](/blog/framer-motion-production-patterns)
- [Tailwind design systems](/blog/tailwind-design-systems)

## Choosing a meta-framework

When the question is Vite vs Next, read [Next.js vs Vite: how I choose](/blog/nextjs-vs-vite-choosing).

## Working together

If you need a [React developer in Nepal](/services/frontend-development) for a product UI, or a [MERN developer in Nepal](/services/mern-developer) when APIs join the party, start with a free consultation from the [home page](/).
`,
};
