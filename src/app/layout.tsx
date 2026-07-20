import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mohamed-fadhil.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Mohamed Fadhil M — CSE Student & Developer", template: "%s — Mohamed Fadhil M" },
  description: "Portfolio of Mohamed Fadhil M, a CSE student and developer in Chennai building thoughtful digital experiences.",
  keywords: ["Mohamed Fadhil", "CSE student", "developer", "portfolio", "Chennai"],
  authors: [{ name: "Mohamed Fadhil M" }],
  openGraph: {
    title: "Mohamed Fadhil M — CSE Student & Developer",
    description: "Passionate coder and creative thinker building meaningful digital experiences.",
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Mohamed Fadhil M",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Fadhil M — CSE Student & Developer",
    description: "Passionate coder and creative thinker building meaningful digital experiences.",
  },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f3f0e8",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

