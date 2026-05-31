import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ponnus Restaurant — Open 24/7 | Indian, Tandoori, Lebanese & Italian in Muyenga, Kampala",
  description:
    "Ponnus Restaurant on Muyenga Road, Kampala — Open 24 hours. Famous gigantic stuffed pizzas, Indian curries, Lebanese shawarma, Italian pasta, and full bar. Dine in our garden huts. Order now!",
  keywords: [
    "Ponnus Restaurant",
    "Kampala restaurant",
    "24 hour restaurant Kampala",
    "Indian food Kampala",
    "Tandoori Kampala",
    "Lebanese food Kampala",
    "Italian food Kampala",
    "garden dining Kampala",
    "Muyenga restaurant",
    "Uganda restaurant",
    "gigantic pizza Kampala",
    "halal restaurant Kampala",
  ],
  openGraph: {
    title: "Ponnus Restaurant — Open 24/7 | Multicuisine in Muyenga, Kampala",
    description:
      "Famous gigantic stuffed pizzas, Indian curries, Lebanese shawarma, and more. Dine in our thatched garden huts. Open 24 hours.",
    url: "https://ponnusrestaurant.com",
    siteName: "Ponnus Restaurant",
    locale: "en_US",
    type: "website",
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
      className={`${playfairDisplay.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-body">
        {children}
      </body>
    </html>
  );
}
