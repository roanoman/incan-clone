import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Incan Project Group | Construction & Design-Build",
  description: "Frontend rebuild of the Incan Project Group construction and design-build landing page.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
