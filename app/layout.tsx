import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AURELLE — Salon & Beauty Studio",
  description: "Explore the AURELLE salon concept: detailed hair, skin and nail treatments, sample artist profiles, studio philosophy, visit guide, FAQs and an interactive booking demo.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}