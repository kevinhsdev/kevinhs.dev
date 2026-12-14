import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { SiteFooter } from "@/components/shell/footer";
import { profile } from "@/content";
import { privacy } from "@/content/privacy";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/privacidade">): Promise<Metadata> {
  const p = privacy[(await params).locale as Locale];
  return { title: `${p.title} · Kevin Henrique`, description: p.description };
}

/** The privacy policy, plain text in the site's type. */
export default async function PrivacyPage({ params }: PageProps<"/[locale]/privacidade">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const p = privacy[locale as Locale];
  const fill = (s: string) => s.replaceAll("{email}", profile.email);
  return (
    <>
      <main id="main" className="mx-auto max-w-3xl px-5 pt-32 pb-24">
        <p className="font-mono text-xs tracking-widest text-accent uppercase">{p.updated}</p>
        <h1 className="mt-3 font-display text-5xl leading-none uppercase sm:text-7xl">{p.title}</h1>
        <p className="mt-6 text-lg text-muted">{p.intro}</p>
        {p.sections.map((s) => (
          <section key={s.title} className="mt-12">
            <h2 className="font-display text-2xl uppercase sm:text-3xl">{s.title}</h2>
            {s.body.map((line) => (
              <p key={line} className="mt-3 leading-relaxed text-muted">
                {fill(line)}
              </p>
            ))}
          </section>
        ))}
      </main>
      <SiteFooter />
    </>
  );
}
