/**
 * Public address of the site, used for the canonical link, sitemap and
 * social sharing tags. Server-side only.
 */
export function getSiteUrl(): string {
  const explicit = (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  // Set automatically by Vercel to the project's production domain.
  const vercel = (process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "").trim();
  if (vercel) return `https://${vercel}`;

  return "http://localhost:3000";
}
