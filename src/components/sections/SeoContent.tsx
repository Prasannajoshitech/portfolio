import { Link } from "react-router-dom";
import { siteConfig } from "../../data/site";
import { servicesData } from "../../data/services";
import Container from "../ui/Container";
import Reveal from "../Reveal";

/**
 * Long-form SEO body for the homepage (~1200–2000 words when combined with
 * other home sections). Keeps keyword phrases natural and linkable.
 */
export default function SeoContent() {
  return (
    <section
      id="software-engineer-nepal"
      aria-labelledby="seo-h2-why"
      className="border-t border-border py-16 sm:py-20"
    >
      <Container size="prose">
        <Reveal>
          <h2
            id="seo-h2-why"
            className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
          >
            Why businesses hire a software engineer in Nepal
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Companies in Nepal and remote teams abroad need web apps that load
            quickly, work on phones, and do not fall apart when a new feature
            ships. I am{" "}
            <strong className="font-medium text-ink">{siteConfig.name}</strong>,
            a software engineer in Nepal based in {siteConfig.location}, with
            about 2.5 years building JavaScript products in React and Next.js.
            Right now I work as a Software Engineer at Dome Infosys, and I also
            take selected freelance projects when a business needs a clear
            website or product UI.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted">
            If you are searching for a software expert in Nepal who can explain
            trade-offs without jargon, that is the space I work in: practical
            frontend and MERN delivery, honest scoping, and a free first
            business website consultation so you know whether you need a
            brochure site, a portal, or something in between.
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Software expert in Nepal for React and Next.js products
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Most of my shipped work lives in the browser: job portals with
            chat and scheduling, service businesses with appointments and SEO
            pages, clinic sites, government information sites, and HR admin
            tools. The common thread is React or Next.js, TypeScript when the
            codebase will grow, and Tailwind or MUI for UI speed.
          </p>
          <h3 className="mt-8 text-lg font-semibold text-ink">
            What a typical engagement looks like
          </h3>
          <p className="mt-3 text-base leading-relaxed text-muted">
            We start with goals and constraints: budget, timeline, and whether
            you already have designs or APIs. Then I propose a thin first
            release: the pages or flows that prove value. After that, we
            iterate. You always know what is in the next milestone. For larger
            products I collaborate with designers and backend engineers; for
            smaller ones I can own the slice as a developer in Nepal who ships
            UI and API pieces together.
          </p>
          <h3 className="mt-8 text-lg font-semibold text-ink">
            Free business website consultation
          </h3>
          <p className="mt-3 text-base leading-relaxed text-muted">
            New businesses often overbuild. In a short call I help you decide
            what to launch first: static marketing pages, a booking flow, or a
            fuller app. No pressure to hire; the goal is clarity. Reach out
            from the{" "}
            <Link to="/#contact" className="link-underline text-ink">
              contact section
            </Link>{" "}
            when you are ready.
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Frontend, MERN, and full stack services
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Not every project needs the same shape of help. Use these service
            pages to see how I approach each lane, and to find the right page if
            you arrived here from search.
          </p>
          <ul className="mt-6 space-y-4">
            {servicesData.map((service) => (
              <li key={service.slug}>
                <h3 className="text-lg font-semibold text-ink">
                  <Link
                    to={`/services/${service.slug}`}
                    className="link-underline"
                  >
                    {service.linkText}
                  </Link>
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {service.summary}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-base leading-relaxed text-muted">
            Looking specifically for a{" "}
            <Link
              to="/services/mern-developer"
              className="link-underline text-ink"
            >
              MERN developer in Nepal
            </Link>
            , a{" "}
            <Link
              to="/services/frontend-development"
              className="link-underline text-ink"
            >
              React developer in Nepal
            </Link>
            , or broader{" "}
            <Link
              to="/services/software-development"
              className="link-underline text-ink"
            >
              software development in Nepal
            </Link>
            ? Those pages go deeper. The hub for all offerings is{" "}
            <Link to="/services" className="link-underline text-ink">
              software development services
            </Link>
            .
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Projects that show how a developer in Nepal ships
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Portfolio screenshots only help if you can see the problem they
            solved. On{" "}
            <Link to="/projects" className="link-underline text-ink">
              the projects page
            </Link>{" "}
            you will find Jobscater (listings, chat, scheduling), Dubai
            Approvals (services and appointments), Pizza World (ordering),
            Vatsalya (clinic site), ERC Nepal (public commission site with
            i18n), and GladStone (HR admin). Each card links to a live URL and,
            where useful, a short case breakdown.
          </p>
          <h3 className="mt-8 text-lg font-semibold text-ink">
            Stack habits that keep work maintainable
          </h3>
          <p className="mt-3 text-base leading-relaxed text-muted">
            I prefer typed forms (Formik/Yup or similar), React Query or RTK
            Query for server state, Framer Motion only when motion clarifies
            the UI, and Vitest when regressions would be expensive. That is the
            same toolkit on my resume and in the skills section above, not a
            marketing list of every library I have ever touched.
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Learning in public as a software engineer in Nepal
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            The{" "}
            <Link to="/blog" className="link-underline text-ink">
              blog
            </Link>{" "}
            is where I write about React patterns, performance, accessibility,
            and career questions like how much developers earn. Pillar topics
            include React.js (folder structure, TypeScript components,
            re-renders, forms) and practical notes for people planning a career
            as a developer in Nepal. Posts link back here when it helps readers
            find services or contact.
          </p>
          <h3 className="mt-8 text-lg font-semibold text-ink">
            About this aspiring software developer
          </h3>
          <p className="mt-3 text-base leading-relaxed text-muted">
            {siteConfig.tagline} I studied BCA at Nepal Mega College and worked
            as an Associate Software Engineer at Kitwosd before joining Dome
            Infosys. The{" "}
            <Link to="/about" className="link-underline text-ink">
              about page
            </Link>{" "}
            has education, experience, and a longer bio. For NAP / local
            listings, the consistent name, address, and phone are:{" "}
            {siteConfig.name}, {siteConfig.location}, {siteConfig.phone},{" "}
            {siteConfig.email}, {siteConfig.url}.
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            How engagement works with a developer in Nepal
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Most collaborations start with a short written brief: what users
            should accomplish, what already exists (Figma, WordPress, APIs),
            and a hard deadline if you have one. I reply with questions, a
            rough milestone plan, and a yes/no on fit. If we proceed, the first
            paid milestone stays small. It should prove design and technical
            direction without locking you into a large commitment.
          </p>
          <h3 className="mt-8 text-lg font-semibold text-ink">
            Communication and handoff
          </h3>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Updates stay short: what shipped, what is blocked, what is next.
            Code lives in your repository when that is preferred. Components
            are named for the product language you use, not for a personal
            framework. When the engagement ends, you should be able to onboard
            another software expert in Nepal or an overseas teammate without a
            week of archaeology.
          </p>
          <h3 className="mt-8 text-lg font-semibold text-ink">
            Who this is a good fit for
          </h3>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Founders and operators who want a business website or product UI
            that stays maintainable. Teams that already have backend capacity
            but need a React developer in Nepal for the interface. Product
            owners comparing a brochure site against a MERN build and wanting
            an honest recommendation before spending. If you need a large
            agency with twenty simultaneous workstreams, I am not that, and I
            will say so.
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Local SEO, NAP, and technical discovery
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            For directories and maps listings (NAP), keep this consistent:{" "}
            {siteConfig.name}, {siteConfig.location}, {siteConfig.phone},{" "}
            {siteConfig.email}, {siteConfig.url}. Google Business Profile setup
            is planned as a second phase after the site content and Search
            Console verification are stable. On-site technical SEO already
            includes canonical URLs per page, an XML sitemap, robots.txt,
            Open Graph tags, and schema for Person, WebSite, and
            ProfessionalService on the home page.
          </p>
          <h3 className="mt-8 text-lg font-semibold text-ink">
            Analytics and Search Console
          </h3>
          <p className="mt-3 text-base leading-relaxed text-muted">
            GA4 loads only when a real measurement ID is configured. Google
            Search Console should use the sitemap at{" "}
            <a
              href={siteConfig.links.sitemap}
              className="link-underline text-ink"
            >
              /sitemap.xml
            </a>
            . That helps Google discover service URLs such as{" "}
            <Link
              to="/services/mern-developer"
              className="link-underline text-ink"
            >
              /services/mern-developer
            </Link>
            , blog pillars, and project case pages.
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Next step for your business website
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            If you need a software engineer in Nepal for a new site, a redesign,
            or a MERN feature, send a short note with your timeline and links to
            anything you already have. I will reply with a frank recommendation
            and, if it is a fit, a proposed first milestone. You can also
            download the resume from the hero or visit GitHub and LinkedIn from
            the footer. Prefer reading first? Start with the{" "}
            <Link to="/blog/react-js-practical-guide" className="link-underline text-ink">
              React.js practical guide
            </Link>{" "}
            or{" "}
            <Link
              to="/blog/how-much-developers-earn-in-a-year"
              className="link-underline text-ink"
            >
              how much a developer can earn in a year
            </Link>
            .
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Privacy and legal pages live at{" "}
            <Link to="/privacy-policy" className="link-underline text-ink">
              privacy policy
            </Link>{" "}
            and{" "}
            <Link
              to="/terms-and-conditions"
              className="link-underline text-ink"
            >
              terms and conditions
            </Link>
            . Technical discovery uses the XML sitemap and robots.txt at the
            site root for Google Search Console.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
