import { and, asc, desc, eq, inArray, like, or, sql } from "drizzle-orm";
import { db } from "@/db";
import { ensureDatabaseReady } from "@/db/bootstrap";
import {
  blogPosts,
  categories,
  productCategories,
  products,
  quotesOrders,
  redirects,
  siteSettings,
  type CategoryType,
} from "@/db/schema";

export async function getSiteSettings() {
  await ensureDatabaseReady();
  const rows = await db
    .select()
    .from(siteSettings)
    .where(eq(siteSettings.id, 1))
    .limit(1);
  return rows[0];
}

export async function getAllCategories(type?: CategoryType) {
  await ensureDatabaseReady();
  if (type) {
    return db
      .select()
      .from(categories)
      .where(eq(categories.type, type))
      .orderBy(asc(categories.sortOrder), asc(categories.name));
  }
  return db
    .select()
    .from(categories)
    .orderBy(asc(categories.type), asc(categories.sortOrder), asc(categories.name));
}

export async function getNavigationData() {
  await ensureDatabaseReady();
  const [settings, allCats] = await Promise.all([
    getSiteSettings(),
    db
      .select({
        id: categories.id,
        name: categories.name,
        slug: categories.slug,
        type: categories.type,
        showInNav: categories.showInNav,
        sortOrder: categories.sortOrder,
        shortDescription: categories.shortDescription,
        heroImageUrl: categories.heroImageUrl,
      })
      .from(categories)
      .orderBy(asc(categories.sortOrder), asc(categories.name)),
  ]);

  return {
    settings,
    industries: allCats.filter((c) => c.type === "INDUSTRY"),
    boxStyles: allCats.filter((c) => c.type === "BOX_STYLE"),
    materials: allCats.filter((c) => c.type === "MATERIAL"),
  };
}

export async function getCategoryBySlug(slug: string, expectedType?: CategoryType) {
  await ensureDatabaseReady();
  const cond = expectedType
    ? and(eq(categories.slug, slug), eq(categories.type, expectedType))
    : eq(categories.slug, slug);
  const rows = await db.select().from(categories).where(cond).limit(1);
  const category = rows[0];
  if (!category) return null;

  const links = await db
    .select({ productId: productCategories.productId })
    .from(productCategories)
    .where(eq(productCategories.categoryId, category.id));

  const ids = links.map((l) => l.productId);
  const catProducts =
    ids.length > 0
      ? await db
          .select()
          .from(products)
          .where(and(inArray(products.id, ids), eq(products.status, "PUBLISHED")))
          .orderBy(desc(products.featured), asc(products.name))
      : [];

  return { category, products: catProducts };
}

export async function getPublishedProducts(limit?: number) {
  await ensureDatabaseReady();
  const base = db
    .select()
    .from(products)
    .where(eq(products.status, "PUBLISHED"))
    .orderBy(desc(products.featured), desc(products.updatedAt));
  return limit ? base.limit(limit) : base;
}

export async function getFeaturedProducts(limit = 20) {
  await ensureDatabaseReady();
  return db
    .select()
    .from(products)
    .where(and(eq(products.status, "PUBLISHED"), eq(products.featured, true)))
    .orderBy(asc(products.id))
    .limit(limit);
}

export async function getTrendingProducts(limit = 8) {
  await ensureDatabaseReady();
  return db
    .select()
    .from(products)
    .where(and(eq(products.status, "PUBLISHED"), eq(products.featured, false)))
    .orderBy(asc(products.id))
    .limit(limit);
}

export async function getProductBySlug(slug: string) {
  await ensureDatabaseReady();
  const rows = await db
    .select()
    .from(products)
    .where(and(eq(products.slug, slug), eq(products.status, "PUBLISHED")))
    .limit(1);
  const product = rows[0];
  if (!product) return null;

  const links = await db
    .select({ categoryId: productCategories.categoryId })
    .from(productCategories)
    .where(eq(productCategories.productId, product.id));

  const catIds = links.map((l) => l.categoryId);
  const productCats =
    catIds.length > 0
      ? await db.select().from(categories).where(inArray(categories.id, catIds))
      : [];

  const related = await db
    .select()
    .from(products)
    .where(and(eq(products.status, "PUBLISHED"), sql`${products.id} != ${product.id}`))
    .orderBy(desc(products.featured), asc(products.id))
    .limit(4);

  return { product, categories: productCats, related };
}

export async function getPublishedBlogPosts(limit?: number) {
  await ensureDatabaseReady();
  const q = db
    .select()
    .from(blogPosts)
    .where(eq(blogPosts.status, "PUBLISHED"))
    .orderBy(desc(blogPosts.publishedAt));
  return limit ? q.limit(limit) : q;
}

export async function getBlogPostBySlug(slug: string) {
  await ensureDatabaseReady();
  const rows = await db
    .select()
    .from(blogPosts)
    .where(and(eq(blogPosts.slug, slug), eq(blogPosts.status, "PUBLISHED")))
    .limit(1);
  return rows[0] ?? null;
}

export async function searchCatalog(query: string) {
  await ensureDatabaseReady();
  const cleaned = query.trim();
  if (!cleaned) {
    return { products: [], categories: [], posts: [] };
  }
  const pattern = `%${cleaned}%`;
  const [matchedProducts, matchedCategories, matchedPosts] = await Promise.all([
    db
      .select()
      .from(products)
      .where(
        and(
          eq(products.status, "PUBLISHED"),
          or(
            like(products.name, pattern),
            like(products.shortDescription, pattern),
            like(products.sku, pattern)
          )
        )
      )
      .limit(12),
    db
      .select()
      .from(categories)
      .where(
        or(like(categories.name, pattern), like(categories.shortDescription, pattern))
      )
      .limit(8),
    db
      .select()
      .from(blogPosts)
      .where(
        and(
          eq(blogPosts.status, "PUBLISHED"),
          or(like(blogPosts.title, pattern), like(blogPosts.excerpt, pattern))
        )
      )
      .limit(6),
  ]);
  return {
    products: matchedProducts,
    categories: matchedCategories,
    posts: matchedPosts,
  };
}

export interface SeoAuditIssue {
  severity: "warning" | "error";
  entityType: "PRODUCT" | "CATEGORY" | "BLOG";
  entityId: number;
  title: string;
  slug: string;
  message: string;
}

export async function runSeoHealthAudit(): Promise<{
  score: number;
  issues: SeoAuditIssue[];
  checkedCount: number;
}> {
  await ensureDatabaseReady();
  const [allProducts, allCategories, allPosts] = await Promise.all([
    db.select().from(products),
    db.select().from(categories),
    db.select().from(blogPosts),
  ]);

  const issues: SeoAuditIssue[] = [];
  let checks = 0;

  for (const p of allProducts) {
    checks += 4;
    if (!p.metaTitle || p.metaTitle.length < 25 || p.metaTitle.length > 65) {
      issues.push({
        severity: "warning",
        entityType: "PRODUCT",
        entityId: p.id,
        title: p.name,
        slug: p.slug,
        message: `Meta title length (${p.metaTitle.length} chars) should ideally be 25–65 characters.`,
      });
    }
    if (!p.metaDescription || p.metaDescription.length < 80 || p.metaDescription.length > 165) {
      issues.push({
        severity: "warning",
        entityType: "PRODUCT",
        entityId: p.id,
        title: p.name,
        slug: p.slug,
        message: `Meta description length (${p.metaDescription.length} chars) should ideally be 80–165 characters.`,
      });
    }
    if (!p.images?.length || p.images.some((img) => !img.alt || img.alt.trim().length < 5)) {
      issues.push({
        severity: "error",
        entityType: "PRODUCT",
        entityId: p.id,
        title: p.name,
        slug: p.slug,
        message: "Missing descriptive alt text on one or more product images.",
      });
    }
    if (!p.aiKeyFacts?.length || !p.faqs?.length) {
      issues.push({
        severity: "warning",
        entityType: "PRODUCT",
        entityId: p.id,
        title: p.name,
        slug: p.slug,
        message: "Add AI Key Facts and FAQs to boost AI Overviews & ChatGPT/Perplexity citations.",
      });
    }
  }

  for (const c of allCategories) {
    checks += 2;
    if (!c.aiSummary || c.aiSummary.length < 50) {
      issues.push({
        severity: "warning",
        entityType: "CATEGORY",
        entityId: c.id,
        title: c.name,
        slug: c.slug,
        message: "Category AI Summary is short or missing.",
      });
    }
    if (!c.heroImageAlt || c.heroImageAlt.trim().length < 5) {
      issues.push({
        severity: "error",
        entityType: "CATEGORY",
        entityId: c.id,
        title: c.name,
        slug: c.slug,
        message: "Missing hero image alt text.",
      });
    }
  }

  for (const post of allPosts) {
    checks += 2;
    if (!post.coverAlt || post.coverAlt.trim().length < 5) {
      issues.push({
        severity: "error",
        entityType: "BLOG",
        entityId: post.id,
        title: post.title,
        slug: post.slug,
        message: "Missing blog cover image alt text.",
      });
    }
    if (!post.metaDescription || post.metaDescription.length < 70) {
      issues.push({
        severity: "warning",
        entityType: "BLOG",
        entityId: post.id,
        title: post.title,
        slug: post.slug,
        message: "Blog meta description should be at least 70 characters.",
      });
    }
  }

  const penalty = issues.reduce((acc, i) => acc + (i.severity === "error" ? 4 : 2), 0);
  const score = Math.max(0, Math.min(100, 100 - Math.round((penalty / Math.max(1, checks)) * 100)));

  return {
    score,
    issues,
    checkedCount: allProducts.length + allCategories.length + allPosts.length,
  };
}

export async function getAdminDashboardOverview() {
  await ensureDatabaseReady();
  const [
    allQuotes,
    productStats,
    categoryStats,
    blogStats,
    redirectStats,
    seoAudit,
  ] = await Promise.all([
    db.select().from(quotesOrders).orderBy(desc(quotesOrders.createdAt)).limit(10),
    db.select({ count: sql<number>`count(*)` }).from(products).where(eq(products.status, "PUBLISHED")),
    db.select({ count: sql<number>`count(*)` }).from(categories),
    db.select({ count: sql<number>`count(*)` }).from(blogPosts).where(eq(blogPosts.status, "PUBLISHED")),
    db.select({ count: sql<number>`count(*)` }).from(redirects),
    runSeoHealthAudit(),
  ]);

  const quoteCounts = await db
    .select({
      status: quotesOrders.status,
      count: sql<number>`count(*)`,
    })
    .from(quotesOrders)
    .groupBy(quotesOrders.status);

  const countMap = new Map<string, number>();
  for (const row of quoteCounts) {
    countMap.set(row.status, Number(row.count));
  }

  const newQuotes = countMap.get("NEW_QUOTE") || 0;
  const activeOrders =
    (countMap.get("QUOTED") || 0) +
    (countMap.get("APPROVED") || 0) +
    (countMap.get("PROOF_SENT") || 0) +
    (countMap.get("IN_PRODUCTION") || 0) +
    (countMap.get("QUALITY_CHECK") || 0) +
    (countMap.get("SHIPPED") || 0);

  return {
    newQuotes,
    activeOrders,
    publishedProducts: Number(productStats[0]?.count ?? 0),
    totalCategories: Number(categoryStats[0]?.count ?? 0),
    publishedPosts: Number(blogStats[0]?.count ?? 0),
    totalRedirects: Number(redirectStats[0]?.count ?? 0),
    seoScore: seoAudit.score,
    seoIssueCount: seoAudit.issues.length,
    recentQuotes: allQuotes,
  };
}
