import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About TECH NAVIRA — Engineering Discipline & Leadership",
  description:
    "Learn about TECH NAVIRA's ACID-safe ledger engineering, API-first architecture, weekly live staging builds, and 100% source ownership.",
  path: "/about",
  keywords: [
    "About TECH NAVIRA",
    "Software Engineering Studio",
    "API-First Architecture",
    "Enterprise Software India",
  ],
});

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
