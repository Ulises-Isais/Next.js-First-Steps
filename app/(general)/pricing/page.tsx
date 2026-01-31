import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing",
  description: "SEO description",
  keywords: ["Pricing Page", "Price 1"],
};

export default function PricingPage() {
  return (
    <>
      <span className="text-7xl">Pricing Page</span>
    </>
  );
}
