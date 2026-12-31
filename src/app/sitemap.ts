import type { MetadataRoute } from "next";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { ensureDatabaseReady } from "@/db/bootstrap";
import { blogPosts, categories, products } from "@/db/schema";
import { getSiteSettings } from "@/lib/data/queries";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await ensureDatabaseReady();
  const [settings, allCategories, allProducts, allPosts] = await Promise.all([
    getSiteSettings(),
    db.select().from(categories).where(eq(categories.noIndex, false)),
    db.select().from(products).where(eq(products.status, "PUBLISHED")),
    db.select().from(blogPosts).where(eq(blogPosts.status, "PUBLISHED")),
  ]);

  const base = (settings?.domain || process.env.SITE_URL || "https://packagingever.com").replace(
    /\/+$/,
    ""
  );
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/quote`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/portfolio`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/track-order`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = allCategories.map((c) => {
    const prefix =
      c.type === "INDUSTRY"
        ? "/boxes-by-industry"
        : c.type === "MATERIAL"
        ? "/materials"
        : "/boxes-by-style";
    return {
      url: `${base}${prefix}/${c.slug}`,
      lastModified: c.updatedAt || now,
      changeFrequency: "weekly",
      priority: 0.85,
    };
  });

  const productRoutes: MetadataRoute.Sitemap = allProducts
    .filter((p) => !p.noIndex)
    .map((p) => ({
      url: `${base}/products/${p.slug}`,
      lastModified: p.updatedAt || now,
      changeFrequency: "weekly",
      priority: 0.9,
    }));

  const blogRoutes: MetadataRoute.Sitemap = allPosts.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: post.updatedAt || now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes, ...blogRoutes];
}
