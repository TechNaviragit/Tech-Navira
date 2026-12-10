import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact — Book a Technical Consultation",
  description:
    "Schedule a free technical consultation with TECH NAVIRA. Connect via project scoping form, WhatsApp, or email for custom software & automation.",
  path: "/contact",
  keywords: [
    "Contact TECH NAVIRA",
    "Technical Consultation",
    "Custom Software Quote",
    "Software Automation India",
  ],
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
