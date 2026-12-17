import type { Metadata, Viewport } from "next";
import "./globals.css";
import FontShell from "@/components/FontShell";
import { FONT_FACE_CSS } from "@/lib/fonts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: site.name,
  description: site.tagline,
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <style dangerouslySetInnerHTML={{ __html: FONT_FACE_CSS }} />
        <link rel="preload" as="font" type="font/woff2" href="/fonts/52/asc/xe52asc.woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <FontShell>{children}</FontShell>
      </body>
    </html>
  );
}
