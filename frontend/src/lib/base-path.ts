/** Must match `basePath` in next.config.mjs */
export const BASE_PATH = "/studio";

/** Prefix public `/…` paths so `<img>` / `<video>` work under basePath. */
export function withBasePath(path: string | undefined | null): string {
  if (!path) return "";
  if (
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("data:") ||
    path.startsWith("blob:") ||
    path.startsWith("//")
  ) {
    return path;
  }
  if (path.startsWith(BASE_PATH + "/") || path === BASE_PATH) return path;
  return path.startsWith("/") ? `${BASE_PATH}${path}` : `${BASE_PATH}/${path}`;
}
