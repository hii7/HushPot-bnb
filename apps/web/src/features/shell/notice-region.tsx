"use client";

import { CheckCircleIcon, WarningCircleIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { useNoticeStore } from "@/shared/stores/notice-store";

const VISIBLE_MS = 4200;

export function NoticeRegion() {
  const notice = useNoticeStore((state) => state.notice);
  const dismiss = useNoticeStore((state) => state.dismiss);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(dismiss, VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [notice, dismiss]);

  return (
    <div role="status" className="pointer-events-none fixed inset-x-0 top-20 z-50 flex justify-center px-5 md:top-auto md:bottom-8">
      <AnimatePresence mode="popLayout">
        {notice && (
          <motion.p
            key={notice.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="flex items-center gap-2.5 rounded-full bg-ink py-3 pr-5 pl-4 text-sm text-paper shadow-float"
          >
            {notice.tone === "ok" ? <CheckCircleIcon size={18} /> : <WarningCircleIcon size={18} />}
            {notice.message}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
