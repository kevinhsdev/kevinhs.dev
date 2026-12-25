import { z } from "zod";

/**
 * Content schemas. Every piece of copy on the site lives in `src/content/*.ts`
 * and is validated here at build time, so a typo in a date or a missing
 * translation fails the build instead of shipping.
 *
 * Missing facts are written as strings that start with `TODO(kevin):` — they
 * render highlighted on the site and are listed by `npm run todos`.
 */

export const localized = z.object({
  pt: z.string().min(1),
  en: z.string().min(1),
  es: z.string().min(1),
});
export type Localized = z.infer<typeof localized>;

/** `2025`, or `2025-08`. */
const partialDate = z.string().regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/, "Use YYYY or YYYY-MM");

const sitePath = z.string().startsWith("/");

export const profileSchema = z.object({
  name: z.string(),
  fullName: z.string(),
  role: localized,
  headline: localized,
  /** The headline without the role, for layouts that show the role separately. */
  tagline: localized,
  proof: localized,
  stackLine: z.string(),
  interests: localized,
  exploring: z.array(z.union([z.string(), localized])),
  status: localized,
  location: localized,
  address: z.object({
    locality: z.string(),
    region: z.string(),
    country: z.string().length(2),
  }),
  email: z.email(),
  links: z.object({
    /** The portfolio itself. */
    site: z.url(),
    github: z.url(),
    linkedin: z.url(),
    instagram: z.url(),
    siteRepo: z.url(),
  }),
  cv: z.object({
    pt: sitePath,
    en: sitePath.nullable(),
    es: sitePath.nullable(),
  }),
  photo: z.object({ src: sitePath, alt: localized }).nullable(),
  languages: z.array(
    z.object({
      code: z.string().min(2),
      name: localized,
      level: localized,
    }),
  ),

  /** One or two sentences that open the home page's About section. */
  aboutShort: localized,
  /** When and how Kevin started coding (a tile of the home page's About section). */
  startedCoding: z.object({ age: z.number().int().positive(), how: localized }),
  /** Away from the screen; `icon` picks the glyph shown beside each one. */
  hobbies: z
    .array(
      z.object({ icon: z.enum(["music", "volleyball", "dumbbell", "gamepad"]), label: localized }),
    )
    .min(1),
  education: z.object({ school: z.string(), schoolUrl: z.url() }),
});
export type Profile = z.infer<typeof profileSchema>;

/**
 * The About me page (src/content/about.ts): an opening next to Kevin's
 * portrait, then themes of his life, each a few lines of his own and a mosaic
 * of photos, then where he's heading. `photos` are gallery ids, `projects`
 * project slugs.
 */
export const aboutSchema = z.object({
  /** The About page's opening line, in the display face. */
  headline: localized,
  lede: localized,
  intro: z.array(localized).default([]),
  /** The opening in three short steps: where it started, today, what's next. */
  chapters: z.array(z.object({ label: localized, text: localized })).default([]),
  /** Big numbers beside the opening; each one must be a fact stated elsewhere. */
  facts: z.array(z.object({ value: z.string(), label: localized })).default([]),
  themes: z
    .array(
      z.object({
        id: z.string(),
        title: localized,
        text: z.array(localized).min(1),
        photos: z.array(z.string()).min(1),
        projects: z.array(z.string()).default([]),
      }),
    )
    .min(1),
  next: z.object({ heading: localized, text: localized }),
});
export type About = z.infer<typeof aboutSchema>;

export const gallerySchema = z.object({
  id: z.string(),
  src: sitePath,
  alt: localized,
  caption: localized,
  /** CSS object-position for cropping (default center). */
  focus: z.string().optional(),
  /** The file's pixel size, so layouts reserve the right space before it loads. */
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});
export type GalleryPhoto = z.infer<typeof gallerySchema>;

export const timelineKinds = ["work", "study", "event"] as const;
export type TimelineKind = (typeof timelineKinds)[number];

export const timelineItemSchema = z.object({
  id: z.string(),
  kind: z.enum(timelineKinds),
  title: localized,
  org: z.string(),
  location: localized.optional(),
  /** `null` when the start date is unknown but the item is ongoing. */
  start: partialDate.nullable(),
  end: z.union([partialDate, z.literal("present")]).optional(),
  endIsExpected: z.boolean().optional(),
  inProgress: z.boolean().optional(),
  highlights: z.array(localized).default([]),
  /** Course topics, shown as a terminal in the journey card when there is no photo. */
  topics: z.array(localized).optional(),
  /** Issuer logo (single color, transparent) for that terminal's title bar. */
  logo: z
    .object({
      src: sitePath,
      /** Variant for the dark theme (e.g. a logo with dark lettering, reversed to white). */
      srcDark: sitePath.optional(),
      alt: z.string(),
    })
    .optional(),
  /** Optional photo for the journey section (put the file in /public/journey). No people without consent. */
  image: z
    .object({
      src: sitePath,
      alt: localized,
      /** CSS object-position: where the photo's focus is when it gets cropped (default center). */
      focus: z.string().optional(),
    })
    .optional(),
});
export type TimelineItem = z.infer<typeof timelineItemSchema>;

export const projectStatuses = [
  "in-use",
  "live",
  "evolving",
  "in-development",
  "academic",
] as const;
export type ProjectStatus = (typeof projectStatuses)[number];

export const metricSchema = z.object({
  value: z.string(),
  label: localized,
});
export type Metric = z.infer<typeof metricSchema>;

export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  /** A plain string when the name is the same in both languages. */
  title: z.union([z.string(), localized]),
  /** Which list of the home page it goes in. */
  tier: z.enum(["featured", "other", "site"]),
  status: z.enum(projectStatuses),
  year: z.number().int().min(2020),
  tagline: localized,
  summary: localized,
  /** One bold line for cards, e.g. "3× more documents a day". */
  impact: localized.optional(),
  role: localized.optional(),
  teamSize: z.number().int().positive().optional(),
  metrics: z.array(metricSchema).default([]),
  highlights: z.array(localized).default([]),
  stack: z.array(z.string()).min(1),
  links: z
    .object({
      repo: z.url().optional(),
      demo: z.url().optional(),
      video: z.union([z.url(), z.literal("TODO")]).optional(),
    })
    .default({}),
  /** Self-hosted presentation video (in Portuguese), shown on the featured card. */
  presentation: z
    .object({ src: sitePath, poster: sitePath, duration: z.string().regex(/^\d+:\d{2}$/) })
    .optional(),
  /** A short muted loop for the home card only (the project page keeps `presentation`). */
  teaser: z.object({ src: sitePath, poster: sitePath }).optional(),
  /** A screenshot: the home card's image, and the page's figure when there's no video. */
  cover: sitePath.optional(),
  /** Source code is not public (school systems). */
  privateCode: z.boolean().default(false),
  hasCaseStudy: z.boolean().default(false),
});
export type Project = z.infer<typeof projectSchema>;

export const skillTiers = ["daily", "ai", "experienced", "learning", "concepts"] as const;
export type SkillTier = (typeof skillTiers)[number];

export const skillGroupSchema = z.object({
  tier: z.enum(skillTiers),
  /** Proper names stay as plain strings; generic terms are translated. */
  items: z.array(z.union([z.string(), localized])).min(1),
});
export type SkillGroup = z.infer<typeof skillGroupSchema>;

export const nowSchema = z.object({
  updatedAt: partialDate,
  learning: z
    .array(
      z.object({
        title: localized,
        text: localized,
        status: localized.optional(),
        /** how far along, 0–100; without it the card shows a bar that keeps running */
        progress: z.number().min(0).max(100).optional(),
      }),
    )
    .min(1),
  building: z.array(localized).min(1),
});
export type Now = z.infer<typeof nowSchema>;
