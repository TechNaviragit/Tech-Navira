"use client";

import React from "react";
import { MessageSquare, Mail, Clock, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import { ContactForm } from "@/components/ContactForm";
import { SITE_CONFIG } from "@/lib/site-config";

export default function ContactPage() {
  return (
    <section className="pt-32 pb-20 lg:pt-40 lg:pb-section-lg">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-gutter-xl items-start">
        {/* Left: Direct Channels & Assurance */}
        <Reveal className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-warm-ivory text-balance">
            Book Your Technical Consultation
          </h1>
          <p className="font-body text-body-lg text-ivory-muted text-pretty">
            Tell us what you are building. Our engineering lead reviews every inquiry and responds within one business day with a clear scope and timeline.
          </p>

          <div className="flex flex-col gap-gutter-md pt-gutter-sm">
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center sm:justify-start gap-gutter-sm px-gutter-lg py-3 rounded bg-surface-elevated border border-gold-border text-warm-ivory hover:border-champagne-gold hover:text-champagne-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-gold transition-all duration-200 hover:scale-[1.02] font-label w-full sm:w-fit"
            >
              <MessageSquare className="w-4 h-4 text-champagne-gold" aria-hidden="true" />
              <span className="text-label-lg font-medium">Chat on WhatsApp</span>
            </a>

            <div className="p-gutter-lg rounded-md bg-surface-card border border-border-subtle flex flex-col gap-gutter-sm mt-gutter-sm">
              <div className="flex items-center gap-gutter-sm text-ivory-subtle">
                <Mail className="w-4 h-4 text-champagne-gold shrink-0" />
                <span className="font-body text-body-md">{SITE_CONFIG.email}</span>
              </div>
              <div className="flex items-center gap-gutter-sm text-ivory-subtle">
                <Clock className="w-4 h-4 text-champagne-gold shrink-0" />
                <span className="font-body text-body-md">{SITE_CONFIG.hours}</span>
              </div>
              <div className="flex items-center gap-gutter-sm text-ivory-subtle">
                <ShieldCheck className="w-4 h-4 text-champagne-gold shrink-0" />
                <span className="font-body text-body-md">
                  Mutual NDA signed before discovery
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right: Detailed Project Scoping Form */}
        <Reveal delay={0.12} className="lg:col-span-7">
          <ContactForm showTimeline />
        </Reveal>
      </div>
    </section>
  );
}
