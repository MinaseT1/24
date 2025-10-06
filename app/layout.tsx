import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TransparentNavBar } from "@/components/navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "24 Technology and Business",
  description: "24 Technology and Business PLC offers comprehensive coding education for students from Grade 2-8 and beyond. We're pioneering early coding education in Hawassa, building the next generation of digital innovators through hands-on programming fundamentals, web development, and real-world projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <TransparentNavBar />
        {children}
      </body>
    </html>
  );
}
