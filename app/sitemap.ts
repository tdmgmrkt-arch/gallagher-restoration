import type { MetadataRoute } from "next";

import { BLOG_POSTS, BLOG_SLUGS, POST_PAGE_COUNT } from "@/lib/blog-content";
import { CITY_SLUGS } from "@/lib/city-content";
import { COUNTY_SLUGS } from "@/lib/county-content";
import { SERVICE_SLUGS } from "@/lib/service-content";

const BASE_URL = "https://gallagherrestoration.com";

const STATIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/services", changeFrequency: "weekly", priority: 0.9 },
  { path: "/service-areas", changeFrequency: "weekly", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
  { path: "/financing", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact-us", changeFrequency: "monthly", priority: 0.8 },
  // Storm-event landing page (Tropical Storm Rachel, Oct 2026). Lives outside the
  // SERVICE_CONTENT set because it is a hand-built paid-traffic page, so it has to
  // be listed here by hand. Retire this entry when the campaign ends.
  { path: "/newport-beach-flood-damage", changeFrequency: "weekly", priority: 0.8 },
  { path: "/faqs", changeFrequency: "monthly", priority: 0.6 },
  { path: "/news", changeFrequency: "weekly", priority: 0.6 },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms-of-service", changeFrequency: "yearly", priority: 0.3 },
  // Public URLs required by A2P 10DLC / toll-free messaging registration —
  // carriers verify that both are live and indexable before approving a campaign.
  { path: "/sms-terms", changeFrequency: "yearly", priority: 0.3 },
  { path: "/sms-privacy-policy", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries = STATIC_ROUTES.map((r) => ({
    url: `${BASE_URL}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  const serviceEntries = SERVICE_SLUGS.map((slug) => ({
    url: `${BASE_URL}/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const countyEntries = COUNTY_SLUGS.map((slug) => ({
    url: `${BASE_URL}/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const cityEntries = CITY_SLUGS.map((slug) => ({
    url: `${BASE_URL}/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Paginated article index: page 1 is already covered by the /news static route.
  const newsPageEntries = Array.from(
    { length: Math.max(0, POST_PAGE_COUNT - 1) },
    (_, i) => ({
      url: `${BASE_URL}/news/page/${i + 2}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.4,
    }),
  );

  const blogEntries = BLOG_SLUGS.map((slug) => {
    const post = BLOG_POSTS[slug];
    return {
      url: `${BASE_URL}/news/${slug}`,
      lastModified: new Date(post.dateModified),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    };
  });

  return [
    ...staticEntries,
    ...serviceEntries,
    ...countyEntries,
    ...cityEntries,
    ...newsPageEntries,
    ...blogEntries,
  ];
}
