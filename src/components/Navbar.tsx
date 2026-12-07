"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/site-config";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const showSolidBar = scrolled || !isHome || mobileOpen;

  return (
    <header
      id="site-navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ease-out border-b ${
        showSolidBar
          ? "bg-deep-black/90 backdrop-blur-md border-border-subtle"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl h-20 flex items-center justify-between gap-gutter-lg">
        {/* Left: Exact Transparent TN Emblem Logo Only (No recreated text or box) */}
        <Link
          href="/"
          aria-label="TECH NAVIRA Home"
          className="flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-gold rounded-sm shrink-0"
        >
          <Image
            src={SITE_CONFIG.logoSrc}
            alt={SITE_CONFIG.logoAlt}
            width={52}
            height={44}
            priority
            className="h-11 w-auto object-contain"
          />
        </Link>

        {/* Center: Desktop Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-xl">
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

        {/* Right: Consultation CTA + Mobile Toggle */}
        <div className="flex items-center gap-gutter-md">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-champagne-gold text-on-champagne-gold hover:bg-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-gold focus-visible:outline-offset-2 active:bg-gold-muted transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] font-label whitespace-nowrap"
          >
            <span className="text-label-lg font-medium">Get a Free Consultation</span>
          </Link>

          <button
            id="mobile-menu-toggle"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-border-subtle bg-surface-card text-warm-ivory hover:border-champagne-gold hover:text-champagne-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-gold transition-colors duration-200"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="lg:hidden overflow-hidden bg-deep-black/95 backdrop-blur-md border-b border-border-subtle px-gutter-lg py-gutter-lg"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-md">
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`font-label text-label-lg py-1 transition-colors duration-200 ${
                      isActive
                        ? "text-champagne-gold"
                        : "text-ivory-muted hover:text-champagne-gold"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                className="mt-gutter-sm inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-champagne-gold text-on-champagne-gold hover:bg-gold-light font-label text-label-lg font-medium transition-colors duration-200"
              >
                Get a Free Consultation
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
