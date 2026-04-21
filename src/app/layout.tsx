import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CSS Gradient Generator - Create Beautiful Gradients | css-gradient",
  description:
    "Free online CSS gradient generator. Create beautiful linear and radial gradients with a live preview, copy CSS code, and get Tailwind CSS classes. Design tool for developers.",
  keywords: [
    "css gradient generator",
    "gradient maker",
    "css gradient",
    "linear gradient",
    "radial gradient",
    "gradient tool",
    "css background gradient",
    "tailwind gradient",
    "gradient creator",
    "web design tool",
  ],
  authors: [{ name: "css-gradient" }],
  openGraph: {
    title: "CSS Gradient Generator - Create Beautiful Gradients",
    description:
      "Free online tool to create beautiful CSS linear and radial gradients with live preview. Copy CSS or Tailwind classes instantly.",
    type: "website",
    locale: "en_US",
    siteName: "css-gradient",
  },
  twitter: {
    card: "summary_large_image",
    title: "CSS Gradient Generator - Create Beautiful Gradients",
    description:
      "Free online tool to create beautiful CSS linear and radial gradients with live preview. Copy CSS or Tailwind classes instantly.",
  },
  verification: {
    google: "uRTAz7j8N8jDW5BzJaGn-wzrFY5C7KNStVLMKlGzo_4",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "CSS Gradient Generator",
  description:
    "Free online CSS gradient generator. Create beautiful linear and radial gradients with a live preview and copy the generated CSS code.",
  applicationCategory: "DesignApplication",
  operatingSystem: "Any",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  browserRequirements: "Requires a modern web browser with CSS gradient support",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
