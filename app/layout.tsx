import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "J. Badi Training | Personal Trainer",
  description:
    "Science-based personal training designed to help you build strength, move better, and achieve lasting results.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
  className={`${inter.variable} ${manrope.variable} min-h-screen bg-zinc-950 text-white antialiased`}
>
  {children}
</body>
    </html>
  );
}