import { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";
import { getPublicBlogs } from "@/lib/blogStorage";

const SITE_URL = "https://mahadevplastic.com";
const LAST_CONTENT_UPDATE = "2026-12-03T00:00:00.000Z";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  // Core pages (excluding low-value legal pages to focus crawl budget on ranking URLs)
  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/about-us`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/acrylic-sheets`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/our-clients`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/our-work`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/blogs`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact-us`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];

  // Specific Product pages
  const productRoutes: MetadataRoute.Sitemap = PRODUCTS.filter(p => p.slug !== "acrylic-sheets").map((prod) => ({
    url: `${SITE_URL}/${prod.slug}`,
    lastModified: LAST_CONTENT_UPDATE,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  // Blog posts
  const publicBlogs = getPublicBlogs();
  const blogRoutes: MetadataRoute.Sitemap = publicBlogs.map((post) => ({
    url: `${SITE_URL}/blogs/${post.slug}`,
    lastModified: post.updatedAt || post.publishedAt || LAST_CONTENT_UPDATE,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...coreRoutes, ...productRoutes, ...blogRoutes];
}
