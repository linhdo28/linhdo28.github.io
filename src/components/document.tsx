import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import type { Locale } from "@/content/types";
import "@/app/globals.css";

const sans = Geist({ variable: "--font-sans", subsets: ["latin", "vietnamese"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin", "vietnamese"] });

export function Document({ lang, children }: { lang: Locale; children: React.ReactNode }) {
  return (
    <html
      lang={lang}
      className={`${sans.variable} ${mono.variable} scroll-smooth antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="min-h-screen">
        <ThemeProvider attribute="class" disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
