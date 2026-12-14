import React from "react";
import {
  getCategories,
  getProducts,
  getStoreSettings,
} from "@/lib/supabase/queries";
import { StoreProvider } from "@/components/providers/StoreProvider";
import { StoreHeader } from "@/components/store/StoreHeader";
import { OfflineNoticeBanner } from "@/components/store/OfflineNoticeBanner";
import { StoreFooter } from "@/components/store/StoreFooter";
import { MobileFloatingCart } from "@/components/store/MobileFloatingCart";
import { CinematicBackdrop } from "@/components/store/CinematicBackdrop";

export const dynamic = "force-dynamic";

export default async function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [{ settings, isConfigured }, categories, products] = await Promise.all([
    getStoreSettings(),
    getCategories(),
    getProducts({ storefrontOnly: true }),
  ]);

  return (
    <StoreProvider
      initialSettings={settings}
      initialCategories={categories}
      initialProducts={products}
      isConfigured={isConfigured}
    >
      <div className="relative flex min-h-screen flex-col bg-[#faf6ec]">
        <CinematicBackdrop />
        <StoreHeader />
        <OfflineNoticeBanner />
        <main className="relative z-10 flex-1">{children}</main>
        <MobileFloatingCart />
        <StoreFooter />
      </div>
    </StoreProvider>
  );
}
