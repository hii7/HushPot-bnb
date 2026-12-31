import { BookOpenIcon, CardsThreeIcon, FlowArrowIcon, PlugsConnectedIcon, UserCircleIcon, type Icon } from "@phosphor-icons/react";

export type NavigationItem = { href: string; label: string; icon: Icon };

export const NAVIGATION: readonly NavigationItem[] = [
  { href: "/flows", label: "Flows", icon: FlowArrowIcon },
  { href: "/templates", label: "Templates", icon: CardsThreeIcon },
  { href: "/profile", label: "Profile", icon: UserCircleIcon },
  { href: "/connect", label: "Connect AI", icon: PlugsConnectedIcon },
];

export const TOP_NAVIGATION: readonly NavigationItem[] = [
  ...NAVIGATION,
  { href: "/docs", label: "Docs", icon: BookOpenIcon },
];

export function isActiveRoute(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}
