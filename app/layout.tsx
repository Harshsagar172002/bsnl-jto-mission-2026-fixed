import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BSNL JTO Mission 2026 | Harsh's Exam Command Center",
  description:
    "Personalized exam preparation dashboard, study planner, and mock test engine for the BSNL Junior Telecom Officer (DR) Exam.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
