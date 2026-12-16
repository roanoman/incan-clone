import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const manrope = Manrope({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

const siteTitle = "Incan Project Group | Construction & Design-Build";
const siteDescription =
  "Construction, renovation and design-build services for commercial, hospitality and multifamily property owners across Los Angeles and Orange County.";

export const metadata: Metadata = {
  metadataBase: new URL("https://incanprojectgroup.com"),
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website",
    images: [
      {
        url: "/images/hero.jpg",
        width: 2000,
        height: 1333,
        alt: "Incan Project Group commercial construction site in Southern California",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#087F8C",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body id="top">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
