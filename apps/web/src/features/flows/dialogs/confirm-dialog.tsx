"use client";

import { useState, type ReactNode } from "react";
import { Button } from "@/shared/ui/button";
import { Dialog } from "@/shared/ui/dialog";

type ConfirmDialogProps = {
  title: string;
  picture: ReactNode;
  children: ReactNode;
  confirm: string;
  busyLabel: string;
  tone?: "primary" | "danger";
  onConfirm: () => Promise<void>;
  onClose: () => void;
};

export function ConfirmDialog({
  title,
  picture,
  children,
  confirm,
  busyLabel,
  tone = "primary",
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  const [busy, setBusy] = useState(false);

  async function handleConfirm() {
    setBusy(true);
    await onConfirm();
    onClose();
  }

  return (
    <Dialog
      title={title}
      onClose={onClose}
      busy={busy}
      footer={
        <>
          <Button variant="quiet" onClick={onClose} disabled={busy}>
            Cancel
          </Button>
          <Button variant={tone} busy={busy} onClick={handleConfirm}>
            {busy ? busyLabel : confirm}
          </Button>
        </>
      }
    >
      <div className="grid gap-5 pt-1">
        {picture}
        <div className="grid gap-3 text-slate">{children}</div>
      </div>
    </Dialog>
  );
}
