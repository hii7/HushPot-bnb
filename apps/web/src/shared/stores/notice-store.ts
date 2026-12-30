"use client";

import { create } from "zustand";

export type Notice = { id: number; message: string; tone: "ok" | "stop" };

type NoticeState = {
  notice: Notice | null;
  notify: (message: string, tone?: Notice["tone"]) => void;
  dismiss: () => void;
};

export const useNoticeStore = create<NoticeState>()((set, get) => ({
  notice: null,
  notify: (message, tone = "ok") => set({ notice: { id: (get().notice?.id ?? 0) + 1, message, tone } }),
  dismiss: () => set({ notice: null }),
}));
