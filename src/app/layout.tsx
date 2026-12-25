import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Sora } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://swechchha-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Swechchha Sahu — Software Engineer & Full-Stack Developer",
  description:
    "Interactive 3D portfolio of Swechchha Sahu — Software Engineer with 2+ years of experience building scalable React, Next.js, Node.js, fintech platforms, SaaS products, and AI workflows.",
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
  themeColor: "#060907",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${sora.variable}`}>
      <body className="bg-bg text-ink font-sans antialiased">{children}</body>
    </html>
  );
}
