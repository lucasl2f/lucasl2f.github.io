/** Drops trailing slashes so "/about-me" and "/about-me/" compare as equal. */
export const normalizePath = (path: string) => path.replace(/\/+$/, "") || "/";
