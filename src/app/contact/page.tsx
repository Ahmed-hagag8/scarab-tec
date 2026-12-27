import type { Metadata } from "next";
import { ContactView } from "@/components/ContactView";

export const metadata: Metadata = {
  title: "Contact Us — SCARAB TEC",
  description:
    "Contact Scarab Tec for business inquiries and partnerships — custom software, SaaS platforms, ERP & CRM systems, and automation.",
};

export default function ContactPage() {
  return <ContactView />;
}
