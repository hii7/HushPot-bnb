const STORAGE_KEY = "hushpot-mode";

export const COLOR_MODE_SCRIPT = `(()=>{const show=(mode)=>{const root=document.documentElement;if(mode==="light"||mode==="dark")root.dataset.mode=mode;else delete root.dataset.mode};try{show(localStorage.getItem("${STORAGE_KEY}"))}catch{}addEventListener("storage",(event)=>{if(event.key==="${STORAGE_KEY}")show(event.newValue)})})()`;

function choose(mode: "light" | "dark"): void {
  document.documentElement.dataset.mode = mode;
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    return;
  }
}

export function toggleColorMode(): void {
  const mode = getComputedStyle(document.documentElement).colorScheme === "dark" ? "light" : "dark";
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || !document.startViewTransition) choose(mode);
  else document.startViewTransition(() => choose(mode));
}
