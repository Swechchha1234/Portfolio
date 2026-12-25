import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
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
    "Interactive developer portfolio of Swechchha Sahu, Software Engineer with 2+ years of experience building React, Next.js, Node.js, fintech platforms, SaaS products, and modern AI workflows.",
  keywords: [
    "Swechchha Sahu",
    "Full Stack Developer",
    "Software Engineer",
    "React.js",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Express.js",
    "Python",
    "FastAPI",
    "AI Chatbot",
    "RAG",
    "Indore",
    "Freelance Web Developer",
  ],
  authors: [{ name: "Swechchha Sahu" }],
  creator: "Swechchha Sahu",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title: "Swechchha Sahu — Software Engineer | Full-Stack Developer | AI Enthusiast",
    description:
      "I build scalable web applications, seamless digital experiences, and intelligent solutions that solve real-world problems.",
    siteName: "Swechchha Sahu Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Swechchha Sahu — Software Engineer & Full-Stack Developer",
    description:
      "Interactive character-guided portfolio featuring fintech, SaaS, CMS, and freelance builds.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#FFF8EF",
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
      className={`${dmSans.variable} ${fraunces.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-cream text-charcoal font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
