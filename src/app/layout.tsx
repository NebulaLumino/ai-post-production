import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Post-Production Planner",
  description: "Plan post-production workflow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
