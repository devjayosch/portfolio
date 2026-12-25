import { Kode_Mono } from "next/font/google";
import "./globals.css";
import { data } from "./data";

const font = Kode_Mono({ subsets: ["latin"] });

export const metadata = { title: data.name };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={font.className}>
      <body>{children}</body>
    </html>
  );
}
