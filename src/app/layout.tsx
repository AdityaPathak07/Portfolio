import type { Metadata } from "next";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `${portfolioData.profile.name} | ${portfolioData.profile.title}`,
  description: portfolioData.about.summary,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-editorial-grid min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
