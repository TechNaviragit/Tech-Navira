import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Products — Billing, ERP & Automation Platforms",
  description:
    "Browse TECH NAVIRA's enterprise software catalog including Navira Ledger Pro, automation engines, and custom web & mobile platforms.",
  path: "/products",
  keywords: [
    "Navira Ledger Pro",
    "Billing & ERP",
    "Business Automation Software",
    "TECH NAVIRA Products",
  ],
});

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
