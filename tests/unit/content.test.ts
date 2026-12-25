import { existsSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";
import { LOGOS } from "@/components/home/skill-logos";
import {
  featuredProjects,
  gallery,
  otherProjects,
  pick,
  projects,
  siteProjects,
  skills,
} from "@/content";

const inPublic = (src: string) => existsSync(join("public", src));

test("featured and other projects follow the content tiers", () => {
  expect(featuredProjects.map((p) => p.slug)).toEqual([
    "sek",
    "kiri",
    "apolo-studio",
    "blood-bank",
  ]);
  expect(otherProjects.map((p) => p.slug)).toEqual(["oase-lar", "fold", "finance-api"]);
  expect(siteProjects.map((p) => p.slug)).toEqual(["rumo", "ladrilho-games", "site-lut"]);
});

test("every photo and poster the content points to exists", () => {
  for (const photo of gallery) expect(inPublic(photo.src), photo.src).toBe(true);
  for (const p of projects) {
    if (p.presentation) expect(inPublic(p.presentation.poster), p.presentation.poster).toBe(true);
    if (p.cover) expect(inPublic(p.cover), p.cover).toBe(true);
  }
});

test("every skill has a logo, and its files exist", () => {
  for (const s of skills.flatMap((g) => g.items)) {
    const name = pick(s, "pt");
    const logo = LOGOS[name];
    expect(logo, name).toBeDefined();
    expect(inPublic(`/skills/${logo!.file}.svg`), name).toBe(true);
    if (logo!.dark) expect(inPublic(`/skills/${logo!.file}-dark.svg`), name).toBe(true);
  }
});
