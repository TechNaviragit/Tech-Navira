"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Search,
  CheckCircle2,
  ReceiptText,
  Cpu,
  Globe,
  Smartphone,
  CloudCheck,
  BarChart3,
  MessageSquare,
} from "lucide-react";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  HoverLift,
} from "@/components/MotionPrimitives";
import { SITE_CONFIG } from "@/lib/site-config";

type CategoryFilter = "all" | "billing" | "automation" | "platforms";

const PRODUCTS = [
  {
    id: "ledger-pro",
    category: "billing" as const,
    categoryLabel: "Billing & ERP",
    icon: ReceiptText,
    title: "Navira Ledger Pro",
    desc: "Multi-branch GST billing, automated tax ledgers, and real-time inventory reconciliation.",
    meta: "Cloud or On-Premise",
    href: "/products/navira-ledger-pro",
    cta: "View Details",
  },
  {
    id: "flow-engine",
    category: "automation" as const,
    categoryLabel: "Automation",
    icon: Cpu,
    title: "Navira FlowEngine",
    desc: "Event-driven CRM pipelines, automated webhooks, and ERP synchronization without manual entry.",
    meta: "REST & Webhook API",
    href: "/contact",
    cta: "Inquire",
  },
  {
    id: "commerce-core",
    category: "platforms" as const,
    categoryLabel: "Web & Mobile",
    icon: Globe,
    title: "Navira Commerce Core",
    desc: "Headless B2B ordering portal with tiered dealer pricing, credit limits, and instant PDF invoices.",
    meta: "Next.js Edge Storefront",
    href: "/contact",
    cta: "Inquire",
  },
  {
    id: "pulse-mobile",
    category: "platforms" as const,
    categoryLabel: "Web & Mobile",
    icon: Smartphone,
    title: "Navira Pulse Mobile",
    desc: "Offline-first iOS and Android companion app for field sales, barcode scanning, and dispatch tracking.",
    meta: "iOS & Android",
    href: "/contact",
    cta: "Inquire",
  },
  {
    id: "cloud-vault",
    category: "automation" as const,
    categoryLabel: "Automation",
    icon: CloudCheck,
    title: "Navira CloudVault API",
    desc: "Unified payment gateway router, verification workflows, and encrypted document vault microservice.",
    meta: "Hardened Cloud Architecture",
    href: "/contact",
    cta: "Inquire",
  },
  {
    id: "insights-bi",
    category: "billing" as const,
    categoryLabel: "Billing & ERP",
    icon: BarChart3,
    title: "Navira Insights BI",
    desc: "Executive telemetry dashboard for branch margin analysis, receivables aging, and cashflow forecasting.",
    meta: "Real-Time SQL Engine",
    href: "/contact",
    cta: "Inquire",
  },
];

const TABS: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "All Products" },
  { id: "billing", label: "Billing & ERP" },
  { id: "automation", label: "Automation" },
  { id: "platforms", label: "Web & Mobile" },
];

const DEPLOYMENT_TIERS = [
  {
    label: "MANAGED CLOUD",
    title: "Growth Edition",
    desc: "Rapid multi-tenant cloud setup with automated daily backups and SSL security.",
    meta: "Managed cloud provisioning",
    highlighted: false,
  },
  {
    label: "DEDICATED VPC",
    title: "Enterprise Suite",
    desc: "Isolated cloud infrastructure, custom ERP connectors, and priority SLA support.",
    meta: "Isolated enterprise VPC",
    highlighted: true,
  },
  {
    label: "ON-PREMISE",
    title: "Custom Source License",
    desc: "Full source handover and tailored workflow engineering for regulated industries.",
    meta: "Dedicated engineering lead",
    highlighted: false,
  },
];

export default function ProductsCatalogPage() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesCat = activeFilter === "all" || p.category === activeFilter;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeFilter, searchQuery]);

  return (
    <>
      {/* 1. CATALOG HERO & FILTER BAR */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20 border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <Reveal className="flex flex-col gap-gutter-md max-w-2xl">
              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-warm-ivory text-balance">
                Enterprise Software &amp; Digital Products
              </h1>
              <p className="font-body text-body-lg text-ivory-muted max-w-prose text-pretty">
                Ready-to-deploy billing platforms, workflow engines, and custom digital modules engineered for immediate operational clarity.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="w-full lg:w-80">
              <label className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md text-ivory-subtle">
                  Search products
                </span>
                <div className="relative flex items-center">
                  <Search
                    aria-hidden="true"
                    className="w-4 h-4 absolute left-gutter-md text-ivory-muted pointer-events-none"
                  />
                  <input
                    id="catalog-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter by name or capability..."
                    className="w-full pl-11 pr-gutter-md py-3 rounded bg-surface-elevated border border-border-subtle text-warm-ivory placeholder-ivory-muted focus:border-champagne-gold focus:ring-1 focus:ring-champagne-gold focus:outline-none transition-colors duration-200 font-body text-body-md"
                  />
                </div>
              </label>
            </Reveal>
          </div>

          {/* Category Filter Tabs */}
          <div
            className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm border-t border-border-subtle"
            role="tablist"
            aria-label="Product Categories"
          >
            {TABS.map((tab) => {
              const selected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-gutter-md py-2 rounded font-label text-label-lg transition-all duration-200 cursor-pointer ${
                    selected
                      ? "bg-champagne-gold text-on-champagne-gold font-medium"
                      : "bg-surface-card border border-border-subtle text-ivory-muted hover:border-champagne-gold hover:text-warm-ivory"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. FEATURED FLAGSHIP PRODUCT */}
      <section className="py-16 lg:py-20 border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <Reveal>
            <div className="rounded-lg bg-surface-card border border-gold-border p-gutter-xl lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div className="lg:col-span-7 flex flex-col gap-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <span className="font-label text-label-md text-champagne-gold px-2.5 py-0.5 rounded-full border border-gold-border bg-surface-elevated">
                    Flagship Suite
                  </span>
                  <span className="font-label text-label-md text-ivory-muted">
                    Enterprise Edition
                  </span>
                </div>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-warm-ivory text-balance">
                  Navira Ledger Pro
                </h2>
                <p className="font-body text-body-lg text-ivory-muted text-pretty">
                  End-to-end GST billing, multi-warehouse inventory control, and automated bank reconciliation built for high-volume finance teams.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-sm">
                  {["E-Invoicing & GST", "Multi-Branch Sync", "Role-Based Audit"].map(
                    (feat) => (
                      <div
                        key={feat}
                        className="flex items-center gap-gutter-sm text-ivory-subtle"
                      >
                        <CheckCircle2 className="w-4 h-4 text-champagne-gold shrink-0" />
                        <span className="font-body text-body-sm">{feat}</span>
                      </div>
                    )
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-md">
                  <Link
                    href="/products/navira-ledger-pro"
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-champagne-gold text-on-champagne-gold hover:bg-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-gold focus-visible:outline-offset-2 transition-all duration-200 hover:scale-[1.02] font-label"
                  >
                    <span className="text-label-lg font-medium">
                      Explore Navira Ledger Pro
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact"
                    className="font-label text-label-md text-ivory-muted hover:text-champagne-gold transition-colors duration-200"
                  >
                    Request Live Demo →
                  </Link>
                </div>
              </div>

              {/* Flagship Architecture Snapshot */}
              <div className="lg:col-span-5 rounded-md bg-deep-black border border-border-subtle p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between pb-gutter-sm border-b border-border-subtle">
                  <span className="font-label text-label-md text-ivory-subtle">
                    CORE MODULE CAPABILITIES
                  </span>
                  <span className="font-label text-label-md text-champagne-gold">
                    ACID Safe
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between px-gutter-md py-3 rounded bg-surface-elevated border border-border-subtle">
                    <span className="font-body text-body-sm text-warm-ivory">
                      Tax Engine
                    </span>
                    <span className="font-label text-label-md text-champagne-gold">
                      IRN &amp; QR Ready
                    </span>
                  </div>
                  <div className="flex items-center justify-between px-gutter-md py-3 rounded bg-surface-elevated border border-border-subtle">
                    <span className="font-body text-body-sm text-warm-ivory">
                      Database Core
                    </span>
                    <span className="font-label text-label-md text-warm-ivory">
                      PostgreSQL
                    </span>
                  </div>
                  <div className="flex items-center justify-between px-gutter-md py-3 rounded bg-surface-elevated border border-border-subtle">
                    <span className="font-body text-body-sm text-warm-ivory">
                      Export Formats
                    </span>
                    <span className="font-label text-label-md text-ivory-subtle">
                      JSON · Tally · PDF
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. PRODUCT CATALOG GRID */}
      <section className="py-20 lg:py-section-lg border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-warm-ivory">
                All Software Modules
              </h2>
              <p className="font-body text-body-md text-ivory-muted">
                Deploy standalone tools or connect the full TECH NAVIRA suite.
              </p>
            </div>
            <span className="font-label text-label-md text-champagne-gold tabular-nums">
              Showing {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
            </span>
          </div>

          <StaggerGrid
            staggerDelay={0.09}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch"
          >
            {filteredProducts.map((product) => {
              const Icon = product.icon;
              return (
                <StaggerItem key={product.id} className="h-full">
                  <HoverLift className="h-full">
                    <article className="h-full flex flex-col justify-between gap-gutter-md p-gutter-xl rounded-md bg-surface-card border border-border-subtle hover:border-champagne-gold transition-colors duration-200">
                      <div className="flex flex-col gap-gutter-md">
                        <div className="flex items-center justify-between">
                          <div className="w-11 h-11 rounded bg-surface-elevated border border-border-subtle flex items-center justify-center text-champagne-gold">
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="font-label text-label-md text-champagne-gold px-2.5 py-0.5 rounded-full border border-gold-border bg-surface-elevated">
                            {product.categoryLabel}
                          </span>
                        </div>
                        <header className="flex flex-col gap-gutter-xs">
                          <h3 className="font-headline text-headline-sm text-warm-ivory">
                            {product.title}
                          </h3>
                          <p className="font-body text-body-md text-ivory-muted">
                            {product.desc}
                          </p>
                        </header>
                      </div>
                      <div className="pt-gutter-sm border-t border-border-subtle flex items-center justify-between text-champagne-gold">
                        <span className="font-label text-label-md text-ivory-subtle">
                          {product.meta}
                        </span>
                        <Link
                          href={product.href}
                          className="inline-flex items-center gap-1 font-label text-label-md text-champagne-gold hover:text-gold-light transition-colors duration-200"
                        >
                          <span>{product.cta}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  </HoverLift>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. DEPLOYMENT TIERS (Warm Ivory Band) */}
      <section className="bg-surface-light text-on-surface-light py-20 lg:py-section-lg border-b border-border-light">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-12">
          <Reveal className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface-light text-balance">
              Flexible Deployment Models
            </h2>
            <p className="font-body text-body-lg text-dark-muted text-pretty">
              Every TECH NAVIRA product ships with transparent licensing and dedicated engineering onboarding.
            </p>
          </Reveal>

          <StaggerGrid
            staggerDelay={0.1}
            className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch"
          >
            {DEPLOYMENT_TIERS.map((tier) => (
              <StaggerItem key={tier.title} className="h-full">
                <HoverLift className="h-full">
                  <div
                    className={`h-full p-gutter-xl rounded-md bg-surface-light-card border ${
                      tier.highlighted ? "border-gold-border" : "border-border-light"
                    } hover:border-champagne-gold transition-colors duration-200 flex flex-col justify-between gap-gutter-lg`}
                  >
                    <div className="flex flex-col gap-gutter-sm">
                      <span className="font-label text-label-md text-gold-border">
                        {tier.label}
                      </span>
                      <h3 className="font-headline text-headline-sm text-on-surface-light-card">
                        {tier.title}
                      </h3>
                      <p className="font-body text-body-md text-dark-muted">
                        {tier.desc}
                      </p>
                    </div>
                    <span className="font-label text-label-lg text-on-surface-light-card">
                      {tier.meta}
                    </span>
                  </div>
                </HoverLift>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. CONSULTATION CTA BAND */}
      <section className="py-20 lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <Reveal>
            <div className="rounded-lg bg-surface-card border border-border-subtle p-gutter-xl lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm max-w-2xl">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-warm-ivory text-balance">
                  Schedule a Tailored Product Walkthrough
                </h2>
                <p className="font-body text-body-lg text-ivory-muted text-pretty">
                  See how TECH NAVIRA modules integrate with your existing billing, CRM, and operational stack.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-gutter-md">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-champagne-gold text-on-champagne-gold hover:bg-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-gold focus-visible:outline-offset-2 transition-all duration-200 hover:scale-[1.02] font-label"
                >
                  <span className="text-label-lg font-medium">Book a Live Demo</span>
                </Link>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-surface-elevated border border-gold-border text-warm-ivory hover:border-champagne-gold hover:text-champagne-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-gold transition-all duration-200 hover:scale-[1.02] font-label"
                >
                  <MessageSquare
                    className="w-4 h-4 text-champagne-gold"
                    aria-hidden="true"
                  />
                  <span className="text-label-lg font-medium">Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
