import type { Metadata } from "next";
import { author, bookTitle, subtitle } from "../book/edition";
import "./globals.css";

export const metadata: Metadata = {
  title: bookTitle,
  description: subtitle,
  authors: [{ name: author }],
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="sv"><body>{children}</body></html>;
}
