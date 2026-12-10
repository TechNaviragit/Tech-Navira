export const SITE_CONFIG = {
  brandName: "TECH NAVIRA",
  tagline: "Software Automation & Digital Services",
  url: "https://technavira.com",
  email: "technavira@gmail.com",
  hours: "Mon – Sat · 9:30 AM – 7:00 PM IST",
  whatsappNumber: "919336439733",
  get whatsappUrl() {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(
      "Hello TECH NAVIRA, I would like to schedule a consultation."
    )}`;
  },
  logoSrc: "/images/tech-navira-logo.png",
  logoAlt: "TECH NAVIRA Logo",
  socialLinks: [
    "https://github.com/TechNaviragit",
    "https://www.instagram.com/technavira",
  ],
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
] as const;
