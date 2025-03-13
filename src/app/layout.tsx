import type { Metadata } from "next";
import { Roboto_Slab, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Header from "@/components/header/Header";
import Footer from "@/components/Footer";

const robotoSlab = Roboto_Slab({
  variable: "--font-roboto-slab",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Bond",
  description:
    "The Bond is a vibrant community for women in Luxembourg, offering a supportive space to connect, network, and expand your social circle through various events. Join us to meet like-minded women and have fun together!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${robotoSlab.variable} ${playfairDisplay.variable} antialiased`}
    >
      <body className="bg-white overscroll-none">
        <Header />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
