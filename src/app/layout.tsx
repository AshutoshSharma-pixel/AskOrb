import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import FirebaseAnalytics from "@/components/FirebaseAnalytics";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "AskOrb - Dream interpretation, tarot and western astrology", template: "%s | AskOrb" },
  description:
    "Describe your dream and receive a personal AI interpretation. Free tarot readings, western astrology reports and angel number meanings in a calm, beautiful space.",
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: "AskOrb", locale: "en_US", images: [{ url: "/reports/soulmate.jpg", width: 1024, height: 576, alt: "AskOrb" }] },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="grain">
        <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_-10%,rgba(109,77,240,0.22),transparent),radial-gradient(40%_40%_at_90%_60%,rgba(233,207,152,0.06),transparent)]" />
        <JsonLd data={[{ "@context": "https://schema.org", "@type": "Organization", name: "AskOrb", url: SITE.url, logo: `${SITE.url}/reports/soulmate.jpg`, email: SITE.email }, { "@context": "https://schema.org", "@type": "WebSite", name: "AskOrb", url: SITE.url }]} />
        <SmoothScroll />
        <FirebaseAnalytics />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
