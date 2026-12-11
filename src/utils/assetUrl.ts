/**
 * Prefixes root-relative public/asset URLs with Vite's configured `BASE_URL`
 * so assets resolve on root domains (localhost, Vercel, Cloudflare) AND
 * subpath deployments (such as GitHub Pages `/repo-name/`).
 * Safely falls back to `'/'` in Node unit test environments.
 */
export function withBase(path: string): string {
  if (/^(https?:|data:|blob:)/i.test(path)) {
    return path;
  }
  const rawBase =
    (typeof import.meta !== 'undefined' &&
      (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL) ||
    '/';
  const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${base}${cleanPath}`;
}
