import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { Providers } from "./providers";
import { SiteHeader } from "@/components/layout/site-header";
import "./globals.css";

const vazirmatn = localFont({
  src: "./fonts/Vazirmatn.woff2",
  variable: "--font-vazirmatn",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "ورکشاپ‌لی", template: "%s | ورکشاپ‌لی" },
  description: "ورکشاپ‌های کوتاه و کاربردی برای توسعه‌دهندگان وب",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={vazirmatn.variable}
      suppressHydrationWarning
    >
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        <Providers>
          <a
            href="#main-content"
            className="fixed start-4 top-4 z-50 -translate-y-24 rounded-md bg-background px-4 py-2 text-foreground shadow-md focus:translate-y-0 focus:outline-2 focus:outline-offset-2 focus:outline-ring"
          >
            رفتن به محتوای اصلی
          </a>
          <SiteHeader />
          <main
            id="main-content"
            tabIndex={-1}
            className="mx-auto max-w-6xl px-5 py-10"
          >
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
