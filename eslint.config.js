import js from "@eslint/js";
import tseslint from "typescript-eslint";
import astro from "eslint-plugin-astro";

export default [
    { ignores: ["dist/", ".astro/", "node_modules/"] },
    js.configs.recommended,
    ...tseslint.configs.recommended,
    ...astro.configs.recommended,
    {
        // Astro's generated env.d.ts file relies on triple-slash references
        files: ["src/env.d.ts"],
        rules: { "@typescript-eslint/triple-slash-reference": "off" },
    },
    {
        languageOptions: {
            globals: {
                document: "readonly",
                window: "readonly",
                localStorage: "readonly",
                navigator: "readonly",
                IntersectionObserver: "readonly",
                console: "readonly",
            },
        },
    },
];
