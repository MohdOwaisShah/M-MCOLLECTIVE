import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { salonSchema, serviceSchema } from "@/lib/schema";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Mane & Muse Collective | Unisex Luxury Salon & Grooming",
  description: "Experience premium unisex beauty, modern grooming, and luxury skincare. Precision cuts and inclusive care in a space designed for everyone.",
  metadataBase: new URL("https://manemusecollective.com"),
  openGraph: {
    title: "Mane & Muse Collective | Unisex Luxury Salon",
    description: "Unisex Beauty Redefined. Precision cuts, modern grooming, and luxury skincare.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} antialiased selection:bg-primary/20`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(salonSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
      </head>
      <body className="bg-background text-foreground min-h-screen font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
