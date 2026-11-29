import { Link } from "react-router-dom";
import { servicesData, servicesHub } from "../data/services";
import Seo from "../components/Seo";
import ServiceCard from "../components/ServiceCard";
import Container from "../components/ui/Container";
import Reveal from "../components/Reveal";
import HeroBackdrop from "../components/HeroBackdrop";
import Button from "../components/ui/Button";

export default function ServicesPage() {
  return (
    <>
      <Seo
        title={servicesHub.metaTitle}
        description={servicesHub.metaDescription}
        path="/services"
        type="service"
        absoluteTitle
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />

      <section className="relative overflow-hidden border-b border-border">
        <HeroBackdrop variant="projects" />
        <Container className="relative py-14 sm:py-20">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Services
            </p>
            <h1 className="mt-2 max-w-3xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {servicesHub.h1}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Frontend, MERN, and full-stack work from a software engineer in
              Nepal. Start with a free business website consultation, then pick
              the lane that matches your product.
            </p>
            <div className="mt-8">
              <Button to="/#contact">Book free consultation</Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <Container className="py-14 sm:py-20">
        <ul className="grid gap-5 sm:grid-cols-2 lg:gap-6">
          {servicesData.map((service, index) => (
            <li key={service.slug} className="h-full">
              <ServiceCard service={service} index={index} />
            </li>
          ))}
        </ul>

        <Reveal className="mt-16 overflow-hidden rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-ink">
            Looking for a software engineer in Nepal?
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
            Visit the{" "}
            <Link to="/" className="link-underline text-ink">
              software engineer in Nepal
            </Link>{" "}
            home page for projects, experience, and contact, or jump straight to{" "}
            <Link
              to="/services/mern-developer"
              className="link-underline text-ink"
            >
              MERN developer in Nepal
            </Link>{" "}
            if you need the full JavaScript stack.
          </p>
          <div className="mt-6">
            <Button to="/#contact" variant="secondary">
              Free consultation
            </Button>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
