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
  title: "你好 · Mandarin Greeting Guide",
  description:
    "Learn how to greet in Mandarin with pronunciation tips, tone breakdowns, and friendly practice steps for using 你好.",
  keywords: ["你好", "Mandarin greeting", "Chinese hello", "learn Chinese"],
  openGraph: {
    title: "你好 · Mandarin Greeting Guide",
    description:
      "Master the classic Mandarin hello with tone tips, pronunciation audio, and daily practice ideas.",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
