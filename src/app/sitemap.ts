import type { MetadataRoute } from "next";
import { projectParams } from "@/content";
import { routing } from "@/i18n/routing";

const site = "https://www.kevinhs.dev";
const hreflang = { pt: "pt-BR", en: "en", es: "es" } as const;

/** Every public page in each language, each entry pointing at its translations. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/privacidade",
    ...projectParams().map((p) => `/projects/${p.slug}`),
  ];
  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${site}/${locale}${path}`,
      priority: path === "" ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((l) => [hreflang[l], `${site}/${l}${path}`]),
        ),
      },
    })),
  );
}
