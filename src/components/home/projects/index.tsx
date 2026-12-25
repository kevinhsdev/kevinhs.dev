import { getTranslations } from "next-intl/server";
import { featuredProjects, otherProjects, pick, siteProjects } from "@/content";
import type { Locale } from "@/i18n/routing";
import { ProjectsView, type Card } from "./view";
import "./projects.css";

/** The first featured projects get a big card; the others stay in the list (and in the CV). */
const LEADS = 3;

/** Every project: the featured ones with media as cards, then the systems and the sites as lists. */
export async function HomeProjects({ locale }: { locale: Locale }) {
  const t = await getTranslations("projects");
  const cards: Card[] = [...featuredProjects, ...otherProjects, ...siteProjects].map((p, i) => ({
    slug: p.slug,
    lead: i < LEADS,
    site: p.tier === "site",
    index: String(i + 1).padStart(2, "0"),
    title: pick(p.title, locale),
    status: t(`status.${p.status}`),
    year: p.year,
    tagline: pick(p.tagline, locale),
    stack: p.stack.slice(0, 4),
    metric: p.metrics[0]
      ? { value: p.metrics[0].value, label: pick(p.metrics[0].label, locale) }
      : undefined,
    // TODO(kevin): screenshots for oase-lar and finance-api.
    poster: p.teaser?.poster ?? p.presentation?.poster ?? p.cover,
    video: p.teaser?.src ?? p.presentation?.src,
  }));
  return (
    <ProjectsView
      cards={cards}
      labels={{
        title: t("title"),
        open: t("open"),
        count: t("count", { n: cards.length }),
        soon: t("soon"),
        other: t("other"),
        sites: t("sites"),
      }}
    />
  );
}
