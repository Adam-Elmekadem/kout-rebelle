import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { ShopView } from "@/components/ShopView";

export const metadata: Metadata = { title: "Shop", description: "Every Rebelle concept piece across Shift / 01 and Whiteout." };

export default function ShopPage() {
  return (
    <>
      <PageIntro eyebrow="Shop · Concept pieces" title="The system" intro="Twelve pieces across two capsules. Outerwear, layers, bottoms and the accessories that finish the system." />
      <ShopView />
    </>
  );
}
