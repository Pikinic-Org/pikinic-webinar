import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { inter } from "./font";
import { event } from "./lib/event";
import "./globals.css";

const title = `${event.seriesName}: register free`;
const description = `A free 90-minute online seminar for students, parents and anyone planning to study abroad. ${event.dateLong}, ${event.timeStart}, live on Zoom.`;

export const metadata: Metadata = {
  metadataBase: new URL(event.siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "Pikinic Edu Consult", type: "website", locale: "en_NG" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#00210f" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body>
        {children}
        <Analytics />
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
        )}
      </body>
    </html>
  );
}
