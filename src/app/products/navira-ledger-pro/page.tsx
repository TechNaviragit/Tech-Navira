"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  MessageSquare,
  ReceiptText,
  Landmark,
  FileSpreadsheet,
  Warehouse,
  QrCode,
  TrendingDown,
  ShieldCheck,
  Webhook,
  History,
} from "lucide-react";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  HoverLift,
  FloatingVisual,
} from "@/components/MotionPrimitives";
import { SITE_CONFIG } from "@/lib/site-config";

type CapabilityTab = "invoicing" | "inventory" | "api";

const CAPABILITY_PANELS: Record<
  CapabilityTab,
  { icon: React.ComponentType<{ className?: string }>; title: string; desc: string }[]
> = {
  invoicing: [
    {
      icon: ReceiptText,
      title: "One-Click E-Invoicing",
      desc: "Generate IRN and QR codes automatically upon invoice approval with zero manual portal uploads.",
    },
    {
      icon: Landmark,
      title: "Bank Reconciliation",
      desc: "Match incoming NEFT, RTGS, and UPI settlements directly against open customer receivables.",
    },
    {
      icon: FileSpreadsheet,
      title: "Automated GST Returns",
      desc: "Export clean GSTR-1 and GSTR-3B summaries aligned with your branch-level tax ledgers.",
    },
  ],
  inventory: [
    {
      icon: Warehouse,
      title: "Real-Time Stock Sync",
      desc: "Track SKU quantities across regional warehouses and retail counters with instant transfer logs.",
    },
    {
      icon: QrCode,
      title: "Batch & Serial Tracking",
      desc: "Full lot traceability, expiry alerts, and barcode scanning from goods receipt to dispatch.",
    },
    {
      icon: TrendingDown,
      title: "Automated Reorder Rules",
      desc: "Trigger supplier purchase orders automatically whenever branch stock drops below threshold.",
    },
  ],
  api: [
    {
      icon: ShieldCheck,
      title: "Granular Role Permissions",
      desc: "Control branch-level visibility, discount caps, and invoice edit approvals by user role.",
    },
    {
      icon: Webhook,
      title: "REST & Webhook Suite",
      desc: "Connect external storefronts, CRMs, and Tally exports using documented JSON endpoints.",
    },
    {
      icon: History,
      title: "Immutable Audit Logs",
      desc: "Every ledger adjustment is timestamped with user identity, IP, and before/after values.",
    },
  ],
};

const TECH_SPECS = [
  {
    label: "DATABASE ENGINE",
    value: "PostgreSQL 16",
    desc: "ACID-compliant financial ledgers with point-in-time recovery.",
  },
  {
    label: "AUTHENTICATION",
    value: "SSO & RBAC Ready",
    desc: "Session token rotation, IP allowlisting, and role-based access control.",
  },
  {
    label: "DATA EXPORTS",
    value: "Tally · CSV · JSON",
    desc: "Scheduled accountant exports and automated GSTR-1/3B summaries.",
  },
  {
    label: "HOSTING OPTIONS",
    value: "Cloud or VPC",
    desc: "Deploy on managed AWS clusters or your private enterprise cloud.",
  },
];

export default function ProductDetailPage() {
  const [activeTab, setActiveTab] = useState<CapabilityTab>("invoicing");

  return (
    <>
      {/* 1. PRODUCT DETAIL HERO */}
      <section className="pt-28 pb-16 lg:pt-36 lg:pb-24 border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div>
            <Link
              href="/products"
              className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-ivory-muted hover:text-champagne-gold transition-colors duration-200"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Product Catalog</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-gutter-xl items-center">
            {/* Left */}
            <Reveal className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="font-label text-label-md text-champagne-gold px-2.5 py-0.5 rounded-full border border-gold-border bg-surface-elevated">
                  Billing &amp; ERP
                </span>
                <span className="font-label text-label-md text-ivory-muted">
                  Enterprise Edition
                </span>
              </div>

              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-warm-ivory text-balance">
                Navira Ledger Pro
              </h1>

              <p className="font-body text-body-lg text-ivory-muted max-w-prose text-pretty">
                Precision billing, automated GST compliance, and multi-branch inventory reconciliation engineered for finance teams that cannot afford ledger drift.
              </p>

              <div className="grid grid-cols-3 gap-gutter-md py-gutter-md border-y border-border-subtle">
                <div className="flex flex-col gap-1">
                  <span className="font-headline text-headline-sm text-champagne-gold">
                    ACID
                  </span>
                  <span className="font-body text-body-sm text-ivory-muted">
                    Ledger engine
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-headline text-headline-sm text-warm-ivory">
                    IRN + QR
                  </span>
                  <span className="font-body text-body-sm text-ivory-muted">
                    GST e-invoicing
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-headline text-headline-sm text-warm-ivory">
                    Multi-Branch
                  </span>
                  <span className="font-body text-body-sm text-ivory-muted">
                    Stock &amp; audit sync
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-champagne-gold text-on-champagne-gold hover:bg-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-gold focus-visible:outline-offset-2 transition-all duration-200 hover:scale-[1.02] font-label"
                >
                  <span className="text-label-lg font-medium">Request Live Demo</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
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
            </Reveal>

            {/* Right: Product Console Preview Frame */}
            <FloatingVisual className="lg:col-span-6">
              <div className="rounded-lg bg-surface-card border border-border-subtle p-gutter-lg lg:p-gutter-xl">
                <div className="rounded-md bg-deep-black border border-border-subtle p-gutter-lg flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between pb-gutter-md border-b border-border-subtle">
                    <div className="flex items-center gap-gutter-sm">
                      <span className="w-2.5 h-2.5 rounded-full bg-champagne-gold" />
                      <span className="font-label text-label-md text-ivory-subtle">
                        LEDGER PRO · BRANCH CONSOLE
                      </span>
                    </div>
                    <span className="font-label text-label-md text-champagne-gold px-2.5 py-0.5 rounded-full border border-gold-border bg-surface-elevated">
                      GST Synced
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="p-gutter-md rounded bg-surface-elevated border border-border-subtle flex flex-col gap-1">
                      <span className="font-label text-label-md text-ivory-muted">
                        E-Invoice Pipeline
                      </span>
                      <span className="font-headline text-headline-md text-warm-ivory">
                        IRN Verified
                      </span>
                      <span className="font-body text-body-sm text-champagne-gold">
                        Automated QR generation
                      </span>
                    </div>
                    <div className="p-gutter-md rounded bg-surface-elevated border border-border-subtle flex flex-col gap-1">
                      <span className="font-label text-label-md text-ivory-muted">
                        Settlement Match
                      </span>
                      <span className="font-headline text-headline-md text-warm-ivory">
                        NEFT · UPI
                      </span>
                      <span className="font-body text-body-sm text-ivory-subtle">
                        Receivables ledger sync
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between px-gutter-md py-2.5 rounded bg-surface-card border border-border-subtle">
                      <div className="flex flex-col">
                        <span className="font-body text-body-sm text-warm-ivory">
                          Multi-Branch Tax Engine
                        </span>
                        <span className="font-label text-label-md text-ivory-muted">
                          CGST · SGST · IGST Rules
                        </span>
                      </div>
                      <span className="font-label text-label-lg text-champagne-gold">
                        Active
                      </span>
                    </div>
                    <div className="flex items-center justify-between px-gutter-md py-2.5 rounded bg-surface-card border border-border-subtle">
                      <div className="flex flex-col">
                        <span className="font-body text-body-sm text-warm-ivory">
                          Immutable Audit Trail
                        </span>
                        <span className="font-label text-label-md text-ivory-muted">
                          Role-Scoped Approval Logs
                        </span>
                      </div>
                      <span className="font-label text-label-lg text-warm-ivory">
                        Enforced
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </FloatingVisual>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE CAPABILITY TABS */}
      <section className="py-20 lg:py-section-lg border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <Reveal className="flex flex-col gap-gutter-sm max-w-2xl">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-warm-ivory">
                Core Capabilities
              </h2>
              <p className="font-body text-body-lg text-ivory-muted">
                Inspect each module inside Navira Ledger Pro before scheduling a live walkthrough.
              </p>
            </Reveal>

            <div
              className="flex flex-wrap items-center gap-gutter-sm"
              role="tablist"
              aria-label="Product Capabilities"
            >
              {(
                [
                  { id: "invoicing", label: "Billing & GST" },
                  { id: "inventory", label: "Multi-Branch Stock" },
                  { id: "api", label: "API & Security" },
                ] as const
              ).map((tab) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.id)}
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

          <StaggerGrid
            key={activeTab}
            staggerDelay={0.09}
            className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch"
          >
            {CAPABILITY_PANELS[activeTab].map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title} className="h-full">
                  <HoverLift className="h-full">
                    <article className="h-full p-gutter-xl rounded-md bg-surface-card border border-border-subtle hover:border-champagne-gold transition-colors duration-200 flex flex-col gap-gutter-md">
                      <Icon className="w-5 h-5 text-champagne-gold" />
                      <h3 className="font-headline text-headline-sm text-warm-ivory">
                        {item.title}
                      </h3>
                      <p className="font-body text-body-md text-ivory-muted">
                        {item.desc}
                      </p>
                    </article>
                  </HoverLift>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. TECHNICAL SPECIFICATIONS (Warm Ivory Band) */}
      <section className="bg-surface-light text-on-surface-light py-20 lg:py-section-lg border-b border-border-light">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-12">
          <Reveal className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface-light">
              Technical Specifications
            </h2>
            <p className="font-body text-body-lg text-dark-muted">
              Built on modern cloud-native infrastructure with predictable performance at scale.
            </p>
          </Reveal>

          <StaggerGrid
            staggerDelay={0.09}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg"
          >
            {TECH_SPECS.map((spec) => (
              <StaggerItem key={spec.label} className="h-full">
                <HoverLift className="h-full">
                  <div className="h-full p-gutter-lg rounded-md bg-surface-light-card border border-border-light hover:border-champagne-gold transition-colors duration-200 flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-gold-border">
                      {spec.label}
                    </span>
                    <span className="font-headline text-headline-sm text-on-surface-light-card">
                      {spec.value}
                    </span>
                    <span className="font-body text-body-sm text-dark-muted">
                      {spec.desc}
                    </span>
                  </div>
                </HoverLift>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. DEMO REQUEST BAND */}
      <section className="py-20 lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <Reveal>
            <div className="rounded-lg bg-surface-card border border-border-subtle p-gutter-xl lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm max-w-2xl">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-warm-ivory text-balance">
                  Ready to Deploy Navira Ledger Pro?
                </h2>
                <p className="font-body text-body-lg text-ivory-muted text-pretty">
                  Book a 30-minute technical walkthrough with our engineering lead and receive a tailored migration plan.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-gutter-md">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-champagne-gold text-on-champagne-gold hover:bg-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-gold focus-visible:outline-offset-2 transition-all duration-200 hover:scale-[1.02] font-label"
                >
                  <span className="text-label-lg font-medium">
                    Schedule Walkthrough
                  </span>
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-transparent border border-border-subtle text-warm-ivory hover:border-champagne-gold hover:text-champagne-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-gold focus-visible:outline-offset-2 transition-all duration-200 hover:scale-[1.02] font-label"
                >
                  <span className="text-label-lg font-medium">
                    Browse All Products
                  </span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
