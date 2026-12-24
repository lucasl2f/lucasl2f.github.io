// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import icon from "astro-icon";

import mdx from "@astrojs/mdx";

// https://astro.build/config
export default defineConfig({
    site: "https://lucasl2f.github.io",
    i18n: {
        defaultLocale: "en",
        locales: ["en", "pt-br"],
    },
    integrations: [icon(), sitemap({
        i18n: {
            defaultLocale: "en",
            locales: { en: "en", "pt-br": "pt-BR" },
        },
        filter: (page) =>
            !page.includes("/blog/tags") && !page.includes("/blog/techs"),
    }), mdx()],

    vite: {
        plugins: [tailwindcss()],
    },
    markdown: {
        shikiConfig: {
            theme: "github-dark",
        },
    },
});