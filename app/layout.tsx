import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AURELLE — Book Your Appointment",
  description: "A considered beauty experience. Discover services and reserve your studio appointment.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}