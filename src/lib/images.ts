/**
 * Central image loader. Vite resolves every picture at build time via
 * import.meta.glob, replacing CRA's runtime `require()` calls.
 */
const images = import.meta.glob("../pictures/**/*.{png,jpg,jpeg,svg}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

export function getImage(relativePath: string): string {
  const src = images[`../pictures/${relativePath}`];
  if (!src) {
    if (import.meta.env.DEV) console.warn(`[images] not found: ${relativePath}`);
    return "";
  }
  return src;
}
