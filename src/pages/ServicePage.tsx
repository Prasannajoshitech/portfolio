import { Link, useParams } from "react-router-dom";
import { getServiceBySlug, servicesData } from "../data/services";
import Seo from "../components/Seo";
import ServiceCard from "../components/ServiceCard";
import Container from "../components/ui/Container";
import Reveal from "../components/Reveal";
import HeroBackdrop from "../components/HeroBackdrop";
import Button from "../components/ui/Button";

export default function ServicePage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);

  if (!service) {
    return (
      <Container className="py-24">
        <Seo title="Service not found" path={`/services/${slug}`} noIndex />
        <h1 className="text-2xl font-semibold text-ink">Service not found</h1>
        <Link to="/services" className="link-underline mt-4 inline-block text-muted">
          All services
        </Link>
      </Container>
    );
  }

  const others = servicesData.filter((s) => s.slug !== service.slug);

  return (
    <>
      <Seo
        title={service.metaTitle}
        description={service.metaDescription}
        path={`/services/${service.slug}`}
        type="service"
        absoluteTitle
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ]}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.h1,
          description: service.metaDescription,
          provider: {
            "@type": "Person",
            name: "Prasanna Joshi",
            url: "https://prasannajoshi.com.np",
          },
          areaServed: "Nepal",
          url: `https://prasannajoshi.com.np/services/${service.slug}`,
        }}
      />

      <section className="relative overflow-hidden border-b border-border">
        <HeroBackdrop variant="home" />
        <Container size="prose" className="relative py-14 sm:py-20">
          <Reveal>
            <p className="text-sm text-muted">
              <Link to="/services" className="link-underline">
                ← All services
              </Link>
            </p>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {service.h1}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              {service.summary}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/#contact">Free consultation</Button>
              <Button to="/projects" variant="secondary">
                See projects
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <Container size="prose" className="py-12 sm:py-16">
        {service.sections.map((section) => (
          <Reveal key={section.h2} className="mt-12 first:mt-0">
            <h2 className="text-2xl font-semibold tracking-tight text-ink">
              {section.h2}
            </h2>
            {section.body.map((para) => (
              <p
                key={para.slice(0, 40)}
                className="mt-4 text-base leading-relaxed text-muted"
              >
                {para}
              </p>
            ))}
            {section.h3?.map((heading) => (
              <div key={heading} className="mt-8">
                <h3 className="text-lg font-semibold text-ink">{heading}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Part of how I deliver {service.linkText.toLowerCase()} work
                  for businesses that need clear milestones and maintainable
                  code.
                </p>
              </div>
            ))}
          </Reveal>
        ))}

      </Container>

      <section className="border-t border-border bg-surface-elevated/20 py-14 sm:py-16">
        <Container>
          <Reveal>
            <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
              Related services
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted">
              More ways to work with a software engineer in Nepal.
            </p>
          </Reveal>

          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {others.map((item, index) => (
              <li key={item.slug} className="h-full">
                <ServiceCard service={item} index={index} />
              </li>
            ))}
          </ul>

          <Reveal className="mt-8">
            <Link to="/" className="link-underline text-sm font-medium text-ink">
              software engineer in Nepal →
            </Link>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
