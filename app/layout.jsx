import "./globals.css";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppFloat from "../components/WhatsAppFloat";
import GoogleAnalytics from "../components/GoogleAnalytics";
import TrackingEvents from "../components/TrackingEvents";
import CookieConsentBanner from "../components/CookieConsentBanner";
import { SITE } from "../lib/data";

// Fonts are self-hosted (app/fonts/, latin subset, same files Google Fonts
// serves) so the build never depends on fetching fonts.googleapis.com — on
// Vercel that fetch broke the build with next/font/google in Next 14.2.
const fraunces = localFont({
  src: "./fonts/Fraunces-latin.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-fraunces",
  display: "swap",
});
const inter = localFont({
  src: "./fonts/Inter-latin.woff2",
  weight: "300 600",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
});
const mono = localFont({
  src: [
    { path: "./fonts/IBMPlexMono-400-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/IBMPlexMono-500-latin.woff2", weight: "500", style: "normal" },
    { path: "./fonts/IBMPlexMono-600-latin.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
});
const jakarta = localFont({
  src: "./fonts/PlusJakartaSans-latin.woff2",
  weight: "700 800",
  style: "normal",
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Portal de Bodegas | Arriendo de Bodegas para Empresas",
    template: "%s | Portal de Bodegas",
  },
  description:
    "Cinco recintos de bodegas en arriendo en San Bernardo, de 180 a 14.000 m², desde 0,13 UF/m². Trato directo con el propietario, sin comisión de corretaje.",
  applicationName: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    locale: "es_CL",
    title: "Portal de Bodegas | Arriendo de Bodegas para Empresas",
    description:
      "Cinco recintos en San Bernardo, de 180 a 14.000 m², desde 0,13 UF/m². Trato directo, sin comisión de corretaje.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portal de Bodegas | Arriendo de Bodegas para Empresas",
    description:
      "Bodegas industriales en arriendo en San Bernardo, desde 0,13 UF/m². Trato directo, sin comisión de corretaje.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  // Paste your Search Console token into NEXT_PUBLIC_GSC_VERIFICATION (env).
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
};

export const viewport = {
  themeColor: "#011943",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="es-CL" className={`${fraunces.variable} ${inter.variable} ${mono.variable} ${jakarta.variable}`}>
      <body style={{ backgroundColor: "white", minHeight: "100vh" }}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
        <Analytics />
        <SpeedInsights />
        <GoogleAnalytics />
        <TrackingEvents />
        <CookieConsentBanner />
      </body>
    </html>
  );
}
