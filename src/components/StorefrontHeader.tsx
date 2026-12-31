"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Box,
  ChevronDown,
  Mail,
  Menu,
  PackageSearch,
  Phone,
  Search,
  X,
} from "lucide-react";
import { useCurrency } from "./CurrencyContext";

interface NavCategory {
  id: number;
  name: string;
  slug: string;
  shortDescription: string;
  heroImageUrl: string;
  showInNav: boolean;
}

interface HeaderProps {
  brandName: string;
  logoUrl: string;
  phone: string;
  email?: string;
  announcementText: string;
  industries: NavCategory[];
  boxStyles: NavCategory[];
  materials: NavCategory[];
}

export function StorefrontHeader({
  brandName,
  logoUrl,
  phone,
  email = "sales@packagingever.com",
  announcementText,
  industries,
  boxStyles,
  materials,
}: HeaderProps) {
  const { currency, setCurrency } = useCurrency();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"industry" | "material" | "style" | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    setMobileOpen(false);
    router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-white shadow-xs">
      {/* OXO-Style Top Contact & Currency Strip */}
      <div className="bg-[#141C2B] text-slate-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`tel:${phone.replace(/[^+\d]/g, "")}`}
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-teal-300"
            >
              <Phone className="h-3.5 w-3.5 text-[#14B8A6]" aria-hidden="true" />
              <span>{phone}</span>
            </a>
            <span className="hidden text-slate-500 sm:inline">|</span>
            <a
              href={`mailto:${email}`}
              className="hidden items-center gap-1.5 text-slate-200 hover:text-white sm:inline-flex"
            >
              <Mail className="h-3.5 w-3.5 text-[#14B8A6]" aria-hidden="true" />
              <span>{email}</span>
            </a>
            <span className="hidden text-slate-400 xl:inline">
              &bull; {announcementText}
            </span>
          </div>

          <div className="flex items-center gap-3.5">
            <Link
              href="/track-order"
              className="inline-flex items-center gap-1 text-slate-200 transition hover:text-white"
            >
              <PackageSearch className="h-3.5 w-3.5 text-[#14B8A6]" aria-hidden="true" />
              <span>Track Order</span>
            </Link>
            <div
              className="inline-flex items-center rounded border border-white/20 bg-white/10 p-0.5"
              role="group"
              aria-label="Currency selector"
            >
              <button
                type="button"
                onClick={() => setCurrency("USD")}
                aria-pressed={currency === "USD"}
                className={`rounded px-2 py-0.5 text-[11px] font-semibold transition ${
                  currency === "USD"
                    ? "bg-[#0D9488] text-white"
                    : "text-slate-200 hover:text-white"
                }`}
              >
                US $ USD
              </button>
              <button
                type="button"
                onClick={() => setCurrency("CAD")}
                aria-pressed={currency === "CAD"}
                className={`rounded px-2 py-0.5 text-[11px] font-semibold transition ${
                  currency === "CAD"
                    ? "bg-[#0D9488] text-white"
                    : "text-slate-200 hover:text-white"
                }`}
              >
                CA $ CAD
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          {logoUrl ? (
            <img
              src={logoUrl}
              alt={`${brandName} logo`}
              className="h-9 w-auto object-contain"
            />
          ) : (
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0D9488] text-white shadow-xs">
              <Box className="h-5 w-5" aria-hidden="true" />
            </span>
          )}
          <span className="font-display text-lg font-extrabold tracking-tight text-[#141C2B] sm:text-xl">
            {brandName}
          </span>
        </Link>

        {/* Desktop OXO Mega-Menu */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 lg:flex"
          onMouseLeave={() => setOpenMenu(null)}
        >
          <Link
            href="/"
            className="rounded-md px-2.5 py-2 text-sm font-semibold text-[#141C2B] transition hover:text-[#0D9488]"
          >
            Home
          </Link>

          {/* 34 Industries 4-Column Mega-Menu */}
          <div className="relative" onMouseEnter={() => setOpenMenu("industry")}>
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "industry" ? null : "industry")}
              aria-expanded={openMenu === "industry"}
              className="inline-flex items-center gap-1 rounded-md px-2.5 py-2 text-sm font-semibold text-[#141C2B] transition hover:text-[#0D9488]"
            >
              Boxes by Industry
              <ChevronDown className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </button>
            {openMenu === "industry" && (
              <div className="absolute -left-24 top-full w-[780px] pt-2">
                <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-2xl">
                  <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                      All {industries.length} Industries — Custom Wholesale Packaging
                    </p>
                    <Link
                      href="/quote"
                      onClick={() => setOpenMenu(null)}
                      className="text-xs font-semibold text-[#EA580C] hover:underline"
                    >
                      Custom Industry? Request Quote &rarr;
                    </Link>
                  </div>
                  <div className="grid grid-cols-4 gap-x-3 gap-y-1">
                    {industries.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/boxes-by-industry/${cat.slug}`}
                        onClick={() => setOpenMenu(null)}
                        className="rounded-md px-2 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-teal-50 hover:text-[#0D9488]"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 8 Materials Dropdown */}
          <div className="relative" onMouseEnter={() => setOpenMenu("material")}>
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "material" ? null : "material")}
              aria-expanded={openMenu === "material"}
              className="inline-flex items-center gap-1 rounded-md px-2.5 py-2 text-sm font-semibold text-[#141C2B] transition hover:text-[#0D9488]"
            >
              Boxes by Material
              <ChevronDown className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </button>
            {openMenu === "material" && (
              <div className="absolute left-0 top-full w-[440px] pt-2">
                <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-2xl">
                  {materials.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/materials/${cat.slug}`}
                      onClick={() => setOpenMenu(null)}
                      className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 transition hover:bg-teal-50 hover:text-[#0D9488]"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 16 Styles Mega-Menu */}
          <div className="relative" onMouseEnter={() => setOpenMenu("style")}>
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "style" ? null : "style")}
              aria-expanded={openMenu === "style"}
              className="inline-flex items-center gap-1 rounded-md px-2.5 py-2 text-sm font-semibold text-[#141C2B] transition hover:text-[#0D9488]"
            >
              Boxes by Style
              <ChevronDown className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </button>
            {openMenu === "style" && (
              <div className="absolute -left-20 top-full w-[560px] pt-2">
                <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-2xl sm:grid-cols-3">
                  {boxStyles.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/boxes-by-style/${cat.slug}`}
                      onClick={() => setOpenMenu(null)}
                      className="rounded-lg px-2.5 py-2 text-xs font-medium text-slate-700 transition hover:bg-teal-50 hover:text-[#0D9488]"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/portfolio"
            className="rounded-md px-2.5 py-2 text-sm font-semibold text-[#141C2B] transition hover:text-[#0D9488]"
          >
            Portfolio
          </Link>

          <Link
            href="/blog"
            className="rounded-md px-2.5 py-2 text-sm font-semibold text-[#141C2B] transition hover:text-[#0D9488]"
          >
            Blog
          </Link>
        </nav>

        {/* Search & Primary Quote CTA */}
        <div className="flex items-center gap-2">
          <search className="hidden xl:block">
            <form onSubmit={handleSearchSubmit} className="relative">
              <label htmlFor="header-search" className="visually-hidden">
                Search custom boxes
              </label>
              <input
                id="header-search"
                type="search"
                name="q"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search boxes, mylar, rigid..."
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                className="w-48 rounded-lg border border-slate-300 bg-[#F8FAFC] py-2 pl-9 pr-3 text-xs text-[#141C2B] placeholder:text-slate-400 focus:border-[#0D9488] focus:bg-white"
              />
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
            </form>
          </search>

          <Link
            href="/quote"
            className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#EA580C] px-4 py-2 text-xs font-bold uppercase tracking-wide text-white shadow-sm transition hover:bg-[#C2410C] sm:text-sm"
          >
            Get Quote
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#141C2B] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-slate-200 bg-white px-4 py-5 lg:hidden">
          <search className="mb-4 block">
            <form onSubmit={handleSearchSubmit} className="flex gap-2">
              <label htmlFor="mobile-search" className="visually-hidden">
                Search custom boxes
              </label>
              <input
                id="mobile-search"
                type="search"
                name="q"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search boxes, mylar, rigid..."
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="rounded-lg bg-[#0D9488] px-4 py-2 text-sm font-semibold text-white"
              >
                Search
              </button>
            </form>
          </search>

          <div className="space-y-5">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                Boxes by Industry ({industries.length})
              </p>
              <div className="grid grid-cols-2 gap-1">
                {industries.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/boxes-by-industry/${cat.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="rounded px-2 py-1.5 text-xs font-medium text-slate-700 hover:bg-teal-50"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                Boxes by Material ({materials.length})
              </p>
              <div className="grid grid-cols-2 gap-1">
                {materials.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/materials/${cat.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="rounded px-2 py-1.5 text-xs font-medium text-slate-700 hover:bg-teal-50"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                Boxes by Style ({boxStyles.length})
              </p>
              <div className="grid grid-cols-2 gap-1">
                {boxStyles.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/boxes-by-style/${cat.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="rounded px-2 py-1.5 text-xs font-medium text-slate-700 hover:bg-teal-50"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-4 border-t border-slate-200 pt-3 text-sm font-semibold text-[#141C2B]">
              <Link href="/portfolio" onClick={() => setMobileOpen(false)}>
                Portfolio
              </Link>
              <Link href="/blog" onClick={() => setMobileOpen(false)}>
                Blog
              </Link>
              <Link href="/track-order" onClick={() => setMobileOpen(false)}>
                Track Order
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
