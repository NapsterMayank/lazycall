import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { clsx } from "clsx";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "CallPilot | AI Voice Agent for Real Estate",
  description: "Replace your calling team with one AI voice. Automate lead qualification, scheduling, and follow-ups.",
  openGraph: {
    title: "CallPilot | AI Voice Agent for Real Estate",
    description: "Replace your calling team with one AI voice. Automate lead qualification, scheduling, and follow-ups.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={clsx(inter.variable, outfit.variable, "font-sans antialiased bg-black text-slate-50")}>
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
