import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgeDollarSign,
  Box,
  CheckCircle2,
  Clock,
  Headphones,
  Leaf,
  Palette,
  Printer,
  Ruler,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { CustomQuoteForm } from "@/components/CustomQuoteForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { ProductCard } from "@/components/ProductCard";
import {
  getFeaturedProducts,
  getNavigationData,
  getTrendingProducts,
} from "@/lib/data/queries";
import { buildFaqJsonLd } from "@/lib/seo/jsonld";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

const OXO_HOMEPAGE_FAQS = [
  {
    question: "What materials are commonly used in custom packaging boxes?",
    answer:
      "We craft custom boxes from 10pt–28pt cardstock (SBS paperboard), eco-friendly natural kraft paper, E-flute & B-flute corrugated cardboard, heavyweight 1000gsm–1500gsm rigid chipboard, high-barrier Mylar film, and recyclable tinplate.",
  },
  {
    question: "Do you offer custom sizes, styles, and color printing options?",
    answer:
      "Yes! Every box is manufactured to your exact Length × Width × Depth dimensions in inches, cm, or mm—never limited to fixed stock sizes—with 1 Color to 4/4 inside-and-outside CMYK and Pantone PMS printing.",
  },
  {
    question: "Can I see a 3D mockup or order a sample before full production?",
    answer:
      "Every custom quote includes complimentary flat dielines and 3D digital mockups so you can approve every panel before printing. Physical pre-production sampling is also available upon request.",
  },
  {
    question: "What is your minimum order quantity and production turnaround?",
    answer:
      "Minimum orders start as low as 50 boxes! Standard turnaround after final design approval is 8–12 business days, including precision printing, quality check, and free shipping across the USA and Canada.",
  },
  {
    question: "Do you charge extra for cutting dies, printing plates, or shipping?",
    answer:
      "No. We charge $0 die and plate fees, provide complimentary graphic design support, and include free standard shipping across the United States (USD) and Canada (CAD).",
  },
];

const PREMIUM_FINISHES = [
  {
    name: "Holographic Foiling",
    desc: "Prismatic rainbow metallic sheen that shifts dynamically under retail lighting.",
    accent: "from-cyan-400 via-teal-300 to-amber-300",
  },
  {
    name: "Silver Foiling",
    desc: "Mirror-crisp brushed or glossy metallic silver stamping for clean luxury contrast.",
    accent: "from-slate-200 via-slate-400 to-slate-200",
  },
  {
    name: "Gold Foiling",
    desc: "Rich hot-stamped gold metallic accents for rigid gift, cosmetic, and chocolate boxes.",
    accent: "from-amber-300 via-yellow-500 to-amber-400",
  },
  {
    name: "Spot UV",
    desc: "High-gloss raised clear coating selectively applied over logos against matte lamination.",
    accent: "from-slate-700 via-slate-500 to-slate-800",
  },
  {
    name: "Embossing",
    desc: "Sculpted 3D raised relief pressed upward into paperboard for tactile brand authority.",
    accent: "from-teal-700 via-teal-500 to-teal-700",
  },
  {
    name: "Debossing",
    desc: "Architectural recessed monogram impression stamped cleanly into rigid or kraft stock.",
    accent: "from-stone-600 via-stone-400 to-stone-700",
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: Ruler,
    title: "Customize Size and Shape",
    desc: "Complete freedom over every Length × Width × Depth dimension and bespoke die-cut structure.",
  },
  {
    icon: Leaf,
    title: "Welcome to Team Green",
    desc: "100% recyclable, biodegradable FSC cardstock, unbleached kraft, and eco-friendly soy inks.",
  },
  {
    icon: Printer,
    title: "High-End Printing Quality",
    desc: "Calibrated 200-LPI offset lithography, short-run digital, and Pantone PMS color accuracy.",
  },
  {
    icon: Sparkles,
    title: "Exclusive Finishing & Features",
    desc: "Gold, silver & holographic foiling, Spot UV, embossing, debossing, windows, and foam inserts.",
  },
  {
    icon: Truck,
    title: "Free & Fast Delivery",
    desc: "Zero shipping fees across the USA and Canada with reliable 8–12 business day turnaround.",
  },
  {
    icon: Palette,
    title: "Free Design Support",
    desc: "Complimentary dieline engineering, pre-press artwork setup, and 3D digital mockups.",
  },
  {
    icon: Headphones,
    title: "Customer Satisfaction Above All",
    desc: "Dedicated North American packaging specialists available to guide sizing, stocks, and proofs.",
  },
  {
    icon: BadgeDollarSign,
    title: "Lowest Wholesale Prices",
    desc: "Direct factory pricing in USD or CAD with $0 die & plate charges and volume tier breaks.",
  },
];

const CLIENT_TESTIMONIALS = [
  {
    name: "Stacie K.",
    role: "Founder — Botanical Wellness Brand (USA)",
    quote:
      "We've worked with this team for over a year on our custom CBD and tincture boxes. Their design proofing emails make every reorder effortless, and the print registration and foil finish are spotless.",
  },
  {
    name: "Daniel M.",
    role: "Operations Director — Specialty Coffee Roaster (Toronto, CA)",
    quote:
      "Being quoted directly in CAD with free Canadian shipping saved us hours of customs headaches. Our custom kraft cartons and Mylar pouches arrived flat, crisp, and ahead of schedule.",
  },
  {
    name: "Priya R.",
    role: "Co-Founder — Clean Skincare Studio (Austin, TX)",
    quote:
      "Starting at 50 boxes let us test two new serum SKUs before scaling to 5,000 units. The free 3D mockup caught a barcode placement tweak before printing—truly top-notch service.",
  },
];

export async function generateMetadata() {
  const { settings } = await getNavigationData();
  return buildPageMetadata({
    brandName: settings.brandName,
    domain: settings.domain,
    title: "Custom Packaging Boxes — Wholesale Packaging Boxes (USA & Canada)",
    description:
      "Custom packaging your customers will love. Low minimums starting from 50 boxes, free 3D mockup, no die & plate charges, and free shipping across USA & Canada.",
    path: "/",
    imageUrl: settings.ogImageUrl,
  });
}

export default async function HomePage() {
  const [{ settings }, featured20, trending8] = await Promise.all([
    getNavigationData(),
    getFeaturedProducts(20),
    getTrendingProducts(8),
  ]);

  return (
    <div>
      <JsonLd data={buildFaqJsonLd(OXO_HOMEPAGE_FAQS)} />

      {/* 1. OXO HERO SECTION */}
      <section className="border-b border-slate-200 bg-gradient-to-br from-[#F5F7FA] via-white to-teal-50/40">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-6">
            <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-[#141C2B] sm:text-5xl lg:text-[54px]">
              Custom Packaging Your Customers Will Love
            </h1>
            <p className="max-w-xl text-lg text-slate-600">
              Low minimums starting from <strong className="text-[#141C2B]">50 boxes</strong>,
              free design support, and fast turnaround across the{" "}
              <strong className="text-[#141C2B]">USA &amp; Canada</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#get-custom-quote"
                className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-[#EA580C] px-7 py-3 text-sm font-extrabold uppercase tracking-wide text-white shadow-md transition hover:bg-[#C2410C]"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/portfolio"
                className="inline-flex min-h-[50px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-[#141C2B] transition hover:border-[#0D9488] hover:text-[#0D9488]"
              >
                <span>Explore Portfolio</span>
              </Link>
            </div>

            {/* 3 Hero Assurance Perks */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-sm font-semibold text-[#141C2B]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
                Free Shipping
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
                No Die &amp; Plate Charges
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
                Free 3D Mockup
              </span>
            </div>

            {/* Trust Ratings Bar (BBB / Google Reviews / Trustpilot style) */}
            <div className="flex flex-wrap items-center gap-4 border-t border-slate-200 pt-5 text-xs font-bold text-slate-700">
              <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2">
                <ShieldCheck className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
                <span>A+ Accredited Quality</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                <span>4.9/5 Google Reviews</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2">
                <Star className="h-4 w-4 fill-emerald-500 text-emerald-500" aria-hidden="true" />
                <span>4.9/5 Trustpilot Rated</span>
              </div>
            </div>
          </div>

          {/* Right Hero Visual */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-2xl">
              <img
                src="/images/hero-packaging.jpg"
                alt="Custom printed luxury rigid boxes, corrugated mailer boxes, cosmetic tuck cartons, and slide drawer boxes"
                fetchPriority="high"
                width={960}
                height={720}
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. YOUR CUSTOM PACKAGING PARTNER — 20-CARD SHOWCASE GRID */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#0D9488]">
            Wholesale Custom Printed Boxes
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-extrabold text-[#141C2B] sm:text-4xl">
            Your Custom Packaging Partner
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
            We provide tailored custom printed box solutions matching your exact industry and
            product specifications—with a fast, flexible, quote-first manufacturing process.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured20.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 3. ONE PLACE TO GET YOUR CUSTOM PACKAGING — 6-ICON BENEFIT STRIP */}
      <section className="border-y border-slate-200 bg-[#F5F7FA] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="font-display text-2xl font-extrabold text-[#141C2B] sm:text-3xl">
              One Place to Get Your Custom Packaging
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              {settings.brandName} offers complete custom packaging solutions and expert project
              assistance with transparent USD &amp; CAD pricing you&apos;ll love.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { icon: Award, label: "No Die & Plate Charges" },
              { icon: Clock, label: "Quick Turnaround Time" },
              { icon: Truck, label: "Free Shipping" },
              { icon: Box, label: "Starting From 50 Boxes" },
              { icon: Ruler, label: "Customize Size & Style" },
              { icon: Palette, label: "Free Graphic Designing" },
            ].map((perk) => {
              const Icon = perk.icon;
              return (
                <div
                  key={perk.label}
                  className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-xs"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="mt-3 text-xs font-bold leading-snug text-[#141C2B]">
                    {perk.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. PREMIUM FINISHES — 6 LUXURY FINISH SHOWCASE */}
      <section className="bg-[#141C2B] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#14B8A6]">
              PREMIUM FINISHES
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold text-white">
              Variety of Finishing Options for a Spectacular Feel
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Upgrade your custom boxes with tactile metallic foiling, high-build Spot UV, and
              sculpted embossing or debossing.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PREMIUM_FINISHES.map((fin) => (
              <div
                key={fin.name}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-[#14B8A6]/60"
              >
                <div
                  className={`mb-4 h-2.5 w-20 rounded-full bg-gradient-to-r ${fin.accent}`}
                  aria-hidden="true"
                />
                <h3 className="font-display text-lg font-bold text-white">{fin.name}</h3>
                <p className="mt-1.5 text-sm text-slate-300">{fin.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US? — 8 VALUE CARDS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#0D9488]">
            Why Choose Us?
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-extrabold text-[#141C2B]">
            Accomplish Your Business Goals With Superior Packaging
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-[#0D9488]"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-[#141C2B]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. CLIENT TESTIMONIALS + SIGNATURE OXO "GET CUSTOM QUOTE" FORM */}
      <section
        id="get-custom-quote"
        className="border-y border-slate-200 bg-[#F5F7FA] py-16"
      >
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left: Client Testimonials */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#0D9488]">
                CLIENT TESTIMONIALS
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-extrabold text-[#141C2B]">
                Trusted by Growing Brands Across USA &amp; Canada
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Real feedback from cosmetic, CBD, coffee, and retail founders ordering wholesale
                custom boxes.
              </p>
            </div>

            <div className="space-y-4">
              {CLIENT_TESTIMONIALS.map((t) => (
                <blockquote
                  key={t.name}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <div className="mb-2 flex items-center gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700">&ldquo;{t.quote}&rdquo;</p>
                  <footer className="mt-3 text-xs font-bold text-[#141C2B]">
                    {t.name}{" "}
                    <span className="font-normal text-slate-500">&mdash; {t.role}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          {/* Right: Signature OXO GET CUSTOM QUOTE Form */}
          <div className="lg:col-span-7">
            <CustomQuoteForm heading="GET CUSTOM QUOTE" />
          </div>
        </div>
      </section>

      {/* 7. TRENDING & SPECIALTY CUSTOM PACKAGING PRODUCTS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#0D9488]">
              Popular Custom Packaging Lines
            </p>
            <h2 className="mt-1 font-display text-3xl font-extrabold text-[#141C2B]">
              Trending Specialty Boxes
            </h2>
          </div>
          <Link
            href="/quote"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0D9488] hover:text-[#EA580C]"
          >
            <span>Need a custom shape? Request Quote</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trending8.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </section>

      {/* 8. WHOLESALE SEO KNOWLEDGE GUIDE + FAQ ACCORDION */}
      <section className="border-t border-slate-200 bg-[#F5F7FA] py-16">
        <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl font-extrabold text-[#141C2B]">
              Get Your Custom Boxes with Logo for Every Product at Wholesale Rate
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {settings.brandName} is a dedicated North American custom packaging hub serving brands
              across the United States and Canada. From eco-friendly Kraft cartons and smooth SBS
              cardboard to crush-resistant E-flute corrugated mailers and heavyweight rigid setup
              boxes, every package is custom-dimensioned to your exact product specs with free
              graphic design support and free shipping.
            </p>
            <details className="mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
              <summary className="cursor-pointer text-sm font-bold text-[#0D9488]">
                Read full guide on materials, digital vs. offset printing &amp; add-ons &darr;
              </summary>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
                <p>
                  <strong>Packaging Materials:</strong> Choose 100% biodegradable natural Kraft
                  paper, smooth 10pt–28pt SBS cardboard for retail clarity, dense 1000gsm–1500gsm
                  rigid chipboard for luxury gifting, or 32 ECT E-flute &amp; B-flute corrugated
                  board for safe UPS, FedEx, and Canada Post delivery.
                </p>
                <p>
                  <strong>Digital &amp; Offset Printing:</strong> We combine short-run digital
                  printing (starting at 50 boxes with zero plate fees) with 200-LPI CMYK &amp;
                  Pantone PMS offset lithography for wholesale volume runs across 1 Color through
                  4/4 inside-and-outside print.
                </p>
                <p>
                  <strong>Structural Styles &amp; Add-Ons:</strong> Custom Tuck Boxes, Mailer
                  Boxes, Double Wall Trays, Gable Boxes, Pillow Boxes, Window Cut-Out Boxes, Seal
                  End Auto Bottom, and Tray &amp; Sleeve sets—elevated with Gold/Silver/Holographic
                  Foiling, Spot UV, Embossing, Debossing, Die-Cut Windows, and custom EVA/paper
                  inserts.
                </p>
              </div>
            </details>
          </div>

          <FaqAccordion faqs={OXO_HOMEPAGE_FAQS} heading="Frequently Asked Questions" />
        </div>
      </section>
    </div>
  );
}
