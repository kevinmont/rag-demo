import type { Metadata } from "next";
import { Outfit } from "next/font/google"; // Using Outfit for a premium feel
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FAQ RAG Demo",
  description: "A demonstration of RAG with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={outfit.className}>{children}</body>
    </html>
  );
}
