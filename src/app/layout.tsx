import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { GeistMono, GeistSans } from "geist/font";

import "./globals.css";

import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/constants";

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  metadataBase: new URL("https://manish74404.github.io"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} ${jetBrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}

/* CHECKPOINT: phase-0 DONE */
