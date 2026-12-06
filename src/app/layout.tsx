import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LenisProvider } from "@/components/LenisProvider";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { MouseSpotlight } from "@/components/MouseSpotlight";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  style: ["normal", "italic"],
  weight: ["400", "600", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Portfolio — Software Engineer & Full-Stack Developer",
  description:
    "Interactive dark-first developer portfolio with dynamic admin CMS, 3D WebGL globe, GSAP horizontal showcase, and visitor wall.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${playfair.variable} min-h-screen antialiased relative`}
      >
        <ThemeProvider>
          <LenisProvider>
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-50 noise-overlay opacity-40 mix-blend-overlay"
            />
            <MouseSpotlight />
            <ScrollProgressBar />
            {children}
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
