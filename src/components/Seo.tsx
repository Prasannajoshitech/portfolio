import { Helmet } from "react-helmet-async";
import { siteConfig } from "../data/site";

type Breadcrumb = { name: string; path: string };

type SeoProps = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  type?: "website" | "article" | "profile" | "service";
  noIndex?: boolean;
  /** When true, use title as-is (homepage exact meta title) */
  absoluteTitle?: boolean;
  article?: {
    publishedTime: string;
    modifiedTime: string;
    tags?: string[];
  };
  breadcrumbs?: Breadcrumb[];
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

export default function Seo({
  title,
  description = siteConfig.description,
  path = "/",
  image = siteConfig.ogImage,
  type = "website",
  noIndex = false,
  absoluteTitle = false,
  article,
  breadcrumbs,
  jsonLd,
}: SeoProps) {
  const pageTitle = absoluteTitle
    ? title || siteConfig.title
    : title
      ? `${title} | ${siteConfig.shortName}`
      : siteConfig.title;
  const url = `${siteConfig.url}${path === "/" ? "" : path}`;
  const imageUrl = image.startsWith("http")
    ? image
    : `${siteConfig.url}${image}`;

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: "Software Engineer",
    description: siteConfig.tagline,
    url: siteConfig.url,
    image: `${siteConfig.url}${siteConfig.photo}`,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lalitpur",
      addressCountry: "NP",
    },
    sameAs: [
      siteConfig.links.github,
      siteConfig.links.linkedin,
      siteConfig.links.twitter,
    ].filter(Boolean),
    knowsAbout: [...siteConfig.knowsAbout],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${siteConfig.name} - Software Engineer in Nepal`,
    url: siteConfig.url,
    description: siteConfig.description,
    author: { "@type": "Person", name: siteConfig.name },
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteConfig.url}/blog?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const professionalServiceJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${siteConfig.name} Software Engineering`,
    description: siteConfig.description,
    url: siteConfig.url,
    image: `${siteConfig.url}${siteConfig.photo}`,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lalitpur",
      addressRegion: "Bagmati",
      addressCountry: "NP",
    },
    areaServed: {
      "@type": "Country",
      name: "Nepal",
    },
    priceRange: "$$",
    founder: { "@type": "Person", name: siteConfig.name },
  };

  const breadcrumbJsonLd = breadcrumbs
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.name,
          item: `${siteConfig.url}${item.path === "/" ? "" : item.path}`,
        })),
      }
    : null;

  const extra = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : [];

  return (
    <Helmet>
      <html lang="en" />
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta
        name="robots"
        content={noIndex ? "noindex, nofollow" : "index, follow"}
      />
      <meta
        name="keywords"
        content="software engineer in Nepal, software expert in Nepal, MERN developer in Nepal, React developer in Nepal, developer in Nepal"
      />

      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={siteConfig.photoAlt} />
      <meta property="og:type" content={type === "service" ? "website" : type} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={siteConfig.name} />
      <meta property="og:locale" content="en_US" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {article ? (
        <>
          <meta
            property="article:published_time"
            content={article.publishedTime}
          />
          <meta
            property="article:modified_time"
            content={article.modifiedTime}
          />
          {article.tags?.map((tag) => (
            <meta property="article:tag" content={tag} key={tag} />
          ))}
        </>
      ) : null}

      {path === "/" ? (
        <>
          <script type="application/ld+json">
            {JSON.stringify(personJsonLd)}
          </script>
          <script type="application/ld+json">
            {JSON.stringify(websiteJsonLd)}
          </script>
          <script type="application/ld+json">
            {JSON.stringify(professionalServiceJsonLd)}
          </script>
        </>
      ) : null}
      {breadcrumbJsonLd ? (
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbJsonLd)}
        </script>
      ) : null}
      {extra.map((item, i) => (
        <script type="application/ld+json" key={i}>
          {JSON.stringify(item)}
        </script>
      ))}
    </Helmet>
  );
}
