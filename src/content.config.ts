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

const markdown = (folder: string) =>
    glob({ pattern: "**/*.{md,mdx}", base: `./src/content/${folder}` });

// Schemas are strict, so a misspelled field fails the build instead of being ignored
const projects = defineCollection({
    loader: markdown("projects"),
    schema: z.strictObject({
        title: z.string(),
        pubDate: z.coerce.date(),
        /** One line, shown on the project card and to search engines. */
        description: z.string(),
        /** Labels the movies on their cards. Names are in the dictionaries. */
        kind: z.enum(["short", "videoclip", "teaser"]).optional(),
        languages: z.array(language),
        youtubeLink: z.url().optional(),
        /** Buttons under the title. Labels are in the dictionaries. */
        links: z
            .array(
                z.strictObject({
                    type: z.enum([
                        "itch",
                        "steam",
                        "appStore",
                        "browser",
                        "windows",
                        "dailymotion",
                        "genero",
                        "website",
                    ]),
                    url: z.url(),
                }),
            )
            .default([]),
        image,
    }),
});

const blog = defineCollection({
    loader: markdown("blog"),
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

/** Standalone pages written in Markdown. */
const pages = defineCollection({
    loader: markdown("pages"),
    schema: z.strictObject({
        title: z.string(),
        description: z.string(),
        image,
    }),
});

/**
 * `translations/<locale>/<collection>/<same path as the English file>`.
 * Only the text is here; dates, links and images come from the English entry.
 */
const translations = defineCollection({
    loader: markdown("translations"),
    schema: z.strictObject({
        title: z.string(),
        description: z.string(),
        imageAlt: z.string(),
    }),
});

export const collections = { projects, blog, pages, translations };
