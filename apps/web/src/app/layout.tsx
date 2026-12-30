import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import { COLOR_MODE_SCRIPT } from "@/shared/lib/color-mode";
import { MotionProvider } from "@/shared/motion/motion-provider";
import "./globals.css";

const heros = localFont({
  src: [
    { path: "./fonts/heros-regular.woff2", weight: "400" },
    { path: "./fonts/heros-bold.woff2", weight: "700" },
  ],
  variable: "--font-heros",
  display: "swap",
  adjustFontFallback: "Arial",
});

const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", preload: false });

export const metadata: Metadata = {
  title: { default: "HushPot: private payments an AI can run", template: "%s · HushPot" },
  description:
    "Compose a stablecoin flow, lock its recipients and limits, and hand your AI agent one MCP URL. Amounts stay encrypted.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${heros.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: COLOR_MODE_SCRIPT }} />
      </head>
      <body className="min-h-dvh">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
