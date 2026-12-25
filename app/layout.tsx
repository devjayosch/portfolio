import type { Metadata } from "next";
import { Sono } from "next/font/google";
import type { ReactNode } from "react";
import { data } from "./data";
import "./globals.css";

const sono = Sono({ subsets: ["latin"], axes: ["MONO"] });

export const metadata: Metadata = { title: data.name };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sono.className} bg-page motion-safe:scroll-smooth`}>
      <body className="relative min-h-screen px-6 pt-18 pb-12 text-[18px] leading-[1.8] text-body text-shadow-glow [font-variation-settings:'MONO'_0]">
        <div aria-hidden className="bg-dots absolute inset-x-0 top-0 -z-10 h-screen" />
        {children}
      </body>
    </html>
  );
}
