import type { Viewport } from "next";
import { Instrument_Serif } from "next/font/google";

const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-instrument" });

export const viewport: Viewport = { themeColor: "#fdfcfa" };

export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return <div className={`${instrument.variable} overflow-x-clip bg-cream`}>{children}</div>;
}
