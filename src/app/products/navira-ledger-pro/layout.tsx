import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Navira Ledger Pro — Multi-Branch GST Billing & ERP",
  description:
    "Navira Ledger Pro by TECH NAVIRA: automated GST IRN e-invoicing, multi-branch inventory sync, bank reconciliation, and role-audited financial ledgers.",
  path: "/products/navira-ledger-pro",
  keywords: [
    "Navira Ledger Pro",
    "GST IRN E-Invoicing",
    "Multi-Branch Inventory ERP",
    "Accounting Ledger Software",
  ],
});

export default function NaviraLedgerProLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
