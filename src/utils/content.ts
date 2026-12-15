export interface ContentImage {
    url: string;
    alt?: string;
}

export interface Frontmatter {
    title: string;
    pubDate: string | Date;
    description?: string;
    author?: string;
    image?: ContentImage;
    tags?: string[];
    languages?: string[];
    youtubeLink?: string;
}

/** Shape of a page module returned by `import.meta.glob` on Markdown/MDX files. */
export interface ContentPage {
    url?: string;
    frontmatter: Frontmatter;
}

const time = (page: ContentPage) => new Date(page.frontmatter.pubDate).getTime();

/** Comparator: most recent `pubDate` first. */
export const byDateDesc = (a: ContentPage, b: ContentPage) => time(b) - time(a);
