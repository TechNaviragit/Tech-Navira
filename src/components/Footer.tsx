"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/site-config";

export function Footer() {
  const pathname = usePathname();

  return (
    <footer className="bg-deep-black border-t border-border-subtle py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row justify-between gap-gutter-xl">
          {/* Brand Logo + Short Intro */}
          <div className="flex flex-col gap-gutter-md max-w-sm">
            <Link href="/" aria-label="TECH NAVIRA Home" className="w-fit rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-gold">
              <Image
                src={SITE_CONFIG.logoSrc}
                alt={SITE_CONFIG.logoAlt}
                width={56}
                height={48}
                loading="lazy"
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="font-body text-body-sm text-ivory-muted">
              Engineering precision billing software, custom digital platforms, and intelligent business automation.
            </p>
          </div>

          {/* Footer Navigation */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-start gap-gutter-xl">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`font-label text-label-lg transition-colors duration-200 ${
                    isActive
                      ? "text-champagne-gold"
                      : "text-ivory-muted hover:text-champagne-gold"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-gutter-lg border-t border-border-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
          <p className="font-body text-body-sm text-ivory-muted">
            © 2026 TECH NAVIRA. All rights reserved.
          </p>
          <p className="font-body text-body-sm text-ivory-muted">
            Crafted for enterprise reliability.
          </p>
        </div>
      </div>
    </footer>
  );
}
