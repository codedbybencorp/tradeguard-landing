import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TradeGuard — Validate Before You Trade",
  description:
    "Pre-trade risk validation and setup scoring for traders. Enforce discipline before every trade. A+ setups only.",
  openGraph: {
    title: "TradeGuard — A+ Setups Only",
    description: "The pre-trade validation system that stops bad trades before they cost you money.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-[#0f1115] text-[#e2e8f0]`}>
        {children}
      </body>
    </html>
  );
}
