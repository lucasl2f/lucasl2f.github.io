import { getCollection, type CollectionEntry } from "astro:content";
import {
    defaultLocale,
    locales,
    localizePath,
    toLocale,
    type Locale,
} from "../i18n";

export type ProjectEntry = CollectionEntry<"projects">;
export type PostEntry = CollectionEntry<"blog">;
export type PageEntry = CollectionEntry<"pages">;
type SourceEntry = ProjectEntry | PostEntry | PageEntry;

/** An entry as it should read in one language. */
export interface Localized<T extends SourceEntry> {
    id: string;
    data: T["data"];
    /** Pass to `render()`. The English entry when there is no translation. */
    body: T | CollectionEntry<"translations">;
    /** The language the text is in, which is English for untranslated entries. */
    locale: Locale;
}

/** Matches the folders in `src/content/projects`. */
export type ProjectCategory = "games" | "softwares" | "movies";

const translationId = (locale: Locale, { collection, id }: SourceEntry) =>
    `${locale}/${collection}/${id}`;

const getTranslations = async () => {
    const translations = await getCollection("translations");
    const sources: SourceEntry[] = [
        ...(await getCollection("projects")),
        ...(await getCollection("blog")),
        ...(await getCollection("pages")),
    ];
    const expected = new Set(
        sources.flatMap((entry) =>
            locales.map((locale) => translationId(locale, entry)),
        ),
    );
    // A typo in a file name would otherwise leave the page in English
    const orphan = translations.find(({ id }) => !expected.has(id));
    if (orphan) {
        throw new Error(
            `Translation "${orphan.id}" does not match any English file`,
        );
    }
    return new Map(translations.map((entry) => [entry.id, entry]));
};

const localize = async <T extends SourceEntry>(
    entries: T[],
    locale: Locale,
): Promise<Localized<T>[]> => {
    const translations = await getTranslations();
    return entries.map((entry) => {
        const translation = translations.get(translationId(locale, entry));
        if (!translation) {
            const { id, data } = entry;
            return { id, data, body: entry, locale: defaultLocale };
        }
        const { title, description, imageAlt } = translation.data;
        return {
            id: entry.id,
            data: {
                ...entry.data,
                title,
                description,
                image: { ...entry.data.image, alt: imageAlt },
            },
            body: translation,
            locale,
        };
    });
};

/** Most recent `pubDate` first; entries from the same day stay alphabetical. */
const byDateDesc = <T extends ProjectEntry | PostEntry>(
    a: Localized<T>,
    b: Localized<T>,
) =>
    b.data.pubDate.getTime() - a.data.pubDate.getTime() ||
    a.id.localeCompare(b.id);

/** All projects, or those of one category. */
export const getProjects = async (
    locale?: string,
    category?: ProjectCategory,
) => {
    const projects = await getCollection(
        "projects",
        ({ id }) => !category || id.startsWith(`${category}/`),
    );
    return (await localize(projects, toLocale(locale))).sort(byDateDesc);
};

export const getPosts = async (locale?: string) => {
    const posts = await getCollection("blog");
    return (await localize(posts, toLocale(locale))).sort(byDateDesc);
};

export const getPage = async (pageId: string, locale?: string) => {
    const pages = await getCollection("pages", ({ id }) => id === pageId);
    const [page] = await localize(pages, toLocale(locale));
    if (!page) throw new Error(`No page at src/content/pages/${pageId}`);
    return page;
};

export const projectUrl = ({ id }: { id: string }, locale?: string) =>
    localizePath(`/projects/${id}`, locale);
export const postUrl = ({ id }: { id: string }, locale?: string) =>
    localizePath(`/blog/posts/${id}`, locale);
