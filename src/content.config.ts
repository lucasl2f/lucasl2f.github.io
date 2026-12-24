import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { languages } from "./utils/languages";

const image = z.strictObject({
    url: z.string().startsWith("/"),
    alt: z.string(),
});

/** Keys of `utils/languages.ts`; anything else would silently render as HTML 5. */
const language = z.enum(Object.keys(languages));

const projects = defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
    // Strict, so a misspelled field fails the build instead of being ignored
    schema: z.strictObject({
        title: z.string(),
        pubDate: z.coerce.date(),
        description: z.string(),
        languages: z.array(language),
        youtubeLink: z.url().optional(),
        image,
    }),
});

const blog = defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
    schema: z.strictObject({
        title: z.string(),
        author: z.string(),
        description: z.string(),
        pubDate: z.coerce.date(),
        image,
        tags: z.array(z.string()).default([]),
        languages: z.array(language).default([]),
    }),
});

export const collections = { projects, blog };
