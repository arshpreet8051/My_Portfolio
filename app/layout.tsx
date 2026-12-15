import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#090a0b"
};

export const metadata: Metadata = {
  metadataBase: new URL("https://arshpreet.me"),
  alternates: {
    canonical: "https://arshpreet.me"
  },
  title: "Arshpreet Singh | Software Engineer, Full-Stack & Platform",
  description:
    "Full-stack platforms and automation at Airtel Business. Quality360, Daksh, SubseaOPS and more.",
  keywords: [
    "Arshpreet Singh",
    "Software Engineer",
    "Full-Stack Engineer",
    "Platform Engineer",
    "Airtel Business",
    "Quality360",
    "Daksh LMS",
    "SubseaOPS",
    "Python",
    "React",
    "Node.js",
    "Gemini LLM",
    "AIBridge"
  ],
  authors: [{ name: "Arshpreet Singh", url: "https://linkedin.com/in/arshpreet8051" }],
  creator: "Arshpreet Singh",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://arshpreet.me",
    title: "Arshpreet Singh | Software Engineer, Full-Stack & Platform",
    description:
      "Full-stack platforms and automation at Airtel Business. Quality360, Daksh, SubseaOPS and more.",
    siteName: "Arshpreet Singh",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Arshpreet Singh — Software Engineer, Full-Stack & Platform @ Airtel Business"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Arshpreet Singh | Software Engineer, Full-Stack & Platform",
    description:
      "Full-stack platforms and automation at Airtel Business. Quality360, Daksh, SubseaOPS and more.",
    images: ["/og-image.png"]
  },
  robots: {
    index: true,
    follow: true
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "512x512" }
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
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="shortcut icon" href="/favicon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/favicon.png" />
      </head>
      <body className="bg-bg text-ink font-sans antialiased selection:bg-accent selection:text-[#111] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
