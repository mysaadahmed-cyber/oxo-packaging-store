import { StorefrontFooter } from "@/components/StorefrontFooter";
import { StorefrontHeader } from "@/components/StorefrontHeader";
import { getNavigationData } from "@/lib/data/queries";

export const dynamic = "force-dynamic";

export default async function StorefrontLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { settings, industries, boxStyles, materials } = await getNavigationData();

  return (
    <div className="flex min-h-screen flex-col">
      <StorefrontHeader
        brandName={settings.brandName}
        logoUrl={settings.logoUrl}
        phone={settings.phone}
        email={settings.email}
        announcementText={settings.announcementText}
        industries={industries}
        boxStyles={boxStyles}
        materials={materials}
      />
      <main className="flex-1">{children}</main>
      <StorefrontFooter
        settings={settings}
        industries={industries}
        boxStyles={boxStyles}
      />
    </div>
  );
}
