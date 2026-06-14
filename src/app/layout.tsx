// src/app/layout.tsx
import "./globals.css";
import type { ReactNode } from "react";
import { GeistSans, GeistMono } from "geist/font";

export const metadata = {
  title: "Manish Sharma | Senior Full Stack Engineer",
  description: "Premium portfolio for Manish Sharma: Cloud, AI, and scalable systems.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://yourdomain.com"),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}> 
      <body>
        {children}
        <div className="noise" aria-hidden="true" />
      </body>
    </html>
  );
}
