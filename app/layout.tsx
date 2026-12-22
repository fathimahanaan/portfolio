import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import SiteProvider from "@/components/site-provider";
import Chat from "@/components/chat";
import { site } from "@/data/site";
import "./globals.css";

const code = localFont({ src: "./fonts/mono.woff2", weight: "100 700", variable: "--font-code", display: "swap" });
const paint = localFont({ src: "./fonts/brush.woff2", variable: "--font-paint", display: "swap" });

export const metadata: Metadata = {
  title: { default: `${site.name} | ${site.title}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { title: `${site.name} | ${site.title}`, description: site.description, type: "website" },
};

export const viewport: Viewport = { themeColor: "#bfd6fc" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-mood="blue" data-scroll-behavior="smooth" className={`${code.variable} ${paint.variable}`}>
      <body className="font-mono text-base leading-[1.65]">
        <SiteProvider>
          {children}
          <Chat />
        </SiteProvider>
      </body>
    </html>
  );
}
