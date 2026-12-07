"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  HoverLift,
} from "@/components/MotionPrimitives";

const BLUEPRINTS = [
  {
    sector: "Logistics & Freight",
    subtitle: "Solution Blueprint · Multi-Hub ERP",
    title: "Multi-Branch GST Billing & Dispatch Automation",
    desc: "Unifies fragmented branch spreadsheets into a single Navira Ledger Pro deployment, automating IRN generation, dispatch tracking, and role-audited financial ledgers.",
    ctaLabel: "Inspect Ledger Pro Architecture",
    href: "/products/navira-ledger-pro",
    highlights: [
      { value: "GST IRN", label: "Automated e-invoicing" },
      { value: "Multi-Hub", label: "Real-time inventory sync" },
    ],
  },
  {
    sector: "B2B Distribution",
    subtitle: "Solution Blueprint · Commerce & Mobile",
    title: "Headless B2B Dealer Portal & Mobile Ordering App",
    desc: "Pairs a custom Next.js dealer storefront with an offline-first Flutter field-sales app synced directly to warehouse ERP stock, eliminating manual phone-order bottlenecks.",
    ctaLabel: "View Commerce Modules",
    href: "/products",
    highlights: [
      { value: "Self-Serve", label: "Tiered dealer pricing" },
      { value: "Offline-First", label: "Field-sales sync" },
    ],
  },
];

export default function ProjectsPage() {
  return (
    <>
      {/* HERO */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <Reveal className="flex flex-col gap-gutter-md max-w-3xl">
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-warm-ivory text-balance">
              Solution Blueprints &amp; Reference Architectures
            </h1>
            <p className="font-body text-body-lg text-ivory-muted max-w-prose text-pretty">
              How TECH NAVIRA combines billing software, custom web portals, and automated pipelines to eliminate manual operational overhead.
            </p>
          </Reveal>
        </div>
      </section>

      {/* CASE STUDIES / BLUEPRINTS LIST */}
      <section className="py-20 lg:py-section-lg border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <StaggerGrid staggerDelay={0.12} className="flex flex-col gap-gutter-xl">
            {BLUEPRINTS.map((item) => (
              <StaggerItem key={item.title}>
                <HoverLift>
                  <article className="rounded-lg bg-surface-card border border-border-subtle hover:border-champagne-gold transition-colors duration-200 p-gutter-xl lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
                    <div className="lg:col-span-7 flex flex-col gap-gutter-md">
                      <div className="flex flex-wrap items-center gap-gutter-sm">
                        <span className="font-label text-label-md text-champagne-gold px-2.5 py-0.5 rounded-full border border-gold-border bg-surface-elevated">
                          {item.sector}
                        </span>
                        <span className="font-label text-label-md text-ivory-muted">
                          {item.subtitle}
                        </span>
                      </div>
                      <h2 className="font-headline text-headline-md text-warm-ivory">
                        {item.title}
                      </h2>
                      <p className="font-body text-body-md text-ivory-muted">
                        {item.desc}
                      </p>
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-1.5 font-label text-label-lg text-champagne-gold hover:text-gold-light w-fit transition-colors duration-200"
                      >
                        <span>{item.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>

                    <div className="lg:col-span-5 grid grid-cols-2 gap-gutter-md">
                      {item.highlights.map((hl, idx) => (
                        <div
                          key={hl.label}
                          className="p-gutter-lg rounded bg-deep-black border border-border-subtle flex flex-col gap-1"
                        >
                          <span
                            className={`font-headline text-headline-md ${
                              idx === 0 ? "text-champagne-gold" : "text-warm-ivory"
                            }`}
                          >
                            {hl.value}
                          </span>
                          <span className="font-body text-body-sm text-ivory-muted">
                            {hl.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </article>
                </HoverLift>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* CTA BAND (Warm Ivory) */}
      <section className="bg-surface-light text-on-surface-light py-20 lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-xl">
          <Reveal className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface-light">
              Planning a Similar Rollout?
            </h2>
            <p className="font-body text-body-lg text-dark-muted">
              Share your current operational workflow and get a concrete architecture and timeline estimate.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-champagne-gold text-on-champagne-gold hover:bg-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-gold transition-all duration-200 hover:scale-[1.02] font-label w-fit"
            >
              <span className="text-label-lg font-medium">Start a Project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
