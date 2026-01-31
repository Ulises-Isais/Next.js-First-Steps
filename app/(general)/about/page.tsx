import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "SEO description",
  keywords: ["About Page", "Ulises", "información", "..."],
};
export default function AboutPage() {
  return (
    <>
      <span className="text-7xl">About Page</span>
    </>
  );
}
