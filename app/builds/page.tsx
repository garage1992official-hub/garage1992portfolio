import type { Metadata } from "next";
import { BuildsShowcase } from "@/components/BuildsShowcase";
import { SiteFooter } from "@/components/SiteFooter";
import { buildsPageCopy, manufacturerBrands } from "@/lib/content";

export const metadata: Metadata = {
  title: "Builds | Automotive Brands | Garage 1992",
  description: buildsPageCopy.supportingDescription,
  openGraph: {
    title: "Builds | An Extensive Automotive Portfolio | Garage 1992",
    description: buildsPageCopy.supportingDescription,
    type: "website",
  },
};

export default function BuildsPage() {
  return (
    <>
      <BuildsShowcase brands={manufacturerBrands} />
      <SiteFooter cta="Start Your Project" noMedia />
    </>
  );
}
