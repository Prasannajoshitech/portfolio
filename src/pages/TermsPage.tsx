import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import Container from "../components/ui/Container";
import { siteConfig } from "../data/site";

export default function TermsPage() {
  return (
    <>
      <Seo
        title="Terms and Conditions"
        description={`Terms and conditions for using ${siteConfig.name}'s website and requesting software development services in Nepal.`}
        path="/terms-and-conditions"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Terms and conditions", path: "/terms-and-conditions" },
        ]}
      />
      <Container size="prose" className="py-14 sm:py-20">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">
          Terms and conditions
        </h1>
        <p className="mt-2 font-mono text-xs text-muted">
          Last updated: November 29, 2026
        </p>

        <div className="mt-10 space-y-6 text-base leading-relaxed text-muted">
          <p>
            By using {siteConfig.url}, you agree to these terms. The site is a
            personal portfolio and service overview for {siteConfig.name}, a
            software engineer in Nepal.
          </p>

          <h2 className="text-xl font-semibold text-ink">Services</h2>
          <p>
            Descriptions of frontend, MERN, and full-stack services are
            informational. A paid engagement starts only after written
            agreement on scope, timeline, and fees. A free consultation does
            not create a contract.
          </p>

          <h2 className="text-xl font-semibold text-ink">Content accuracy</h2>
          <p>
            Project case studies and blog posts reflect experience to the best
            of my knowledge. Stack versions and third-party APIs change; verify
            details before relying on them in production.
          </p>

          <h2 className="text-xl font-semibold text-ink">Intellectual property</h2>
          <p>
            Site design, writing, and branding belong to {siteConfig.name}
            unless noted. Client project screenshots remain subject to those
            clients&apos; rights; reuse requires permission.
          </p>

          <h2 className="text-xl font-semibold text-ink">Limitation of liability</h2>
          <p>
            The website is provided as-is. I am not liable for damages arising
            from use of public content, broken external demos, or decisions
            made solely from blog articles without a paid engagement.
          </p>

          <h2 className="text-xl font-semibold text-ink">Contact</h2>
          <p>
            {siteConfig.email} · {siteConfig.phone} · {siteConfig.location}.
            Privacy details:{" "}
            <Link to="/privacy-policy" className="link-underline text-ink">
              privacy policy
            </Link>
            . Home:{" "}
            <Link to="/" className="link-underline text-ink">
              software engineer in Nepal
            </Link>
            .
          </p>
        </div>
      </Container>
    </>
  );
}
