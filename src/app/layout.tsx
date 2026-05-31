import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hafiz Dental Clinic | Professional Dental Care in Lahore",
  description: "Hafiz Dental Clinic offers premium dental treatments, including orthodontics, dental implants, teeth whitening, and general dental care at Walton Road, Lahore. Book an appointment today by calling 0300 4374908.",
  keywords: "Hafiz Dental Clinic, dentist in Lahore, dental clinic Walton Road, dental clinic Lahore, teeth whitening Lahore, braces Lahore, root canal Lahore, Dr Hafiz dentist",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
