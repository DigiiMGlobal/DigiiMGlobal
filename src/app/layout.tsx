import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://digiimglobal.com"),
  title: {
    default: "digiimglobal",
    template: "%s",
  },
  description:
    "digiimglobal runs your brand's digital world so you can run the business: branding, brand shoots, websites, SEO, Google Business Profile, social media, ads, podcasts, WhatsApp, CRM and ERP. Mumbai, working across India.",
  icons: { icon: "/img/favicon.png" },
  other: { "theme-color": "#000000" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
