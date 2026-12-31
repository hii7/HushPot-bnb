function firstShown(root: ParentNode, selector: string): HTMLElement | null {
  const matches = [...root.querySelectorAll<HTMLElement>(selector)];
  return matches.find((element) => element.getClientRects().length > 0) ?? null;
}

export function findMark(name: string): HTMLElement | null {
  return firstShown(document, `[data-tour="${name}"]`);
}

export function findFlowLink(): HTMLElement | null {
  return firstShown(document, 'main a[href^="/flows/"]:not([href="/flows/new"])');
}

export function findReceiptLink(): HTMLElement | null {
  return firstShown(document, 'main a[href*="/runs/"]');
}

export function openDialog(): HTMLElement | null {
  return firstShown(document, "dialog[open]");
}

export function inDialog(selector: string): HTMLElement | null {
  const dialog = openDialog();
  return dialog && firstShown(dialog, selector);
}
