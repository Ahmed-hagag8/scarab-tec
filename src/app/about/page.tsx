import type { Metadata } from "next";
import { AboutView } from "@/components/AboutView";

export const metadata: Metadata = {
  title: "About — SCARAB TEC",
  description:
    "Scarab Tec builds innovative software solutions that empower businesses to grow, operate smarter, and achieve more.",
};

export default function AboutPage() {
  return <AboutView />;
}
