import { useTourStore } from "@/shared/stores/tour-store";

type Place = { name: string; matches: (path: string) => boolean; href: () => string };

const FLOW = /^\/flows\/\d+$/;
const RECEIPT = /^\/flows\/\d+\/runs\/\d+$/;

const flowHref = () => useTourStore.getState().flowPath ?? "/flows";

export const PLACES = {
  profile: { name: "Profile", matches: (path) => path === "/profile", href: () => "/profile" },
  templates: { name: "Templates", matches: (path) => path === "/templates", href: () => "/templates" },
  canvas: { name: "New flow", matches: (path) => path === "/flows/new", href: () => "/flows/new" },
  flow: { name: "Flow", matches: (path) => FLOW.test(path), href: flowHref },
  receipt: {
    name: "Receipt",
    matches: (path) => RECEIPT.test(path),
    href: () => useTourStore.getState().receiptPath ?? flowHref(),
  },
} satisfies Record<string, Place>;

export type PlaceName = keyof typeof PLACES;
