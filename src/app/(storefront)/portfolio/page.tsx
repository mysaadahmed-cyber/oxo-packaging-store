import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getSiteSettings } from "@/lib/data/queries";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

const PORTFOLIO_SHOWCASE = [
  {
    title: "Luxury Magnetic Rigid & Velvet Insert",
    category: "Rigid Boxes • Gold Foil & Soft-Touch",
    image: "/images/rigid-boxes.jpg",
    href: "/products/custom-rigid-boxes",
  },
  {
    title: "Inside & Outside Botanical Mailer Boxes",
    category: "E-Flute Corrugated • 4/4 Color Print",
    image: "/images/mailer-boxes.jpg",
    href: "/products/corrugated-mailer-boxes",
  },
  {
    title: "Botanical Skincare & Perfume Cartons",
    category: "18pt SBS Paperboard • Debossing & Foil",
    image: "/images/cosmetic-boxes.jpg",
    href: "/products/custom-cosmetic-boxes",
  },
  {
    title: "Artisan Candle Cartons & Window Soap Boxes",
    category: "Custom Die-Cut Windows • Kraft & SBS",
    image: "/images/candle-soap-boxes.jpg",
    href: "/products/custom-candle-boxes",
  },
  {
    title: "Bakery PET Window & Coffee Roast Packaging",
    category: "Food-Grade Virgin Board • Soy Inks",
    image: "/images/food-bakery-boxes.jpg",
    href: "/products/custom-bakery-boxes",
  },
  {
    title: "Countertop PDQ Retail Display & Balms",
    category: "24pt Cardstock • Custom Header Cut",
    image: "/images/retail-display-boxes.jpg",
    href: "/products/custom-display-boxes",
  },
  {
    title: "Eco-Friendly Unbleached Kraft Collection",
    category: "100% Recyclable Kraft • Botanical Soy Ink",
    image: "/images/eco-kraft-boxes.jpg",
    href: "/products/custom-kraft-boxes",
  },
  {
    title: "Foil-Stamped Ribbon-Pull Drawer Boxes",
    category: "Trays & Sleeves • Luxury Monogram",
    image: "/images/sleeve-drawer-boxes.jpg",
    href: "/products/custom-trays-and-sleeves",
  },
  {
    title: "Flagship Multi-Style Brand Packaging Suite",
    category: "Rigid, Mailer, Tuck & Drawer Coordination",
    image: "/images/hero-packaging.jpg",
    href: "/quote",
  },
];

export async function generateMetadata() {
  const settings = await getSiteSettings();
  return buildPageMetadata({
    brandName: settings.brandName,
    domain: settings.domain,
    title: "Custom Packaging Portfolio & Finished Box Showcase",
    description:
      "Browse finished custom rigid boxes, e-commerce mailers, cosmetic cartons, candle & soap boxes, and eco kraft packaging manufactured for US & Canada brands.",
    path: "/portfolio",
  });
}

export default function PortfolioPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-2xl">
        <p className="text-xs font-extrabold uppercase tracking-widest text-[#0D9488]">
          Finished Work Showcase
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-[#141C2B] sm:text-4xl">
          Custom Packaging Portfolio
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Explore real-world structural styles, foil stamping, die-cut windows, and tactile
          coatings produced for brands across the United States and Canada.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PORTFOLIO_SHOWCASE.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-[#0D9488] hover:shadow-lg"
          >
            <div className="overflow-hidden bg-[#F5F7FA]">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                width={640}
                height={480}
                className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-[1.04]"
              />
            </div>
            <div className="p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0D9488]">
                {item.category}
              </p>
              <h2 className="mt-1 font-display text-lg font-bold text-[#141C2B] group-hover:text-[#0D9488]">
                {item.title}
              </h2>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#EA580C]">
                Request similar quote <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
