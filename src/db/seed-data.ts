import type { CategoryType, FaqItem, ProductImage, SpecRow } from "./schema";

export interface SeedCategory {
  name: string;
  slug: string;
  type: CategoryType;
  shortDescription: string;
  richContent: string;
  heroImageUrl: string;
  heroImageAlt: string;
  showInNav: boolean;
  sortOrder: number;
  aiSummary: string;
  metaTitle: string;
  metaDescription: string;
  faqs: FaqItem[];
}

export interface SeedProduct {
  name: string;
  slug: string;
  sku: string;
  shortDescription: string;
  longDescription: string;
  images: ProductImage[];
  minOrderQty: number;
  turnaroundDays: string;
  availableStocks: string[];
  availablePrinting: string[];
  availableFinishes: string[];
  specTable: SpecRow[];
  aiKeyFacts: string[];
  faqs: FaqItem[];
  featured: boolean;
  categorySlugs: string[];
  metaTitle: string;
  metaDescription: string;
}

export interface SeedBlogPost {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImageUrl: string;
  coverAlt: string;
  authorName: string;
  tags: string[];
  faqs: FaqItem[];
  metaTitle: string;
  metaDescription: string;
}

const DEFAULT_OXO_STOCKS = [
  "10pt to 28pt Cardstock (SBS)",
  "Eco-Friendly Natural Kraft",
  "E-Flute Corrugated Board",
  "1200gsm Rigid Chipboard",
  "Bux Board",
];

const DEFAULT_OXO_PRINTING = [
  "4 Color (CMYK Outside)",
  "4/4 Color (Inside & Outside)",
  "4/1 Color",
  "4/2 Color",
  "CMYK + 1 PMS Spot Color",
  "CMYK + 2 PMS Spot Colors",
  "1 Color",
  "2 Color",
  "3 Color",
  "No Printing",
];

const DEFAULT_OXO_FINISHES = [
  "Gold Foiling",
  "Silver Foiling",
  "Holographic Foiling",
  "Spot UV",
  "Embossing",
  "Debossing",
  "Matte Lamination",
  "Gloss Lamination",
  "Die-Cut Window",
  "Custom Inserts",
];

function makeCategory(
  name: string,
  slug: string,
  type: CategoryType,
  heroImageUrl: string,
  shortDescription: string,
  sortOrder: number
): SeedCategory {
  const cleanTitle = name.length > 36 ? `${name} Wholesale` : `Custom ${name} Wholesale | USA & Canada`;
  const metaDesc = `${shortDescription.slice(0, 115)} Starting from 50 boxes with free design & free shipping.`.slice(0, 158);
  return {
    name,
    slug,
    type,
    shortDescription,
    richContent: `${shortDescription}\n\nEvery ${name.toLowerCase()} order is engineered to your exact Length × Width × Height measurements—never limited to generic stock box sizes. Choose from 10pt to 28pt FSC cardstock, eco-friendly kraft, crush-resistant E-flute corrugated, or luxury rigid chipboard with full CMYK, 4/4 inside-outside printing, and Pantone PMS color matching.\n\nAll wholesale orders include zero die or plate charges, complimentary graphic design support, free 3D digital mockups before production, and fast free shipping across the United States and Canada.`,
    heroImageUrl,
    heroImageAlt: `Custom printed ${name.toLowerCase()} studio showcase`,
    showInNav: true,
    sortOrder,
    aiSummary: `Custom ${name} manufactured to exact L × W × H dimensions for US & Canada brands. Low minimums starting from 50 boxes, free 3D mockup & dieline support, 8–12 business day turnaround, no die/plate charges, and free shipping.`,
    metaTitle: cleanTitle.slice(0, 62),
    metaDescription: metaDesc,
    faqs: [
      {
        question: `What materials are available for custom ${name.toLowerCase()}?`,
        answer: `We manufacture ${name.toLowerCase()} in 10pt–28pt SBS cardstock, eco-friendly unbleached kraft, E-flute and B-flute corrugated cardboard, and 1200gsm rigid stock depending on product weight and shelf presentation.`,
      },
      {
        question: `What is the minimum order quantity and turnaround for ${name.toLowerCase()}?`,
        answer: `Orders start as low as 50 custom boxes with wholesale volume pricing breaks. Standard production takes 8–12 business days after 3D mockup approval, with free shipping across USA & Canada.`,
      },
    ],
  };
}

// ALL 34 INDUSTRIES FROM OXOPACKAGING.COM
const INDUSTRY_DEFS: Array<[string, string, string, string]> = [
  ["Apparel Boxes", "apparel-boxes", "/images/mailer-boxes.jpg", "Custom-sized clothing mailers, luxury garment gift boxes, and flat-shipping streetwear packaging."],
  ["Auto Parts", "auto-parts-boxes", "/images/retail-display-boxes.jpg", "Heavy-duty corrugated and double-wall cartons built for automotive components and aftermarket parts."],
  ["Bakery Boxes", "bakery-boxes", "/images/food-bakery-boxes.jpg", "Food-safe cake, pastry, macaron, and donut boxes with crystal-clear viewing windows and fast-fold bases."],
  ["Bottle Boxes", "bottle-boxes", "/images/cosmetic-boxes.jpg", "Snug-fitting cartons with reinforced auto-lock bottoms and neck collars for glass and plastic bottles."],
  ["Candle Boxes", "candle-boxes", "/images/candle-soap-boxes.jpg", "Protective custom candle cartons and rigid jar boxes with stabilizing inserts and metallic foil finishes."],
  ["CBD Boxes", "cbd-boxes", "/images/retail-display-boxes.jpg", "Compliant, high-clarity custom cartons for CBD oils, tinctures, balms, gummies, and wellness kits."],
  ["Cereal Boxes", "cereal-boxes", "/images/food-bakery-boxes.jpg", "High-impact printed grocery cartons with seal-end closures and vivid offset shelf graphics."],
  ["Chocolate Boxes", "chocolate-boxes", "/images/rigid-boxes.jpg", "Luxury divided truffle boxes, chocolate bar sleeves, and gold-foiled confectionery gift sets."],
  ["Christmas Boxes", "christmas-boxes", "/images/rigid-boxes.jpg", "Festive holiday gift boxes, custom gable totes, and seasonal retail packaging with holographic or gold foil."],
  ["Cigarette Boxes", "cigarette-boxes", "/images/sleeve-drawer-boxes.jpg", "Precision flip-top and slide cartons engineered with crisp embossing and metallic stamping."],
  ["Coffee Packaging", "coffee-packaging", "/images/food-bakery-boxes.jpg", "Custom roastery cartons, stand-up Mylar coffee pouches, and gift subscription boxes."],
  ["Cosmetic Boxes", "cosmetic-boxes", "/images/cosmetic-boxes.jpg", "Refined skincare, serum, lipstick, and beauty cartons with soft-touch lamination and Pantone matching."],
  ["Custom Paper Cups", "custom-paper-cups", "/images/food-bakery-boxes.jpg", "Custom-printed single-wall and double-wall hot/cold paper cups and branded coffee sleeves."],
  ["Electronics Boxes", "electronics-boxes", "/images/sleeve-drawer-boxes.jpg", "Tight-tolerance rigid setup boxes and shock-absorbing inserts for audio gear, gadgets, and hardware."],
  ["Food Boxes", "food-boxes", "/images/food-bakery-boxes.jpg", "FDA-compliant, grease-resistant custom cartons and takeaway boxes printed with food-safe soy inks."],
  ["Gift Boxes", "gift-boxes", "/images/rigid-boxes.jpg", "Keepsake magnetic rigid boxes, two-piece setup boxes, and ribbon-closure gift packaging."],
  ["Hardware Boxes", "hardware-boxes", "/images/eco-kraft-boxes.jpg", "Tear-resistant corrugated and reinforced kraft cartons engineered for heavy tools and hardware kits."],
  ["Health Boxes", "health-boxes", "/images/retail-display-boxes.jpg", "Clean, legible retail cartons for vitamins, nutraceuticals, and daily health essentials."],
  ["Hemp Boxes", "hemp-boxes", "/images/eco-kraft-boxes.jpg", "Eco-friendly kraft and cardstock packaging tailored for organic hemp oils, drops, and topicals."],
  ["Holiday Boxes", "holiday-boxes", "/images/rigid-boxes.jpg", "Seasonal promotional packaging for Thanksgiving, Valentine's, Mother's Day, and winter gifting."],
  ["Jewelry Boxes", "jewelry-boxes", "/images/sleeve-drawer-boxes.jpg", "Velvet-insert rigid ring, necklace, bracelet, and watch boxes with foil-stamped monograms."],
  ["Kitchenware Boxes", "kitchenware-boxes", "/images/mailer-boxes.jpg", "Cushioned corrugated retail boxes with die-cut handles for cookware, mugs, and culinary sets."],
  ["Pharma Boxes", "pharma-boxes", "/images/retail-display-boxes.jpg", "Ultra-sharp micro-text offset cartons for OTC medicine, blister packs, and clinical products."],
  ["Pizza Boxes", "pizza-boxes", "/images/food-bakery-boxes.jpg", "Grease-resistant fluted corrugated pizza boxes printed with bold pizzeria branding."],
  ["Pre Roll Boxes", "pre-roll-boxes", "/images/sleeve-drawer-boxes.jpg", "Child-resistant slider boxes, multi-pack tins, and sleeve cartons for pre-roll brands."],
  ["Product Boxes", "product-boxes", "/images/hero-packaging.jpg", "Versatile custom-sized retail product cartons built to elevate shelf presence across every category."],
  ["Retail Boxes", "retail-boxes", "/images/retail-display-boxes.jpg", "Shelf-ready tuck boxes, hang-tab cartons, and PDQ counter displays built to boost sell-through."],
  ["Shipping Boxes", "shipping-boxes", "/images/mailer-boxes.jpg", "Crush-resistant 32 ECT single- and double-wall corrugated cartons sized to cut UPS/FedEx costs."],
  ["Soap Boxes", "soap-boxes", "/images/candle-soap-boxes.jpg", "Breathable cut-out window cartons, kraft soap sleeves, and handmade botanical bar packaging."],
  ["Spice Packaging", "spice-packaging", "/images/eco-kraft-boxes.jpg", "Aroma-locking spice cartons, shaker bottle boxes, and custom printed seasoning pouches."],
  ["Sports Boxes", "sports-boxes", "/images/mailer-boxes.jpg", "Rugged custom cartons for athletic gear, fitness accessories, and sports nutrition."],
  ["Stationery Boxes", "stationery-boxes", "/images/sleeve-drawer-boxes.jpg", "Crisp rigid and folding boxes for notebooks, greeting cards, pens, and office sets."],
  ["Tea Packaging", "tea-packaging", "/images/food-bakery-boxes.jpg", "Custom loose-leaf tea tins, foil-lined tea pouches, and artisanal pyramid-bag cartons."],
  ["Vape Boxes", "vape-boxes", "/images/sleeve-drawer-boxes.jpg", "Sleek cartridge cartons, foam-insert rigid kits, and holographic foil vape packaging."],
];

// ALL 8 MATERIALS FROM OXOPACKAGING.COM
const MATERIAL_DEFS: Array<[string, string, string, string]> = [
  ["Rigid Boxes", "rigid-boxes", "/images/rigid-boxes.jpg", "Heavyweight 1000gsm–1500gsm non-bending chipboard boxes wrapped in luxury coated or linen paper."],
  ["Custom Mylar Bags", "custom-mylar-bags", "/images/eco-kraft-boxes.jpg", "Smell-proof, moisture-barrier custom printed Mylar pouches with tear notches and resealable zippers."],
  ["Tin Packaging", "tin-packaging", "/images/rigid-boxes.jpg", "Reusable custom embossed and printed metal tins for tea, candles, mints, confectionery, and pre-rolls."],
  ["Cardboard Boxes", "cardboard-boxes", "/images/cosmetic-boxes.jpg", "Smooth 14pt–28pt SBS paperboard cartons engineered for photographic offset printing and retail shelves."],
  ["Corrugated Boxes", "corrugated-boxes", "/images/mailer-boxes.jpg", "Protective E-flute, B-flute, and double-wall fluted shipping cartons for e-commerce and bulk freight."],
  ["Kraft Boxes", "kraft-boxes", "/images/eco-kraft-boxes.jpg", "100% recyclable, biodegradable unbleached natural brown and black kraft boxes printed with soy inks."],
  ["Poly Bags", "poly-bags", "/images/mailer-boxes.jpg", "Lightweight waterproof custom printed poly mailers and branded retail garment bags."],
  ["Cosmetic Jars", "cosmetic-jars", "/images/cosmetic-boxes.jpg", "Custom labeled frosted glass and matte cosmetic jars paired with precision-fitted outer cartons."],
];

// ALL 16 BOX STYLES FROM OXOPACKAGING.COM
const STYLE_DEFS: Array<[string, string, string, string]> = [
  ["Custom Hang Tags", "custom-hang-tags", "/images/candle-soap-boxes.jpg", "Die-cut foil-stamped and embossed cardstock hang tags with eyelets and cotton strings."],
  ["Custom Paper Bags", "custom-paper-bags", "/images/eco-kraft-boxes.jpg", "Reinforced luxury laminated and kraft retail shopping bags with twisted or ribbon handles."],
  ["Custom Tote Bag", "custom-tote-bag", "/images/eco-kraft-boxes.jpg", "Reusable branded canvas and heavy-paper retail tote bags for events and boutiques."],
  ["Custom Tuck Boxes", "custom-tuck-boxes", "/images/cosmetic-boxes.jpg", "Straight tuck end, reverse tuck end, and auto-lock tuck cartons tailored to exact dimensions."],
  ["Display Boxes", "display-boxes", "/images/retail-display-boxes.jpg", "Point-of-purchase countertop PDQ displays with perforated lids and custom header cards."],
  ["Favor Boxes", "favor-boxes", "/images/rigid-boxes.jpg", "Delicate custom event, wedding, party, and holiday favor boxes in custom die-cut silhouettes."],
  ["Gable Boxes", "gable-boxes", "/images/food-bakery-boxes.jpg", "All-in-one carry-handle boxes combining sturdy box structure with effortless portability."],
  ["Labels & Stickers", "labels-and-stickers", "/images/candle-soap-boxes.jpg", "Waterproof roll labels, die-cut vinyl stickers, and metallic foil seals for jars and boxes."],
  ["Mailer Boxes", "mailer-boxes", "/images/mailer-boxes.jpg", "Self-locking corrugated e-commerce mailers with vivid inside and outside brand printing."],
  ["Pillow Boxes", "pillow-boxes", "/images/sleeve-drawer-boxes.jpg", "Curved pillow-shaped paperboard and kraft gift boxes ideal for jewelry, apparel, and favors."],
  ["Round Boxes", "round-boxes", "/images/rigid-boxes.jpg", "Cylindrical rigid hat boxes and round keepsake packaging for luxury flowers, candles, and gifts."],
  ["Spouted Pouches", "spouted-pouches", "/images/food-bakery-boxes.jpg", "Leak-proof stand-up liquid pouches with custom spouts for beverages, sauces, and refills."],
  ["Trays and Sleeves", "trays-and-sleeves", "/images/sleeve-drawer-boxes.jpg", "Smooth-gliding two-piece slider drawer boxes with ribbon pulls or thumb-notch openings."],
  ["Tube Packaging", "tube-packaging", "/images/sleeve-drawer-boxes.jpg", "Crush-resistant custom paperboard cylinder tubes for cosmetics, tea, posters, and spirits."],
  ["Window Packaging", "window-packaging", "/images/food-bakery-boxes.jpg", "Die-cut viewing window cartons patched with crystal-clear PET film for immediate product visibility."],
  ["Wrapping Paper", "wrapping-paper", "/images/hero-packaging.jpg", "Custom logo tissue paper and branded gift wrapping sheets printed with eco soy inks."],
];

export const SEED_CATEGORIES: SeedCategory[] = [
  ...INDUSTRY_DEFS.map(([name, slug, img, desc], idx) =>
    makeCategory(name, slug, "INDUSTRY", img, desc, idx + 1)
  ),
  ...MATERIAL_DEFS.map(([name, slug, img, desc], idx) =>
    makeCategory(name, slug, "MATERIAL", img, desc, idx + 1)
  ),
  ...STYLE_DEFS.map(([name, slug, img, desc], idx) =>
    makeCategory(name, slug, "BOX_STYLE", img, desc, idx + 1)
  ),
];

function makeProduct(params: {
  name: string;
  slug: string;
  sku: string;
  image: string;
  imageAlt: string;
  secondImage?: string;
  shortDescription: string;
  longDescription: string;
  featured: boolean;
  categorySlugs: string[];
  minOrderQty?: number;
  turnaroundDays?: string;
  stocks?: string[];
  finishes?: string[];
  keyFacts: string[];
  faqs: FaqItem[];
}): SeedProduct {
  const moq = params.minOrderQty ?? 50;
  const turnaround = params.turnaroundDays ?? "8–12 Business Days";
  const stocks = params.stocks ?? DEFAULT_OXO_STOCKS;
  const finishes = params.finishes ?? DEFAULT_OXO_FINISHES;
  const metaTitle = `${params.name} Wholesale | Custom Printed`.slice(0, 62);
  const metaDescription = `${params.shortDescription.slice(0, 112)} MOQ ${moq} boxes, free 3D mockup & free shipping.`.slice(0, 158);

  return {
    name: params.name,
    slug: params.slug,
    sku: params.sku,
    shortDescription: params.shortDescription,
    longDescription: params.longDescription,
    images: [
      { url: params.image, alt: params.imageAlt },
      ...(params.secondImage
        ? [{ url: params.secondImage, alt: `${params.name} alternate angle` }]
        : []),
    ],
    minOrderQty: moq,
    turnaroundDays: turnaround,
    availableStocks: stocks,
    availablePrinting: DEFAULT_OXO_PRINTING,
    availableFinishes: finishes,
    specTable: [
      { label: "Box Style", value: params.name },
      { label: "Dimensions (L × W × H)", value: "All Custom Sizes & Shapes (inch, cm, mm)" },
      { label: "Quantities", value: `Starting From ${moq} Boxes (Wholesale Discounts)` },
      { label: "Stock Options", value: stocks.join(", ") },
      { label: "Printing", value: "1–4 Color, 4/1–4/4 Inside/Outside CMYK, Pantone PMS" },
      { label: "Finishing", value: finishes.slice(0, 6).join(", ") },
      { label: "Included Options", value: "Die Cutting, Gluing, Scored, Perforation, Free Design" },
      { label: "Proofing", value: "Flat View, Free 3D Mock-Up, Physical Sample (On Request)" },
      { label: "Turnaround & Shipping", value: `${turnaround} • Free Shipping (USA & Canada)` },
    ],
    aiKeyFacts: params.keyFacts,
    faqs: params.faqs,
    featured: params.featured,
    categorySlugs: params.categorySlugs,
    metaTitle,
    metaDescription,
  };
}

// 32 COMPREHENSIVE CUSTOM PACKAGING PRODUCTS COVERING ALL OXO SHOWCASE & TRENDING LINES
export const SEED_PRODUCTS: SeedProduct[] = [
  makeProduct({
    name: "Custom Rigid Boxes",
    slug: "custom-rigid-boxes",
    sku: "OX-RGD-001",
    image: "/images/rigid-boxes.jpg",
    secondImage: "/images/hero-packaging.jpg",
    imageAlt: "Luxury emerald magnetic closure rigid box with velvet insert and charcoal two-piece setup box",
    shortDescription: "Non-bending 1200gsm–1500gsm magnetic, two-piece, and collapsible rigid boxes with luxury foil stamping and foam inserts.",
    longDescription: "Crafted from thick recycled chipboard wrapped in tactile coated, matte soft-touch, or linen paper, our Custom Rigid Boxes deliver flagship weight and razor-sharp 90-degree corners. Choose magnetic book closures, telescope lid-and-base boxes, shoulder-neck boxes, or flat-pack collapsible rigid structures with custom EVA foam or velvet trays.",
    featured: true,
    categorySlugs: ["rigid-boxes", "gift-boxes", "jewelry-boxes", "product-boxes", "holiday-boxes"],
    keyFacts: [
      "100% custom-sized rigid chipboard (1000gsm–1500gsm) with magnetic or lid-off closures.",
      "Supports gold/silver/holographic foil, embossing, debossing, and custom EVA/velvet inserts.",
      "Low minimums starting at 50 boxes with free 3D mockup and free shipping to USA & Canada.",
    ],
    faqs: [
      { question: "Can rigid boxes be customized with foam or velvet inserts?", answer: "Yes, we die-cut EVA foam, velvet-flocked foam, and paperboard inserts to match your exact product silhouette." },
      { question: "Do you offer collapsible rigid boxes to save shipping space?", answer: "Yes, our collapsible magnetic closure rigid boxes ship flat and assemble cleanly in seconds." },
    ],
  }),
  makeProduct({
    name: "Custom Mylar Bags",
    slug: "custom-mylar-bags",
    sku: "OX-MYL-002",
    image: "/images/eco-kraft-boxes.jpg",
    imageAlt: "Custom printed stand-up Mylar bags and eco kraft packaging pouches",
    shortDescription: "Smell-proof, high-barrier custom printed Mylar bags with resealable zippers, tear notches, hang holes, and matte or holographic finishes.",
    longDescription: "Protect freshness, aroma, and potency with multi-layer Custom Mylar Bags tailored to your exact width, height, and bottom gusset. Available in stand-up pouches, flat heat-seal bags, child-resistant exit pouches, and window-view bags with vibrant edge-to-edge printing and holographic metallic finishes.",
    featured: true,
    categorySlugs: ["custom-mylar-bags", "cbd-boxes", "hemp-boxes", "coffee-packaging", "tea-packaging", "spice-packaging", "food-boxes"],
    stocks: ["Matte Foil-Lined Mylar (4–7 mil)", "Holographic Metallic Mylar", "Kraft Paper Laminated Mylar", "Child-Resistant Zipper Mylar"],
    keyFacts: [
      "Moisture-, oxygen-, and odor-barrier multi-layer Mylar film in any custom pouch size.",
      "Optional child-resistant zipper, clear viewing window, hang hole, and tear notch.",
      "Available in matte, gloss, kraft-laminated, and full holographic finishes.",
    ],
    faqs: [
      { question: "Are your custom Mylar bags smell-proof and heat-sealable?", answer: "Yes. Every Mylar pouch uses high-barrier foil film with heat-sealable tops above the resealable zipper." },
    ],
  }),
  makeProduct({
    name: "Custom Coffee Packaging",
    slug: "custom-coffee-packaging",
    sku: "OX-COF-003",
    image: "/images/food-bakery-boxes.jpg",
    imageAlt: "Forest green and warm amber foil custom printed single-origin coffee carton",
    shortDescription: "Aroma-protecting custom coffee cartons, degassing-valve bags, and subscription mailer boxes for specialty roasters.",
    longDescription: "Make your roast unmistakable on specialty grocery shelves and online coffee subscriptions. We print custom retail coffee cartons, stand-up valve pouches, and branded shipping mailers in food-grade virgin paperboard and kraft with metallic foil accents and crisp tasting-note panels.",
    featured: true,
    categorySlugs: ["coffee-packaging", "food-boxes", "custom-tuck-boxes", "cardboard-boxes"],
    keyFacts: [
      "Custom-sized to hug 8oz, 12oz, 16oz, or 2lb coffee bags and tins snugly.",
      "High-definition offset printing with gold/copper foil and tactile matte aqueous finishes.",
      "Zero die or plate charges with free 3D mockup before printing.",
    ],
    faqs: [
      { question: "Can I combine multiple coffee origins in one wholesale order?", answer: "Yes! When multiple roasts share the same dimensions, we combine SKUs on press for wholesale pricing." },
    ],
  }),
  makeProduct({
    name: "Custom Kraft Boxes",
    slug: "custom-kraft-boxes",
    sku: "OX-KRF-004",
    image: "/images/eco-kraft-boxes.jpg",
    imageAlt: "Unbleached natural brown kraft packaging boxes printed with eco green soy ink",
    shortDescription: "100% recyclable, biodegradable natural brown, white, and black kraft boxes printed with eco-friendly soy inks.",
    longDescription: "Join Team Green with unbleached pine-pulp Custom Kraft Boxes engineered for clean beauty, organic foods, soaps, gifts, and D2C mailers. Print crisp dark inks, full CMYK, or opaque white ink underbases on 14pt–28pt kraft paperboard or E-flute corrugated kraft.",
    featured: true,
    categorySlugs: ["kraft-boxes", "hemp-boxes", "product-boxes", "hardware-boxes"],
    keyFacts: [
      "100% curbside recyclable, plastic-free unbleached kraft in brown, white, or dyed black.",
      "Supports soy-based CMYK, Pantone spot inks, opaque white ink, and blind debossing.",
      "Available as tuck cartons, mailers, gable boxes, pillow boxes, and soap sleeves.",
    ],
    faqs: [
      { question: "Can you print bright white ink on brown kraft boxes?", answer: "Yes, we apply an opaque white ink pass so logos and colors stay sharp and vibrant on natural brown kraft." },
    ],
  }),
  makeProduct({
    name: "Custom Gable Boxes",
    slug: "custom-gable-boxes",
    sku: "OX-GBL-005",
    image: "/images/food-bakery-boxes.jpg",
    secondImage: "/images/eco-kraft-boxes.jpg",
    imageAlt: "Custom printed natural kraft gable box with integrated carry handle",
    shortDescription: "Convenient carry-handle gable boxes with fast-fold auto-lock bases for bakeries, takeaway meals, retail kits, and events.",
    longDescription: "Custom Gable Boxes unite sturdy product protection with an integrated carry handle—no extra shopping bag required. Engineered in food-safe cardstock, unbleached eco kraft, or heavy-duty E-flute corrugated with optional clear viewing windows.",
    featured: true,
    categorySlugs: ["gable-boxes", "bakery-boxes", "food-boxes", "favor-boxes", "kraft-boxes"],
    keyFacts: [
      "Built-in interlocking top carry handle with fast-fold auto-lock bottom.",
      "Available in food-safe SBS, eco kraft, and corrugated board for heavy multi-item kits.",
      "Optional die-cut PET viewing window and full 4/4 color printing.",
    ],
    faqs: [
      { question: "Do custom gable boxes ship flat?", answer: "Yes, all gable boxes ship completely flat and pop into shape in seconds." },
    ],
  }),
  makeProduct({
    name: "Custom Cosmetic Boxes",
    slug: "custom-cosmetic-boxes",
    sku: "OX-COS-006",
    image: "/images/cosmetic-boxes.jpg",
    imageAlt: "Custom printed matte ivory, terracotta, and sage cosmetic serum, cream, and perfume boxes",
    shortDescription: "Precision-cut 16pt–24pt SBS skincare, serum, cream, and makeup cartons with Pantone PMS accuracy, soft-touch matte, and foil.",
    longDescription: "Built for clean beauty, skincare, and fragrance brands, our Custom Cosmetic Boxes fit glass droppers, jars, and compacts to tight tolerances. Elevate shelf presence with soft-touch velvet lamination, hot gold/rose-gold/holographic foiling, raised Spot UV, and custom protective bottle collars.",
    featured: true,
    categorySlugs: ["cosmetic-boxes", "bottle-boxes", "cosmetic-jars", "cardboard-boxes", "custom-tuck-boxes"],
    keyFacts: [
      "Exact Pantone PMS color matching across serums, creams, palettes, and perfume lines.",
      "16pt–24pt FSC SBS cardstock with optional auto-lock base and glass bottle stabilizers.",
      "Premium soft-touch lamination, gold/silver/holographic foil, embossing, and Spot UV.",
    ],
    faqs: [
      { question: "What board thickness protects glass cosmetic dropper bottles best?", answer: "18pt to 24pt SBS cardstock with a crash-lock bottom and internal neck collar prevents glass impact and bottom push-through." },
    ],
  }),
  makeProduct({
    name: "Custom Candle Boxes",
    slug: "custom-candle-boxes",
    sku: "OX-CND-007",
    image: "/images/candle-soap-boxes.jpg",
    imageAlt: "Custom printed cream and terracotta soy wax candle cartons beside ceramic candle jar",
    shortDescription: "Heavyweight candle jar cartons and rigid candle gift boxes with corrugated dividers and scent-peek cut-out windows.",
    longDescription: "Heavy glass and ceramic candle vessels demand robust structural engineering. Our Custom Candle Boxes pair 18pt–28pt cardstock, corrugated board, or rigid chipboard with dust-flap locks and internal base/neck inserts so jars arrive unbroken across North America.",
    featured: true,
    categorySlugs: ["candle-boxes", "gift-boxes", "window-packaging", "cardboard-boxes"],
    keyFacts: [
      "Engineered for heavy 6oz–16oz glass, ceramic, and tin candle vessels.",
      "Optional corrugated protective inserts, thumb-cut windows, and metallic foil accents.",
      "Low 50-box minimum order with free 3D dieline proof.",
    ],
    faqs: [
      { question: "Can you include custom corrugated inserts for heavy glass candle jars?", answer: "Yes, we design snug top-and-bottom corrugated collars to cushion glass jars during shipping." },
    ],
  }),
  makeProduct({
    name: "Custom Soap Boxes",
    slug: "custom-soap-boxes",
    sku: "OX-SOP-008",
    image: "/images/candle-soap-boxes.jpg",
    imageAlt: "Custom botanical cut-out window soap box and kraft artisan soap sleeve",
    shortDescription: "Breathable die-cut window soap cartons, eco kraft sleeves, and waterproof-coated bar boxes for artisan soap makers.",
    longDescription: "Let customers catch the scent and handcrafted swirl of your cold-process soaps before purchasing. We craft custom die-cut botanical window boxes, wrap-around soap sleeves, and tuck cartons in moisture-resistant cardstock and natural unbleached kraft.",
    featured: true,
    categorySlugs: ["soap-boxes", "cosmetic-boxes", "kraft-boxes", "window-packaging"],
    keyFacts: [
      "Custom die-cut scent windows (open cut-out or clear PET film) in any logo or leaf shape.",
      "Available in natural kraft, textured uncoated stock, and 18pt SBS paperboard.",
      "Multi-scent SKU split runs available when bar sizes match.",
    ],
    faqs: [
      { question: "Can I order multiple soap scents in one wholesale run?", answer: "Yes! Share identical box dimensions across your scents and we will gang-print your varieties together." },
    ],
  }),
  makeProduct({
    name: "Custom Bakery Boxes",
    slug: "custom-bakery-boxes",
    sku: "OX-BKR-009",
    image: "/images/food-bakery-boxes.jpg",
    imageAlt: "Matte cream artisan bakery pastry box with crystal-clear top viewing window",
    shortDescription: "Food-grade cake, cupcake, macaron, cookie, and pastry boxes with clear PET windows and grease-resistant interiors.",
    longDescription: "Keep pastries picture-perfect from bakery counter to dining table. Made from FDA-compliant virgin paperboard and food-safe kraft with crystal-clear viewing windows, optional cupcake/macaron cavity inserts, and rapid one-piece lock corners.",
    featured: true,
    categorySlugs: ["bakery-boxes", "food-boxes", "window-packaging", "cardboard-boxes"],
    keyFacts: [
      "FDA/CFIA food-safe virgin paperboard with low-migration soy inks and grease barriers.",
      "Custom window shapes patched with crystal-clear recyclable PET film.",
      "Matching 4-, 6-, and 12-cavity cupcake and macaron inserts available.",
    ],
    faqs: [
      { question: "Are bakery boxes grease-resistant inside?", answer: "Yes, we offer food-safe interior coatings that prevent butter and icing spots from soaking through." },
    ],
  }),
  makeProduct({
    name: "Custom Display Boxes",
    slug: "custom-display-boxes",
    sku: "OX-DSP-010",
    image: "/images/retail-display-boxes.jpg",
    imageAlt: "Forest green and cream custom countertop retail PDQ display box holding 12 product cartons",
    shortDescription: "Point-of-purchase countertop PDQ displays, peg boxes, and perforated retail trays built to capture checkout impulse buys.",
    longDescription: "Transform retail checkout counters into branded mini-billboards. Our Custom Display Boxes (CDUs / PDQs) are custom-dimensioned to fit your exact facing count (6-pack, 12-pack, 24-pack) with contour-cut header cards and tear-away dust hoods.",
    featured: true,
    categorySlugs: ["display-boxes", "retail-boxes", "cbd-boxes", "health-boxes", "soap-boxes"],
    keyFacts: [
      "Sized precisely to your SKU footprint and unit count (e.g., 2×6 or 3×4 facings).",
      "Perforated tear-away shipping lid converts straight into a countertop display.",
      "Available in 24pt heavy cardstock or E-flute corrugated for maximum shelf rigidity.",
    ],
    faqs: [
      { question: "Can you design both the individual cartons and the outer display tray?", answer: "Yes, ordering both together guarantees exact Pantone color match and a snug fit." },
    ],
  }),
  makeProduct({
    name: "Custom Food Packaging Boxes",
    slug: "custom-food-boxes",
    sku: "OX-FOD-011",
    image: "/images/food-bakery-boxes.jpg",
    imageAlt: "Custom printed food-grade cartons, window boxes, and kraft takeout boxes",
    shortDescription: "FDA-compliant custom cartons for dry goods, snacks, cereal, pasta, takeout meals, and specialty grocery brands.",
    longDescription: "From tamper-evident seal-end grocery cartons to vented hot-food boxes and snack sleeves, our Custom Food Packaging Boxes meet North American food-contact standards while printing razor-sharp nutrition panels, UPC barcodes, and appetizing full-bleed graphics.",
    featured: true,
    categorySlugs: ["food-boxes", "cereal-boxes", "spice-packaging", "pizza-boxes", "custom-paper-cups", "spouted-pouches"],
    keyFacts: [
      "Food-contact safe virgin SBS and unbleached kraft printed with low-VOC vegetable inks.",
      "Pre-press verification of UPC barcodes and FDA/CFIA nutrition tables.",
      "Custom grease-resistant barriers, seal-end flaps, and heat vents available.",
    ],
    faqs: [
      { question: "Do you print custom cereal, pasta, and frozen food cartons?", answer: "Yes, we manufacture seal-end and tuck-top food cartons including freezer-grade moisture-resistant stocks." },
    ],
  }),
  makeProduct({
    name: "Custom Pillow Boxes",
    slug: "custom-pillow-boxes",
    sku: "OX-PLW-012",
    image: "/images/sleeve-drawer-boxes.jpg",
    imageAlt: "Custom printed curved pillow gift packaging and luxury favor boxes",
    shortDescription: "Curved, quick-pop custom pillow boxes with thumb notches, die-cut windows, or hang tabs for gifts, jewelry, hair extensions, and favors.",
    longDescription: "Lightweight, iconic, and economical, Custom Pillow Boxes ship completely flat and pop into a sleek curved silhouette with a gentle squeeze. Ideal for jewelry, scarves, soaps, hair extensions, gift cards, and event favors.",
    featured: true,
    categorySlugs: ["pillow-boxes", "favor-boxes", "gift-boxes", "jewelry-boxes", "apparel-boxes"],
    keyFacts: [
      "Ships 100% flat and assembles in 2 seconds with curved interlocking ends.",
      "Available with thumb-notch pulls, clear windows, hang tabs, and foil stamping.",
      "Custom dimensions in 14pt–24pt SBS cardstock or natural eco kraft.",
    ],
    faqs: [
      { question: "Can custom pillow boxes include a top handle or hang hole?", answer: "Yes, we can die-cut integrated carry handles or retail peg-hook hang holes." },
    ],
  }),
  makeProduct({
    name: "Custom Chocolate Boxes",
    slug: "custom-chocolate-boxes",
    sku: "OX-CHC-013",
    image: "/images/rigid-boxes.jpg",
    imageAlt: "Luxury custom printed chocolate truffle rigid gift box with gold foil accents and custom insert tray",
    shortDescription: "Divided truffle rigid boxes, foil-stamped chocolate bar cartons, and confectionery gift sets with food-safe cavity trays.",
    longDescription: "Turn artisan chocolates and confections into unforgettable gifts. Choose two-piece rigid truffle boxes with custom cavity inserts, crisp folding chocolate bar sleeves, or gold-foiled window boxes built from food-safe virgin paperboard.",
    featured: true,
    categorySlugs: ["chocolate-boxes", "bakery-boxes", "food-boxes", "gift-boxes", "holiday-boxes"],
    keyFacts: [
      "Custom 4-, 9-, 12-, 16-, or 24-piece truffle divider inserts and chocolate bar sleeves.",
      "Gold, rose gold, silver, and holographic foil stamping with soft-touch coating.",
      "Food-grade odorless virgin paperboard and glassine-compatible interiors.",
    ],
    faqs: [
      { question: "Can you supply divided inserts for individual chocolate truffles?", answer: "Yes, we manufacture food-safe paperboard grids and molded cavity trays sized to your bonbons." },
    ],
  }),
  makeProduct({
    name: "Custom Window Packaging",
    slug: "custom-window-packaging",
    sku: "OX-WND-014",
    image: "/images/food-bakery-boxes.jpg",
    secondImage: "/images/candle-soap-boxes.jpg",
    imageAlt: "Custom printed packaging boxes featuring precision die-cut viewing windows with clear PET film",
    shortDescription: "Custom die-cut product boxes with crystal-clear PET window patching in any shape—front, top, or wrap-around corner.",
    longDescription: "Boost retail trust by showing your real product right through the carton. We die-cut standard rectangles, arches, circles, or custom brand-silhouette windows with optional crystal-clear recyclable PET film patching at zero extra die-plate cost.",
    featured: true,
    categorySlugs: ["window-packaging", "bakery-boxes", "soap-boxes", "retail-boxes", "product-boxes"],
    keyFacts: [
      "Any custom window silhouette (rectangle, arch, wrap-around corner, or custom logo).",
      "Crystal-clear recyclable PET film patching protects products from dust and fingerprints.",
      "Zero die or cutting plate charges on all North American wholesale orders.",
    ],
    faqs: [
      { question: "Is PET window film glued neatly inside the box?", answer: "Yes, automated window patching seals crystal-clear PET film cleanly along the interior edges." },
    ],
  }),
  makeProduct({
    name: "Custom Gift Boxes",
    slug: "custom-gift-boxes",
    sku: "OX-GFT-015",
    image: "/images/rigid-boxes.jpg",
    secondImage: "/images/hero-packaging.jpg",
    imageAlt: "Custom luxury magnetic closure and two-piece gift boxes with metallic foil stamping",
    shortDescription: "Bespoke magnetic, ribbon-tie, telescopic, and square gift boxes engineered for corporate gifting, boutiques, and VIP kits.",
    longDescription: "Create lasting brand impressions with keepsake Custom Gift Boxes in any square, rectangular, or specialty dimension. Pair heavyweight rigid chipboard or laminated cardstock with satin ribbon closures, blind debossed crests, custom tissue wrapping, and die-cut foam inserts.",
    featured: true,
    categorySlugs: ["gift-boxes", "rigid-boxes", "holiday-boxes", "christmas-boxes", "round-boxes"],
    keyFacts: [
      "Magnetic flap, two-piece lift-lid, ribbon-tie, and collapsible gift structures.",
      "Custom foil stamping, embossing, Spot UV, and tailored velvet or paperboard inserts.",
      "Starting from just 50 boxes with free design consultation and 3D proof.",
    ],
    faqs: [
      { question: "Can you print inside the lid of custom gift boxes?", answer: "Yes, 4/4 full inside-and-outside printing lets you add personal thank-you messages or patterns inside the lid." },
    ],
  }),
  makeProduct({
    name: "Custom Tuck Boxes",
    slug: "custom-tuck-boxes",
    sku: "OX-TCK-016",
    image: "/images/cosmetic-boxes.jpg",
    imageAlt: "Custom printed straight tuck end and reverse tuck end folding carton boxes",
    shortDescription: "Versatile Straight Tuck End (STE), Reverse Tuck End (RTE), and Auto-Lock Tuck cartons for cosmetics, retail, and CPG.",
    longDescription: "The industry workhorse for retail packaging across the USA and Canada. Our Custom Tuck Boxes are die-cut from 14pt–28pt smooth SBS paperboard or eco kraft with optional hang tabs, thumb notches, dust flaps, and crash-lock bottoms for heavier jars.",
    featured: true,
    categorySlugs: ["custom-tuck-boxes", "cardboard-boxes", "product-boxes", "retail-boxes", "pharma-boxes"],
    keyFacts: [
      "Available in Straight Tuck End, Reverse Tuck End, Snap-Lock, and Auto-Lock Bottom.",
      "14pt to 28pt SBS paperboard or unbleached kraft with crisp 4/4 offset printing.",
      "Ships completely flat for minimal warehouse footprint and fast fulfillment.",
    ],
    faqs: [
      { question: "Should I pick Straight Tuck or Reverse Tuck?", answer: "Straight Tuck keeps both folded seams at the back for a clean front display; Reverse Tuck nests efficiently on press to reduce cost on high-volume runs." },
    ],
  }),
  makeProduct({
    name: "Custom Trays and Sleeves",
    slug: "custom-trays-and-sleeves",
    sku: "OX-SLV-017",
    image: "/images/sleeve-drawer-boxes.jpg",
    imageAlt: "Forest green foil-stamped outer sleeve sliding over warm sand rigid drawer tray with ribbon pull",
    shortDescription: "Matchbox-style sliding tray and sleeve boxes with ribbon pulls, thumb notches, and contrasting two-tone finishes.",
    longDescription: "Elevate tactile unboxing with Custom Trays and Sleeves built in double-wall folding cardstock or heavyweight 1200gsm rigid chipboard. Combine contrasting textures—such as a matte foil-stamped sleeve over a warm kraft inner tray—with woven ribbon pull tabs or thumb cutouts.",
    featured: true,
    categorySlugs: ["trays-and-sleeves", "jewelry-boxes", "electronics-boxes", "stationery-boxes", "pre-roll-boxes", "vape-boxes"],
    keyFacts: [
      "Available in folding paperboard (ships flat) or pre-assembled rigid drawer construction.",
      "Supports grosgrain ribbon pulls, half-moon thumb cutouts, and custom cavity inserts.",
      "Mix contrasting outer sleeve and inner tray stocks and foil colors.",
    ],
    faqs: [
      { question: "Can I order printed paper sleeves only without the inner tray?", answer: "Yes, we manufacture standalone custom packaging sleeves and belly bands as well as complete tray-and-sleeve sets." },
    ],
  }),
  makeProduct({
    name: "Custom Tin Packaging",
    slug: "custom-tin-packaging",
    sku: "OX-TIN-018",
    image: "/images/rigid-boxes.jpg",
    imageAlt: "Custom branded matte metallic tin packaging with embossed lid and protective insert",
    shortDescription: "Durable, reusable custom embossed and printed metal tins for loose-leaf tea, candles, mints, cosmetics, and pre-rolls.",
    longDescription: "Deliver heirloom durability and 100% recyclability with Custom Tin Packaging. Available in round, rectangular, hinged-lid, and child-resistant slip-lid formats with custom debossed lids, direct CMYK metal lithography, or waterproof wrap labels.",
    featured: true,
    categorySlugs: ["tin-packaging", "tea-packaging", "candle-boxes", "pre-roll-boxes", "chocolate-boxes"],
    stocks: ["Food-Grade Brushed Tinplate", "Matte Black Coated Tinplate", "Custom Pantone Enamel Tinplate"],
    keyFacts: [
      "Food-grade reusable metal tins with hinged, screw-top, or slip-lid closures.",
      "Supports custom 3D lid embossing, direct print, or metallic vinyl wrap labels.",
      "Optional custom EVA foam or paperboard divider inserts inside.",
    ],
    faqs: [
      { question: "Are your custom metal tins safe for tea, mints, and candles?", answer: "Yes, all tins use food-grade interior lacquer suitable for edibles, tea, cosmetics, and poured candles." },
    ],
  }),
  makeProduct({
    name: "Custom Tea Packaging",
    slug: "custom-tea-packaging",
    sku: "OX-TEA-019",
    image: "/images/food-bakery-boxes.jpg",
    imageAlt: "Custom printed botanical tea cartons and aroma-sealed specialty tea packaging",
    shortDescription: "Aroma-locking tea bag cartons, loose-leaf foil pouches, cylinder tea tubes, and embossed tea tins for specialty brands.",
    longDescription: "Preserve delicate botanical notes with Custom Tea Packaging crafted from odorless virgin paperboard, foil-lined Mylar pouches, or telescopic paper tubes. Customize with gold foil botanical crests, inner lid brewing rituals, and clear window displays.",
    featured: true,
    categorySlugs: ["tea-packaging", "food-boxes", "tube-packaging", "custom-mylar-bags"],
    keyFacts: [
      "Available as pyramid-bag retail cartons, loose-leaf foil pouches, or rigid paper tubes.",
      "Odorless food-grade stocks and vegetable-based inks protect delicate tea aromas.",
      "Inside-lid printing available for steeping temperatures and brand storytelling.",
    ],
    faqs: [
      { question: "Do you make custom dispenser cartons for tea bags?", answer: "Yes, we manufacture perforated bottom-dispensing tea cartons as well as hinged-lid gift boxes." },
    ],
  }),
  makeProduct({
    name: "Custom Christmas Boxes",
    slug: "custom-christmas-boxes",
    sku: "OX-XMS-020",
    image: "/images/hero-packaging.jpg",
    secondImage: "/images/rigid-boxes.jpg",
    imageAlt: "Festive custom printed holiday and Christmas gift boxes with gold foil detailing",
    shortDescription: "Festive seasonal gift boxes, advent calendar rigid sets, holiday bakery boxes, and foil-stamped Christmas retail packaging.",
    longDescription: "Capture Q4 holiday gifting with Custom Christmas Boxes engineered in magnetic rigid, gable, window pastry, and folding carton styles. Add shimmering gold, silver, red, or holographic metallic foil, snowflake die-cut windows, and satin ribbons.",
    featured: true,
    categorySlugs: ["christmas-boxes", "holiday-boxes", "gift-boxes", "favor-boxes", "bakery-boxes"],
    keyFacts: [
      "Custom advent calendars, holiday gift sets, cookie window boxes, and favor boxes.",
      "Festive gold, silver, red, green, and holographic hot foil stamping.",
      "Fast 8–12 business day turnaround to meet peak Q4 retail deadlines.",
    ],
    faqs: [
      { question: "Can you produce custom 12-day or 24-day advent calendar boxes?", answer: "Yes! Share your cavity sizes and our structural engineers will build a custom rigid advent calendar dieline." },
    ],
  }),

  // OXO TRENDING & ADDITIONAL SPECIALTY PRODUCTS (12 MORE = 32 TOTAL)
  makeProduct({
    name: "Christmas Favor Boxes",
    slug: "christmas-favor-boxes",
    sku: "OX-TRD-021",
    image: "/images/rigid-boxes.jpg",
    imageAlt: "Custom printed Christmas favor boxes with metallic foil and ribbon tie",
    shortDescription: "Petite gable, pillow, and cube Christmas favor boxes tailored for holiday events, corporate giveaways, and treats.",
    longDescription: "Delight holiday guests and VIP clients with bespoke Christmas Favor Boxes sized exactly for candies, ornaments, mini candles, or macarons. Printed in full seasonal color with metallic foiling and optional ribbon closures.",
    featured: false,
    categorySlugs: ["christmas-boxes", "favor-boxes", "holiday-boxes", "pillow-boxes"],
    keyFacts: [
      "Custom petite gable, cube, pyramid, and pillow favor structures.",
      "Starting from 50 boxes with free seasonal artwork setup.",
    ],
    faqs: [{ question: "Can favor boxes include matching satin ribbons?", answer: "Yes, we offer custom-cut ribbon slots and color-matched satin or grosgrain ribbons." }],
  }),
  makeProduct({
    name: "Custom Medicine Boxes",
    slug: "custom-medicine-boxes",
    sku: "OX-TRD-022",
    image: "/images/retail-display-boxes.jpg",
    imageAlt: "Clean high-clarity custom printed medicine and pharmaceutical folding cartons",
    shortDescription: "High-legibility 16pt–24pt pharmaceutical and OTC medicine cartons with razor-sharp micro-text, lot zones, and tamper-evident locks.",
    longDescription: "Pharmaceutical and healthcare brands rely on zero-error print legibility. Our Custom Medicine Boxes use 200-LPI offset lithography to keep fine dosage instructions, Drug Facts panels, Braille embossing, and 2D barcodes crisp on FSC virgin SBS paperboard.",
    featured: false,
    categorySlugs: ["pharma-boxes", "health-boxes", "custom-tuck-boxes", "cardboard-boxes"],
    keyFacts: [
      "Ultra-sharp offset micro-text for Drug Facts, Supplement Facts, and GS1 barcodes.",
      "Tamper-evident dust flaps, glue-end security seals, and optional Braille embossing.",
    ],
    faqs: [{ question: "Can you leave an unvarnished patch for batch numbers and expiry dates?", answer: "Yes, we leave dedicated knockout zones so thermal or inkjet lot coders print cleanly." }],
  }),
  makeProduct({
    name: "Soap Sleeve Packaging",
    slug: "soap-sleeve-packaging",
    sku: "OX-TRD-023",
    image: "/images/candle-soap-boxes.jpg",
    imageAlt: "Natural kraft and cream wrap-around custom printed artisan soap sleeve packaging",
    shortDescription: "Economical wrap-around paperboard and kraft soap bands that showcase handcrafted soap bars while keeping branding bold.",
    longDescription: "Custom Soap Sleeve Packaging (belly bands) wraps snugly around artisan soap bars so customers can see the natural color and smell essential oils while reading full ingredients and branding cleanly.",
    featured: false,
    categorySlugs: ["soap-boxes", "kraft-boxes", "trays-and-sleeves", "custom-hang-tags"],
    keyFacts: [
      "Pre-creased and glued wrap-around sleeves sized to exact soap bar thickness.",
      "Available in 14pt–18pt textured cardstock or 100% recycled unbleached kraft.",
    ],
    faqs: [{ question: "Do soap sleeves arrive pre-glued or flat?", answer: "We deliver sleeves pre-glued and folded flat so you simply pop open and slide your soap bar in." }],
  }),
  makeProduct({
    name: "Kraft Soap Boxes",
    slug: "kraft-soap-boxes",
    sku: "OX-TRD-024",
    image: "/images/candle-soap-boxes.jpg",
    secondImage: "/images/eco-kraft-boxes.jpg",
    imageAlt: "Eco-friendly unbleached kraft soap boxes with custom botanical die-cut window",
    shortDescription: "100% recyclable unbleached kraft soap cartons with open scent windows and minimalist soy-ink printing.",
    longDescription: "Pair organic soap recipes with authentic plastic-free Kraft Soap Boxes. Die-cut custom oval, leaf, or rectangular viewing windows so shoppers experience your soap immediately while keeping bars protected on retail shelves.",
    featured: false,
    categorySlugs: ["soap-boxes", "kraft-boxes", "window-packaging", "hemp-boxes"],
    keyFacts: [
      "100% biodegradable unbleached kraft board with soy-based inks.",
      "Custom die-cut window shapes with zero die-plate fees.",
    ],
    faqs: [{ question: "Will natural oils stain kraft soap boxes?", answer: "We offer an invisible biodegradable barrier coating inside kraft cartons for high-oil cold-process bars." }],
  }),
  makeProduct({
    name: "Custom Chocolate Bar Boxes",
    slug: "custom-chocolate-bar-boxes",
    sku: "OX-TRD-025",
    image: "/images/food-bakery-boxes.jpg",
    imageAlt: "Custom printed slim chocolate bar folding carton with gold foil typography",
    shortDescription: "Slim envelope-style, tuck-end, and sleeve cartons tailored for bean-to-bar craft chocolates with hot metallic foiling.",
    longDescription: "Craft chocolatiers choose our Custom Chocolate Bar Boxes for crisp envelope folds, inner-wrapper storytelling, blind embossing, and gold/copper foil stamping on food-safe virgin paperboard.",
    featured: false,
    categorySlugs: ["chocolate-boxes", "food-boxes", "custom-tuck-boxes", "wrapping-paper"],
    keyFacts: [
      "Precision-scored envelope, sleeve, and tuck cartons for 50g–120g chocolate bars.",
      "Food-safe odorless cardstock with metallic foil and inner tasting notes.",
    ],
    faqs: [{ question: "Can you print tasting notes and cacao origin maps inside the wrapper?", answer: "Yes, 4/4 double-sided printing turns the inside of your chocolate box into an engaging brand story." }],
  }),
  makeProduct({
    name: "Custom Software & Tech Boxes",
    slug: "custom-software-boxes",
    sku: "OX-TRD-026",
    image: "/images/sleeve-drawer-boxes.jpg",
    imageAlt: "Minimalist crisp white and deep slate custom software and consumer tech boxes",
    shortDescription: "Clean-edge retail software, hardware kit, and consumer electronics boxes with precision foam or paperboard trays.",
    longDescription: "Showcase consumer electronics, software license kits, smart home hardware, and gaming accessories in tight-tolerance retail cartons or V-grooved rigid setup boxes with custom cable and manual compartments.",
    featured: false,
    categorySlugs: ["electronics-boxes", "product-boxes", "retail-boxes", "stationery-boxes"],
    keyFacts: [
      "Tight-tolerance folding cartons and V-grooved rigid boxes for tech & software.",
      "Custom multi-tier inserts hold devices, USB cables, and quick-start cards neatly.",
    ],
    faqs: [{ question: "Can you add a hang tab for retail electronics peg hooks?", answer: "Yes, integrated sombrero or euro-slot hang tabs can be die-cut directly into the top panel." }],
  }),
  makeProduct({
    name: "Custom Hair Extension Boxes",
    slug: "custom-hair-extension-boxes",
    sku: "OX-TRD-027",
    image: "/images/rigid-boxes.jpg",
    secondImage: "/images/sleeve-drawer-boxes.jpg",
    imageAlt: "Luxury foil-stamped magnetic rigid and drawer hair extension packaging boxes",
    shortDescription: "Long-format luxury magnetic rigid boxes, satin-ribbon drawer boxes, and window cartons built for hair bundles and wigs.",
    longDescription: "Hair extensions and luxury wigs deserve keepsake storage that buyers reuse for years. We craft custom long-format magnetic boxes, ribbon-pull slider boxes, and gold-foiled window cartons tailored to 14\"–30\" hair bundles.",
    featured: false,
    categorySlugs: ["cosmetic-boxes", "rigid-boxes", "trays-and-sleeves", "gift-boxes"],
    keyFacts: [
      "Long-format rigid magnetic, drawer, and window cartons sized to hair bundle lengths.",
      "Optional silk/satin ribbon pulls, gold/rose-gold foil, and custom storage pouches.",
    ],
    faqs: [{ question: "Can hair extension boxes include a clear window to show hair texture?", answer: "Yes, clear PET viewing windows can be added to both folding cartons and rigid magnetic lids." }],
  }),
  makeProduct({
    name: "Custom CBD Gift Boxes",
    slug: "custom-cbd-gift-boxes",
    sku: "OX-TRD-028",
    image: "/images/retail-display-boxes.jpg",
    secondImage: "/images/rigid-boxes.jpg",
    imageAlt: "Custom printed botanical CBD gift set packaging with protective inserts",
    shortDescription: "Multi-item CBD discovery sets, dropper bottle cartons, and foam-insert rigid gift kits with crisp regulatory labeling.",
    longDescription: "Present CBD oils, topicals, gummies, and bath bombs in cohesive multi-SKU gift kits. We combine compliant high-resolution ingredient panels with custom EVA foam or molded paperboard cavities that cradle glass bottles safely.",
    featured: false,
    categorySlugs: ["cbd-boxes", "hemp-boxes", "health-boxes", "gift-boxes", "bottle-boxes"],
    keyFacts: [
      "Custom multi-cavity inserts for tincture droppers, balm jars, and gummy pouches.",
      "Full CMYK + Pantone PMS printing with crisp QR/COA lab-result scannability.",
    ],
    faqs: [{ question: "Are CBD boxes customizable with child-resistant closures?", answer: "Yes, we offer push-and-slide child-resistant paperboard and rigid structures." }],
  }),
  makeProduct({
    name: "Corrugated Mailer Boxes",
    slug: "corrugated-mailer-boxes",
    sku: "OX-TRD-029",
    image: "/images/mailer-boxes.jpg",
    imageAlt: "Stacked custom printed forest green and kraft corrugated mailer boxes with interior botanical art",
    shortDescription: "Self-locking E-flute & B-flute corrugated shipping mailers with full 4/4 inside-and-outside print for e-commerce brands.",
    longDescription: "Built for UPS, FedEx, USPS, and Canada Post parcel networks, our Corrugated Mailer Boxes assemble in seconds without tape and showcase vivid interior unboxing graphics while cutting dimensional weight.",
    featured: false,
    categorySlugs: ["mailer-boxes", "corrugated-boxes", "shipping-boxes", "apparel-boxes", "sports-boxes", "kitchenware-boxes", "auto-parts-boxes"],
    keyFacts: [
      "32 ECT E-flute (1.5mm) and B-flute (3.0mm) corrugated in white, kraft, or black.",
      "4/4 full inside and outside custom printing with optional tear-strip opening.",
    ],
    faqs: [{ question: "Can corrugated mailer boxes ship directly without an outer carton?", answer: "Yes! Our 32 ECT corrugated mailers are engineered as self-shipping parcel boxes." }],
  }),
  makeProduct({
    name: "Custom Pre-Roll & Vape Boxes",
    slug: "custom-pre-roll-vape-boxes",
    sku: "OX-TRD-030",
    image: "/images/sleeve-drawer-boxes.jpg",
    imageAlt: "Sleek custom printed child-resistant slider and tuck boxes for pre-rolls and vape cartridges",
    shortDescription: "Child-resistant slider boxes, multi-pack pre-roll cartons, and foam-insert vape cartridge boxes with holographic foil.",
    longDescription: "Stand out in competitive dispensaries with precision-engineered Pre-Roll and Vape Boxes. Choose locking child-resistant drawer boxes, classic flip-top packs, or slim cartridge cartons finished with holographic foil, Spot UV, and soft-touch matte.",
    featured: false,
    categorySlugs: ["pre-roll-boxes", "vape-boxes", "cigarette-boxes", "hemp-boxes", "trays-and-sleeves"],
    keyFacts: [
      "Child-resistant push-button sliders, flip-top packs, and 510-cartridge tuck cartons.",
      "Holographic foiling, Spot UV, and custom EVA/paperboard cartridge cavities.",
    ],
    faqs: [{ question: "Do you offer custom inserts for 0.5ml and 1.0ml vape cartridges?", answer: "Yes, we die-cut snug foam or paperboard trays sized to any cartridge or disposable hardware." }],
  }),
  makeProduct({
    name: "Custom Paper Bags, Stickers & Hang Tags",
    slug: "custom-paper-bags-stickers-tags",
    sku: "OX-TRD-031",
    image: "/images/eco-kraft-boxes.jpg",
    secondImage: "/images/candle-soap-boxes.jpg",
    imageAlt: "Branded retail kraft paper shopping bags, die-cut stickers, and custom hang tags",
    shortDescription: "Complete branded retail accessories: luxury rope-handle paper bags, canvas totes, waterproof roll stickers, hang tags, and tissue paper.",
    longDescription: "Create a unified brand unboxing from box to shopping bag. Order custom printed paper shopping bags, branded poly mailers, waterproof roll labels, die-cut vinyl stickers, foil-stamped hang tags, and logo wrapping tissue paper all color-matched in one place.",
    featured: false,
    categorySlugs: ["custom-paper-bags", "custom-tote-bag", "custom-hang-tags", "labels-and-stickers", "poly-bags", "wrapping-paper"],
    keyFacts: [
      "One-stop Pantone color matching across bags, stickers, hang tags, and tissue paper.",
      "Twisted kraft, cotton rope, and satin ribbon handle upgrades on retail bags.",
    ],
    faqs: [{ question: "Can I order matching stickers and tissue paper alongside my custom boxes?", answer: "Yes! Mention your accessories in the quote notes and we will bundle them at wholesale rates." }],
  }),
  makeProduct({
    name: "Custom Cardboard Tube & Round Boxes",
    slug: "custom-cardboard-tube-round-boxes",
    sku: "OX-TRD-032",
    image: "/images/sleeve-drawer-boxes.jpg",
    secondImage: "/images/rigid-boxes.jpg",
    imageAlt: "Custom printed cylindrical cardboard tube packaging and luxury round gift boxes",
    shortDescription: "Crush-resistant telescopic paperboard tubes and luxury round hat boxes for cosmetics, spirits, tea, candles, and apparel.",
    longDescription: "Break free from rectangular shelves with Custom Cardboard Tube Packaging and Round Rigid Boxes. Built from tightly wound spiral paperboard with rolled-edge or flush-edge telescopic lids, custom foil banding, and optional food-grade foil liners.",
    featured: false,
    categorySlugs: ["tube-packaging", "round-boxes", "bottle-boxes", "tea-packaging", "cosmetic-boxes", "candle-boxes"],
    keyFacts: [
      "Any custom inner diameter and tube height with flush or rolled-edge telescopic lids.",
      "Optional food-safe foil inner lining for tea, coffee, spices, and dry foods.",
    ],
    faqs: [{ question: "Are cardboard tubes strong enough to ship glass bottles?", answer: "Yes, thick-wall spiral wound paper tubes paired with EVA foam end caps protect glass bottles reliably." }],
  }),
];

export const SEED_BLOG_POSTS: SeedBlogPost[] = [
  {
    title: "How to Measure Custom Box Dimensions (L × W × H) Like a Pro",
    slug: "how-to-measure-custom-box-dimensions",
    excerpt: "Avoid dimensional-weight fees and loose fits. Master the exact Length × Width × Height internal measurement rule for custom packaging.",
    content: "## Always Measure Internal Box Dimensions\n\nEvery custom box quote uses **Internal Dimensions** in the universal sequence **Length (L) × Width (W) × Height/Depth (H)**.\n\n- **Length (L):** The longest side of the opening.\n- **Width (W):** The shorter side of the opening.\n- **Height (H):** The vertical depth from bottom to top opening.\n\n## Recommended Clearance by Box Type\n\n1. **Tuck & Folding Cartons (14pt–28pt):** Add 1/16\" to 1/8\" around your product for smooth insertion.\n2. **Corrugated Mailer Boxes:** Add 1/4\" to 1/2\" when wrapping items in tissue or corrugated inserts.\n3. **Rigid Boxes with Inserts:** Share your raw product dimensions and our free design team engineers the foam cavity and outer box tolerance automatically.",
    coverImageUrl: "/images/hero-packaging.jpg",
    coverAlt: "Curated custom boxes showing rigid, mailer, tuck, and drawer structures",
    authorName: "Structural Packaging Team",
    tags: ["Box Sizing", "Dielines", "Free 3D Mockup"],
    faqs: [
      { question: "Are custom box sizes measured inside or outside?", answer: "Always inside (internal dimensions) so your product fits regardless of cardstock or corrugated wall thickness." },
    ],
    metaTitle: "How to Measure Custom Box Dimensions (L × W × H) Guide",
    metaDescription: "Learn the exact Length × Width × Height formula for custom tuck cartons, mailers, and rigid boxes to save shipping costs.",
  },
  {
    title: "Rigid vs. Corrugated vs. Kraft vs. Cardstock: Complete Material Guide",
    slug: "packaging-materials-rigid-corrugated-kraft-cardstock",
    excerpt: "Choose the ideal packaging stock by comparing board weight, parcel durability, sustainability, and finish compatibility.",
    content: "## Matching Material to Your Product & Channel\n\n### 1. Cardstock / SBS Paperboard (10pt – 28pt)\nSmooth, bright-white surface designed for retail shelves, cosmetics, pharma, and specialty foods with photographic offset printing.\n\n### 2. Corrugated Cardboard (E-Flute & B-Flute)\nMulti-layer fluted protection built for e-commerce mailers, subscription boxes, and heavy shipping across UPS, FedEx, and Canada Post.\n\n### 3. Eco-Friendly Kraft Paper\n100% recyclable and biodegradable natural brown or black kraft prized by clean beauty, soap, coffee, and organic CPG brands.\n\n### 4. Luxury Rigid Chipboard (1000gsm – 1500gsm)\nNon-bending flagship setup and magnetic boxes for jewelry, watches, fragrances, chocolates, and corporate gifting.",
    coverImageUrl: "/images/rigid-boxes.jpg",
    coverAlt: "Luxury rigid chipboard packaging boxes on warm stone",
    authorName: "Materials & Print Desk",
    tags: ["Materials", "Rigid", "Corrugated", "Kraft"],
    faqs: [
      { question: "Which packaging material is the most eco-friendly?", answer: "Unlaminated recycled kraft and FSC cardstock printed with soy inks are 100% curbside recyclable and biodegradable." },
    ],
    metaTitle: "Packaging Materials Compared: Rigid, Corrugated, Kraft & SBS",
    metaDescription: "Compare rigid chipboard, corrugated E-flute, eco kraft, and SBS cardstock by strength, print quality, and wholesale cost.",
  },
  {
    title: "Gold, Silver & Holographic Foiling, Spot UV, Embossing & Debossing Explained",
    slug: "premium-packaging-finishes-foil-spot-uv-embossing",
    excerpt: "See how luxury finishing upgrades transform ordinary product boxes into high-converting retail and unboxing experiences.",
    content: "## Six High-Impact Finishes That Elevate Your Brand\n\n- **Gold & Silver Hot Foiling:** Crisp metallic sheen stamped under heat and pressure for unmistakable luxury.\n- **Holographic Foiling:** Dynamic prismatic rainbow shimmer popular for cosmetics, vape, CBD, and holiday editions.\n- **Raised Spot UV:** High-gloss clear polymer selectively cured over your logo against a silky matte background.\n- **Embossing & Debossing:** 3D raised or recessed tactile relief pressed directly into cardstock, kraft, or rigid wraps.",
    coverImageUrl: "/images/cosmetic-boxes.jpg",
    coverAlt: "Custom cosmetic packaging boxes demonstrating gold foiling, matte finish, and debossing",
    authorName: "Finishing & Pre-Press Team",
    tags: ["Foiling", "Spot UV", "Embossing", "Debossing"],
    faqs: [
      { question: "Can I combine soft-touch matte lamination with gold foil and Spot UV?", answer: "Yes! Soft-touch matte paired with metallic gold foil or raised Spot UV is our highest-converting luxury combination." },
    ],
    metaTitle: "Premium Packaging Finishes: Foiling, Spot UV & Embossing",
    metaDescription: "Explore gold, silver, and holographic foiling, Spot UV, embossing, and debossing for custom wholesale packaging boxes.",
  },
];
