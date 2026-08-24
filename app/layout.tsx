import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#050508"
};

export const metadata: Metadata = {
  title: "ARSH// — Automation Engineer @ Airtel · Software & Full-Stack",
  description:
    "Automation Engineer (Software Developer) at Airtel — building full-stack B2B platforms, Python automation engines, and real-time data processing pipelines. BTech IT Gold Medalist (9.6 GPA), SCI Springer publication.",
  keywords: [
    "Arshpreet Singh",
    "Automation Engineer",
    "Software Engineer",
    "Airtel",
    "Full-Stack Developer",
    "Python",
    "React",
    "Node.js",
    "Gold Medalist",
    "SubseaOPS",
    "GenAI RAG"
  ],
  authors: [{ name: "Arshpreet Singh", url: "https://linkedin.com/in/arshpreet8051" }],
  creator: "Arshpreet Singh",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://arshpreet.dev",
    title: "ARSH// — Automation Engineer @ Airtel",
    description:
      "Automation Engineer (Software Developer) at Airtel — building full-stack B2B platforms, Python automation engines, real-time subsea telemetry, and GenAI (RAG). BTech IT Gold Medalist.",
    siteName: "ARSH//"
  },
  twitter: {
    card: "summary_large_image",
    title: "ARSH// — Automation Engineer @ Airtel",
    description:
      "Automation Engineer at Airtel building scalable full-stack B2B platforms, Python automation backends, and real-time data processing engines."
  },
  robots: {
    index: true,
    follow: true
  },
  // Next.js 14 App Router icons — handles all browsers including Safari
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "any" }
    ],
    shortcut: [{ url: "/favicon.png", type: "image/png" }],
    apple: [{ url: "/favicon.png", type: "image/png" }]
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} scroll-smooth`}>
      <head>
        {/* Explicit link tags — Safari reads these directly */}
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="shortcut icon" href="/favicon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/favicon.png" />
      </head>
      <body className="bg-bg text-ink font-sans antialiased selection:bg-accent selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
