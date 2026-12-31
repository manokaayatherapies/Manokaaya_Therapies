// app/layout.tsx
import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import Footer from "./components/MainFooter";
import Header from "./components/Header";
import Script from "next/script";
import MetaPixel from "./components/MetaPixel";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manokaaya Therapies",
  description: "Mental and Emotional wellbeing with Manokaaya Therapies",
};


const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});



export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
       
        <MetaPixel />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
