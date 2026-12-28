"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { switchLocalePath } from "@/lib/i18n";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { lang, href, t } = useLanguage();

  const navLinks = [
    { label: t.nav.home, path: "/" },
    { label: t.nav.about, path: "/about" },
    { label: t.nav.works, path: "/work" },
    { label: t.nav.contact, path: "/contact" },
  ];

  const isLinkActive = (path: string) => {
    const target = href(path);
    if (path === "/") return pathname === target || pathname === `${target}/`;
    return pathname === target || pathname.startsWith(`${target}/`);
  };

  const handleSwitchLang = (next: "en" | "ar") => {
    if (next === lang) return;
    router.push(switchLocalePath(pathname, next));
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 h-[64px] border-b border-white/[0.07]"
      style={{
        backgroundColor: "rgba(6, 9, 15, 0.42)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
      }}
    >
      <div className="relative mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 sm:px-6 md:px-10">
        <Link
          href={href("/")}
          onClick={() => setOpen(false)}
          className="inline-flex items-center gap-2.5 transition-opacity hover:opacity-85 sm:gap-3"
        >
          <div className="relative h-8 w-8 overflow-hidden">
            <Image
              src="/images/scarab-icon.png"
              alt="Scarab Tec (Scarab Tech) — Scarab Technology & Software Solutions"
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

        {/* Centered desktop nav */}
        <nav
          className="hidden items-center gap-7 md:absolute md:left-1/2 md:flex md:-translate-x-1/2"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => {
            const active = isLinkActive(link.path);
            return (
              <Link
                key={link.path}
                href={href(link.path)}
                className={`text-[13px] font-medium tracking-[0.06em] transition-colors rtl:tracking-normal ${
                  active ? "text-[#00c2ff]" : "text-white/70 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop language toggle */}
        <div className="hidden items-center md:flex">
          {/* Language Switcher Pill: EN | AR */}
          <div
            className="inline-flex items-center gap-1 rounded-full border border-white/[0.12] bg-white/[0.03] p-1"
            role="group"
            aria-label="Language switcher"
            dir="ltr"
          >
            <button
              type="button"
              onClick={() => handleSwitchLang("en")}
              className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-[0.12em] transition-colors ${
                lang === "en"
                  ? "bg-[#00c2ff]/20 text-[#3ce7ff]"
                  : "text-white/55 hover:text-white"
              }`}
              aria-pressed={lang === "en"}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => handleSwitchLang("ar")}
              className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-[0.12em] transition-colors ${
                lang === "ar"
                  ? "bg-[#00c2ff]/20 text-[#3ce7ff]"
                  : "text-white/55 hover:text-white"
              }`}
              aria-pressed={lang === "ar"}
            >
              AR
            </button>
          </div>
        </div>

        {/* Mobile menu controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => handleSwitchLang(lang === "en" ? "ar" : "en")}
            className="inline-flex h-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-3.5 text-[11px] font-semibold tracking-[0.1em] text-[#3ce7ff]"
            aria-label="Toggle language"
            dir="ltr"
          >
            <span>{lang === "en" ? "AR" : "EN"}</span>
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="border-b border-white/[0.08] bg-[#06090f]/95 px-6 py-6 backdrop-blur-xl md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => {
                const active = isLinkActive(link.path);
                return (
                  <Link
                    key={link.path}
                    href={href(link.path)}
                    onClick={() => setOpen(false)}
                    className={`text-[15px] font-medium transition-colors ${
                      active
                        ? "text-[#00c2ff]"
                        : "text-white/80 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
