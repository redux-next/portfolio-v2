import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gyanam — Developer & Builder",
  description: "The portfolio of Gyanam — full-stack developer, Android developer, and AI/ML enthusiast.",
  metadataBase: new URL("https://gyanamdev.vercel.app"),
  openGraph: {
    title: "Gyanam — Developer & Builder",
    description: "Building useful digital products across web, mobile, and AI.",
    type: "website"
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  themeColor: "#10110f",
  colorScheme: "dark light"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
