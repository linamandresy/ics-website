/** Project Pages base path; empty for local/Node hosting. */
export const basePath =
  process.env.GITHUB_PAGES === "true" ||
  process.env.NEXT_PUBLIC_STATIC_EXPORT === "true"
    ? "/ics-website"
    : "";

/** Prefix a root-relative public asset path with the deploy base path. */
export function assetPath(path: string): string {
  if (!path || path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const normalised = path.startsWith("/") ? path : `/${path}`;
  if (!basePath) return normalised;
  if (normalised === basePath || normalised.startsWith(`${basePath}/`)) {
    return normalised;
  }
  return `${basePath}${normalised}`;
}
