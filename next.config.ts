import type { NextConfig } from "next";

const LEGACY_CITY_SLUGS = [
  "lake-elsinore",
  "san-jacinto",
  "nuevo",
  "murrieta",
  "hemet",
  "wildomar",
  "perris",
  "winchester",
  "sun-city",
  "temecula",
  "corona",
  "canyon-lake",
];

// Legacy WordPress posts. Every one of these was migrated to /news/<same-slug>,
// so the slug is reused verbatim on both sides — do not "tidy" this list into
// the kills below, these are real content pages that hold rankings.
const LEGACY_POSTS = [
  "what-is-water-fire-and-mold-restoration",
  "the-basics-of-water-damage",
  "fire-damage-the-basics",
  "most-common-fire-damage-in-a-home",
  "how-to-prepare-your-southern-california-home-for-winter",
  "how-gallagher-restoration-can-save-turkey-day",
  "the-passion-behind-gallagher-restoration",
  "qualified-experts-for-you-needs",
];

// Genuinely contentless on the old site — nothing to preserve, send them home.
// /gallagher-restoration-canyon-lake is NOT here: it was a real city page and
// now points at /canyon-lake-ca (the -ca variant is handled by LEGACY_CITY_SLUGS).
const WORDPRESS_KILLS = [
  "/sample-page",
  "/gallagher-restoration-draft",
  "/portfolio",
  "/gallagher-restoration-youtube",
];

// Los Angeles County was dropped from the service area on 2026-10-19. The county
// page, its five city pages, and the two LA-geography wildfire event pages were
// archived to archive/los-angeles-county/ rather than deleted. These URLs were
// live and indexed, so they 301 rather than 404 — city/county traffic to
// /service-areas (the honest answer to "do you cover me"), and the wildfire
// event pages to /wildfire, which is the same topic minus the geography.
// Delete these if the county is ever restored, or the restored pages will
// redirect away and be unreachable.
const REMOVED_LA_AREA_PAGES = [
  "/los-angeles-county",
  "/los-angeles-ca",
  "/santa-clarita-ca",
  "/pomona-ca",
  "/torrance-ca",
  "/glendale-ca",
];

const REMOVED_LA_WILDFIRE_PAGES = ["/wildfire-palisades", "/wildfire-altadena"];

const SECURITY_HEADERS = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
];

const nextConfig: NextConfig = {
  images: {
    // Next 16 only serves qualities listed here; anything else 400s. 75 is the
    // default and stays for ordinary content imagery. 55 exists for hero photos
    // that sit under a heavy dark scrim, where the compression that quality buys
    // is invisible but the bytes still land on LCP. Don't reach for 55 on an
    // image a visitor actually looks at directly.
    qualities: [55, 75],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: SECURITY_HEADERS,
      },
    ];
  },
  async redirects() {
    return [
      ...LEGACY_CITY_SLUGS.map((slug) => ({
        source: `/gallagher-restoration-${slug}-ca`,
        destination: `/${slug}-ca`,
        permanent: true,
      })),
      ...LEGACY_POSTS.map((slug) => ({
        source: `/${slug}`,
        destination: `/news/${slug}`,
        permanent: true,
      })),
      // Old city page that predates the -ca suffix convention.
      {
        source: "/gallagher-restoration-canyon-lake",
        destination: "/canyon-lake-ca",
        permanent: true,
      },
      // WordPress blog taxonomy. Wildcarded rather than enumerated so any
      // category/tag that was never in the sitemap still lands somewhere real.
      { source: "/category/:path*", destination: "/news", permanent: true },
      { source: "/tag/:path*", destination: "/news", permanent: true },
      { source: "/author/:path*", destination: "/about", permanent: true },
      // /news is page 1 of the article index — keep a single canonical URL for it.
      { source: "/news/page/1", destination: "/news", permanent: true },
      { source: "/menifee", destination: "/menifee-ca", permanent: true },
      {
        source: "/water-damage-remediation",
        destination: "/water-damage-restoration",
        permanent: true,
      },
      // Dropped service area (see REMOVED_LA_AREA_PAGES above). /santa-clarita is
      // listed explicitly because the old WordPress URL had no -ca suffix and used
      // to chain through /santa-clarita-ca, which no longer exists.
      ...[...REMOVED_LA_AREA_PAGES, "/santa-clarita"].map((source) => ({
        source,
        destination: "/service-areas",
        permanent: true,
      })),
      ...REMOVED_LA_WILDFIRE_PAGES.map((source) => ({
        source,
        destination: "/wildfire",
        permanent: true,
      })),
      // Chula Vista was removed from the San Diego County city list on 2026-12-16
      // at the client's request. The city page was live and indexed, so the URL
      // 301s to San Diego — the closest remaining city page — rather than 404ing.
      { source: "/chula-vista-ca", destination: "/san-diego-ca", permanent: true },
      { source: "/chula-vista", destination: "/san-diego-ca", permanent: true },
      ...WORDPRESS_KILLS.map((source) => ({
        source,
        destination: "/",
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
