import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { company } from "@/data/company";
import { indexingEnabled, organizationSchema, siteOrigin } from "@/lib/seo";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ContactWidget } from "@/components/layout/contact-widget";
import { StructuredData } from "@/components/shared/structured-data";

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
  preload: false,
});

const manrope = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--font-manrope",
  display: "swap",
  weight: "200 800",
});

export const metadata: Metadata = {
  title: { default: company.name, template: `%s | ${company.name}` },
  description: company.heroDescription,
  applicationName: company.name,
  metadataBase: siteOrigin ? new URL(siteOrigin) : undefined,
  robots: indexingEnabled ? { index: true, follow: true } : { index: false, follow: false },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  icons: { icon: "/images/brand/perfect-engineering-icon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${manrope.variable}`}>
      <body id="top">
        <a className="skip-link" href="#main">Skip to main content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <ContactWidget />
        <StructuredData data={organizationSchema} />
        {process.env.VERCEL === "1" && process.env.VERCEL_ENV === "production" && process.env.SITE_ANALYTICS === "1" &&
          <Analytics />}
      </body>
    </html>
  );
}
