import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Projects & Solution Blueprints",
  description:
    "Inspect TECH NAVIRA reference architectures: Multi-Branch GST Billing & Dispatch Automation, Headless B2B Dealer Portals, and Workflow Orchestration.",
  path: "/projects",
  keywords: [
    "Solution Blueprints",
    "Multi-Hub ERP",
    "B2B Dealer Portal",
    "Dispatch Automation",
  ],
});

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
