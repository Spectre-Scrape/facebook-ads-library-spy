import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "Winning Ads Finder | Find the Best Meta Ads",
  description: "Discover the longest-running, highest-converting ads in any niche by scraping the Facebook Ad Library in real time.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn(`${inter.variable} ${outfit.variable} font-sans`, "bg-[#0B0E14] text-[#FAFBFC] min-h-screen")}>
        {children}
      </body>
    </html>
  );
}
