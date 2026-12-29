// Content collection schemas.
//
// Two collections:
//   field-notes  — short editorial practitioner posts (our voice).
//   case-studies — web case studies organized by field, with stable case IDs
//                  linking to the textbook or reference appendix.
// The broader learning-engineering corpus (practice, tools, reading list,
// events, community) lives at lecommons.org and is linked to, not duplicated.

import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "zod";

const fieldNoteSchema = z.object({
  title: z.string(),
  date: z.coerce.date(),
  summary: z.string(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
});

// Web cases have their own summary, narrative and five beats. Preserve disclosures,
// evidence qualifications and scope limits on both the page and in the tutor prompt.
const caseStudySchema = z.object({
  title: z.string(),
  // Web domain and display order, independent of the book’s seven parts.
  part: z.string(),
  partNumber: z.number().int().min(1).max(7),
  // Legacy outcome tag for the collection. Avoid assigning a verdict to the reader.
  outcome: z.enum(["fail", "success"]),
  // Casebook `kind`: "failure" | "intervention" | "frontier".
  kind: z.enum(["failure", "intervention", "frontier"]),
  // The teaching role is independent of the reported outcome or case kind.
  teachingRole: z.enum(["intervention", "possible-response", "capability-design", "diagnosis", "comparison"]),
  sources: z.array(z.object({
    title: z.string().trim().min(1),
    url: z.url({ protocol: /^https$/ }),
  })).min(1),
  year: z.string(),
  domains: z.array(z.string()).default([]),
  // One-line consequence line (casebook `impact`).
  impact: z.string(),
  // ~100–150 word "In brief" abstract (casebook `summary`).
  summary: z.string(),
  // Five ~11-word beats — the skimmable spine (casebook `beats`).
  beats: z.array(z.string()).default([]),
  // The Learning Engineering Lens pair (casebook `le-insight` / `lens-approach`).
  leInsight: z.string(),
  lensApproach: z.string(),
  // Three anchors. `lensAnchor` like "D3/PT3" or dual "D1+D5/PT4"; the LensBar
  // component parses the D-number(s) to fill the competency segments.
  lensAnchor: z.string(),
  inducedAnchor: z.string().optional(),
  // LENS Educational Objective — the concentration-level course-mapping anchor.
  // Named `leoAnchor` since the program docs renamed the tier CLO -> LEO;
  // "CLO" is now reserved for the course tier below it.
  leoAnchor: z.string().optional(),
  // Disclosures — carried verbatim from the book; rendered prominently.
  coi: z.string().optional(),
  evidenceFlag: z.string().optional(),
  // Material disagreements and limits must reach the page and AI prompt
  // without losing what the source does and does not support.
  competingReadings: z.array(z.string()).default([]),
  scopeLimit: z.string().optional(),
  // Provenance + ordering.
  sourceCase: z.number().int(),
  order: z.number().int(),
  // Short card hook (authored here, not book-derived) — invites the click,
  // distinct from the factual `impact` consequence line. The site-voice lead
  // paragraph is the MDX body itself, rendered at the top of the detail page.
  teaser: z.string(),
  draft: z.boolean().default(false),
});

export const collections = {
  "field-notes": defineCollection({
    loader: glob({ pattern: "**/*.mdx", base: "./src/content/field-notes" }),
    schema: fieldNoteSchema,
  }),
  "case-studies": defineCollection({
    loader: glob({ pattern: "**/*.mdx", base: "./src/content/case-studies" }),
    schema: caseStudySchema,
  }),
};
