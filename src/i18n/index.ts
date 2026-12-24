import { en, type Dictionary } from "./en";
import { ptBr } from "./pt-br";

/** Keep in step with `i18n` and the sitemap options in `astro.config.mjs`. */
export const locales = ["en", "pt-br"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Value for `lang` and `hreflang` attributes and for date formatting. */
export const languageTags: Record<Locale, string> = {
    en: "en",
    "pt-br": "pt-BR",
};

const dictionaries: Record<Locale, Dictionary> = { en, "pt-br": ptBr };

/** Narrows `Astro.currentLocale` to a supported locale. */
export const toLocale = (value?: string): Locale =>
    locales.find((locale) => locale === value) ?? defaultLocale;

export const useTranslations = (locale?: string) =>
    dictionaries[toLocale(locale)];

/** `localizePath("/projects", "pt-br")` gives `/pt-br/projects`. */
export const localizePath = (path: string, locale?: string) => {
    const target = toLocale(locale);
    return target === defaultLocale ? path : `/${target}${path}`;
};

/** The English path of any page: removes a leading `/pt-br`. */
export const unlocalizePath = (path: string) => {
    const [, first = "", ...rest] = path.split("/");
    return first !== defaultLocale && locales.some((locale) => locale === first)
        ? `/${rest.join("/")}`
        : path;
};

/** The `[...locale]` route parameter: English pages have no prefix. */
export const localeParam = (locale: Locale) =>
    locale === defaultLocale ? undefined : locale;

export const localePaths = () =>
    locales.map((locale) => ({ params: { locale: localeParam(locale) } }));
