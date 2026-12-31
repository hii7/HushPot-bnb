"use client";

import { XIcon } from "@phosphor-icons/react";
import clsx from "clsx";
import { useId, useLayoutEffect, useRef, type ReactNode } from "react";

type DialogProps = {
  title: string;
  description?: string;
  onClose: () => void;
  busy?: boolean;
  media?: ReactNode;
  backdrop?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
};

export function Dialog({ title, description, onClose, busy = false, media, backdrop, children, footer, className }: DialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pressedBackdrop = useRef(false);
  const titleId = useId();

  useLayoutEffect(() => {
    const element = dialog.current;
    element?.showModal();
    element?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    return () => element?.close();
  }, []);

  function releaseBackdrop(target: EventTarget) {
    if (pressedBackdrop.current && target === dialog.current && !busy) onClose();
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      aria-busy={busy}
      onCancel={(event) => {
        if (event.target !== event.currentTarget) return;
        event.preventDefault();
        if (!busy) onClose();
      }}
      onClose={() => {
        if (!dialog.current?.open) onClose();
      }}
      onPointerDown={(event) => {
        pressedBackdrop.current = event.target === dialog.current;
      }}
      onClick={(event) => releaseBackdrop(event.target)}
      className={clsx(
        "animate-dialog m-auto max-h-[min(48rem,calc(100dvh-2rem))] w-[min(36rem,calc(100vw-2rem))] overflow-hidden rounded-panel bg-paper text-ink shadow-float",
        className,
      )}
    >
      <div className="flex max-h-[inherit] flex-col">
        <header
          className={clsx(
            "flex shrink-0 items-start justify-between gap-6 px-6 pt-6",
            backdrop ? "relative isolate overflow-hidden pb-6 text-white" : "pb-4",
          )}
        >
          {backdrop}
          <div className="grid gap-1">
            {media && <div className="pb-3">{media}</div>}
            <h2 id={titleId} className="text-title">
              {title}
            </h2>
            {description && <p className={clsx("text-sm", backdrop ? "text-white/85" : "text-slate")}>{description}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={busy}
            aria-label="Close"
            className={clsx(
              "-mt-1 -mr-2 grid size-10 shrink-0 place-items-center rounded-full transition-colors disabled:opacity-45",
              backdrop ? "text-white hover:bg-white/15" : "text-slate hover:bg-mist hover:text-ink",
            )}
          >
            <XIcon size={18} />
          </button>
        </header>
        <div className={clsx("min-h-0 overflow-y-auto px-6 pb-6", backdrop && "pt-6")}>{children}</div>
        {footer && <footer className="flex shrink-0 justify-end gap-2 border-t border-line px-6 py-4">{footer}</footer>}
      </div>
    </dialog>
  );
}
