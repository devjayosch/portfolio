import "./globals.css";
import { data } from "./data";

export const metadata = { title: data.name };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
