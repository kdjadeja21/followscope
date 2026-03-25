import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { ThemeProvider } from "@/components/theme-provider";
import { LandingFooter } from "@/components/landing/footer";
import { Analytics } from "@vercel/analytics/next"

import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FollowScope",
  description:
    "Analyze Instagram followers and following from exported JSON — privately in your browser.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} scroll-smooth h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans">
        <Analytics />
        <ThemeProvider>
          <div className="flex flex-col min-h-full">
            {children}
            <LandingFooter />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
