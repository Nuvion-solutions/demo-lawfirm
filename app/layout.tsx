import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Hargrove & Associates | Chicago Personal Injury Attorneys",
    template: "%s | Hargrove & Associates",
  },
  description:
    "$847M+ recovered for injury victims across Illinois. Free consultation 24/7. No fee unless we win. Chicago's most trusted personal injury law firm since 2004.",
  keywords: [
    "personal injury attorney Chicago",
    "car accident lawyer Illinois",
    "workplace injury attorney",
    "medical malpractice lawyer Chicago",
    "slip and fall attorney",
    "wrongful death lawyer",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://lawfirm.nuvion-solutions.com",
    siteName: "Hargrove & Associates",
    title: "Hargrove & Associates | Chicago Personal Injury Attorneys",
    description:
      "$847M+ recovered for injury victims. Free consultation 24/7. No fee unless we win.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col antialiased bg-white" style={{ color: "#374151" }}>
        {children}
      </body>
    </html>
  );
}
