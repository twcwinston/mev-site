import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MEV — Mango Electric Vehicles | Drive The Future",
  description:
    "Accelerating Bangladesh toward clean electric mobility. Premium electric vehicles with intelligent performance.",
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
