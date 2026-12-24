import { getCollection, type CollectionEntry } from "astro:content";

export type ProjectEntry = CollectionEntry<"projects">;
export type PostEntry = CollectionEntry<"blog">;

/** Matches the folders in `src/content/projects`. */
export type ProjectCategory = "games" | "softwares" | "movies";

/** Most recent `pubDate` first; entries from the same day stay alphabetical. */
const byDateDesc = (a: ProjectEntry | PostEntry, b: ProjectEntry | PostEntry) =>
    b.data.pubDate.getTime() - a.data.pubDate.getTime() ||
    a.id.localeCompare(b.id);

export const getProjects = async (category: ProjectCategory) => {
    const projects = await getCollection("projects", ({ id }) =>
        id.startsWith(`${category}/`),
    );
    return projects.sort(byDateDesc);
};

export const getPosts = async () =>
    (await getCollection("blog")).sort(byDateDesc);

export const projectUrl = ({ id }: ProjectEntry) => `/projects/${id}`;
export const postUrl = ({ id }: PostEntry) => `/blog/posts/${id}`;
