import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter, SiteHeader } from "@/app/components/site-shell";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wian-portfolio.vercel.app"),
  title: {
    default: "Wian | Junior Full-Stack Software Developer",
    template: "%s | Wian Portfolio",
  },
  description:
    "The portfolio of Wian, a Junior Full-Stack Software Developer, featuring project work, skills, and contact details.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Wian | Junior Full-Stack Software Developer",
    description:
      "The portfolio of Wian, a Junior Full-Stack Software Developer.",
    type: "website",
    url: "https://wian-portfolio.vercel.app",
    siteName: "Wian Portfolio",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Wian | Junior Full-Stack Software Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wian | Junior Full-Stack Software Developer",
    description:
      "The portfolio of Wian, a Junior Full-Stack Software Developer.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-slate-950 text-slate-100">
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
