import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/smooth-scroll";
import Cursor from "@/components/cursor";
import ScrollProgress from "@/components/scroll-progress";
import { TransitionProvider } from "@/context/transition-context";
import PageTransition from "@/components/page-transition";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MCU — The Multiverse of Devs",
  description:
    "Every hero. Every universe. One portal. 13 Marvel and DC heroes, each with their own themed world — built at 60fps.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="noise custom-cursor-active min-h-full flex flex-col bg-background text-foreground">
        <TransitionProvider>
          <SmoothScroll>
            <Cursor />
            <ScrollProgress />
            <PageTransition />
            {children}
          </SmoothScroll>
        </TransitionProvider>
      </body>
    </html>
  );
}
