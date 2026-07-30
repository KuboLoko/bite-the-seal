/**
 * Resolves a path against Vite's configured base (import.meta.env.BASE_URL),
 * so hardcoded references to files in public/ still work when the site is
 * deployed under a subpath (e.g. GitHub Pages project sites). Plain string
 * literals like `src="/gallery/foo.webp"` bypass Vite's own base rewriting,
 * which only applies to index.html — this covers the gap for JS-rendered
 * references.
 */
export function publicUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}
