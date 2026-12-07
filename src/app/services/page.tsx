"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ReceiptText,
  Globe,
  Cpu,
  CloudCheck,
  Microchip,
  Sparkles,
} from "lucide-react";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  HoverLift,
} from "@/components/MotionPrimitives";

const PILLARS = [
  {
    icon: ReceiptText,
    tag: "Finance Systems",
    title: "Billing & ERP Software",
    desc: "Tailored invoicing engines, automated tax calculation, and real-time inventory ledgers designed around your exact accounting rules.",
    bullets: [
      "E-Invoicing & GST IRN sync",
      "Multi-branch stock control",
      "Automated bank reconciliation",
      "Role-based audit trails",
    ],
    ctaLabel: "Explore Navira Ledger Pro",
    href: "/products/navira-ledger-pro",
  },
  {
    icon: Globe,
    tag: "Digital Platforms",
    title: "Web & Mobile Applications",
    desc: "High-speed SaaS portals, B2B ordering storefronts, and offline-resilient iOS & Android apps built for daily operational load.",
    bullets: [
      "Next.js & React architecture",
      "Flutter cross-platform apps",
      "Sub-second edge rendering",
      "Accessible design systems",
    ],
    ctaLabel: "View Platform Modules",
    href: "/products",
  },
  {
    icon: Cpu,
    tag: "Process Intelligence",
    title: "Workflow Automation",
    desc: "Eliminate manual data entry by connecting your CRM, webhook notifications, and accounting software into one reliable pipeline.",
    bullets: [
      "Event-driven pipeline alerts",
      "CRM-to-ERP lead sync",
      "Scheduled PDF reporting",
      "Webhook retry queues",
    ],
    ctaLabel: "Automate a Workflow",
    href: "/contact",
  },
  {
    icon: CloudCheck,
    tag: "Infrastructure",
    title: "Cloud & API Architecture",
    desc: "Hardened AWS cloud deployments, payment gateway integrations, and zero-downtime CI/CD pipelines engineered for high availability.",
    bullets: [
      "Private VPC provisioning",
      "Payment gateway routing",
      "Automated daily snapshots",
      "24/7 telemetry alerting",
    ],
    ctaLabel: "Discuss Infrastructure",
    href: "/contact",
  },
  {
    icon: Microchip,
    tag: "Hardware & Academic",
    title: "Hardware, IoT & Microcontroller Systems",
    desc: "Custom control software and hardware solutions for individuals, schools, and colleges—from microcontroller firmware to live sensor dashboards.",
    bullets: [
      "Microcontroller control software",
      "School & college hardware projects",
      "Serial, USB & Wi-Fi telemetry",
      "End-to-end hardware + UI builds",
    ],
    ctaLabel: "Start a Hardware Project",
    href: "/contact",
  },
  {
    icon: Sparkles,
    tag: "Bespoke Scope",
    title: "Other / Custom Solutions",
    desc: "Have a unique software, automation, or specialized engineering requirement outside standard categories? We scope and build tailored systems.",
    bullets: [
      "Custom desktop & internal tools",
      "Legacy system modernization",
      "Specialized third-party bridges",
      "Dedicated technical discovery",
    ],
    ctaLabel: "Discuss Custom Build",
    href: "/contact",
  },
];

const ENGAGEMENTS = [
  {
    label: "FIXED SCOPE",
    title: "Turnkey Product Build",
    desc: "Locked milestones, fixed budget, and full source ownership for well-defined software builds.",
    meta: "Structured milestone delivery",
    highlighted: false,
  },
  {
    label: "DEDICATED SQUAD",
    title: "Ongoing Engineering Pod",
    desc: "Senior full-stack engineers and UI/UX designers embedded directly into your weekly sprints.",
    meta: "Monthly retainer",
    highlighted: true,
  },
  {
    label: "ADVISORY & SLA",
    title: "Architecture & Support",
    desc: "Codebase audits, cloud cost optimization, and priority maintenance for live enterprise apps.",
    meta: "Priority engineering support",
    highlighted: false,
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* HERO */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          <Reveal className="lg:col-span-8 flex flex-col gap-gutter-md">
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-warm-ivory text-balance">
              Custom Software &amp; Automation Engineering
            </h1>
            <p className="font-body text-body-lg text-ivory-muted max-w-prose text-pretty">
              From GST-compliant billing platforms to multi-region APIs, every engagement is scoped for measurable operational return and long-term maintainability.
            </p>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-4 flex lg:justify-end">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-champagne-gold text-on-champagne-gold hover:bg-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-gold transition-all duration-200 hover:scale-[1.02] font-label"
            >
              <span className="text-label-lg font-medium">Scope Your Project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* DETAILED SERVICE PILLARS */}
      <section className="py-20 lg:py-section-lg border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <StaggerGrid
            staggerDelay={0.1}
            className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch"
          >
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem key={pillar.title} className="h-full">
                  <HoverLift className="h-full">
                    <article className="h-full p-gutter-xl rounded-md bg-surface-card border border-border-subtle hover:border-champagne-gold transition-colors duration-200 flex flex-col justify-between gap-gutter-lg">
                      <div className="flex flex-col gap-gutter-md">
                        <div className="flex items-center justify-between">
                          <div className="w-11 h-11 rounded bg-surface-elevated border border-border-subtle flex items-center justify-center text-champagne-gold">
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="font-label text-label-md text-champagne-gold">
                            {pillar.tag}
                          </span>
                        </div>
                        <h2 className="font-headline text-headline-md text-warm-ivory">
                          {pillar.title}
                        </h2>
                        <p className="font-body text-body-md text-ivory-muted">
                          {pillar.desc}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-sm border-t border-border-subtle">
                          {pillar.bullets.map((bullet) => (
                            <span
                              key={bullet}
                              className="font-body text-body-sm text-ivory-subtle"
                            >
                              • {bullet}
                            </span>
                          ))}
                        </div>
                      </div>
                      <Link
                        href={pillar.href}
                        className="inline-flex items-center gap-1.5 font-label text-label-lg text-champagne-gold hover:text-gold-light w-fit transition-colors duration-200"
                      >
                        <span>{pillar.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </article>
                  </HoverLift>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* ENGAGEMENT MODELS (Warm Ivory Band) */}
      <section className="bg-surface-light text-on-surface-light py-20 lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-12">
          <Reveal className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface-light">
              Engagement Models
            </h2>
            <p className="font-body text-body-lg text-dark-muted">
              Structured delivery options built around your internal team capacity and launch timeline.
            </p>
          </Reveal>

          <StaggerGrid
            staggerDelay={0.1}
            className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch"
          >
            {ENGAGEMENTS.map((item) => (
              <StaggerItem key={item.title} className="h-full">
                <HoverLift className="h-full">
                  <div
                    className={`h-full p-gutter-xl rounded-md bg-surface-light-card border ${
                      item.highlighted ? "border-gold-border" : "border-border-light"
                    } hover:border-champagne-gold transition-colors duration-200 flex flex-col justify-between gap-gutter-md`}
                  >
                    <div className="flex flex-col gap-gutter-sm">
                      <span className="font-label text-label-md text-gold-border">
                        {item.label}
                      </span>
                      <h3 className="font-headline text-headline-sm text-on-surface-light-card">
                        {item.title}
                      </h3>
                      <p className="font-body text-body-md text-dark-muted">
                        {item.desc}
                      </p>
                    </div>
                    <span className="font-label text-label-md text-on-surface-light-card">
                      {item.meta}
                    </span>
                  </div>
                </HoverLift>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </>
  );
}
