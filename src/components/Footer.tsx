"use client";

import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/data/site";
import { useLanguage } from "@/components/LanguageProvider";

export function Footer() {
  const { t } = useLanguage();

  const navLinks = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.about, href: "/about" },
    { label: t.nav.works, href: "/work" },
    { label: t.nav.contact, href: "/contact" },
  ];

  return (
    <footer
      className="relative z-10 border-t border-white/[0.07]"
      style={{
        backgroundColor: "rgba(6, 9, 15, 0.76)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
      }}
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Top bar — matching Navbar's sleek horizontal style */}
        <div className="flex flex-col items-start justify-between gap-6 py-6 md:flex-row md:items-center">
          <Link
            href="/"
            className="inline-flex items-center gap-3 transition-opacity hover:opacity-85"
          >
            <div className="relative h-8 w-8 overflow-hidden">
              <Image
                src="/images/scarab-icon.png"
                alt="Scarab Tec logo"
                fill
                sizes="32px"
                className="object-contain"
              />
            </div>
            <span
              className="text-[14px] font-semibold tracking-[0.18em] text-white"
              dir="ltr"
            >
              SCARAB <span className="text-brand-gradient">TEC</span>
            </span>
          </Link>

          <nav
            className="flex flex-wrap items-center gap-x-7 gap-y-3"
            aria-label="Footer navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[13px] font-medium tracking-[0.06em] text-white/70 transition-colors hover:text-[#00c2ff]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <a
            href={`mailto:${SITE.email}`}
            className="text-[13px] font-medium tracking-[0.06em] text-white/70 transition-colors hover:text-[#00c2ff]"
            dir="ltr"
          >
            {SITE.email}
          </a>
        </div>

        {/* Minimal bottom copyright row */}
        <div className="flex flex-col items-start justify-between gap-2 border-t border-white/[0.06] py-5 text-[12px] text-white/45 sm:flex-row sm:items-center">
          <p>{t.footer.rights}</p>
          <p>{t.footer.slogan}</p>
        </div>
      </div>
    </footer>
  );
}
