import Seo from "../components/Seo";
import AboutSnippet from "../components/sections/AboutSnippet";
import CaseStudies from "../components/sections/CaseStudies";
import Contact from "../components/sections/Contact";
import Experience from "../components/sections/Experience";
import FeaturedProjects from "../components/sections/FeaturedProjects";
import Hero from "../components/sections/Hero";
import LatestPosts from "../components/sections/LatestPosts";
import SeoContent from "../components/sections/SeoContent";
import Skills from "../components/sections/Skills";
import Stats from "../components/sections/Stats";
import ValueProps from "../components/sections/ValueProps";
import { siteConfig } from "../data/site";

export default function HomePage() {
  return (
    <>
      <Seo
        path="/"
        title={siteConfig.title}
        description={siteConfig.description}
        absoluteTitle
        image={siteConfig.photo}
      />
      <Hero />
      <Stats />
      <FeaturedProjects />
      <CaseStudies />
      <Skills />
      <Experience />
      <LatestPosts />
      <ValueProps />
      <AboutSnippet />
      <SeoContent />
      <Contact />
    </>
  );
}
