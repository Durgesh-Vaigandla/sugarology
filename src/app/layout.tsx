import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sugarology.com"), // Replace with your actual domain
  title: {
    default: "Sugar-o-logy - Handcrafted Desserts & Artisanal Bakes",
    template: "%s | Sugar-o-logy",
  },
  description:
    "Discover handcrafted desserts that spark joy and bring back memories. Sugar-o-logy creates artisanal cakes, cookies, and pastries made with love in Hyderabad.",
  keywords: [
    "handcrafted desserts",
    "artisanal bakery",
    "custom cakes",
    "Hyderabad bakery",
    "homemade cookies",
    "fresh pastries",
    "birthday cakes",
    "wedding cakes",
    "dessert delivery",
    "Sugar-o-logy",
  ],
  authors: [{ name: "Sugar-o-logy", url: "https://sugarology.com" }],
  creator: "Sugar-o-logy",
  publisher: "Sugar-o-logy",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sugarology.com",
    title: "Sugar-o-logy - Handcrafted Desserts & Artisanal Bakes",
    description:
      "Discover handcrafted desserts that spark joy and bring back memories. Sugar-o-logy creates artisanal cakes, cookies, and pastries made with love in Hyderabad.",
    siteName: "Sugar-o-logy",
    images: [
      {
        url: "/images/og-image.jpg", // You'll need to add this image
        width: 1200,
        height: 630,
        alt: "Sugar-o-logy - Handcrafted Desserts",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sugar-o-logy - Handcrafted Desserts & Artisanal Bakes",
    description:
      "Discover handcrafted desserts that spark joy and bring back memories. Sugar-o-logy creates artisanal cakes, cookies, and pastries made with love in Hyderabad.",
    images: ["/images/og-image.jpg"], // You'll need to add this image
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code", // Add your Google Search Console verification code
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-background text-text-dark font-sans antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
