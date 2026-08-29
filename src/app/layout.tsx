import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

// Substitute for Scto Grotesk A — display and heading type.
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "500"],
});

// Substitute for Merlo — captions, running copy, metadata.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400"],
});

const metaTitle = "VYV House — Live close. Build with focus.";
const metaDescription =
  "A hacker house and builder residency in Seoul for people who live close to the work and ship in good company.";
const ogImage = "/og/vyv-house-og.jpg";

export const metadata: Metadata = {
  metadataBase: new URL("https://vyv.house"),
  title: metaTitle,
  description: metaDescription,
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: metaTitle,
    description: metaDescription,
    url: "https://vyv.house",
    siteName: "vyv-house",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "VYV House — a hacker house and builder residency in Seoul",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: metaTitle,
    description: metaDescription,
    images: [ogImage],
  },
  alternates: {
    canonical: "https://vyv.house",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
