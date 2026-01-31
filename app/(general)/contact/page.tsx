import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "SEO description",
  keywords: ["Contact Page", "Contact 1"],
};

export default function ContactPage() {
  return (
    <>
      <span className="text-7xl">Contact Page</span>
    </>
  );
}
