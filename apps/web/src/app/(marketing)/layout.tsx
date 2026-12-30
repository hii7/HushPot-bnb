import type { Viewport } from "next";

export const viewport: Viewport = { themeColor: "#fdfcfa" };

export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return <div className="overflow-x-clip bg-cream">{children}</div>;
}
