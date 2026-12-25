import { Sono } from "next/font/google";
import { data } from "./data";
import "./globals.css";

const sono = Sono({ subsets: ["latin"], axes: ["MONO"] });

export const metadata = {
  title: data.name,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sono.className}>
      <body className="relative px-6 pt-18 pb-12 leading-loose">
        <div className="dots absolute inset-x-0 top-0 -z-10 h-screen" />
        {children}
      </body>
    </html>
  );
}
