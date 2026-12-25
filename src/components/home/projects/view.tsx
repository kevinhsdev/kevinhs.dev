"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Link } from "@/i18n/navigation";
import { prefersReduced } from "@/motion/reduced";

export type Card = {
  slug: string;
  /** Shown as a big card instead of a small one. */
  lead: boolean;
  /** Goes in the grid of sites. */
  site: boolean;
  index: string;
  title: string;
  status: string;
  year: number;
  tagline: string;
  stack: string[];
  metric?: { value: string; label: string };
  poster?: string;
  video?: string;
};
type Props = {
  cards: Card[];
  labels: {
    title: string;
    open: string;
    count: string;
    soon: string;
    other: string;
    sites: string;
  };
};

/** "Coming soon" where a screenshot will go: the words outlined, a light sweeping, the dots. */
function Soon({ label }: { label: string }) {
  return (
    <div className="pc-cover" aria-hidden>
      <span className="pc-soon">
        {label}
        <span className="pc-soon__dots">
          <i />
          <i />
          <i />
        </span>
      </span>
    </div>
  );
}

/** The project's video, its picture, or "coming soon". */
function Media({ card, soon, sizes }: { card: Card; soon: string; sizes: string }) {
  if (card.video)
    return (
      <video
        src={card.video}
        poster={card.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
      />
    );
  if (card.poster) return <Image src={card.poster} alt="" fill sizes={sizes} />;
  return <Soon label={soon} />;
}

/**
 * The featured projects as big cards, then the rest as two grids of smaller ones. A video plays
 * only while on screen. Everything rises in.
 */
export function ProjectsView({ cards, labels }: Props) {
  const root = useRef<HTMLElement>(null);
  const featured = cards.filter((c) => c.lead);
  const lists = [
    { label: labels.other, cards: cards.filter((c) => !c.lead && !c.site) },
    { label: labels.sites, cards: cards.filter((c) => !c.lead && c.site) },
  ];

  useEffect(() => {
    const el = root.current!;
    const reduced = prefersReduced();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const item = e.target as HTMLElement;
          if (e.isIntersecting) item.dataset.in = "true";
          const video = item.querySelector("video");
          if (!video || reduced) continue;
          if (e.intersectionRatio > 0.35) void video.play().catch(() => {});
          else video.pause();
        }
      },
      { threshold: [0, 0.15, 0.35, 0.6] },
    );
    el.querySelectorAll(".pc, .pl-item").forEach((c) => io.observe(c));

    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={root}
      id="projects"
      aria-labelledby="projects-title"
      className="mx-auto max-w-7xl px-5 pt-28 pb-12 sm:px-8 lg:pt-36 lg:pb-16"
    >
      <header className="mb-12 flex items-end justify-between gap-6">
        <h2 id="projects-title" className="font-display text-5xl uppercase sm:text-7xl">
          {labels.title}
        </h2>
        <p className="flex items-baseline gap-2 pb-1 sm:pb-2" aria-hidden>
          <span className="font-display text-4xl text-accent-strong sm:text-5xl">
            {String(cards.length).padStart(2, "0")}
          </span>
          <span className="font-mono text-xs tracking-[0.14em] text-muted uppercase">
            {labels.count}
          </span>
        </p>
      </header>

      <ol className="pc-grid">
        {featured.map((card) => (
          <li key={card.slug} className="pc" data-project={card.slug}>
            <Link href={`/projects/${card.slug}`} className="pc-link group">
              <div className="pc-media">
                <Media card={card} soon={labels.soon} sizes="(max-width: 767px) 100vw, 57vw" />
              </div>
              <span className="pc-arrow" aria-hidden>
                <ArrowUpRight className="size-5" />
              </span>
              <div className="pc-body">
                <p className="font-mono text-[11px] tracking-[0.14em] uppercase opacity-80">
                  {card.index} · {card.status} · {card.year}
                </p>
                <h3 className="pc-title">{card.title}</h3>
                <p className="pc-tag">{card.tagline}</p>
                <div className="pc-foot">
                  {card.metric && (
                    <p className="pc-metric">
                      <b>{card.metric.value}</b>
                      <span>{card.metric.label}</span>
                    </p>
                  )}
                  <ul className="pc-stack">
                    {card.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
                <span className="sr-only">{labels.open}</span>
              </div>
            </Link>
          </li>
        ))}
      </ol>

      {lists.map((list) => (
        <div key={list.label}>
          <p className="mt-20 mb-4 font-mono text-xs tracking-widest text-accent uppercase">
            {list.label}
          </p>
          <ol className="pl-list">
            {list.cards.map((card) => (
              <li key={card.slug} className="pl-item" data-project={card.slug}>
                <Link href={`/projects/${card.slug}`} className="pl-card">
                  <div className="pl-media">
                    <Media card={card} soon={labels.soon} sizes="(max-width: 639px) 100vw, 50vw" />
                  </div>
                  <span className="pc-arrow" aria-hidden>
                    <ArrowUpRight className="size-5" />
                  </span>
                  <p className="pl-meta">
                    {card.index} · {card.status} · {card.year}
                  </p>
                  <h3 className="pl-title">{card.title}</h3>
                  <p className="pl-tag">{card.tagline}</p>
                  <p className="pl-meta pl-stack">{card.stack.slice(0, 3).join(" · ")}</p>
                  <span className="sr-only">{labels.open}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </section>
  );
}
