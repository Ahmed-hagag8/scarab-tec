"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Eyebrow } from "@/components/Eyebrow";
import { CodeFieldCanvas } from "@/components/CodeFieldCanvas";
import { useLanguage } from "@/components/LanguageProvider";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-[64px] text-center">
      <CodeFieldCanvas density={58} />

      <div className="relative z-10 flex flex-col items-center">
        <Eyebrow centered>{t.notFound.eyebrow}</Eyebrow>
        <h1
          className="mt-6 text-[96px] font-semibold leading-none tracking-[-0.04em] text-white sm:text-[148px]"
          dir="ltr"
        >
          404
        </h1>
        <p className="mt-5 text-[18px] text-white/65 sm:text-[20px]">
          {t.notFound.description}
        </p>
        <Link href="/" className="pill-btn group mt-10">
          <ArrowLeft className="h-4 w-4 text-white/70 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:text-white rtl:rotate-180" />
          <span>{t.notFound.cta}</span>
        </Link>
      </div>
    </section>
  );
}
