import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: '#0a0c0f',
};

export const metadata: Metadata = {
  title: "Oraluxe Dental Studio — Where Science Meets Smile Design",
  description:
    "Experience next-generation dental care at Oraluxe Dental Studio. Advanced diagnostics, precision treatment, and life-changing smile transformations.",
  keywords: ["luxury dental clinic", "smile design", "dental studio", "precision dentistry", "cosmetic dentistry"],
  openGraph: {
    title: "Oraluxe Dental Studio",
    description: "Where Science Meets Smile Design",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased bg-[#0a0c0f] text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
