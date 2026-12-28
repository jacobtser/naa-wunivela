/** Prefix a public path with the deploy base path (empty on Render, /naa-wunivela on GitHub Pages). */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (p: string) => (p.startsWith("http") ? p : `${BASE}${p}`);
