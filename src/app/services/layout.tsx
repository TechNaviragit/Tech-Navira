import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Services — Billing Software, Web, Mobile & AI Automation",
  description:
    "Explore TECH NAVIRA engineering services: GST Billing & ERP Software, Custom Web Platforms, Cross-Platform Mobile Apps, and Intelligent Workflow Automation.",
  path: "/services",
  keywords: [
    "GST Billing Software",
    "ERP Development",
    "Custom Web Development",
    "Mobile App Development",
    "Workflow Automation",
  ],
});

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
