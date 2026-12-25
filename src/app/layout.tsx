import type { Metadata, Viewport } from "next";
import { DM_Sans, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://swechchha-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Swechchha Sahu — Software Engineer & Full-Stack Developer",
  description:
    "Interactive 3D portfolio of Swechchha Sahu, Software Engineer with 2+ years of experience building React, Next.js, Node.js, fintech platforms, SaaS products, and AI workflows.",
  authors: [{ name: "Swechchha Sahu" }],
  creator: "Swechchha Sahu",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title: "Swechchha Sahu — Software Engineer | Full-Stack | AI",
    description:
      "I build scalable web applications, seamless digital experiences, and intelligent solutions that solve real-world problems.",
    siteName: "Swechchha Sahu",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-bg text-ink font-sans antialiased">{children}</body>
    </html>
  );
}
