import type { Metadata, Viewport } from "next";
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
  title: "Private Clinical Assessment | Nordic Hair Clinic",
  description: "Secure, confidential online assessment for premium hair restoration and PRP treatments by the medical team at Nordic Hair Clinic.",
  openGraph: {
    title: "Nordic Hair Clinic - Private Assessment",
    description: "Secure online booking and clinical assessment.",
    siteName: "Nordic Hair Clinic",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#fafafa",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#fafafa] text-zinc-900 selection:bg-blue-100 min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}