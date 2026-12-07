"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ReceiptText,
  Globe,
  Smartphone,
  Cpu,
  CloudCheck,
  PenTool,
  ShieldCheck,
  Gauge,
  SlidersHorizontal,
  TrendingUp,
  Compass,
  Layers,
  Code2,
  Rocket,
  Server,
  Terminal,
  Database,
  Cloud,
  Boxes,
  MessageSquare,
  Mail,
  Clock,
  GitBranch,
  Zap,
  Microchip,
  Sparkles,
} from "lucide-react";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  HoverLift,
  FloatingVisual,
  ParallaxCircuit,
} from "@/components/MotionPrimitives";
import { ContactForm } from "@/components/ContactForm";
import { SITE_CONFIG } from "@/lib/site-config";

const SERVICES = [
  {
    icon: ReceiptText,
    title: "Billing & ERP Software",
    desc: "Custom invoicing, GST-compliant tax engines, inventory control, and real-time financial reporting.",
    tag: "Finance & Operations",
    href: "/products/navira-ledger-pro",
  },
  {
    icon: Globe,
    title: "Web Development",
    desc: "High-speed web applications, SaaS portals, and conversion-focused enterprise websites built on modern frameworks.",
    tag: "Full-Stack Platforms",
    href: "/services",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "Native and cross-platform iOS & Android applications engineered for offline resilience and fluid interaction.",
    tag: "iOS & Android",
    href: "/services",
  },
  {
    icon: Cpu,
    title: "Workflow Automation",
    desc: "Eliminate repetitive manual entry with automated CRM pipelines, webhook triggers, and ERP sync.",
    tag: "Process Intelligence",
    href: "/services",
  },
  {
    icon: CloudCheck,
    title: "Cloud & API Systems",
    desc: "Scalable cloud infrastructure, payment gateway integrations, and hardened microservices with zero-downtime deploys.",
    tag: "Infrastructure",
    href: "/services",
  },
  {
    icon: PenTool,
    title: "UI/UX Product Systems",
    desc: "Design systems, interactive prototypes, and executive dashboards crafted for clarity and rapid user adoption.",
    tag: "Interface Craft",
    href: "/services",
  },
  {
    icon: Microchip,
    title: "Hardware, IoT & Microcontroller Projects",
    desc: "Custom software and hardware solutions for individuals, schools, and colleges to control microcontrollers and manage hardware builds.",
    tag: "Hardware & Academic",
    href: "/contact",
  },
  {
    icon: Sparkles,
    title: "Other / Custom Solutions",
    desc: "Have a unique software or engineering idea outside standard categories? Share your requirements for a tailored build.",
    tag: "Bespoke Engineering",
    href: "/contact",
  },
];

const WHY_CHOOSE = [
  {
    icon: ShieldCheck,
    title: "Security by Design",
    desc: "Role-based access, encrypted ledgers, and automated audit trails built into every release.",
  },
  {
    icon: Gauge,
    title: "Predictable Delivery",
    desc: "Weekly staging builds, transparent sprint milestones, and dedicated post-launch support.",
  },
  {
    icon: SlidersHorizontal,
    title: "Tailored to Your Ops",
    desc: "No bloated off-the-shelf workarounds—software shaped around your exact billing and team workflows.",
  },
  {
    icon: TrendingUp,
    title: "Built to Scale",
    desc: "Modular codebases and cloud-native databases ready for sustained transaction growth.",
  },
];

const PROCESS_STAGES = [
  {
    stage: "STAGE 01",
    icon: Compass,
    title: "Discovery & Scope",
    desc: "Audit current bottlenecks, map data flows, and lock technical specifications.",
  },
  {
    stage: "STAGE 02",
    icon: Layers,
    title: "Design & Architecture",
    desc: "Interactive prototypes and relational database schemas ready for sign-off.",
  },
  {
    stage: "STAGE 03",
    icon: Code2,
    title: "Agile Engineering",
    desc: "Clean, tested full-stack development with weekly live staging previews.",
  },
  {
    stage: "STAGE 04",
    icon: Rocket,
    title: "Launch & Scale",
    desc: "Zero-downtime deployment, team onboarding, and proactive monitoring.",
  },
];

const TECH_STACK = [
  { icon: Boxes, name: "React / Next.js" },
  { icon: Server, name: "Node.js" },
  { icon: Terminal, name: "Python" },
  { icon: Smartphone, name: "Flutter" },
  { icon: Database, name: "PostgreSQL" },
  { icon: Cloud, name: "AWS Cloud" },
];

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 border-b border-border-subtle overflow-hidden">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-gutter-xl items-center">
          {/* Left: Editorial Copy & Dual CTAs */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <motion.h1
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-headline text-display-lg-mobile md:text-display-lg text-warm-ivory text-balance"
            >
              Powering Businesses with Smart Technology &amp; Digital Innovation
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="font-body text-body-lg text-ivory-muted max-w-prose text-pretty"
            >
              TECH NAVIRA architects high-reliability billing software, custom web and mobile platforms, and intelligent automation systems engineered for operational clarity and scale.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm"
            >
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-champagne-gold text-on-champagne-gold hover:bg-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-gold focus-visible:outline-offset-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] font-label"
              >
                <span className="text-label-lg font-medium">Explore Our Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-transparent border border-border-subtle text-warm-ivory hover:border-champagne-gold hover:text-champagne-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-gold focus-visible:outline-offset-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] font-label"
              >
                <span className="text-label-lg font-medium">Get in Touch</span>
              </Link>
            </motion.div>

            {/* Architectural Standards Strip (Factual engineering pillars, no fake stats) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-3 gap-gutter-lg pt-gutter-lg border-t border-border-subtle mt-gutter-sm"
            >
              <div className="flex flex-col gap-1">
                <span className="font-headline text-headline-sm text-champagne-gold">ACID</span>
                <span className="font-body text-body-sm text-ivory-muted">Ledger integrity</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-headline text-headline-sm text-warm-ivory">Full-Stack</span>
                <span className="font-body text-body-sm text-ivory-muted">Web, mobile &amp; ERP</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-headline text-headline-sm text-warm-ivory">Modular</span>
                <span className="font-body text-body-sm text-ivory-muted">API-first architecture</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Tech Visual with Subtle Gold Circuit Lines & Architectural System Mockup */}
          <FloatingVisual className="lg:col-span-6 relative">
            <div className="relative rounded-lg bg-surface-card border border-border-subtle p-gutter-lg lg:p-gutter-xl overflow-hidden">
              <ParallaxCircuit className="absolute inset-0 pointer-events-none opacity-35">
                <svg
                  className="w-full h-full"
                  viewBox="0 0 600 480"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path d="M0 72H148L180 104H420L452 72H600" stroke="#C5A46D" strokeWidth="1" />
                  <path d="M0 408H120L156 372H444L480 408H600" stroke="#C5A46D" strokeWidth="1" />
                  <path d="M72 0V164L104 196V310" stroke="#5B4315" strokeWidth="1" />
                  <path d="M528 0V132L496 164V340" stroke="#5B4315" strokeWidth="1" />
                  <circle cx="148" cy="72" r="3" fill="#C5A46D" />
                  <circle cx="452" cy="72" r="3" fill="#C5A46D" />
                  <circle cx="156" cy="372" r="3" fill="#C5A46D" />
                  <circle cx="444" cy="372" r="3" fill="#C5A46D" />
                </svg>
              </ParallaxCircuit>

              {/* System Architecture Console Preview */}
              <div className="relative z-10 flex flex-col gap-gutter-md rounded-md bg-deep-black border border-border-subtle p-gutter-lg">
                <div className="flex items-center justify-between pb-gutter-md border-b border-border-subtle">
                  <div className="flex items-center gap-gutter-sm">
                    <span className="w-2.5 h-2.5 rounded-full bg-champagne-gold" />
                    <span className="font-label text-label-md text-ivory-subtle">
                      NAVIRA CORE ARCHITECTURE
                    </span>
                  </div>
                  <span className="font-label text-label-md text-champagne-gold px-2.5 py-0.5 rounded-full border border-gold-border bg-surface-elevated">
                    Enterprise Ready
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="p-gutter-md rounded bg-surface-elevated border border-border-subtle flex flex-col gap-1">
                    <span className="font-label text-label-md text-ivory-muted">
                      Billing Engine
                    </span>
                    <span className="font-headline text-headline-md text-warm-ivory">
                      GST &amp; IRN
                    </span>
                    <span className="font-body text-body-sm text-champagne-gold">
                      Automated tax compliance
                    </span>
                  </div>
                  <div className="p-gutter-md rounded bg-surface-elevated border border-border-subtle flex flex-col gap-1">
                    <span className="font-label text-label-md text-ivory-muted">
                      Event Pipeline
                    </span>
                    <span className="font-headline text-headline-md text-warm-ivory">
                      Webhook Sync
                    </span>
                    <span className="font-body text-body-sm text-ivory-subtle">
                      Idempotent retry queues
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
                  <div className="flex items-center justify-between px-gutter-md py-2.5 rounded bg-surface-card border border-border-subtle">
                    <div className="flex items-center gap-gutter-sm">
                      <ReceiptText className="w-4 h-4 text-champagne-gold" />
                      <span className="font-body text-body-sm text-warm-ivory">
                        Automated GST &amp; Invoice Ledger
                      </span>
                    </div>
                    <span className="font-label text-label-md text-champagne-gold">ACID</span>
                  </div>
                  <div className="flex items-center justify-between px-gutter-md py-2.5 rounded bg-surface-card border border-border-subtle">
                    <div className="flex items-center gap-gutter-sm">
                      <GitBranch className="w-4 h-4 text-champagne-gold" />
                      <span className="font-body text-body-sm text-warm-ivory">
                        Multi-Region API Gateway
                      </span>
                    </div>
                    <span className="font-label text-label-md text-ivory-subtle">REST</span>
                  </div>
                  <div className="flex items-center justify-between px-gutter-md py-2.5 rounded bg-surface-card border border-border-subtle">
                    <div className="flex items-center gap-gutter-sm">
                      <Zap className="w-4 h-4 text-champagne-gold" />
                      <span className="font-body text-body-sm text-warm-ivory">
                        CRM &amp; ERP Event Orchestrator
                      </span>
                    </div>
                    <span className="font-label text-label-md text-ivory-subtle">Typed</span>
                  </div>
                </div>
              </div>
            </div>
          </FloatingVisual>
        </div>
      </section>

      {/* 2. SERVICES SECTION */}
      <section className="py-20 lg:py-section-lg border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-12">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-warm-ivory text-balance">
                Engineering Services Built for Longevity
              </h2>
              <p className="font-body text-body-lg text-ivory-muted text-pretty">
                Every system we deliver is architected for speed, security, and measurable operational return.
              </p>
            </div>
            <Link
              href="/contact"
              className="font-label text-label-lg text-champagne-gold hover:text-gold-light inline-flex items-center gap-1.5 whitespace-nowrap transition-colors duration-200"
            >
              <span>Request a custom scope</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <StaggerGrid
            staggerDelay={0.09}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch"
          >
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <StaggerItem key={service.title} className="h-full">
                  <HoverLift className="h-full">
                    <Link
                      href={service.href}
                      className="h-full flex flex-col justify-between gap-gutter-md p-gutter-xl rounded-md bg-surface-card border border-border-subtle hover:border-champagne-gold transition-colors duration-200"
                    >
                      <div className="flex flex-col gap-gutter-md">
                        <div className="w-11 h-11 rounded bg-surface-elevated border border-border-subtle flex items-center justify-center text-champagne-gold">
                          <Icon className="w-5 h-5" />
                        </div>
                        <header className="flex flex-col gap-gutter-xs">
                          <h3 className="font-headline text-headline-sm text-warm-ivory">
                            {service.title}
                          </h3>
                          <p className="font-body text-body-md text-ivory-muted">
                            {service.desc}
                          </p>
                        </header>
                      </div>
                      <div className="pt-gutter-sm border-t border-border-subtle flex items-center justify-between text-champagne-gold">
                        <span className="font-label text-label-md">{service.tag}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </div>
                    </Link>
                  </HoverLift>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. WHY CHOOSE TECH NAVIRA (Warm Ivory Editorial Band) */}
      <section className="bg-surface-light text-on-surface-light py-20 lg:py-section-lg border-b border-border-light">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <Reveal className="lg:col-span-5 flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface-light text-balance">
                Why Businesses Choose TECH NAVIRA
              </h2>
              <p className="font-body text-body-lg text-dark-muted text-pretty">
                We combine senior software engineering with disciplined product design—delivering systems that stay fast, maintainable, and aligned with your revenue goals.
              </p>
            </Reveal>

            <StaggerGrid
              staggerDelay={0.09}
              className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg"
            >
              {WHY_CHOOSE.map((item) => {
                const Icon = item.icon;
                return (
                  <StaggerItem key={item.title}>
                    <HoverLift className="h-full">
                      <div className="h-full p-gutter-lg rounded-md bg-surface-light-card border border-border-light hover:border-champagne-gold transition-colors duration-200 flex flex-col gap-gutter-sm">
                        <Icon className="w-5 h-5 text-gold-muted" />
                        <h3 className="font-headline text-headline-sm text-on-surface-light-card">
                          {item.title}
                        </h3>
                        <p className="font-body text-body-md text-dark-muted">
                          {item.desc}
                        </p>
                      </div>
                    </HoverLift>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 4. DEVELOPMENT PROCESS & TECHNOLOGIES */}
      <section className="py-20 lg:py-section-lg border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-20">
          <div className="flex flex-col gap-12">
            <Reveal className="flex flex-col gap-gutter-sm max-w-2xl">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-warm-ivory text-balance">
                Our Development Process
              </h2>
              <p className="font-body text-body-lg text-ivory-muted text-pretty">
                A structured four-stage engineering cadence from initial discovery to production scale.
              </p>
            </Reveal>

            <StaggerGrid
              staggerDelay={0.1}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg"
            >
              {PROCESS_STAGES.map((item) => {
                const Icon = item.icon;
                return (
                  <StaggerItem key={item.stage} className="h-full">
                    <HoverLift className="h-full">
                      <div className="h-full flex flex-col gap-gutter-md p-gutter-xl rounded-md bg-surface-card border border-border-subtle hover:border-champagne-gold transition-colors duration-200">
                        <div className="flex items-center justify-between">
                          <span className="font-label text-label-md text-champagne-gold">
                            {item.stage}
                          </span>
                          <Icon className="w-4 h-4 text-champagne-gold" />
                        </div>
                        <h3 className="font-headline text-headline-sm text-warm-ivory">
                          {item.title}
                        </h3>
                        <p className="font-body text-body-md text-ivory-muted">
                          {item.desc}
                        </p>
                      </div>
                    </HoverLift>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>

          <div className="flex flex-col gap-gutter-xl pt-gutter-xl border-t border-border-subtle">
            <Reveal className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
              <h2 className="font-headline text-headline-md text-warm-ivory">
                Technologies We Work With
              </h2>
              <p className="font-body text-body-md text-ivory-muted">
                Battle-tested stacks chosen for reliability and long-term maintainability.
              </p>
            </Reveal>

            <StaggerGrid
              staggerDelay={0.08}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-gutter-md"
            >
              {TECH_STACK.map((tech) => {
                const Icon = tech.icon;
                return (
                  <StaggerItem key={tech.name}>
                    <HoverLift>
                      <div className="flex items-center gap-gutter-sm px-gutter-md py-gutter-md rounded bg-surface-card border border-border-subtle hover:border-champagne-gold transition-colors duration-200">
                        <Icon className="w-4 h-4 text-champagne-gold shrink-0" />
                        <span className="font-label text-label-lg text-warm-ivory whitespace-nowrap">
                          {tech.name}
                        </span>
                      </div>
                    </HoverLift>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 5. CONTACT SECTION */}
      <section className="py-20 lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-gutter-xl items-start">
          <Reveal className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-warm-ivory text-balance">
              Start Your Next Digital Initiative
            </h2>
            <p className="font-body text-body-lg text-ivory-muted text-pretty">
              Share your requirements for billing software, web platforms, or workflow automation. Our technical lead responds within one business day.
            </p>

            <div className="flex flex-col gap-gutter-md pt-gutter-sm">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center sm:justify-start gap-gutter-sm px-gutter-lg py-3.5 rounded bg-surface-elevated border border-gold-border text-warm-ivory hover:border-champagne-gold hover:text-champagne-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-gold transition-all duration-200 hover:scale-[1.02] font-label w-full sm:w-fit"
              >
                <MessageSquare className="w-4 h-4 text-champagne-gold" aria-hidden="true" />
                <span className="text-label-lg font-medium">Chat on WhatsApp</span>
              </a>

              <div className="flex flex-col gap-2 pt-gutter-md border-t border-border-subtle">
                <div className="flex items-center gap-gutter-sm text-ivory-muted">
                  <Mail className="w-4 h-4 text-champagne-gold" />
                  <span className="font-body text-body-md">{SITE_CONFIG.email}</span>
                </div>
                <div className="flex items-center gap-gutter-sm text-ivory-muted">
                  <Clock className="w-4 h-4 text-champagne-gold" />
                  <span className="font-body text-body-md">{SITE_CONFIG.hours}</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
