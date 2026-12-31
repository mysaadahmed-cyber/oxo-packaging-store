import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CurrencyProvider } from "@/components/CurrencyContext";
import { JsonLd } from "@/components/JsonLd";
import { getSiteSettings } from "@/lib/data/queries";
import { buildOrganizationJsonLd, buildWebsiteJsonLd } from "@/lib/seo/jsonld";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const brand = settings?.brandName || "Packagingever";
  const domain = (settings?.domain || "https://packagingever.com").replace(/\/+$/, "");

  return {
    metadataBase: new URL(domain),
    title: {
      default: `${brand} | Custom Printed Packaging & Wholesale Boxes (USA & Canada)`,
      template: `%s | ${brand}`,
    },
    description:
      settings?.tagline ||
      "Custom-sized printed packaging boxes for US and Canadian brands. Low minimums, free dieline proofs, and free shipping across USA & Canada.",
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();
  const defaultCurrency = settings?.defaultCurrency === "CAD" ? "CAD" : "USD";
  const cadRate = Number(settings?.cadRate || 1.38);

  return (
    <html lang="en" className={`${plusJakarta.variable} ${fraunces.variable}`}>
      <body className="min-h-screen bg-white text-[#141C2B] antialiased">
        {settings && (
          <>
            <JsonLd data={buildOrganizationJsonLd(settings)} />
            <JsonLd data={buildWebsiteJsonLd(settings.brandName, settings.domain)} />
          </>
        )}
        <CurrencyProvider defaultCurrency={defaultCurrency} cadRate={cadRate}>
          {children}
        </CurrencyProvider>
      </body>
    </html>
  );
}
