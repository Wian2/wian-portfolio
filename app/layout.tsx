import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { profile } from "@/app/data/portfolio";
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
    default: `${profile.name} | Junior Full-Stack Software Developer`,
    template: `%s | ${profile.name} Portfolio`,
  },
  description:
    `The portfolio of ${profile.name}, a Junior Full-Stack Software Developer, featuring project work, skills, and contact details.`,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${profile.name} | Junior Full-Stack Software Developer`,
    description:
      `The portfolio of ${profile.name}, a Junior Full-Stack Software Developer.`,
    type: "website",
    url: "https://wian-portfolio.vercel.app",
    siteName: `${profile.name} Portfolio`,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${profile.name} | Junior Full-Stack Software Developer`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | Junior Full-Stack Software Developer`,
    description:
      `The portfolio of ${profile.name}, a Junior Full-Stack Software Developer.`,
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-heading">
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </div>
        <Script id="theme-preference" strategy="beforeInteractive">
          {`try {
  if (localStorage.getItem("portfolio-theme") === "light") {
    document.documentElement.dataset.theme = "light";
  }
} catch (error) {
  console.error("Could not read the saved theme preference.", error);
}`}
        </Script>
      </body>
    </html>
  );
}
