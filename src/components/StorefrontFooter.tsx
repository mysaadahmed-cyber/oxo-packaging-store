import Link from "next/link";
import { Box, Lock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";

interface FooterProps {
  settings: {
    brandName: string;
    tagline: string;
    phone: string;
    whatsapp: string;
    email: string;
    usAddress: string;
    caAddress: string;
    logoUrl: string;
  };
  industries: Array<{ id: number; name: string; slug: string }>;
  boxStyles: Array<{ id: number; name: string; slug: string }>;
}

export function StorefrontFooter({ settings }: FooterProps) {
  const year = new Date().getFullYear();
  const whatsappClean = settings.whatsapp.replace(/[^\d]/g, "");

  return (
    <footer className="border-t border-slate-800 bg-[#141C2B] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Top OXO Collaboration Callout */}
        <div className="mb-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#14B8A6]">
              We collaborate with people and brands
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">
              Let&apos;s build something great together.
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Get custom wholesale packaging quotes in USD or CAD with free 3D mockups and free shipping.
            </p>
          </div>
          <Link
            href="/quote"
            className="inline-flex min-h-[46px] shrink-0 items-center rounded-xl bg-[#EA580C] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#C2410C]"
          >
            Get a Free Quote
          </Link>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              {settings.logoUrl ? (
                <img
                  src={settings.logoUrl}
                  alt={`${settings.brandName} logo`}
                  loading="lazy"
                  className="h-8 w-auto"
                />
              ) : (
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0D9488] text-white">
                  <Box className="h-4 w-4" aria-hidden="true" />
                </span>
              )}
              <span className="font-display text-xl font-bold text-white">
                {settings.brandName}
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-slate-400">
              {settings.tagline}. Serving retail, e-commerce, cosmetic, bakery, and luxury brands across the United States and Canada.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-300">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>SSL 100% Secure Quote &amp; File Transfer</span>
            </div>
          </div>

          {/* Information Links */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-[#14B8A6]">
              Information
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/quote" className="hover:text-white">
                  Get Custom Quote
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-white">
                  Packaging Portfolio
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white">
                  Packaging Blog &amp; Guides
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="hover:text-white">
                  Track Order / Quote
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="hover:text-white">
                  XML Sitemap
                </Link>
              </li>
              <li>
                <Link href="/llms.txt" className="hover:text-white">
                  AI Catalog (llms.txt)
                </Link>
              </li>
            </ul>
          </div>

          {/* OXO Popular Packaging Products */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-[#14B8A6]">
              Packaging Products
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/boxes-by-industry/soap-boxes" className="hover:text-white">
                  Soap Boxes
                </Link>
              </li>
              <li>
                <Link href="/boxes-by-style/pillow-boxes" className="hover:text-white">
                  Pillow Boxes
                </Link>
              </li>
              <li>
                <Link href="/materials/rigid-boxes" className="hover:text-white">
                  Rigid Boxes
                </Link>
              </li>
              <li>
                <Link href="/materials/kraft-boxes" className="hover:text-white">
                  Kraft Boxes
                </Link>
              </li>
              <li>
                <Link href="/materials/custom-mylar-bags" className="hover:text-white">
                  Custom Mylar Bags
                </Link>
              </li>
              <li>
                <Link href="/boxes-by-style/gable-boxes" className="hover:text-white">
                  Gable Boxes
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-[#14B8A6]">
              Contact Us (USA &amp; Canada)
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${settings.phone.replace(/[^+\d]/g, "")}`}
                  className="inline-flex items-center gap-2 text-white hover:text-[#14B8A6]"
                >
                  <Phone className="h-4 w-4 text-[#14B8A6]" aria-hidden="true" />
                  <span>{settings.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[#14B8A6]" aria-hidden="true" />
                  <span>{settings.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-xs text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]" aria-hidden="true" />
                <span>{settings.usAddress}</span>
              </li>
              <li className="flex items-start gap-2 text-xs text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]" aria-hidden="true" />
                <span>{settings.caAddress}</span>
              </li>
              {whatsappClean && (
                <li>
                  <a
                    href={`https://wa.me/${whatsappClean}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/10"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-[#14B8A6]" aria-hidden="true" />
                    <span>WhatsApp Support</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {year} {settings.brandName}. All rights reserved. Wholesale Custom Packaging for USA &amp; Canada.
          </p>
          <Link href="/admin" className="font-semibold text-slate-300 hover:text-white">
            Admin Control Panel
          </Link>
        </div>
      </div>
    </footer>
  );
}
