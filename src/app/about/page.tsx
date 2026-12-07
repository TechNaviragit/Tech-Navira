"use client";

import React from "react";
import { Layers, PenTool, CloudCog } from "lucide-react";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  HoverLift,
} from "@/components/MotionPrimitives";

const METRIC_CARDS = [
  { value: "ACID", label: "Transactional ledger safety" },
  { value: "API-First", label: "Modular system architecture" },
  { value: "Weekly", label: "Live staging previews" },
  { value: "100%", label: "Source & schema ownership" },
];

const PRINCIPLES = [
  {
    code: "01 · PRECISION",
    title: "Zero Ledger Drift",
    desc: "Financial and operational data must reconcile to the cent. We test edge cases before shipping to staging.",
  },
  {
    code: "02 · TRANSPARENCY",
    title: "Weekly Live Builds",
    desc: "No black-box agencies. Stakeholders test real working software every week throughout the build.",
  },
  {
    code: "03 · OWNERSHIP",
    title: "Clean Handover",
    desc: "Documented repositories, schema diagrams, and team training ensure you never feel locked in.",
  },
];

const PRACTICES = [
  {
    icon: Layers,
    title: "Systems Architecture",
    desc: "Database modeling, API security, and high-throughput billing ledger design.",
  },
  {
    icon: PenTool,
    title: "Product & UI/UX Craft",
    desc: "Executive dashboards, component kits, and friction-free operator workflows.",
  },
  {
    icon: CloudCog,
    title: "Cloud & Automation Ops",
    desc: "AWS infrastructure, webhook pipelines, and continuous observability.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <Reveal className="lg:col-span-7 flex flex-col gap-gutter-md">
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-warm-ivory text-balance">
              Engineering Discipline Meets Business Clarity
            </h1>
            <p className="font-body text-body-lg text-ivory-muted max-w-prose text-pretty">
              TECH NAVIRA was founded with a single standard: build mission-critical software that teams trust on their busiest days without complexity or downtime.
            </p>
          </Reveal>

          <StaggerGrid
            staggerDelay={0.08}
            className="lg:col-span-5 grid grid-cols-2 gap-gutter-md"
          >
            {METRIC_CARDS.map((card, idx) => (
              <StaggerItem key={card.value}>
                <HoverLift>
                  <div className="p-gutter-lg rounded-md bg-surface-card border border-border-subtle hover:border-champagne-gold transition-colors duration-200 flex flex-col gap-1">
                    <span
                      className={`font-headline text-headline-md ${
                        idx === 0 || idx === 3
                          ? "text-champagne-gold"
                          : "text-warm-ivory"
                      }`}
                    >
                      {card.value}
                    </span>
                    <span className="font-body text-body-sm text-ivory-muted">
                      {card.label}
                    </span>
                  </div>
                </HoverLift>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* ENGINEERING PRINCIPLES (Warm Ivory Band) */}
      <section className="bg-surface-light text-on-surface-light py-20 lg:py-section-lg border-b border-border-light">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-12">
          <Reveal className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface-light">
              Our Operating Principles
            </h2>
            <p className="font-body text-body-lg text-dark-muted">
              Every line of code and interface decision is guided by three non-negotiable engineering standards.
            </p>
          </Reveal>

          <StaggerGrid
            staggerDelay={0.1}
            className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch"
          >
            {PRINCIPLES.map((item) => (
              <StaggerItem key={item.code} className="h-full">
                <HoverLift className="h-full">
                  <div className="h-full p-gutter-xl rounded-md bg-surface-light-card border border-border-light hover:border-champagne-gold transition-colors duration-200 flex flex-col gap-gutter-md">
                    <span className="font-label text-label-md text-gold-border">
                      {item.code}
                    </span>
                    <h3 className="font-headline text-headline-sm text-on-surface-light-card">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-md text-dark-muted">
                      {item.desc}
                    </p>
                  </div>
                </HoverLift>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* DEDICATED PRACTICE LEADS */}
      <section className="py-20 lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-12">
          <Reveal className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-warm-ivory">
              Dedicated Practice Leads
            </h2>
            <p className="font-body text-body-lg text-ivory-muted">
              Your project is led directly by senior architects—never handed off to junior generalists.
            </p>
          </Reveal>

          <StaggerGrid
            staggerDelay={0.1}
            className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch"
          >
            {PRACTICES.map((practice) => {
              const Icon = practice.icon;
              return (
                <StaggerItem key={practice.title} className="h-full">
                  <HoverLift className="h-full">
                    <div className="h-full p-gutter-xl rounded-md bg-surface-card border border-border-subtle hover:border-champagne-gold transition-colors duration-200 flex flex-col gap-gutter-md">
                      <div className="w-11 h-11 rounded bg-surface-elevated border border-border-subtle flex items-center justify-center text-champagne-gold">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-headline text-headline-sm text-warm-ivory">
                        {practice.title}
                      </h3>
                      <p className="font-body text-body-md text-ivory-muted">
                        {practice.desc}
                      </p>
                    </div>
                  </HoverLift>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>
    </>
  );
}
