import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TCT | Integrated Border Security & Smart Infrastructure",
  description:
    "TCT is a global consortium of industry leaders delivering integrated border security, biometric identity management, and smart infrastructure solutions for Africa and the world.",
  keywords: [
    "border security",
    "biometrics",
    "smart infrastructure",
    "Thales",
    "systems integration",
    "Africa",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
