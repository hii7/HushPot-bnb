import { CardsThreeIcon, FlowArrowIcon, PlugsConnectedIcon, ShieldCheckIcon, WalletIcon, type Icon } from "@phosphor-icons/react";

export type NavigationItem = { href: string; label: string; icon: Icon };

export const NAVIGATION: readonly NavigationItem[] = [
  { href: "/flows", label: "Flows", icon: FlowArrowIcon },
  { href: "/templates", label: "Templates", icon: CardsThreeIcon },
  { href: "/funds", label: "Funds", icon: WalletIcon },
  { href: "/privacy", label: "Privacy", icon: ShieldCheckIcon },
  { href: "/connect", label: "Connect AI", icon: PlugsConnectedIcon },
];

export function isActiveRoute(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}
