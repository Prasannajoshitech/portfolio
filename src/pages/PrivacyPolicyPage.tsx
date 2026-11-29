import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import Container from "../components/ui/Container";
import { siteConfig } from "../data/site";

export default function PrivacyPolicyPage() {
  return (
    <>
      <Seo
        title="Privacy Policy"
        description={`Privacy policy for ${siteConfig.name} (${siteConfig.url}). How contact form data and analytics are handled.`}
        path="/privacy-policy"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Privacy policy", path: "/privacy-policy" },
        ]}
      />
      <Container size="prose" className="py-14 sm:py-20">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">
          Privacy policy
        </h1>
        <p className="mt-2 font-mono text-xs text-muted">
          Last updated: November 29, 2026
        </p>

        <div className="mt-10 space-y-6 text-base leading-relaxed text-muted">
          <p>
            This privacy policy describes how {siteConfig.name} (
            <Link to="/" className="link-underline text-ink">
              {siteConfig.url}
            </Link>
            ) handles information when you use this website or contact me for
            software engineering services in Nepal.
          </p>

          <h2 className="text-xl font-semibold text-ink">Information you send</h2>
          <p>
            If you use the contact form or email {siteConfig.email}, I receive
            the name, email, and message you provide. That data is used only to
            reply to your inquiry about projects, consultations, or employment.
            It is not sold or shared for advertising.
          </p>

          <h2 className="text-xl font-semibold text-ink">Analytics</h2>
          <p>
            When Google Analytics 4 (GA4) is enabled, anonymous usage data such
            as page views and approximate location may be collected to improve
            the site. You can block analytics with browser settings or
            extensions. Google Search Console may be used to monitor search
            indexing; it does not collect personal form data from visitors.
          </p>

          <h2 className="text-xl font-semibold text-ink">Cookies</h2>
          <p>
            Theme preference may be stored in localStorage on your device. GA4,
            if active, may set cookies according to Google&apos;s policies.
          </p>

          <h2 className="text-xl font-semibold text-ink">Third-party links</h2>
          <p>
            Project demos, GitHub, LinkedIn, and other outbound links have their
            own privacy practices. Review those sites separately.
          </p>

          <h2 className="text-xl font-semibold text-ink">Contact</h2>
          <p>
            Questions about this policy: {siteConfig.email} · {siteConfig.phone}{" "}
            · {siteConfig.location}. See also{" "}
            <Link to="/terms-and-conditions" className="link-underline text-ink">
              terms and conditions
            </Link>
            .
          </p>
        </div>
      </Container>
    </>
  );
}
