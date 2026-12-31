import { findFlowLink, findMark, openDialog } from "./marks";
import { PLACES } from "./places";
import { STEPS, type Detour, type TourStep } from "./steps";
import type { World } from "./world";

export type Guidance = Detour & { target: HTMLElement | null; detoured: boolean; blocked: boolean; troubled: boolean };

function walletDetour({ wallet, path }: World): Detour | null {
  if (wallet === "missing") {
    return {
      text: "You need a browser wallet first. Install one such as MetaMask, then reload this page. On a phone, open HushPot inside the browser of your wallet app.",
      link: { href: "https://metamask.io/download", label: "Get MetaMask" },
    };
  }
  if (wallet === "wrong-network") {
    const onProfile = PLACES.profile.matches(path);
    return {
      text: onProfile
        ? "Your wallet is on another network. Press Switch network on this page to use the test network."
        : "Your wallet is on another network. Switch it to the test network on your Profile.",
      link: onProfile ? undefined : { href: "/profile", label: "Go to Profile" },
    };
  }
  if (wallet === "disconnected") {
    return { text: "Your wallet is not connected. Press Connect to go on.", target: findMark("connect") };
  }
  if (wallet === "not-live") return { text: "HushPot is not on the test network yet, so the tour has to wait." };
  return null;
}

function placeDetour({ place }: TourStep, path: string): Detour | null {
  if (!place || PLACES[place].matches(path)) return null;
  const { name, href } = PLACES[place];
  const goal = href();
  if (goal === path) {
    const text = "Open your flow from this list to go on. If it is sealed, press Open with your wallet first.";
    return { text, target: findFlowLink() };
  }
  if (goal === "/flows") return { text: "Open your flow from the list of flows to go on.", link: { href: goal, label: "Go to Flows" } };
  return { text: `This part is on the ${name} page.`, link: { href: goal, label: `Go to ${name}` } };
}

function lost(): Detour {
  return openDialog()
    ? { text: "Close this window to go on with the tour." }
    : { text: "Wait a moment for this page to load. If it asks you to sign or open something, do that first." };
}

function reachable(target: HTMLElement | null): HTMLElement | null {
  const dialog = openDialog();
  return !dialog || dialog.contains(target) ? target : null;
}

export function readGuidance(step: TourStep, world: World, patient: boolean): Guidance {
  const connecting = step === STEPS[0] && world.wallet === "disconnected";
  const wallet = step.withoutWallet || connecting ? null : walletDetour(world);
  const immediate = wallet ?? placeDetour(step, world.path);
  if (immediate) return { ...immediate, target: reachable(immediate.target ?? null), detoured: true, blocked: true, troubled: false };

  const target = reachable(step.target?.() ?? null);
  const finished = !step.reading && step.done?.(world) === true;
  const trouble = finished ? null : (step.detour?.(world) ?? (step.target && !target ? lost() : null));
  if (trouble && patient) return { ...trouble, target: reachable(trouble.target ?? null), detoured: true, blocked: false, troubled: true };
  return { text: step.text, link: step.link, target, detoured: false, blocked: false, troubled: trouble !== null };
}
