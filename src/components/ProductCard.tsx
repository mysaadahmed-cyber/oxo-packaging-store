import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProductImage } from "@/db/schema";

export function ProductCard({
  product,
}: {
  product: {
    id: number;
    name: string;
    slug: string;
    shortDescription: string;
    images: ProductImage[];
    minOrderQty: number;
    turnaroundDays: string;
  };
}) {
  const hero = product.images[0] || {
    url: "/images/hero-packaging.jpg",
    alt: product.name,
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-200 hover:-translate-y-0.5 hover:border-[#0D9488] hover:shadow-lg">
      <Link href={`/products/${product.slug}`} className="block overflow-hidden bg-[#F5F7FA]">
        <img
          src={hero.url}
          alt={hero.alt || product.name}
          loading="lazy"
          width={640}
          height={480}
          className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-[1.04]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="mb-1.5 flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#0D9488]">
          <span>From {product.minOrderQty} Boxes</span>
          <span aria-hidden="true">&bull;</span>
          <span className="text-slate-500">{product.turnaroundDays}</span>
        </div>
        <h3 className="font-display text-base font-bold leading-snug text-[#141C2B] sm:text-lg">
          <Link href={`/products/${product.slug}`} className="hover:text-[#0D9488]">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
          {product.shortDescription}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-bold">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center gap-1 text-[#0D9488] transition group-hover:text-[#EA580C]"
          >
            <span>Get Custom Quote</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <span className="text-[11px] font-semibold text-slate-400">Free Shipping</span>
        </div>
      </div>
    </article>
  );
}
