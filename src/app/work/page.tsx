import type { Metadata } from "next";
import { PortfolioView } from "@/components/PortfolioView";

export const metadata: Metadata = {
  title: "Portfolio — SCARAB TEC",
  description:
    "Explore Scarab Tec's portfolio of custom software platforms, enterprise CRM systems, and web applications across Sigma-Safe, Sarhan, and View-Tech.",
};

export default function WorkPage() {
  return <PortfolioView />;
}
