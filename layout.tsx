import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FinTax Solutions | Tax, Accounting & Business Advisory",
  description:
    "Practical tax, accounting and business support for individuals and growing businesses in Pakistan.",
  metadataBase: new URL("https://example.com"),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
