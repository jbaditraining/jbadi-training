import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Manrope } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const description =
  "Science-based personal training designed to help you build strength, move better, and achieve lasting results.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.jbaditraining.com"),
  title: "J. Badi Training | Personal Trainer",
  description,
  openGraph: {
    title: "J. Badi Training | Personal Trainer",
    description,
    url: "/",
    siteName: "J. Badi Training",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "J. Badi Training | Personal Trainer",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${plusJakarta.variable} ${manrope.variable} bg-zinc-950 text-white antialiased`}
      >
        {children}
      </body>
    </html>
  );
}