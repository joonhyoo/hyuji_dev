import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const portfolio = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/portfolio" }),
  schema: z.object({
    title: z.string(),
    thumbnails: z.array(z.string()).default([]),
    summary: z.string(),
    github: z.url().default(""),
    live: z.url().default(""),
    // Optional links to a project's own legal pages (e.g. /groundwork/privacy/).
    privacy: z.string().optional(),
    terms: z.string().optional(),
    tags: z.array(z.string()).default([]),
    kind: z.enum(["personal project", "university coursework"]).optional(),
    id: z.number(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { portfolio, blog };
