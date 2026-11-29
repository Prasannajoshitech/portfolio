import { Helmet } from "react-helmet-async";
import { siteConfig } from "../data/site";

/** GA4 loader — set siteConfig.ga4Id to your real Measurement ID */
export default function Analytics() {
  const id = siteConfig.ga4Id;
  if (!id || id.includes("XXXX")) return null;

  return (
    <Helmet>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${id}`} />
      <script>
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${id}');
        `}
      </script>
    </Helmet>
  );
}
