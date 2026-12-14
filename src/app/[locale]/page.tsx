import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/hero/hero";
import { AboutTeaser } from "@/components/home/about-teaser";
import { Contact } from "@/components/home/contact";
import { CvSection } from "@/components/home/cv";
import { HomeProjects } from "@/components/home/projects";
import { HomeSkills } from "@/components/home/skills";
import { Journey } from "@/components/journey/journey";
import { SiteFooter } from "@/components/shell/footer";
import { pick, profile } from "@/content";
import type { Locale } from "@/i18n/routing";

/** Home: hero → globe journey → projects → skills → about → CV → contact. */
export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;
  // Who the site is about, for search engines; only facts the page already shows.
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    jobTitle: pick(profile.role, l),
    email: `mailto:${profile.email}`,
    url: `https://www.kevinhs.dev/${l}`,
    sameAs: [profile.links.github, profile.links.linkedin, profile.links.instagram],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <main id="main">
        <Hero locale={l} />
        <Journey locale={l} />
        <HomeProjects locale={l} />
        <HomeSkills locale={l} />
        <AboutTeaser locale={l} />
        <CvSection />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
