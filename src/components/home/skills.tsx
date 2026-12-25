import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { pick, skills } from "@/content";
import type { Locale } from "@/i18n/routing";
import { LOGOS } from "./skill-logos";
import { SkillsView, type Skill } from "./skills-view";

/** Skills: every skill with its tier and logo: a belt of logos, then an accordion by tier. */
export async function HomeSkills({ locale }: { locale: Locale }) {
  const t = await getTranslations("skills");
  const items: Skill[] = skills.flatMap((g) =>
    g.items.map((i) => {
      return { name: pick(i, locale), tier: g.tier, logo: LOGOS[pick(i, "pt")] };
    }),
  );
  const tiers = Object.fromEntries(skills.map((g) => [g.tier, t(`tiers.${g.tier}`)])) as Record<
    Skill["tier"],
    string
  >;

  return (
    <section id="skills" aria-labelledby="skills-title" className="pt-16 pb-28 lg:pt-24 lg:pb-40">
      <Reveal className="mx-auto mb-14 max-w-7xl px-5 sm:px-8">
        <p className="mb-4 font-mono text-xs tracking-widest text-accent uppercase" data-line>
          {t("title")}
        </p>
        <h2 id="skills-title" className="font-display text-6xl uppercase sm:text-8xl" data-line>
          {t("all")}
        </h2>
      </Reveal>
      <SkillsView items={items} tiers={tiers} label={t("all")} />
    </section>
  );
}
