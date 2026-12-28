import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Eyebrow } from "@/components/Eyebrow";
import { CodeFieldCanvas } from "@/components/CodeFieldCanvas";

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      <CodeFieldCanvas density={58} />

      <div className="relative z-10 flex flex-col items-center">
        <Eyebrow centered>PAGE NOT FOUND</Eyebrow>
        <h1
          className="mt-6 text-[96px] font-semibold leading-none tracking-[-0.04em] text-white sm:text-[148px]"
          dir="ltr"
        >
          404
        </h1>
        <p className="mt-5 text-[18px] text-white/65 sm:text-[20px]">
          The requested page could not be found.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link href="/en" className="pill-btn group">
            <ArrowLeft className="h-4 w-4 text-white/70 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:text-white" />
            <span>Back to home</span>
          </Link>
          <Link href="/ar" className="pill-btn group">
            <span>العودة للرئيسية</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
