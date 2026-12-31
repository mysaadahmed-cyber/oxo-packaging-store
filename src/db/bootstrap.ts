import { eq, sql } from "drizzle-orm";
import { db, pool } from "./index";
import {
  blogPosts,
  categories,
  productCategories,
  products,
  quotesOrders,
  siteSettings,
  users,
} from "./schema";
import { SEED_BLOG_POSTS, SEED_CATEGORIES, SEED_PRODUCTS } from "./seed-data";
import { hashPassword } from "@/lib/auth/password";

const CREATE_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(190) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(32) NOT NULL DEFAULT 'SUPER_ADMIN',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,

  `CREATE TABLE IF NOT EXISTS site_settings (
    id INT PRIMARY KEY,
    brand_name VARCHAR(120) NOT NULL DEFAULT 'Packagingever',
    tagline VARCHAR(240) NOT NULL DEFAULT 'Custom Printed Packaging & Wholesale Boxes for USA & Canada',
    domain VARCHAR(190) NOT NULL DEFAULT 'https://packagingever.com',
    phone VARCHAR(60) NOT NULL DEFAULT '+1 (800) 555-0194',
    whatsapp VARCHAR(60) NOT NULL DEFAULT '+18005550194',
    email VARCHAR(190) NOT NULL DEFAULT 'quotes@packagingever.com',
    us_address VARCHAR(255) NOT NULL DEFAULT 'North America Fulfillment Hub — Chicago, IL, USA',
    ca_address VARCHAR(255) NOT NULL DEFAULT 'Canada Distribution Center — Mississauga, ON, Canada',
    default_currency VARCHAR(8) NOT NULL DEFAULT 'USD',
    cad_rate DECIMAL(8,4) NOT NULL DEFAULT 1.3800,
    announcement_text VARCHAR(255) NOT NULL DEFAULT 'Free Shipping Across USA & Canada • No Die or Plate Charges • Low MOQ from 100 Boxes',
    turnaround_text VARCHAR(120) NOT NULL DEFAULT '6–10 Business Days',
    min_order_text VARCHAR(120) NOT NULL DEFAULT 'Starting at 100 Units',
    logo_url VARCHAR(255) NOT NULL DEFAULT '',
    og_image_url VARCHAR(255) NOT NULL DEFAULT '/images/hero-packaging.jpg',
    social_links JSON NOT NULL,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,

  `CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(140) NOT NULL,
    slug VARCHAR(160) NOT NULL UNIQUE,
    type VARCHAR(24) NOT NULL,
    short_description TEXT NOT NULL,
    rich_content LONGTEXT NOT NULL,
    hero_image_url VARCHAR(255) NOT NULL,
    hero_image_alt VARCHAR(255) NOT NULL DEFAULT '',
    show_in_nav TINYINT(1) NOT NULL DEFAULT 1,
    sort_order INT NOT NULL DEFAULT 0,
    faqs JSON NOT NULL,
    ai_summary TEXT NOT NULL,
    meta_title VARCHAR(180) NOT NULL DEFAULT '',
    meta_description VARCHAR(320) NOT NULL DEFAULT '',
    canonical_url VARCHAR(255) NOT NULL DEFAULT '',
    no_index TINYINT(1) NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,

  `CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(160) NOT NULL,
    slug VARCHAR(180) NOT NULL UNIQUE,
    sku VARCHAR(64) NOT NULL,
    short_description TEXT NOT NULL,
    long_description LONGTEXT NOT NULL,
    images JSON NOT NULL,
    min_order_qty INT NOT NULL DEFAULT 100,
    turnaround_days VARCHAR(64) NOT NULL DEFAULT '6–10 Business Days',
    available_stocks JSON NOT NULL,
    available_printing JSON NOT NULL,
    available_finishes JSON NOT NULL,
    spec_table JSON NOT NULL,
    faqs JSON NOT NULL,
    ai_key_facts JSON NOT NULL,
    featured TINYINT(1) NOT NULL DEFAULT 0,
    status VARCHAR(24) NOT NULL DEFAULT 'PUBLISHED',
    meta_title VARCHAR(180) NOT NULL DEFAULT '',
    meta_description VARCHAR(320) NOT NULL DEFAULT '',
    canonical_url VARCHAR(255) NOT NULL DEFAULT '',
    no_index TINYINT(1) NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,

  `CREATE TABLE IF NOT EXISTS product_categories (
    product_id INT NOT NULL,
    category_id INT NOT NULL,
    PRIMARY KEY (product_id, category_id)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,

  `CREATE TABLE IF NOT EXISTS quotes_orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    reference_code VARCHAR(40) NOT NULL UNIQUE,
    status VARCHAR(32) NOT NULL DEFAULT 'NEW_QUOTE',
    currency VARCHAR(8) NOT NULL DEFAULT 'USD',
    customer_name VARCHAR(140) NOT NULL,
    customer_email VARCHAR(190) NOT NULL,
    customer_phone VARCHAR(60) NOT NULL DEFAULT '',
    company_name VARCHAR(160) NOT NULL DEFAULT '',
    shipping_country VARCHAR(8) NOT NULL DEFAULT 'US',
    shipping_region VARCHAR(100) NOT NULL DEFAULT '',
    product_id INT NULL,
    product_name VARCHAR(180) NOT NULL DEFAULT 'Custom Packaging Box',
    box_style VARCHAR(120) NOT NULL,
    length DECIMAL(8,2) NOT NULL,
    width DECIMAL(8,2) NOT NULL,
    height DECIMAL(8,2) NOT NULL,
    unit VARCHAR(8) NOT NULL DEFAULT 'in',
    quantity INT NOT NULL,
    stock_type VARCHAR(120) NOT NULL,
    printing_side VARCHAR(120) NOT NULL DEFAULT 'Outside Only (CMYK)',
    finishes JSON NOT NULL,
    project_notes TEXT NOT NULL,
    artwork_files JSON NOT NULL,
    proof_files JSON NOT NULL,
    quoted_unit_price DECIMAL(10,4) NULL,
    quoted_total DECIMAL(12,2) NULL,
    shipping_carrier VARCHAR(80) NOT NULL DEFAULT '',
    tracking_number VARCHAR(120) NOT NULL DEFAULT '',
    admin_notes TEXT NOT NULL,
    status_history JSON NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,

  `CREATE TABLE IF NOT EXISTS blog_posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    slug VARCHAR(200) NOT NULL UNIQUE,
    excerpt TEXT NOT NULL,
    content LONGTEXT NOT NULL,
    cover_image_url VARCHAR(255) NOT NULL,
    cover_alt VARCHAR(255) NOT NULL DEFAULT '',
    author_name VARCHAR(120) NOT NULL DEFAULT 'Packaging Engineering Team',
    tags JSON NOT NULL,
    faqs JSON NOT NULL,
    status VARCHAR(24) NOT NULL DEFAULT 'PUBLISHED',
    meta_title VARCHAR(180) NOT NULL DEFAULT '',
    meta_description VARCHAR(320) NOT NULL DEFAULT '',
    canonical_url VARCHAR(255) NOT NULL DEFAULT '',
    published_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,

  `CREATE TABLE IF NOT EXISTS redirects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    source_path VARCHAR(255) NOT NULL UNIQUE,
    destination_path VARCHAR(255) NOT NULL,
    status_code INT NOT NULL DEFAULT 301,
    hits INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,

  `CREATE TABLE IF NOT EXISTS media_assets (
    id VARCHAR(40) PRIMARY KEY,
    filename VARCHAR(220) NOT NULL,
    mime_type VARCHAR(120) NOT NULL,
    size_bytes INT NOT NULL,
    visibility VARCHAR(16) NOT NULL DEFAULT 'PUBLIC',
    alt_text VARCHAR(255) NOT NULL DEFAULT '',
    data LONGBLOB NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
];

async function runBootstrap(): Promise<void> {
  // 1. Ensure all tables exist (zero manual SQL needed on Hostinger)
  for (const statement of CREATE_STATEMENTS) {
    await pool.execute(statement);
  }

  // 2. Ensure default site_settings row (id = 1)
  const existingSettings = await db
    .select({ id: siteSettings.id })
    .from(siteSettings)
    .where(eq(siteSettings.id, 1))
    .limit(1);

  if (existingSettings.length === 0) {
    await db.insert(siteSettings).values({
      id: 1,
      brandName: "OXO Packaging Studio",
      tagline: "Custom Packaging Your Customers Will Love — Low Minimums, Free Design Support & Fast Turnaround",
      domain: process.env.SITE_URL || "https://packagingever.com",
      phone: "+1 (800) 555-0194",
      whatsapp: "+18005550194",
      email: "sales@packagingever.com",
      usAddress: "Head Office: Dallas / Addison, TX — USA Fulfillment Hub",
      caAddress: "Canada Distribution Center — Mississauga, ON, Canada",
      defaultCurrency: "USD",
      cadRate: "1.3800",
      announcementText:
        "Free Shipping Across USA & Canada • No Die & Plate Charges • Starting From 50 Boxes • Free 3D Mockup",
      turnaroundText: "8–12 Business Days",
      minOrderText: "Starting From 50 Boxes",
      logoUrl: "",
      ogImageUrl: "/images/hero-packaging.jpg",
      socialLinks: {
        linkedin: "",
        instagram: "",
        facebook: "",
        youtube: "",
      },
    });
  }

  // 3. Ensure initial SUPER_ADMIN exists
  const existingUsers = await db
    .select({ count: sql<number>`count(*)` })
    .from(users);
  if (Number(existingUsers[0]?.count ?? 0) === 0) {
    const email = (process.env.ADMIN_INITIAL_EMAIL || "admin@packagingever.com")
      .trim()
      .toLowerCase();
    const password = process.env.ADMIN_INITIAL_PASSWORD || "PackagingAdmin!2026";
    await db.insert(users).values({
      name: "Store Owner",
      email,
      passwordHash: hashPassword(password),
      role: "SUPER_ADMIN",
    });
  }

  // 4. Seed starter catalog if categories table is empty
  const existingCategories = await db
    .select({ count: sql<number>`count(*)` })
    .from(categories);

  if (Number(existingCategories[0]?.count ?? 0) === 0) {
    const slugToCategoryId = new Map<string, number>();

    for (const cat of SEED_CATEGORIES) {
      const [result] = await db.insert(categories).values({
        name: cat.name,
        slug: cat.slug,
        type: cat.type,
        shortDescription: cat.shortDescription,
        richContent: cat.richContent,
        heroImageUrl: cat.heroImageUrl,
        heroImageAlt: cat.heroImageAlt,
        showInNav: cat.showInNav,
        sortOrder: cat.sortOrder,
        faqs: cat.faqs,
        aiSummary: cat.aiSummary,
        metaTitle: cat.metaTitle,
        metaDescription: cat.metaDescription,
        canonicalUrl: "",
        noIndex: false,
      });
      slugToCategoryId.set(cat.slug, Number(result.insertId));
    }

    for (const prod of SEED_PRODUCTS) {
      const [result] = await db.insert(products).values({
        name: prod.name,
        slug: prod.slug,
        sku: prod.sku,
        shortDescription: prod.shortDescription,
        longDescription: prod.longDescription,
        images: prod.images,
        minOrderQty: prod.minOrderQty,
        turnaroundDays: prod.turnaroundDays,
        availableStocks: prod.availableStocks,
        availablePrinting: prod.availablePrinting,
        availableFinishes: prod.availableFinishes,
        specTable: prod.specTable,
        faqs: prod.faqs,
        aiKeyFacts: prod.aiKeyFacts,
        featured: prod.featured,
        status: "PUBLISHED",
        metaTitle: prod.metaTitle,
        metaDescription: prod.metaDescription,
        canonicalUrl: "",
        noIndex: false,
      });
      const productId = Number(result.insertId);
      for (const catSlug of prod.categorySlugs) {
        const categoryId = slugToCategoryId.get(catSlug);
        if (categoryId) {
          await db
            .insert(productCategories)
            .values({ productId, categoryId })
            .onDuplicateKeyUpdate({ set: { productId } });
        }
      }
    }

    for (const post of SEED_BLOG_POSTS) {
      await db.insert(blogPosts).values({
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        coverImageUrl: post.coverImageUrl,
        coverAlt: post.coverAlt,
        authorName: post.authorName,
        tags: post.tags,
        faqs: post.faqs,
        status: "PUBLISHED",
        metaTitle: post.metaTitle,
        metaDescription: post.metaDescription,
        canonicalUrl: "",
      });
    }

    // Seed two realistic sample quotes/orders so the Admin CRM and Order Tracker work immediately
    const nowIso = new Date().toISOString();
    await db.insert(quotesOrders).values([
      {
        referenceCode: "PKG-2026-1001",
        status: "PROOF_SENT",
        currency: "USD",
        customerName: "Hannah Brooks",
        customerEmail: "hannah@vervebotanicals.com",
        customerPhone: "+1 (312) 555-0148",
        companyName: "Verve Botanicals LLC",
        shippingCountry: "US",
        shippingRegion: "Illinois",
        productName: "Custom Corrugated Mailer Boxes",
        boxStyle: "Custom Mailer Boxes",
        length: "9.50",
        width: "7.00",
        height: "3.25",
        unit: "in",
        quantity: 500,
        stockType: "E-Flute Corrugated (Kraft)",
        printingSide: "Inside & Outside (CMYK)",
        finishes: ["Aqueous Matte Varnish", "Interior Printing"],
        projectNotes: "Forest green exterior with botanical pattern printed inside top lid.",
        artworkFiles: [],
        proofFiles: [],
        quotedUnitPrice: "2.1800",
        quotedTotal: "1090.00",
        shippingCarrier: "UPS Ground",
        trackingNumber: "",
        adminNotes: "Dieline + 3D render sent for customer sign-off.",
        statusHistory: [
          { status: "NEW_QUOTE", note: "Custom quote submitted online.", at: nowIso },
          { status: "QUOTED", note: "Sent unit quote $2.18 USD/box (free US shipping).", at: nowIso },
          { status: "PROOF_SENT", note: "3D dieline proof uploaded and sent to customer.", at: nowIso },
        ],
      },
      {
        referenceCode: "PKG-2026-1002",
        status: "NEW_QUOTE",
        currency: "CAD",
        customerName: "Liam Tremblay",
        customerEmail: "liam@northshoreatelier.ca",
        customerPhone: "+1 (416) 555-0182",
        companyName: "Northshore Atelier Inc.",
        shippingCountry: "CA",
        shippingRegion: "Ontario",
        productName: "Magnetic Closure Rigid Luxury Boxes",
        boxStyle: "Rigid Luxury Boxes",
        length: "8.00",
        width: "6.00",
        height: "2.75",
        unit: "in",
        quantity: 250,
        stockType: "1200gsm Rigid Chipboard + Art Paper",
        printingSide: "Pantone PMS Spot Colors",
        finishes: ["Soft-Touch Velvet Lamination", "Gold/Silver Foil Stamping", "Custom EVA / Velvet Insert"],
        projectNotes: "Need custom foam insert cavity for 2 frosted glass 50ml jars.",
        artworkFiles: [],
        proofFiles: [],
        shippingCarrier: "",
        trackingNumber: "",
        adminNotes: "",
        statusHistory: [
          { status: "NEW_QUOTE", note: "Custom quote submitted online (Canada / CAD).", at: nowIso },
        ],
      },
    ]);
  }
}

export function ensureDatabaseReady(): Promise<void> {
  if (!globalThis.__packagingeverBootstrapPromise) {
    globalThis.__packagingeverBootstrapPromise = runBootstrap().catch((err) => {
      globalThis.__packagingeverBootstrapPromise = undefined;
      throw err;
    });
  }
  return globalThis.__packagingeverBootstrapPromise;
}
