import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Terra Realty | Luxury Real Estate",
    template: "%s | Terra Realty",
  },
  description:
    "Discover exclusive luxury properties and premium real estate. Find your dream home with Terra Realty - Your trusted partner in luxury living.",
  keywords: [
    "luxury real estate",
    "premium properties",
    "luxury homes",
    "real estate",
    "property listings",
    "buy house",
    "rent property",
  ],
  authors: [{ name: "Terra Realty" }],
  creator: "Terra Realty",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://terra-realty.com",
    siteName: "Terra Realty",
    title: "Terra Realty | Luxury Real Estate",
    description:
      "Discover exclusive luxury properties and premium real estate. Find your dream home with Terra Realty.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Terra Realty - Luxury Real Estate",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terra Realty | Luxury Real Estate",
    description:
      "Discover exclusive luxury properties and premium real estate.",
    images: ["/og-image.jpg"],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      appearance={{
        variables: {
          colorPrimary: "#C9A227",
          colorBackground: "#1A1A1A",
          colorInputBackground: "#2A2A2A",
          colorInputText: "#FFFFFF",
        },
        elements: {
          formButtonPrimary:
            "bg-[#C9A227] hover:bg-[#D4AF37] text-black font-medium",
          card: "bg-[#1A1A1A] border border-[#2A2A2A]",
          headerTitle: "text-white",
          headerSubtitle: "text-gray-400",
          socialButtonsBlockButton:
            "border-[#2A2A2A] bg-[#2A2A2A] hover:bg-[#3A3A3A]",
          formFieldLabel: "text-gray-300",
          formFieldInput: "bg-[#2A2A2A] border-[#3A3A3A] text-white",
          footerActionLink: "text-[#C9A227] hover:text-[#D4AF37]",
        },
      }}
    >
      <html lang="en" className="dark">
        <body
          className={`${inter.variable} ${playfair.variable} font-sans antialiased`}
        >
          <Providers>
            <div className="flex min-h-screen flex-col">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </Providers>
        </body>
      </html>
    </ClerkProvider>
  );
}
