"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUp, Mail, Phone } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE } from "@/data/site";
import { useLanguage } from "@/components/LanguageProvider";

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

const ICON_BTN_CLASS =
  "flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-white/75 transition-all hover:-translate-y-0.5 hover:border-[#00c2ff]/55 hover:bg-[#00c2ff]/[0.12] hover:text-[#3ce7ff] hover:shadow-[0_0_20px_rgba(0,194,255,0.28)]";

export function Footer() {
  const { t, lang } = useLanguage();
  const isAr = lang === "ar";
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer
        className="relative z-10 border-t border-white/[0.08]"
        style={{
          backgroundColor: "rgba(6, 9, 15, 0.8)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
        }}
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          {/* Main row: Brand + Live Availability CTA + Icon Contacts */}
          <div className="flex flex-col items-start justify-between gap-6 py-8 md:flex-row md:items-center">
            <div className="flex flex-col gap-2">
              <Link
                href="/"
                className="inline-flex w-fit items-center gap-3 transition-opacity hover:opacity-85"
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
              <p className="max-w-[360px] text-[13px] leading-[1.6] text-white/50">
                {t.footer.slogan}
              </p>
            </div>

            {/* Circular glass icon contacts & socials */}
            <div className="flex items-center gap-2.5" dir="ltr">
              <a
                href={`mailto:${SITE.email}`}
                title={SITE.email}
                aria-label={`Email: ${SITE.email}`}
                className={ICON_BTN_CLASS}
              >
                <Mail className="h-4 w-4" />
              </a>

              <a
                href={SITE.phoneHref}
                title={SITE.phone}
                aria-label={`Phone: ${SITE.phone}`}
                className={ICON_BTN_CLASS}
              >
                <Phone className="h-4 w-4" />
              </a>

              <a
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                title={`WhatsApp: ${SITE.phone}`}
                aria-label={`WhatsApp: ${SITE.phone}`}
                className={ICON_BTN_CLASS}
              >
                <WhatsAppIcon />
              </a>

              <a
                href={SITE.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram (@scarab_tec1)"
                aria-label="Scarab Tec on Instagram"
                className={ICON_BTN_CLASS}
              >
                <InstagramIcon />
              </a>

              <a
                href={SITE.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                title="Facebook (Scarab Tec)"
                aria-label="Scarab Tec on Facebook"
                className={ICON_BTN_CLASS}
              >
                <FacebookIcon />
              </a>
            </div>
          </div>

          {/* Minimal bottom copyright row */}
          <div className="flex flex-col items-start justify-between gap-2 border-t border-white/[0.06] py-4 text-[12px] text-white/40 sm:flex-row sm:items-center">
            <p>{t.footer.rights}</p>
            <p>{isAr ? "القاهرة، مصر · عمل مرن عن بُعد" : "Cairo, Egypt · Remote-First"}</p>
          </div>
        </div>
      </footer>

      {/* Floating chatbot-style Back-to-Top toggle */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            initial={{ opacity: 0, scale: 0.7, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 16 }}
            transition={{ type: "spring", stiffness: 360, damping: 26 }}
            title={isAr ? "العودة للأعلى" : "Back to top"}
            aria-label={isAr ? "العودة للأعلى" : "Back to top"}
            className="fixed bottom-6 end-6 z-40 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#3ce7ff]/45 bg-[#06090f]/80 text-[#3ce7ff] shadow-[0_12px_32px_rgba(0,0,0,0.55),0_0_24px_rgba(0,194,255,0.28)] backdrop-blur-xl transition-colors hover:border-[#3ce7ff] hover:bg-[#00c2ff]/20 hover:text-white hover:shadow-[0_14px_36px_rgba(0,194,255,0.42)]"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
