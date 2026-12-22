import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Ponte en contacto con Ariel Edmilzon Luna Tudela.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <Contact />;
}
